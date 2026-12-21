(()=>{var lp=0,Wu=1,cp=2;var Xu=1,_h=2,rs=3,ws=0,En=1,Ce=2,Is=0,Zr=1,El=2,qu=3,Yu=4,hp=5,cr=100,up=101,fp=102,dp=103,pp=104,mp=200,gp=201,xp=202,yp=203,Zc=204,jc=205,_p=206,vp=207,bp=208,Mp=209,Sp=210,wp=211,Tp=212,Ap=213,Ep=214,vh=0,bh=1,Mh=2,jr=3,Sh=4,wh=5,Th=6,Ah=7,Zu=0,Cp=1,Rp=2,Ps=0,Ip=1,Pp=2,Lp=3,Dp=4,kp=5,Up=6,Np=7;var ju=300,eo=301,no=302,Eh=303,Ch=304,Cl=306,is=1e3,ar=1001,Jc=1002,ti=1003,Fp=1004;var Rl=1005;var Tn=1006,Rh=1007;var Ti=1008,Ju=1008,Hi=1009,Qu=1010,$u=1011,ca=1012,Ih=1013,mr=1014,Gi=1015,gr=1016,Ph=1017,Lh=1018,ha=1020,Ku=35902,tf=35899,ef=1021,nf=1022,Ai=1023,$o=1026,ua=1027,fa=1028,Dh=1029,sf=1030,kh=1031;var Uh=1033,Il=33776,Pl=33777,Ll=33778,Dl=33779,Nh=35840,Fh=35841,Oh=35842,Bh=35843,zh=36196,Vh=37492,Hh=37496,Gh=37808,Wh=37809,Xh=37810,qh=37811,Yh=37812,Zh=37813,jh=37814,Jh=37815,Qh=37816,$h=37817,Kh=37818,t0=37819,e0=37820,n0=37821,i0=36492,s0=36494,r0=36495,o0=36283,a0=36284,l0=36285,c0=36286;var ol=2300,Qc=2301,Yc=2302,Uu=2400,Nu=2401,Fu=2402;var Op=3200,h0=3201;var rf=0,Bp=1,Ls="",Je="srgb",Jr="srgb-linear",al="linear",Le="srgb";var Yr=7680;var Ou=519,zp=512,Vp=513,Hp=514,of=515,Gp=516,Wp=517,Xp=518,qp=519,$c=35044,kl=35048;var af="300 es",Ni=2e3,ll=2001;var Ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cu=Math.PI/180,Kc=180/Math.PI;function lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function y2(i,t){return(i%t+t)%t}function hu(i,t,e){return(1-e)*i+e*t}function ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var le=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},As=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==m){let x=1-o,p=c*d+l*f+h*m+u*g,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,p*_);x=Math.sin(x*M)/b,o=Math.sin(o*M)/b}let y=o*_;if(c=c*x+d*y,l=l*x+f*y,h=h*x+m*y,u=u*x+g*y,x===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-o*f,t[e+2]=l*m+h*f+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uu.copy(this).projectOnVector(t),this.sub(uu)}reflect(t){return this.sub(uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new G,kd=new As,he=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],x=s[3],p=s[6],_=s[1],v=s[4],y=s[7],b=s[2],M=s[5],w=s[8];return r[0]=a*g+o*_+c*b,r[3]=a*x+o*v+c*M,r[6]=a*p+o*y+c*w,r[1]=l*g+h*_+u*b,r[4]=l*x+h*v+u*M,r[7]=l*p+h*y+u*w,r[2]=d*g+f*_+m*b,r[5]=d*x+f*v+m*M,r[8]=d*p+f*y+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fu.makeScale(t,e)),this}rotate(t){return this.premultiply(fu.makeRotation(-t)),this}translate(t,e){return this.premultiply(fu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fu=new he;function lf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yp(){let i=cl("canvas");return i.style.display="block",i}var Ud={};function Ko(i){i in Ud||(Ud[i]=!0,console.warn(i))}function Zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nd=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _2(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Le&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(s.r=Qo(s.r),s.g=Qo(s.g),s.b=Qo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?al:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ko("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ko("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:al,toXYZ:Nd,fromXYZ:Fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Nd,fromXYZ:Fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var ve=_2();function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ko,th=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ko===void 0&&(ko=cl("canvas")),ko.width=t.width,ko.height=t.height;let s=ko.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ko}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ss(e[n]/255)*255):e[n]=Ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},v2=0,ta=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v2++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(du(s[a].image)):r.push(du(s[a]))}else r=du(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b2=0,pu=new G,Wn=class i extends Ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ar,s=ar,r=Tn,a=Ti,o=Ai,c=Hi,l=i.DEFAULT_ANISOTROPY,h=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=lr(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=ju;Wn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,b=(p+1)/2,M=(h+d)/4,w=(u+g)/4,A=(m+x)/4;return v>y&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=w/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=A/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends Ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Wn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends eh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hl=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nh=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(t.matrixWorld),this.union(Sc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ja),wc.subVectors(this.max,Ja),Uo.subVectors(t.a,Ja),No.subVectors(t.b,Ja),Fo.subVectors(t.c,Ja),er.subVectors(No,Uo),nr.subVectors(Fo,No),Gr.subVectors(Uo,Fo);let e=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Gr.z,Gr.y,er.z,0,-er.x,nr.z,0,-nr.x,Gr.z,0,-Gr.x,-er.y,er.x,0,-nr.y,nr.x,0,-Gr.y,Gr.x,0];return!mu(e,Uo,No,Fo,wc)||(e=[1,0,0,0,1,0,0,0,1],!mu(e,Uo,No,Fo,wc))?!1:(Tc.crossVectors(er,nr),e=[Tc.x,Tc.y,Tc.z],mu(e,Uo,No,Fo,wc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new G,new G,new G,new G,new G,new G,new G,new G],Di=new G,Sc=new ei,Uo=new G,No=new G,Fo=new G,er=new G,nr=new G,Gr=new G,Ja=new G,wc=new G,Tc=new G,Wr=new G;function mu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wr.fromArray(i,r);let o=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),c=t.dot(Wr),l=e.dot(Wr),h=n.dot(Wr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var M2=new ei,Qa=new G,gu=new G,Fi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):M2.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qa.subVectors(t,this.center);let e=Qa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qa.copy(t.center).add(gu)),this.expandByPoint(Qa.copy(t.center).sub(gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xs=new G,xu=new G,Ac=new G,ir=new G,yu=new G,Ec=new G,_u=new G,ea=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xu.copy(t).add(e).multiplyScalar(.5),Ac.copy(e).sub(t).normalize(),ir.copy(this.origin).sub(xu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ac),o=ir.dot(this.direction),c=-ir.dot(Ac),l=ir.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xu).addScaledVector(Ac,d),f}intersectSphere(t,e){xs.subVectors(t.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,n,s,r){yu.subVectors(e,t),Ec.subVectors(n,t),_u.crossVectors(yu,Ec);let a=this.direction.dot(_u),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ir.subVectors(this.origin,t);let c=o*this.direction.dot(Ec.crossVectors(ir,Ec));if(c<0)return null;let l=o*this.direction.dot(yu.cross(ir));if(l<0||c+l>a)return null;let h=-o*ir.dot(_u);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,m,g,x)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Oo.setFromMatrixColumn(t,0).length(),r=1/Oo.setFromMatrixColumn(t,1).length(),a=1/Oo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-g*l,e[9]=-o*c,e[2]=g-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d+g*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=g+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d-g*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,g=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,m=o*c,g=o*l;e[0]=c*h,e[4]=g-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*c,f=a*l,m=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S2,t,w2)}lookAt(t,e,n){let s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),sr.crossVectors(n,ci),sr.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),sr.crossVectors(n,ci)),sr.normalize(),Cc.crossVectors(ci,sr),s[0]=sr.x,s[4]=Cc.x,s[8]=ci.x,s[1]=sr.y,s[5]=Cc.y,s[9]=ci.y,s[2]=sr.z,s[6]=Cc.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],x=n[10],p=n[14],_=n[3],v=n[7],y=n[11],b=n[15],M=s[0],w=s[4],A=s[8],T=s[12],S=s[1],E=s[5],R=s[9],F=s[13],D=s[2],N=s[6],U=s[10],Q=s[14],B=s[3],ot=s[7],et=s[11],ht=s[15];return r[0]=a*M+o*S+c*D+l*B,r[4]=a*w+o*E+c*N+l*ot,r[8]=a*A+o*R+c*U+l*et,r[12]=a*T+o*F+c*Q+l*ht,r[1]=h*M+u*S+d*D+f*B,r[5]=h*w+u*E+d*N+f*ot,r[9]=h*A+u*R+d*U+f*et,r[13]=h*T+u*F+d*Q+f*ht,r[2]=m*M+g*S+x*D+p*B,r[6]=m*w+g*E+x*N+p*ot,r[10]=m*A+g*R+x*U+p*et,r[14]=m*T+g*F+x*Q+p*ht,r[3]=_*M+v*S+y*D+b*B,r[7]=_*w+v*E+y*N+b*ot,r[11]=_*A+v*R+y*U+b*et,r[15]=_*T+v*F+y*Q+b*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+g*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+x*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],_=u*x*l-g*d*l+g*c*f-o*x*f-u*c*p+o*d*p,v=m*d*l-h*x*l-m*c*f+a*x*f+h*c*p-a*d*p,y=h*g*l-m*u*l+m*o*f-a*g*f-h*o*p+a*u*p,b=m*u*c-h*g*c-m*o*d+a*g*d+h*o*x-a*u*x,M=e*_+n*v+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=_*w,t[1]=(g*d*r-u*x*r-g*s*f+n*x*f+u*s*p-n*d*p)*w,t[2]=(o*x*r-g*c*r+g*s*l-n*x*l-o*s*p+n*c*p)*w,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*w,t[4]=v*w,t[5]=(h*x*r-m*d*r+m*s*f-e*x*f-h*s*p+e*d*p)*w,t[6]=(m*c*r-a*x*r-m*s*l+e*x*l+a*s*p-e*c*p)*w,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*w,t[8]=y*w,t[9]=(m*u*r-h*g*r-m*n*f+e*g*f+h*n*p-e*u*p)*w,t[10]=(a*g*r-m*o*r+m*n*l-e*g*l-a*n*p+e*o*p)*w,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*w,t[12]=b*w,t[13]=(h*g*s-m*u*s+m*n*d-e*g*d-h*n*x+e*u*x)*w,t[14]=(m*o*s-a*g*s-m*n*c+e*g*c+a*n*x-e*o*x)*w,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,g=a*h,x=a*u,p=o*u,_=c*l,v=c*h,y=c*u,b=n.x,M=n.y,w=n.z;return s[0]=(1-(g+p))*b,s[1]=(f+y)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+p))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(m+v)*w,s[9]=(x-_)*w,s[10]=(1-(d+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Oo.set(s[0],s[1],s[2]).length(),a=Oo.set(s[4],s[5],s[6]).length(),o=Oo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ki.copy(this);let l=1/r,h=1/a,u=1/o;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ni,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(c)m=r/(a-r),g=a*r/(a-r);else if(o===Ni)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ll)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ni,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,g;if(c)m=1/(a-r),g=a/(a-r);else if(o===Ni)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===ll)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Oo=new G,ki=new me,S2=new G(0,0,0),w2=new G(1,1,1),sr=new G,Cc=new G,ci=new G,Od=new me,Bd=new As,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},T2=0,zd=new G,Bo=new As,ys=new me,Rc=new G,$a=new G,A2=new G,E2=new As,Vd=new G(1,0,0),Hd=new G(0,1,0),Gd=new G(0,0,1),Wd={type:"added"},C2={type:"removed"},zo={type:"childadded",child:null},vu={type:"childremoved",child:null},_n=class i extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Oi,n=new As,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new he}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bo.setFromAxisAngle(t,e),this.quaternion.multiply(Bo),this}rotateOnWorldAxis(t,e){return Bo.setFromAxisAngle(t,e),this.quaternion.premultiply(Bo),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(Hd,t)}rotateZ(t){return this.rotateOnAxis(Gd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(Hd,t)}translateZ(t){return this.translateOnAxis(Gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rc.copy(t):Rc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt($a,Rc,this.up):ys.lookAt(Rc,$a,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Bo.setFromRotationMatrix(ys),this.quaternion.premultiply(Bo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),zo.child=t,this.dispatchEvent(zo),zo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C2),vu.child=t,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),zo.child=t,this.dispatchEvent(zo),zo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,t,A2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,E2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_n.DEFAULT_UP=new G(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new G,_s=new G,bu=new G,vs=new G,Vo=new G,Ho=new G,Xd=new G,Mu=new G,Su=new G,wu=new G,Tu=new _e,Au=new _e,Eu=new _e,bs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ui.subVectors(s,e),_s.subVectors(n,e),bu.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(_s),c=Ui.dot(bu),l=_s.dot(_s),h=_s.dot(bu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(a,vs.y),c.addScaledVector(o,vs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tu.setScalar(0),Au.setScalar(0),Eu.setScalar(0),Tu.fromBufferAttribute(t,e),Au.fromBufferAttribute(t,n),Eu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tu,r.x),a.addScaledVector(Au,r.y),a.addScaledVector(Eu,r.z),a}static isFrontFacing(t,e,n,s){return Ui.subVectors(n,e),_s.subVectors(t,e),Ui.cross(_s).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Ui.cross(_s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vo.subVectors(s,n),Ho.subVectors(r,n),Mu.subVectors(t,n);let c=Vo.dot(Mu),l=Ho.dot(Mu);if(c<=0&&l<=0)return e.copy(n);Su.subVectors(t,s);let h=Vo.dot(Su),u=Ho.dot(Su);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Vo,a);wu.subVectors(t,r);let f=Vo.dot(wu),m=Ho.dot(wu);if(m>=0&&f<=m)return e.copy(r);let g=f*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ho,o);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return Xd.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Xd,o);let p=1/(x+g+d);return a=g*p,o=d*p,e.copy(n).addScaledVector(Vo,a).addScaledVector(Ho,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Ic={h:0,s:0,l:0};function Cu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=y2(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cu(a,r,t+1/3),this.g=Cu(a,r,t),this.b=Cu(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=Qo(t.r),this.g=Qo(t.g),this.b=Qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ve.workingToColorSpace(Dn.copy(this),t),Math.round(ye(Dn.r*255,0,255))*65536+Math.round(ye(Dn.g*255,0,255))*256+Math.round(ye(Dn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Je){ve.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(Ic);let n=hu(rr.h,Ic.h,e),s=hu(rr.s,Ic.s,e),r=hu(rr.l,Ic.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Vt;Vt.NAMES=jp;var R2=0,Bi=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=Zr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=jc,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(n.blending=this.blending),this.side!==ws&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zc&&(n.blendSrc=this.blendSrc),this.blendDst!==jc&&(n.blendDst=this.blendDst),this.blendEquation!==cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},De=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new G,Pc=new le,I2=0,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pc.fromBufferAttribute(this,e),Pc.applyMatrix3(t),this.setXY(e,Pc.x,Pc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}};var ul=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fl=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},P2=0,Si=new me,Ru=new _n,Go=new G,hi=new ei,Ka=new ei,yn=new G,Me=class i extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lf(t)?fl:ul)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return Ru.lookAt(t),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(hi.min,Ka.min),hi.expandByPoint(yn),yn.addVectors(hi.max,Ka.max),hi.expandByPoint(yn)):(hi.expandByPoint(Ka.min),hi.expandByPoint(Ka.max))}hi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)yn.fromBufferAttribute(o,l),c&&(Go.fromBufferAttribute(t,l),yn.add(Go)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new G,c[A]=new G;let l=new G,h=new G,u=new G,d=new le,f=new le,m=new le,g=new G,x=new G;function p(A,T,S){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(E),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(E),o[A].add(g),o[T].add(g),o[S].add(g),c[A].add(x),c[T].add(x),c[S].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,T=_.length;A<T;++A){let S=_[A],E=S.start,R=S.count;for(let F=E,D=E+R;F<D;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new G,y=new G,b=new G,M=new G;function w(A){b.fromBufferAttribute(s,A),M.copy(b);let T=o[A];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),y.crossVectors(M,T);let E=y.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,T=_.length;A<T;++A){let S=_[A],E=S.start,R=S.count;for(let F=E,D=E+R;F<D;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qd=new me,Xr=new ea,Lc=new Fi,Yd=new G,Dc=new G,kc=new G,Uc=new G,Iu=new G,Nc=new G,Zd=new G,Fc=new G,ge=class extends _n{constructor(t=new Me,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Nc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Iu.fromBufferAttribute(u,t),a?Nc.addScaledVector(Iu,h):Nc.addScaledVector(Iu.sub(e),h))}e.add(Nc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(r),Xr.copy(t.ray).recast(t.near),!(Lc.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Lc,Yd)===null||Xr.origin.distanceToSquared(Yd)>(t.far-t.near)**2))&&(qd.copy(r).invert(),Xr.copy(t.ray).applyMatrix4(qd),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=a[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let M=o.getX(y),w=o.getX(y+1),A=o.getX(y+2);s=Oc(this,p,t,n,l,h,u,M,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let _=o.getX(x),v=o.getX(x+1),y=o.getX(x+2);s=Oc(this,a,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=a[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let M=y,w=y+1,A=y+2;s=Oc(this,p,t,n,l,h,u,M,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let _=x,v=x+1,y=x+2;s=Oc(this,a,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function L2(i,t,e,n,s,r,a,o){let c;if(t.side===En?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ws,o),c===null)return null;Fc.copy(o),Fc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fc);return l<e.near||l>e.far?null:{distance:l,point:Fc.clone(),object:i}}function Oc(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Dc),i.getVertexPosition(c,kc),i.getVertexPosition(l,Uc);let h=L2(i,t,e,n,Dc,kc,Uc,Zd);if(h){let u=new G;bs.getBarycoord(Zd,Dc,kc,Uc,u),s&&(h.uv=bs.getInterpolatedAttribute(s,o,c,l,u,new le)),r&&(h.uv1=bs.getInterpolatedAttribute(r,o,c,l,u,new le)),a&&(h.normal=bs.getInterpolatedAttribute(a,o,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new G,materialIndex:0};bs.getNormal(Dc,kc,Uc,d.normal),h.face=d,h.barycoord=u}return h}var hr=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(g,x,p,_,v,y,b,M,w,A,T){let S=y/w,E=b/A,R=y/2,F=b/2,D=M/2,N=w+1,U=A+1,Q=0,B=0,ot=new G;for(let et=0;et<U;et++){let ht=et*E-F;for(let vt=0;vt<N;vt++){let Lt=vt*S-R;ot[g]=Lt*_,ot[x]=ht*v,ot[p]=D,l.push(ot.x,ot.y,ot.z),ot[g]=0,ot[x]=0,ot[p]=M>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(vt/w),u.push(1-et/A),Q+=1}}for(let et=0;et<A;et++)for(let ht=0;ht<w;ht++){let vt=d+ht+N*et,Lt=d+ht+N*(et+1),q=d+(ht+1)+N*(et+1),j=d+(ht+1)+N*et;c.push(vt,Lt,j),c.push(Lt,q,j),B+=6}o.addGroup(f,B,T),f+=B,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function io(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=io(i[e]);for(let s in n)t[s]=n[s]}return t}function D2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var u0={clone:io,merge:kn},k2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k2,this.fragmentShader=U2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=D2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},dl=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},or=new G,jd=new le,Jd=new le,pn=class extends dl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,jd,Jd),e.subVectors(Jd,jd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wo=-90,Xo=1,ih=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Wo,Xo,t,e);s.layers=this.layers,this.add(s);let r=new pn(Wo,Xo,t,e);r.layers=this.layers,this.add(r);let a=new pn(Wo,Xo,t,e);a.layers=this.layers,this.add(a);let o=new pn(Wo,Xo,t,e);o.layers=this.layers,this.add(o);let c=new pn(Wo,Xo,t,e);c.layers=this.layers,this.add(c);let l=new pn(Wo,Xo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ll)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pl=class extends Wn{constructor(t=[],e=eo,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sh=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Is});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Tn),new ih(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ms=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},N2={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(N2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ms;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ml=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new G,gl=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ns(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ns(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ns(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ns(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},sa=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qo,tl=new G,Yo=new G,Zo=new G,jo=new le,el=new le,Jp=new me,Bc=new G,nl=new G,zc=new G,Qd=new le,Pu=new le,$d=new le,xl=class extends _n{constructor(t=new sa){if(super(),this.isSprite=!0,this.type="Sprite",qo===void 0){qo=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rh(e,5);qo.setIndex([0,1,2,0,2,3]),qo.setAttribute("position",new gl(n,3,0,!1)),qo.setAttribute("uv",new gl(n,2,3,!1))}this.geometry=qo,this.material=t,this.center=new le(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yo.setFromMatrixScale(this.matrixWorld),Jp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yo.multiplyScalar(-Zo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Vc(Bc.set(-.5,-.5,0),Zo,a,Yo,s,r),Vc(nl.set(.5,-.5,0),Zo,a,Yo,s,r),Vc(zc.set(.5,.5,0),Zo,a,Yo,s,r),Qd.set(0,0),Pu.set(1,0),$d.set(1,1);let o=t.ray.intersectTriangle(Bc,nl,zc,!1,tl);if(o===null&&(Vc(nl.set(-.5,.5,0),Zo,a,Yo,s,r),Pu.set(0,1),o=t.ray.intersectTriangle(Bc,zc,nl,!1,tl),o===null))return;let c=t.ray.origin.distanceTo(tl);c<t.near||c>t.far||e.push({distance:c,point:tl.clone(),uv:bs.getInterpolation(tl,Bc,nl,zc,Qd,Pu,$d,new le),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Vc(i,t,e,n,s,r){jo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(el.x=r*jo.x-s*jo.y,el.y=s*jo.x+r*jo.y):el.copy(jo),i.copy(t),i.x+=el.x,i.y+=el.y,i.applyMatrix4(Jp)}var ss=class extends Wn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ti,h=ti,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yl=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jo=new me,Kd=new me,Hc=[],tp=new ei,F2=new me,il=new ge,sl=new Fi,_l=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jo),tp.copy(t.boundingBox).applyMatrix4(Jo),this.boundingBox.union(tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jo),sl.copy(t.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(sl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(il.geometry=this.geometry,il.material=this.material,il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(n),t.ray.intersectsSphere(sl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jo),Kd.multiplyMatrices(n,Jo),il.matrixWorld=Kd,il.raycast(t,Hc);for(let a=0,o=Hc.length;a<o;a++){let c=Hc[a];c.instanceId=r,c.object=this,e.push(c)}Hc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,fa,Gi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lu=new G,O2=new G,B2=new he,Kn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lu.subVectors(n,e).cross(O2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Lu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||B2.getNormalMatrix(t),s=this.coplanarPoint(Lu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qr=new Fi,z2=new le(.5,.5),Gc=new G,ra=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],x=r[10],p=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-a,f-h,p-m,b-_).normalize(),s[1].setComponents(l+a,f+h,p+m,b+_).normalize(),s[2].setComponents(l+o,f+u,p+g,b+v).normalize(),s[3].setComponents(l-o,f-u,p-g,b-v).normalize(),n)s[4].setComponents(c,d,x,y).normalize(),s[5].setComponents(l-c,f-d,p-x,b-y).normalize();else if(s[4].setComponents(l-c,f-d,p-x,b-y).normalize(),e===Ni)s[5].setComponents(l+c,f+d,p+x,b+y).normalize();else if(e===ll)s[5].setComponents(c,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(t){qr.center.set(0,0,0);let e=z2.distanceTo(t.center);return qr.radius=.7071067811865476+e,qr.applyMatrix4(t.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gc.x=s.normal.x>0?t.max.x:t.min.x,Gc.y=s.normal.y>0?t.max.y:t.min.y,Gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qr=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ep=new me,Bu=new ea,Wc=new Fi,Xc=new G,ur=class extends _n{constructor(t=new Me,e=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,t.ray.intersectsSphere(Wc)===!1)return;ep.copy(s).invert(),Bu.copy(t.ray).applyMatrix4(ep);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,g=f;m<g;m++){let x=l.getX(m);Xc.fromBufferAttribute(u,x),np(Xc,x,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,g=f;m<g;m++)Xc.fromBufferAttribute(u,m),np(Xc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function np(i,t,e,n,s,r,a){let o=Bu.distanceSqToPoint(i);if(o<e){let c=new G;Bu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var An=class extends Wn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vl=class extends Wn{constructor(t,e,n=mr,s,r,a,o=ti,c=ti,l,h=$o,u=1){if(h!==$o&&h!==ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bl=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var $r=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new G,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ml=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],x=n/2,p=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function _(){let y=new G,b=new G,M=0,w=(e-t)/n;for(let A=0;A<=r;A++){let T=[],S=A/r,E=S*(e-t)+t;for(let R=0;R<=s;R++){let F=R/s,D=F*c+o,N=Math.sin(D),U=Math.cos(D);b.x=E*N,b.y=-S*n+x,b.z=E*U,u.push(b.x,b.y,b.z),y.set(N,w,U).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-S),T.push(m++)}g.push(T)}for(let A=0;A<s;A++)for(let T=0;T<r;T++){let S=g[T][A],E=g[T+1][A],R=g[T+1][A+1],F=g[T][A+1];(t>0||T!==0)&&(h.push(S,E,F),M+=3),(e>0||T!==r-1)&&(h.push(E,R,F),M+=3)}l.addGroup(p,M,0),p+=M}function v(y){let b=m,M=new le,w=new G,A=0,T=y===!0?t:e,S=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),m++;let E=m;for(let R=0;R<=s;R++){let D=R/s*c+o,N=Math.cos(D),U=Math.sin(D);w.x=T*U,w.y=x*S,w.z=T*N,u.push(w.x,w.y,w.z),d.push(0,S,0),M.x=N*.5+.5,M.y=U*.5*S+.5,f.push(M.x,M.y),m++}for(let R=0;R<s;R++){let F=b+R,D=E+R;y===!0?h.push(D,D+1,F):h.push(D+1,D,F),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oh=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new G,y=new G,b=new G;for(let M=0;M<e.length;M+=3)f(e[M+0],v),f(e[M+1],y),f(e[M+2],b),c(v,y,b,_)}function c(_,v,y,b){let M=b+1,w=[];for(let A=0;A<=M;A++){w[A]=[];let T=_.clone().lerp(y,A/M),S=v.clone().lerp(y,A/M),E=M-A;for(let R=0;R<=E;R++)R===0&&A===M?w[A][R]=T:w[A][R]=T.clone().lerp(S,R/E)}for(let A=0;A<M;A++)for(let T=0;T<2*(M-A)-1;T++){let S=Math.floor(T/2);T%2===0?(d(w[A][S+1]),d(w[A+1][S]),d(w[A][S])):(d(w[A][S+1]),d(w[A+1][S+1]),d(w[A+1][S]))}}function l(_){let v=new G;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new G;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=x(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;a.push(y,1-b)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],y=a[_+2],b=a[_+4],M=Math.max(v,y,b),w=Math.min(v,y,b);M>.9&&w<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new G,v=new G,y=new G,b=new G,M=new le,w=new le,A=new le;for(let T=0,S=0;T<r.length;T+=9,S+=6){_.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),M.set(a[S+0],a[S+1]),w.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),b.copy(_).add(v).add(y).divideScalar(3);let E=x(b);g(M,S+0,_,E),g(w,S+2,v,E),g(A,S+4,y,E)}}function g(_,v,y,b){b<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=b/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var fr=class i extends oh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var cn=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let _=p*d-a;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-_,0),g.push(0,0,1),x.push(v/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let v=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),M=_+1+l*p;f.push(v,y,M),f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zi=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new G,m=new le;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let p=r+x/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<s;g++){let x=g*(n+1);for(let p=0;p<n;p++){let _=p+x,v=_,y=_+n+1,b=_+n+2,M=_+1;o.push(v,y,M),o.push(y,b,M)}}this.setIndex(o),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Kr=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new G,d=new G,f=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+M*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(M+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],b=h[p+1][_],M=h[p+1][_+1];(p!==0||a>0)&&f.push(v,y,M),(p!==n-1||c<Math.PI)&&f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sl=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new G,u=new G,d=new G;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let g=m/s*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;a.push(g,x,_),a.push(x,p,_)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wl=class extends Bi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Vt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ni=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oa=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ah=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function V2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var to=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends to{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nu:r=t,o=2*e-n;break;case Fu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nu:a=t,c=2*n-e;break;case Fu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,v=(-1-f)*x+(1.5+f)*g+.5*m,y=f*x-f*g;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+_*a[l+b]+v*a[c+b]+y*a[u+b];return r}},ch=class extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},hh=class extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qc(e,this.TimeBufferType),this.values=qc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qc(t.times,Array),values:qc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ol:e=this.InterpolantFactoryMethodDiscrete;break;case Qc:e=this.InterpolantFactoryMethodLinear;break;case Yc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ol;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&V2(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Qc;var dr=class extends ui{constructor(t,e,n){super(t,e,n)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=ol;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};uh.prototype.ValueTypeName="color";var fh=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};fh.prototype.ValueTypeName="number";var dh=class extends to{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)As.slerpFlat(r,0,a,l-o,a,l,c);return r}},Tl=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new dh(this.times,this.values,this.getValueSize(),t)}};Tl.prototype.ValueTypeName="quaternion";Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends ui{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=ol;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};ph.prototype.ValueTypeName="vector";var mh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qp=new mh,gh=class{constructor(t){this.manager=t!==void 0?t:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Cs=class extends aa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Du=new me,ip=new G,sp=new G,xh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),Du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rp=new me,rl=new G,ku=new G,zu=class extends xh{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rl.setFromMatrixPosition(t.matrixWorld),n.position.copy(rl),ku.copy(n.position),ku.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ku),n.updateMatrixWorld(),s.makeTranslation(-rl.x,-rl.y,-rl.z),rp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rp,n.coordinateSystem,n.reversedDepth)}},la=class extends aa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rs=class extends dl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vu=class extends xh{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Vu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var yh=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var hf="\\[\\]\\.:\\/",H2=new RegExp("["+hf+"]","g"),uf="[^"+hf+"]",G2="[^"+hf.replace("\\.","")+"]",W2=/((?:WC+[\/:])*)/.source.replace("WC",uf),X2=/(WCOD+)?/.source.replace("WCOD",G2),q2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uf),Y2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uf),Z2=new RegExp("^"+W2+X2+q2+Y2+"$"),j2=["material","materials","bones","map"],Hu=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H2,"")}static parseTrackName(t){let e=Z2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);j2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Hu;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t4=new Float32Array(1);var op=new me,Al=class{constructor(t,e,n=0,s=1/0){this.ray=new ea(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return op.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(op),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(ap),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gu(t[s],this,n,e);return n.sort(ap),n}};function ap(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Gu(r[a],t,e,!0)}}function ff(i,t,e,n){let s=J2(n);switch(e){case ef:return i*t;case fa:return i*t/s.components*s.byteLength;case Dh:return i*t/s.components*s.byteLength;case sf:return i*t*2/s.components*s.byteLength;case kh:return i*t*2/s.components*s.byteLength;case nf:return i*t*3/s.components*s.byteLength;case Ai:return i*t*4/s.components*s.byteLength;case Uh:return i*t*4/s.components*s.byteLength;case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fh:case Bh:return Math.max(i,16)*Math.max(t,8)/4;case Nh:case Oh:return Math.max(i,8)*Math.max(t,8)/2;case zh:case Vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $h:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case t0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case e0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case n0:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case i0:case s0:case r0:return Math.ceil(i/4)*Math.ceil(t/4)*16;case o0:case a0:return Math.ceil(i/4)*Math.ceil(t/4)*8;case l0:case c0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J2(i){switch(i){case Hi:case Qu:return{byteLength:1,components:1};case ca:case $u:case gr:return{byteLength:2,components:1};case Ph:case Lh:return{byteLength:2,components:4};case mr:case Ih:case Gi:return{byteLength:4,components:1};case Ku:case tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bm(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $2(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var K2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fx=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,Sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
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
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,$x=`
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,by=`#ifdef USE_NORMALMAP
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
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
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
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s3=`#include <common>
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
}`,r3=`#if DEPTH_PACKING == 3200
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
}`,o3=`#define DISTANCE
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
}`,a3=`#define DISTANCE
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
}`,l3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h3=`uniform float scale;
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
}`,u3=`uniform vec3 diffuse;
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
}`,f3=`#include <common>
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
}`,d3=`uniform vec3 diffuse;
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
}`,p3=`#define LAMBERT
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
}`,m3=`#define LAMBERT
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
}`,g3=`#define MATCAP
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
}`,x3=`#define MATCAP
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
}`,y3=`#define NORMAL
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
}`,_3=`#define NORMAL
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
}`,v3=`#define PHONG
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
}`,b3=`#define PHONG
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
}`,M3=`#define STANDARD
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
}`,S3=`#define STANDARD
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
}`,w3=`#define TOON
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
}`,T3=`#define TOON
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
}`,A3=`uniform float size;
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
}`,E3=`uniform vec3 diffuse;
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
}`,C3=`#include <common>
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
}`,R3=`uniform vec3 color;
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
}`,I3=`uniform float rotation;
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
}`,P3=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:K2,alphahash_pars_fragment:tx,alphamap_fragment:ex,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:sx,aomap_fragment:rx,aomap_pars_fragment:ox,batching_pars_vertex:ax,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:hx,bsdfs:ux,iridescence_fragment:fx,bumpmap_pars_fragment:dx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:xx,color_fragment:yx,color_pars_fragment:_x,color_pars_vertex:vx,color_vertex:bx,common:Mx,cube_uv_reflection_fragment:Sx,defaultnormal_vertex:wx,displacementmap_pars_vertex:Tx,displacementmap_vertex:Ax,emissivemap_fragment:Ex,emissivemap_pars_fragment:Cx,colorspace_fragment:Rx,colorspace_pars_fragment:Ix,envmap_fragment:Px,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:kx,envmap_physical_pars_fragment:Xx,envmap_vertex:Ux,fog_vertex:Nx,fog_pars_vertex:Fx,fog_fragment:Ox,fog_pars_fragment:Bx,gradientmap_pars_fragment:zx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Wx,lights_toon_fragment:qx,lights_toon_pars_fragment:Yx,lights_phong_fragment:Zx,lights_phong_pars_fragment:jx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:$x,lights_fragment_maps:Kx,lights_fragment_end:ty,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:sy,map_fragment:ry,map_pars_fragment:oy,map_particle_fragment:ay,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:hy,morphinstance_vertex:uy,morphcolor_vertex:fy,morphnormal_vertex:dy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:xy,normal_pars_fragment:yy,normal_pars_vertex:_y,normal_vertex:vy,normalmap_pars_fragment:by,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ty,opaque_fragment:Ay,packing:Ey,premultiplied_alpha_fragment:Cy,project_vertex:Ry,dithering_fragment:Iy,dithering_pars_fragment:Py,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:ky,shadowmap_pars_vertex:Uy,shadowmap_vertex:Ny,shadowmask_pars_fragment:Fy,skinbase_vertex:Oy,skinning_pars_vertex:By,skinning_vertex:zy,skinnormal_vertex:Vy,specularmap_fragment:Hy,specularmap_pars_fragment:Gy,tonemapping_fragment:Wy,tonemapping_pars_fragment:Xy,transmission_fragment:qy,transmission_pars_fragment:Yy,uv_pars_fragment:Zy,uv_pars_vertex:jy,uv_vertex:Jy,worldpos_vertex:Qy,background_vert:$y,background_frag:Ky,backgroundCube_vert:t3,backgroundCube_frag:e3,cube_vert:n3,cube_frag:i3,depth_vert:s3,depth_frag:r3,distanceRGBA_vert:o3,distanceRGBA_frag:a3,equirect_vert:l3,equirect_frag:c3,linedashed_vert:h3,linedashed_frag:u3,meshbasic_vert:f3,meshbasic_frag:d3,meshlambert_vert:p3,meshlambert_frag:m3,meshmatcap_vert:g3,meshmatcap_frag:x3,meshnormal_vert:y3,meshnormal_frag:_3,meshphong_vert:v3,meshphong_frag:b3,meshphysical_vert:M3,meshphysical_frag:S3,meshtoon_vert:w3,meshtoon_frag:T3,points_vert:A3,points_frag:E3,shadow_vert:C3,shadow_frag:R3,sprite_vert:I3,sprite_frag:P3},Nt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},os={basic:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:kn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:kn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:kn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:kn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:kn([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:kn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:kn([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:kn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:kn([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:kn([Nt.common,Nt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:kn([Nt.lights,Nt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};os.physical={uniforms:kn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var f0={r:0,b:0,g:0},so=new Oi,L3=new me;function D3(i,t,e,n,s,r,a){let o=new Vt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,b=m(v);b===null?p(o,c):b&&b.isColor&&(p(b,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===Cl)?(h===void 0&&(h=new ge(new hr(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:io(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),so.copy(y.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L3.makeRotationFromEuler(so)),h.material.toneMapped=ve.getTransfer(b.colorSpace)!==Le,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ge(new cn(2,2),new vn({name:"BackgroundMaterial",uniforms:io(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ve.getTransfer(b.colorSpace)!==Le,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(f0,cf(i)),n.buffers.color.setClear(f0.r,f0.g,f0.b,y,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:g,addToRenderList:x,dispose:_}}function k3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,E,R,F,D){let N=!1,U=u(F,R,E);r!==U&&(r=U,l(r.object)),N=f(S,F,R,D),N&&m(S,F,R,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(S,E,R,F),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,E,R){let F=R.wireframe===!0,D=n[S.id];D===void 0&&(D={},n[S.id]=D);let N=D[E.id];N===void 0&&(N={},D[E.id]=N);let U=N[F];return U===void 0&&(U=d(c()),N[F]=U),U}function d(S){let E=[],R=[],F=[];for(let D=0;D<e;D++)E[D]=0,R[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:F,object:S,attributes:{},index:null}}function f(S,E,R,F){let D=r.attributes,N=E.attributes,U=0,Q=R.getAttributes();for(let B in Q)if(Q[B].location>=0){let et=D[B],ht=N[B];if(ht===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor)),et===void 0||et.attribute!==ht||ht&&et.data!==ht.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function m(S,E,R,F){let D={},N=E.attributes,U=0,Q=R.getAttributes();for(let B in Q)if(Q[B].location>=0){let et=N[B];et===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));let ht={};ht.attribute=et,et&&et.data&&(ht.data=et.data),D[B]=ht,U++}r.attributes=D,r.attributesNum=U,r.index=F}function g(){let S=r.newAttributes;for(let E=0,R=S.length;E<R;E++)S[E]=0}function x(S){p(S,0)}function p(S,E){let R=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;R[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),D[S]!==E&&(i.vertexAttribDivisor(S,E),D[S]=E)}function _(){let S=r.newAttributes,E=r.enabledAttributes;for(let R=0,F=E.length;R<F;R++)E[R]!==S[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function v(S,E,R,F,D,N,U){U===!0?i.vertexAttribIPointer(S,E,R,D,N):i.vertexAttribPointer(S,E,R,F,D,N)}function y(S,E,R,F){g();let D=F.attributes,N=R.getAttributes(),U=E.defaultAttributeValues;for(let Q in N){let B=N[Q];if(B.location>=0){let ot=D[Q];if(ot===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor)),ot!==void 0){let et=ot.normalized,ht=ot.itemSize,vt=t.get(ot);if(vt===void 0)continue;let Lt=vt.buffer,q=vt.type,j=vt.bytesPerElement,z=q===i.INT||q===i.UNSIGNED_INT||ot.gpuType===Ih;if(ot.isInterleavedBufferAttribute){let O=ot.data,rt=O.stride,pt=ot.offset;if(O.isInstancedInterleavedBuffer){for(let ut=0;ut<B.locationSize;ut++)p(B.location+ut,O.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ut=0;ut<B.locationSize;ut++)x(B.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let ut=0;ut<B.locationSize;ut++)v(B.location+ut,ht/B.locationSize,q,et,rt*j,(pt+ht/B.locationSize*ut)*j,z)}else{if(ot.isInstancedBufferAttribute){for(let O=0;O<B.locationSize;O++)p(B.location+O,ot.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let O=0;O<B.locationSize;O++)x(B.location+O);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let O=0;O<B.locationSize;O++)v(B.location+O,ht/B.locationSize,q,et,ht*j,ht/B.locationSize*O*j,z)}}else if(U!==void 0){let et=U[Q];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(B.location,et);break;case 3:i.vertexAttrib3fv(B.location,et);break;case 4:i.vertexAttrib4fv(B.location,et);break;default:i.vertexAttrib1fv(B.location,et)}}}}_()}function b(){A();for(let S in n){let E=n[S];for(let R in E){let F=E[R];for(let D in F)h(F[D].object),delete F[D];delete E[R]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let E=n[S.id];for(let R in E){let F=E[R];for(let D in F)h(F[D].object),delete F[D];delete E[R]}delete n[S.id]}function w(S){for(let E in n){let R=n[E];if(R[S.id]===void 0)continue;let F=R[S.id];for(let D in F)h(F[D].object),delete F[D];delete R[S.id]}}function A(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function U3(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function N3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Ai&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Hi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Gi&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function F3(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Kn,o=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let b=0;b!==v;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=f+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,y=f;v!==g;++v,y+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(x,y),x[y+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function O3(i){let t=new WeakMap;function e(a,o){return o===Eh?a.mapping=eo:o===Ch&&(a.mapping=no),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Eh||o===Ch)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new sh(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pa=4,$p=[.125,.215,.35,.446,.526,.582],ao=20,df=new Rs,Kp=new Vt,pf=null,mf=0,gf=0,xf=!1,oo=(1+Math.sqrt(5))/2,da=1/oo,tm=[new G(-oo,da,0),new G(oo,da,0),new G(-da,0,oo),new G(da,0,oo),new G(0,oo,-da),new G(0,oo,da),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],B3=new G,m0=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=B3}=r;pf=this._renderer.getRenderTarget(),mf=this._renderer.getActiveCubeFace(),gf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pf,mf,gf),this._renderer.xr.enabled=xf,t.scissorTest=!1,d0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===eo||t.mapping===no?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pf=this._renderer.getRenderTarget(),mf=this._renderer.getActiveCubeFace(),gf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:gr,format:Ai,colorSpace:Jr,depthBuffer:!1},s=em(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=em(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z3(r)),this._blurMaterial=V3(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,df)}_sceneToCubeUV(t,e,n,s,r){let c=new pn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Kp),u.toneMapping=Ps,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new De({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),x=new ge(new hr,g),p=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,p=!0):(g.color.copy(Kp),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;d0(s,y*b,v>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===eo||t.mapping===no;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=im()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;d0(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,df)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tm[(s-r-1)%tm.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ao-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):ao;x>ao&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ao}`);let p=[],_=0;for(let w=0;w<ao;++w){let A=w/g,T=Math.exp(-A*A/2);p.push(T),w===0?_+=T:w<x&&(_+=2*T)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let y=this._sizeLods[s],b=3*y*(s>v-pa?s-v+pa:0),M=4*(this._cubeSize-y);d0(e,b,M,3*y,2*y),c.setRenderTarget(e),c.render(u,df)}};function z3(i){let t=[],e=[],n=[],s=i,r=i-pa+1+$p.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-pa?c=$p[a-i+pa-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*f),v=new Float32Array(x*m*f),y=new Float32Array(p*m*f);for(let M=0;M<f;M++){let w=M%3*2/3-1,A=M>2?0:-1,T=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];_.set(T,g*m*M),v.set(d,x*m*M);let S=[M,M,M,M,M,M];y.set(S,p*m*M)}let b=new Me;b.setAttribute("position",new Qe(_,g)),b.setAttribute("uv",new Qe(v,x)),b.setAttribute("faceIndex",new Qe(y,p)),t.push(b),s>pa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function em(i,t,e){let n=new wi(i,t,e);return n.texture.mapping=Cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function d0(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function V3(i,t,e){let n=new Float32Array(ao),s=new G(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ao,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function nm(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function im(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Ef(){return`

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
	`}function H3(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Eh||c===Ch,h=c===eo||c===no;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new m0(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new m0(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function G3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ko("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function W3(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],M=_[v+1],w=_[v+2];d.push(b,M,M,w,w,b)}}else if(m!==void 0){let _=m.array;g=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,M=v+1,w=v+2;d.push(b,M,M,w,w,b)}}else return;let x=new(lf(d)?fl:ul)(d,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function X3(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,n,1)}function u(d,f,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*g[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function q3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y3(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let y=o.attributes.position.count*v,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*u),w=new hl(M,y,b,u);w.type=Gi,w.needsUpdate=!0;let A=v*4;for(let S=0;S<u;S++){let E=x[S],R=p[S],F=_[S],D=y*b*4*S;for(let N=0;N<E.count;N++){let U=N*A;f===!0&&(s.fromBufferAttribute(E,N),M[D+U+0]=s.x,M[D+U+1]=s.y,M[D+U+2]=s.z,M[D+U+3]=0),m===!0&&(s.fromBufferAttribute(R,N),M[D+U+4]=s.x,M[D+U+5]=s.y,M[D+U+6]=s.z,M[D+U+7]=0),g===!0&&(s.fromBufferAttribute(F,N),M[D+U+8]=s.x,M[D+U+9]=s.y,M[D+U+10]=s.z,M[D+U+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new le(y,b)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Z3(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Mm=new Wn,sm=new vl(1,1),Sm=new hl,wm=new nh,Tm=new pl,rm=[],om=[],am=new Float32Array(16),lm=new Float32Array(9),cm=new Float32Array(4);function xa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rm[s];if(r===void 0&&(r=new Float32Array(s),rm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function g0(i,t){let e=om[t];e===void 0&&(e=new Int32Array(t),om[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function Q3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function $3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function K3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;cm.set(n),i.uniformMatrix2fv(this.addr,!1,cm),gn(e,n)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;lm.set(n),i.uniformMatrix3fv(this.addr,!1,lm),gn(e,n)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;am.set(n),i.uniformMatrix4fv(this.addr,!1,am),gn(e,n)}}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sm.compareFunction=of,r=sm):r=Mm,e.setTexture2D(t||r,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wm,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Tm,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sm,s)}function p_(i){switch(i){case 5126:return j3;case 35664:return J3;case 35665:return Q3;case 35666:return $3;case 35674:return K3;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}function m_(i,t){i.uniform1fv(this.addr,t)}function g_(i,t){let e=xa(t,this.size,2);i.uniform2fv(this.addr,e)}function x_(i,t){let e=xa(t,this.size,3);i.uniform3fv(this.addr,e)}function y_(i,t){let e=xa(t,this.size,4);i.uniform4fv(this.addr,e)}function __(i,t){let e=xa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v_(i,t){let e=xa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b_(i,t){let e=xa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M_(i,t){i.uniform1iv(this.addr,t)}function S_(i,t){i.uniform2iv(this.addr,t)}function w_(i,t){i.uniform3iv(this.addr,t)}function T_(i,t){i.uniform4iv(this.addr,t)}function A_(i,t){i.uniform1uiv(this.addr,t)}function E_(i,t){i.uniform2uiv(this.addr,t)}function C_(i,t){i.uniform3uiv(this.addr,t)}function R_(i,t){i.uniform4uiv(this.addr,t)}function I_(i,t,e){let n=this.cache,s=t.length,r=g0(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Mm,r[a])}function P_(i,t,e){let n=this.cache,s=t.length,r=g0(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wm,r[a])}function L_(i,t,e){let n=this.cache,s=t.length,r=g0(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Tm,r[a])}function D_(i,t,e){let n=this.cache,s=t.length,r=g0(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sm,r[a])}function k_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return y_;case 35674:return __;case 35675:return v_;case 35676:return b_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return E_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}var _f=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p_(e.type)}},vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k_(e.type)}},bf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yf=/(\w+)(\])?(\[|\.)?/g;function hm(i,t){i.seq.push(t),i.map[t.id]=t}function U_(i,t,e){let n=i.name,s=n.length;for(yf.lastIndex=0;;){let r=yf.exec(n),a=yf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hm(e,l===void 0?new _f(o,i,t):new vf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new bf(o),hm(e,u)),e=u}}}var ma=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);U_(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function um(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N_=37297,F_=0;function O_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fm=new he;function B_(i){ve._getMatrix(fm,ve.workingColorSpace,i);let t=`mat3( ${fm.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case al:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(t),o)}else return r}function z_(i,t){let e=B_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V_(i,t){let e;switch(t){case Ip:e="Linear";break;case Pp:e="Reinhard";break;case Lp:e="Cineon";break;case Dp:e="ACESFilmic";break;case Up:e="AgX";break;case Np:e="Neutral";break;case kp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var p0=new G;function H_(){ve.getLuminanceCoefficients(p0);let i=p0.x.toFixed(4),t=p0.y.toFixed(4),e=p0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function W_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ul(i){return i!==""}function pm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(i){return i.replace(q_,Z_)}var Y_=new Map;function Z_(i,t){let e=pe[t];if(e===void 0){let n=Y_.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mf(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gm(i){return i.replace(j_,J_)}function J_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Q_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===rs&&(t="SHADOWMAP_TYPE_VSM"),t}function $_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case eo:case no:t="ENVMAP_TYPE_CUBE";break;case Cl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===no&&(t="ENVMAP_MODE_REFRACTION"),t}function tv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zu:t="ENVMAP_BLENDING_MULTIPLY";break;case Cp:t="ENVMAP_BLENDING_MIX";break;case Rp:t="ENVMAP_BLENDING_ADD";break}return t}function ev(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function nv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Q_(e),l=$_(e),h=K_(e),u=tv(e),d=ev(e),f=G_(e),m=W_(r),g=s.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ul).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ul).join(`
`),p.length>0&&(p+=`
`)):(x=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),p=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ps?"#define TONE_MAPPING":"",e.toneMapping!==Ps?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ps?V_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,z_("linearToOutputTexel",e.outputColorSpace),H_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ul).join(`
`)),a=Mf(a),a=pm(a,e),a=mm(a,e),o=Mf(o),o=pm(o,e),o=mm(o,e),a=gm(a),o=gm(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+x+a,y=_+p+o,b=um(s,s.VERTEX_SHADER,v),M=um(s,s.FRAGMENT_SHADER,y);s.attachShader(g,b),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(M)||"",N=R.trim(),U=F.trim(),Q=D.trim(),B=!0,ot=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,M);else{let et=dm(s,b,"vertex"),ht=dm(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+et+`
`+ht)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||Q==="")&&(ot=!1);ot&&(E.diagnostics={runnable:B,programLog:N,vertexShader:{log:U,prefix:x},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(b),s.deleteShader(M),A=new ma(s,g),T=X_(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,N_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=M,this}var iv=0,Sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wf(t),e.set(t,n)),n}},wf=class{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}};function sv(i,t,e,n,s,r,a){let o=new na,c=new Sf,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return l.add(T),T===0?"uv":`uv${T}`}function x(T,S,E,R,F){let D=R.fog,N=F.geometry,U=T.isMeshStandardMaterial?R.environment:null,Q=(T.isMeshStandardMaterial?e:t).get(T.envMap||U),B=Q&&Q.mapping===Cl?Q.image.height:null,ot=m[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ht=et!==void 0?et.length:0,vt=0;N.morphAttributes.position!==void 0&&(vt=1),N.morphAttributes.normal!==void 0&&(vt=2),N.morphAttributes.color!==void 0&&(vt=3);let Lt,q,j,z;if(ot){let Ee=os[ot];Lt=Ee.vertexShader,q=Ee.fragmentShader}else Lt=T.vertexShader,q=T.fragmentShader,c.update(T),j=c.getVertexShaderID(T),z=c.getFragmentShaderID(T);let O=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),pt=F.isInstancedMesh===!0,ut=F.isBatchedMesh===!0,Ut=!!T.map,tt=!!T.matcap,L=!!Q,_t=!!T.aoMap,gt=!!T.lightMap,mt=!!T.bumpMap,Rt=!!T.normalMap,re=!!T.displacementMap,K=!!T.emissiveMap,nt=!!T.metalnessMap,It=!!T.roughnessMap,Dt=T.anisotropy>0,P=T.clearcoat>0,C=T.dispersion>0,Y=T.iridescence>0,st=T.sheen>0,xt=T.transmission>0,ct=Dt&&!!T.anisotropyMap,Gt=P&&!!T.clearcoatMap,Et=P&&!!T.clearcoatNormalMap,qt=P&&!!T.clearcoatRoughnessMap,Yt=Y&&!!T.iridescenceMap,St=Y&&!!T.iridescenceThicknessMap,Mt=st&&!!T.sheenColorMap,Kt=st&&!!T.sheenRoughnessMap,$t=!!T.specularMap,Ft=!!T.specularColorMap,de=!!T.specularIntensityMap,W=xt&&!!T.transmissionMap,Ct=xt&&!!T.thicknessMap,kt=!!T.gradientMap,Wt=!!T.alphaMap,Tt=T.alphaTest>0,yt=!!T.alphaHash,jt=!!T.extensions,fe=Ps;T.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ge={shaderID:ot,shaderType:T.type,shaderName:T.name,vertexShader:Lt,fragmentShader:q,defines:T.defines,customVertexShaderID:j,customFragmentShaderID:z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ut,batchingColor:ut&&F._colorsTexture!==null,instancing:pt,instancingColor:pt&&F.instanceColor!==null,instancingMorph:pt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Jr,alphaToCoverage:!!T.alphaToCoverage,map:Ut,matcap:tt,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:B,aoMap:_t,lightMap:gt,bumpMap:mt,normalMap:Rt,displacementMap:d&&re,emissiveMap:K,normalMapObjectSpace:Rt&&T.normalMapType===Bp,normalMapTangentSpace:Rt&&T.normalMapType===rf,metalnessMap:nt,roughnessMap:It,anisotropy:Dt,anisotropyMap:ct,clearcoat:P,clearcoatMap:Gt,clearcoatNormalMap:Et,clearcoatRoughnessMap:qt,dispersion:C,iridescence:Y,iridescenceMap:Yt,iridescenceThicknessMap:St,sheen:st,sheenColorMap:Mt,sheenRoughnessMap:Kt,specularMap:$t,specularColorMap:Ft,specularIntensityMap:de,transmission:xt,transmissionMap:W,thicknessMap:Ct,gradientMap:kt,opaque:T.transparent===!1&&T.blending===Zr&&T.alphaToCoverage===!1,alphaMap:Wt,alphaTest:Tt,alphaHash:yt,combine:T.combine,mapUv:Ut&&g(T.map.channel),aoMapUv:_t&&g(T.aoMap.channel),lightMapUv:gt&&g(T.lightMap.channel),bumpMapUv:mt&&g(T.bumpMap.channel),normalMapUv:Rt&&g(T.normalMap.channel),displacementMapUv:re&&g(T.displacementMap.channel),emissiveMapUv:K&&g(T.emissiveMap.channel),metalnessMapUv:nt&&g(T.metalnessMap.channel),roughnessMapUv:It&&g(T.roughnessMap.channel),anisotropyMapUv:ct&&g(T.anisotropyMap.channel),clearcoatMapUv:Gt&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:Et&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:St&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&g(T.sheenRoughnessMap.channel),specularMapUv:$t&&g(T.specularMap.channel),specularColorMapUv:Ft&&g(T.specularColorMap.channel),specularIntensityMapUv:de&&g(T.specularIntensityMap.channel),transmissionMapUv:W&&g(T.transmissionMap.channel),thicknessMapUv:Ct&&g(T.thicknessMap.channel),alphaMapUv:Wt&&g(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Rt||Dt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Ut||Wt),fog:!!D,useFog:T.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ut&&T.map.isVideoTexture===!0&&ve.getTransfer(T.map.colorSpace)===Le,decodeVideoTextureEmissive:K&&T.emissiveMap.isVideoTexture===!0&&ve.getTransfer(T.emissiveMap.colorSpace)===Le,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ce,flipSided:T.side===En,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:jt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&T.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let E in T.defines)S.push(E),S.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(_(S,T),v(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function _(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let S=m[T.type],E;if(S){let R=os[S];E=u0.clone(R.uniforms)}else E=T.uniforms;return E}function b(T,S){let E;for(let R=0,F=h.length;R<F;R++){let D=h[R];if(D.cacheKey===S){E=D,++E.usedTimes;break}}return E===void 0&&(E=new nv(i,S,T,r),h.push(E)),E}function M(T){if(--T.usedTimes===0){let S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function w(T){c.remove(T)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:A}}function rv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ym(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _m(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function o(u,d,f,m,g,x){let p=a(u,d,f,m,g,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,g,x){let p=a(u,d,f,m,g,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||ov),n.length>1&&n.sort(d||ym),s.length>1&&s.sort(d||ym)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function av(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _m,i.set(n,[a])):s>=r.length?(a=new _m,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hv=0;function uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){let t=new lv,e=cv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new me,a=new me;function o(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,m=0,g=0,x=0,p=0,_=0,v=0,y=0,b=0,M=0,w=0;l.sort(uv);for(let T=0,S=l.length;T<S;T++){let E=l[T],R=E.color,F=E.intensity,D=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*F,u+=R.g*F,d+=R.b*F;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],F);w++}else if(E.isDirectionalLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Q=E.shadow,B=e.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=E.shadow.matrix,_++}n.directional[f]=U,f++}else if(E.isSpotLight){let U=t.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(R).multiplyScalar(F),U.distance=D,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[g]=U;let Q=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,Q.updateMatrices(E),E.castShadow&&M++),n.spotLightMatrix[g]=Q.matrix,E.castShadow){let B=e.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=N,y++}g++}else if(E.isRectAreaLight){let U=t.get(E);U.color.copy(R).multiplyScalar(F),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[x]=U,x++}else if(E.isPointLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let Q=E.shadow,B=e.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=E.shadow.matrix,v++}n.point[m]=U,m++}else if(E.isHemisphereLight){let U=t.get(E);U.skyColor.copy(E.color).multiplyScalar(F),U.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[p]=U,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,A.directionalLength=f,A.pointLength=m,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=w,n.version=hv++)}function c(l,h){let u=0,d=0,f=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:n}}function vm(i){let t=new fv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function dv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vm(i),t.set(s,[o])):r>=a.length?(o=new vm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(i,t,e){let n=new ra,s=new le,r=new le,a=new _e,o=new oa({depthPacking:h0}),c=new ah,l={},h=e.maxTextureSize,u={[ws]:En,[En]:ws,[Ce]:Ce},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ge(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let p=this.type;this.render=function(M,w,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Is),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let F=p!==rs&&this.type===rs,D=p===rs&&this.type!==rs;for(let N=0,U=M.length;N<U;N++){let Q=M[N],B=Q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ot=B.getFrameExtents();if(s.multiply(ot),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,B.mapSize.y=r.y)),B.map===null||F===!0||D===!0){let ht=this.type!==rs?{minFilter:ti,magFilter:ti}:{};B.map!==null&&B.map.dispose(),B.map=new wi(s.x,s.y,ht),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let et=B.getViewportCount();for(let ht=0;ht<et;ht++){let vt=B.getViewport(ht);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),R.viewport(a),B.updateMatrices(Q,ht),n=B.getFrustum(),y(w,A,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===rs&&_(B,A),B.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(T,S,E)};function _(M,w){let A=t.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new wi(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,A,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,A,f,g,null)}function v(M,w,A,T){let S=null,E=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)S=E;else if(S=A.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=S.uuid,F=w.uuid,D=l[R];D===void 0&&(D={},l[R]=D);let N=D[F];N===void 0&&(N=S.clone(),D[F]=N,w.addEventListener("dispose",b)),S=N}if(S.visible=w.visible,S.wireframe=w.wireframe,T===rs?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=i.properties.get(S);R.light=A}return S}function y(M,w,A,T,S){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===rs)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let F=t.update(M),D=M.material;if(Array.isArray(D)){let N=F.groups;for(let U=0,Q=N.length;U<Q;U++){let B=N[U],ot=D[B.materialIndex];if(ot&&ot.visible){let et=v(M,ot,T,S);M.onBeforeShadow(i,M,w,A,F,et,B),i.renderBufferDirect(A,null,F,et,M,B),M.onAfterShadow(i,M,w,A,F,et,B)}}}else if(D.visible){let N=v(M,D,T,S);M.onBeforeShadow(i,M,w,A,F,N,null),i.renderBufferDirect(A,null,F,N,M,null),M.onAfterShadow(i,M,w,A,F,N,null)}}let R=M.children;for(let F=0,D=R.length;F<D;F++)y(R[F],w,A,T,S)}function b(M){M.target.removeEventListener("dispose",b);for(let A in l){let T=l[A],S=M.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var xv={[vh]:bh,[Mh]:Th,[Sh]:Ah,[jr]:wh,[bh]:vh,[Th]:Mh,[Ah]:Sh,[wh]:jr};function yv(i,t){function e(){let W=!1,Ct=new _e,kt=null,Wt=new _e(0,0,0,0);return{setMask:function(Tt){kt!==Tt&&!W&&(i.colorMask(Tt,Tt,Tt,Tt),kt=Tt)},setLocked:function(Tt){W=Tt},setClear:function(Tt,yt,jt,fe,Ge){Ge===!0&&(Tt*=fe,yt*=fe,jt*=fe),Ct.set(Tt,yt,jt,fe),Wt.equals(Ct)===!1&&(i.clearColor(Tt,yt,jt,fe),Wt.copy(Ct))},reset:function(){W=!1,kt=null,Wt.set(-1,0,0,0)}}}function n(){let W=!1,Ct=!1,kt=null,Wt=null,Tt=null;return{setReversed:function(yt){if(Ct!==yt){let jt=t.get("EXT_clip_control");yt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Ct=yt;let fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return Ct},setTest:function(yt){yt?O(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(yt){kt!==yt&&!W&&(i.depthMask(yt),kt=yt)},setFunc:function(yt){if(Ct&&(yt=xv[yt]),Wt!==yt){switch(yt){case vh:i.depthFunc(i.NEVER);break;case bh:i.depthFunc(i.ALWAYS);break;case Mh:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case Sh:i.depthFunc(i.EQUAL);break;case wh:i.depthFunc(i.GEQUAL);break;case Th:i.depthFunc(i.GREATER);break;case Ah:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=yt}},setLocked:function(yt){W=yt},setClear:function(yt){Tt!==yt&&(Ct&&(yt=1-yt),i.clearDepth(yt),Tt=yt)},reset:function(){W=!1,kt=null,Wt=null,Tt=null,Ct=!1}}}function s(){let W=!1,Ct=null,kt=null,Wt=null,Tt=null,yt=null,jt=null,fe=null,Ge=null;return{setTest:function(Ee){W||(Ee?O(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Ee){Ct!==Ee&&!W&&(i.stencilMask(Ee),Ct=Ee)},setFunc:function(Ee,ms,es){(kt!==Ee||Wt!==ms||Tt!==es)&&(i.stencilFunc(Ee,ms,es),kt=Ee,Wt=ms,Tt=es)},setOp:function(Ee,ms,es){(yt!==Ee||jt!==ms||fe!==es)&&(i.stencilOp(Ee,ms,es),yt=Ee,jt=ms,fe=es)},setLocked:function(Ee){W=Ee},setClear:function(Ee){Ge!==Ee&&(i.clearStencil(Ee),Ge=Ee)},reset:function(){W=!1,Ct=null,kt=null,Wt=null,Tt=null,yt=null,jt=null,fe=null,Ge=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,b=null,M=null,w=new Vt(0,0,0),A=0,T=!1,S=null,E=null,R=null,F=null,D=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=Q>=1):B.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=Q>=2);let ot=null,et={},ht=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Lt=new _e().fromArray(ht),q=new _e().fromArray(vt);function j(W,Ct,kt,Wt){let Tt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(W,yt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<kt;jt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(Ct+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return yt}let z={};z[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(jr),mt(!1),Rt(Wu),O(i.CULL_FACE),_t(Is);function O(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function rt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function pt(W,Ct){return u[W]!==Ct?(i.bindFramebuffer(W,Ct),u[W]=Ct,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ct),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function ut(W,Ct){let kt=f,Wt=!1;if(W){kt=d.get(Ct),kt===void 0&&(kt=[],d.set(Ct,kt));let Tt=W.textures;if(kt.length!==Tt.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,jt=Tt.length;yt<jt;yt++)kt[yt]=i.COLOR_ATTACHMENT0+yt;kt.length=Tt.length,Wt=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(kt)}function Ut(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let tt={[cr]:i.FUNC_ADD,[up]:i.FUNC_SUBTRACT,[fp]:i.FUNC_REVERSE_SUBTRACT};tt[dp]=i.MIN,tt[pp]=i.MAX;let L={[mp]:i.ZERO,[gp]:i.ONE,[xp]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[jc]:i.ONE_MINUS_SRC_ALPHA,[Mp]:i.ONE_MINUS_DST_COLOR,[vp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Tp]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Ep]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(W,Ct,kt,Wt,Tt,yt,jt,fe,Ge,Ee){if(W===Is){g===!0&&(rt(i.BLEND),g=!1);return}if(g===!1&&(O(i.BLEND),g=!0),W!==hp){if(W!==x||Ee!==T){if((p!==cr||y!==cr)&&(i.blendEquation(i.FUNC_ADD),p=cr,y=cr),Ee)switch(W){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.ONE,i.ONE);break;case qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,v=null,b=null,M=null,w.set(0,0,0),A=0,x=W,T=Ee}return}Tt=Tt||Ct,yt=yt||kt,jt=jt||Wt,(Ct!==p||Tt!==y)&&(i.blendEquationSeparate(tt[Ct],tt[Tt]),p=Ct,y=Tt),(kt!==_||Wt!==v||yt!==b||jt!==M)&&(i.blendFuncSeparate(L[kt],L[Wt],L[yt],L[jt]),_=kt,v=Wt,b=yt,M=jt),(fe.equals(w)===!1||Ge!==A)&&(i.blendColor(fe.r,fe.g,fe.b,Ge),w.copy(fe),A=Ge),x=W,T=!1}function gt(W,Ct){W.side===Ce?rt(i.CULL_FACE):O(i.CULL_FACE);let kt=W.side===En;Ct&&(kt=!kt),mt(kt),W.blending===Zr&&W.transparent===!1?_t(Is):_t(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Wt=W.stencilWrite;o.setTest(Wt),Wt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),K(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(W){S!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),S=W)}function Rt(W){W!==lp?(O(i.CULL_FACE),W!==E&&(W===Wu?i.cullFace(i.BACK):W===cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),E=W}function re(W){W!==R&&(U&&i.lineWidth(W),R=W)}function K(W,Ct,kt){W?(O(i.POLYGON_OFFSET_FILL),(F!==Ct||D!==kt)&&(i.polygonOffset(Ct,kt),F=Ct,D=kt)):rt(i.POLYGON_OFFSET_FILL)}function nt(W){W?O(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function It(W){W===void 0&&(W=i.TEXTURE0+N-1),ot!==W&&(i.activeTexture(W),ot=W)}function Dt(W,Ct,kt){kt===void 0&&(ot===null?kt=i.TEXTURE0+N-1:kt=ot);let Wt=et[kt];Wt===void 0&&(Wt={type:void 0,texture:void 0},et[kt]=Wt),(Wt.type!==W||Wt.texture!==Ct)&&(ot!==kt&&(i.activeTexture(kt),ot=kt),i.bindTexture(W,Ct||z[W]),Wt.type=W,Wt.texture=Ct)}function P(){let W=et[ot];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(W){Lt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Lt.copy(W))}function Kt(W){q.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),q.copy(W))}function $t(W,Ct){let kt=l.get(Ct);kt===void 0&&(kt=new WeakMap,l.set(Ct,kt));let Wt=kt.get(W);Wt===void 0&&(Wt=i.getUniformBlockIndex(Ct,W.name),kt.set(W,Wt))}function Ft(W,Ct){let Wt=l.get(Ct).get(W);c.get(Ct)!==Wt&&(i.uniformBlockBinding(Ct,Wt,W.__bindingPointIndex),c.set(Ct,Wt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,et={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,b=null,M=null,w=new Vt(0,0,0),A=0,T=!1,S=null,E=null,R=null,F=null,D=null,Lt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:rt,bindFramebuffer:pt,drawBuffers:ut,useProgram:Ut,setBlending:_t,setMaterial:gt,setFlipSided:mt,setCullFace:Rt,setLineWidth:re,setPolygonOffset:K,setScissorTest:nt,activeTexture:It,bindTexture:Dt,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:Y,texImage2D:Yt,texImage3D:St,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Et,texStorage3D:qt,texSubImage2D:st,texSubImage3D:xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Gt,scissor:Mt,viewport:Kt,reset:de}}function _v(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,C){return f?new OffscreenCanvas(P,C):cl("canvas")}function g(P,C,Y){let st=1,xt=Dt(P);if((xt.width>Y||xt.height>Y)&&(st=Y/Math.max(xt.width,xt.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(st*xt.width),Gt=Math.floor(st*xt.height);u===void 0&&(u=m(ct,Gt));let Et=C?m(ct,Gt):u;return Et.width=ct,Et.height=Gt,Et.getContext("2d").drawImage(P,0,0,ct,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ct+"x"+Gt+")."),Et}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,C,Y,st,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ct=C;if(C===i.RED&&(Y===i.FLOAT&&(ct=i.R32F),Y===i.HALF_FLOAT&&(ct=i.R16F),Y===i.UNSIGNED_BYTE&&(ct=i.R8)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.R8UI),Y===i.UNSIGNED_SHORT&&(ct=i.R16UI),Y===i.UNSIGNED_INT&&(ct=i.R32UI),Y===i.BYTE&&(ct=i.R8I),Y===i.SHORT&&(ct=i.R16I),Y===i.INT&&(ct=i.R32I)),C===i.RG&&(Y===i.FLOAT&&(ct=i.RG32F),Y===i.HALF_FLOAT&&(ct=i.RG16F),Y===i.UNSIGNED_BYTE&&(ct=i.RG8)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RG16UI),Y===i.UNSIGNED_INT&&(ct=i.RG32UI),Y===i.BYTE&&(ct=i.RG8I),Y===i.SHORT&&(ct=i.RG16I),Y===i.INT&&(ct=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),Y===i.UNSIGNED_INT&&(ct=i.RGB32UI),Y===i.BYTE&&(ct=i.RGB8I),Y===i.SHORT&&(ct=i.RGB16I),Y===i.INT&&(ct=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ct=i.RGBA32UI),Y===i.BYTE&&(ct=i.RGBA8I),Y===i.SHORT&&(ct=i.RGBA16I),Y===i.INT&&(ct=i.RGBA32I)),C===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),C===i.RGBA){let Gt=xt?al:ve.getTransfer(st);Y===i.FLOAT&&(ct=i.RGBA32F),Y===i.HALF_FLOAT&&(ct=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ct=Gt===Le?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(P,C){let Y;return P?C===null||C===mr||C===ha?Y=i.DEPTH24_STENCIL8:C===Gi?Y=i.DEPTH32F_STENCIL8:C===ca&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===mr||C===ha?Y=i.DEPTH_COMPONENT24:C===Gi?Y=i.DEPTH_COMPONENT32F:C===ca&&(Y=i.DEPTH_COMPONENT16),Y}function b(P,C){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==Tn?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function M(P){let C=P.target;C.removeEventListener("dispose",M),A(C),C.isVideoTexture&&h.delete(C)}function w(P){let C=P.target;C.removeEventListener("dispose",w),S(C)}function A(P){let C=n.get(P);if(C.__webglInit===void 0)return;let Y=P.source,st=d.get(Y);if(st){let xt=st[C.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&T(P),Object.keys(st).length===0&&d.delete(Y)}n.remove(P)}function T(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let Y=P.source,st=d.get(Y);delete st[C.__cacheKey],a.memory.textures--}function S(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let xt=0;xt<C.__webglFramebuffer[st].length;xt++)i.deleteFramebuffer(C.__webglFramebuffer[st][xt]);else i.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)i.deleteFramebuffer(C.__webglFramebuffer[st]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=P.textures;for(let st=0,xt=Y.length;st<xt;st++){let ct=n.get(Y[st]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(Y[st])}n.remove(P)}let E=0;function R(){E=0}function F(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function D(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function N(P,C){let Y=n.get(P);if(P.isVideoTexture&&nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let st=P.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Y,P,C);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function U(P,C){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){z(Y,P,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function Q(P,C){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){z(Y,P,C);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function B(P,C){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){O(Y,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}let ot={[is]:i.REPEAT,[ar]:i.CLAMP_TO_EDGE,[Jc]:i.MIRRORED_REPEAT},et={[ti]:i.NEAREST,[Fp]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Rh]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},ht={[zp]:i.NEVER,[qp]:i.ALWAYS,[Vp]:i.LESS,[of]:i.LEQUAL,[Hp]:i.EQUAL,[Xp]:i.GEQUAL,[Gp]:i.GREATER,[Wp]:i.NOTEQUAL};function vt(P,C){if(C.type===Gi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Tn||C.magFilter===Rh||C.magFilter===Rl||C.magFilter===Ti||C.minFilter===Tn||C.minFilter===Rh||C.minFilter===Rl||C.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ot[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ot[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ot[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,et[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,et[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ht[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ti||C.minFilter!==Rl&&C.minFilter!==Ti||C.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Lt(P,C){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",M));let st=C.source,xt=d.get(st);xt===void 0&&(xt={},d.set(st,xt));let ct=D(C);if(ct!==P.__cacheKey){xt[ct]===void 0&&(xt[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),xt[ct].usedTimes++;let Gt=xt[P.__cacheKey];Gt!==void 0&&(xt[P.__cacheKey].usedTimes--,Gt.usedTimes===0&&T(C)),P.__cacheKey=ct,P.__webglTexture=xt[ct].texture}return Y}function q(P,C,Y){return Math.floor(Math.floor(P/Y)/C)}function j(P,C,Y,st){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Y,st,C.data);else{ct.sort((St,Mt)=>St.start-Mt.start);let Gt=0;for(let St=1;St<ct.length;St++){let Mt=ct[Gt],Kt=ct[St],$t=Mt.start+Mt.count,Ft=q(Kt.start,C.width,4),de=q(Mt.start,C.width,4);Kt.start<=$t+1&&Ft===de&&q(Kt.start+Kt.count-1,C.width,4)===Ft?Mt.count=Math.max(Mt.count,Kt.start+Kt.count-Mt.start):(++Gt,ct[Gt]=Kt)}ct.length=Gt+1;let Et=i.getParameter(i.UNPACK_ROW_LENGTH),qt=i.getParameter(i.UNPACK_SKIP_PIXELS),Yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let St=0,Mt=ct.length;St<Mt;St++){let Kt=ct[St],$t=Math.floor(Kt.start/4),Ft=Math.ceil(Kt.count/4),de=$t%C.width,W=Math.floor($t/C.width),Ct=Ft,kt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,de),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,de,W,Ct,kt,Y,st,C.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Yt)}}function z(P,C,Y){let st=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(st=i.TEXTURE_3D);let xt=Lt(P,C),ct=C.source;e.bindTexture(st,P.__webglTexture,i.TEXTURE0+Y);let Gt=n.get(ct);if(ct.version!==Gt.__version||xt===!0){e.activeTexture(i.TEXTURE0+Y);let Et=ve.getPrimaries(ve.workingColorSpace),qt=C.colorSpace===Ls?null:ve.getPrimaries(C.colorSpace),Yt=C.colorSpace===Ls||Et===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let St=g(C.image,!1,s.maxTextureSize);St=It(C,St);let Mt=r.convert(C.format,C.colorSpace),Kt=r.convert(C.type),$t=v(C.internalFormat,Mt,Kt,C.colorSpace,C.isVideoTexture);vt(st,C);let Ft,de=C.mipmaps,W=C.isVideoTexture!==!0,Ct=Gt.__version===void 0||xt===!0,kt=ct.dataReady,Wt=b(C,St);if(C.isDepthTexture)$t=y(C.format===ua,C.type),Ct&&(W?e.texStorage2D(i.TEXTURE_2D,1,$t,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,$t,St.width,St.height,0,Mt,Kt,null));else if(C.isDataTexture)if(de.length>0){W&&Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,$t,de[0].width,de[0].height);for(let Tt=0,yt=de.length;Tt<yt;Tt++)Ft=de[Tt],W?kt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Mt,Kt,Ft.data):e.texImage2D(i.TEXTURE_2D,Tt,$t,Ft.width,Ft.height,0,Mt,Kt,Ft.data);C.generateMipmaps=!1}else W?(Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,$t,St.width,St.height),kt&&j(C,St,Mt,Kt)):e.texImage2D(i.TEXTURE_2D,0,$t,St.width,St.height,0,Mt,Kt,St.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){W&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,$t,de[0].width,de[0].height,St.depth);for(let Tt=0,yt=de.length;Tt<yt;Tt++)if(Ft=de[Tt],C.format!==Ai)if(Mt!==null)if(W){if(kt)if(C.layerUpdates.size>0){let jt=ff(Ft.width,Ft.height,C.format,C.type);for(let fe of C.layerUpdates){let Ge=Ft.data.subarray(fe*jt/Ft.data.BYTES_PER_ELEMENT,(fe+1)*jt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,fe,Ft.width,Ft.height,1,Mt,Ge)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Ft.width,Ft.height,St.depth,Mt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,$t,Ft.width,Ft.height,St.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Ft.width,Ft.height,St.depth,Mt,Kt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,$t,Ft.width,Ft.height,St.depth,0,Mt,Kt,Ft.data)}else{W&&Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,$t,de[0].width,de[0].height);for(let Tt=0,yt=de.length;Tt<yt;Tt++)Ft=de[Tt],C.format!==Ai?Mt!==null?W?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Mt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?kt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,Mt,Kt,Ft.data):e.texImage2D(i.TEXTURE_2D,Tt,$t,Ft.width,Ft.height,0,Mt,Kt,Ft.data)}else if(C.isDataArrayTexture)if(W){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,$t,St.width,St.height,St.depth),kt)if(C.layerUpdates.size>0){let Tt=ff(St.width,St.height,C.format,C.type);for(let yt of C.layerUpdates){let jt=St.data.subarray(yt*Tt/St.data.BYTES_PER_ELEMENT,(yt+1)*Tt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,St.width,St.height,1,Mt,Kt,jt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Mt,Kt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,St.width,St.height,St.depth,0,Mt,Kt,St.data);else if(C.isData3DTexture)W?(Ct&&e.texStorage3D(i.TEXTURE_3D,Wt,$t,St.width,St.height,St.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Mt,Kt,St.data)):e.texImage3D(i.TEXTURE_3D,0,$t,St.width,St.height,St.depth,0,Mt,Kt,St.data);else if(C.isFramebufferTexture){if(Ct)if(W)e.texStorage2D(i.TEXTURE_2D,Wt,$t,St.width,St.height);else{let Tt=St.width,yt=St.height;for(let jt=0;jt<Wt;jt++)e.texImage2D(i.TEXTURE_2D,jt,$t,Tt,yt,0,Mt,Kt,null),Tt>>=1,yt>>=1}}else if(de.length>0){if(W&&Ct){let Tt=Dt(de[0]);e.texStorage2D(i.TEXTURE_2D,Wt,$t,Tt.width,Tt.height)}for(let Tt=0,yt=de.length;Tt<yt;Tt++)Ft=de[Tt],W?kt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt,Kt,Ft):e.texImage2D(i.TEXTURE_2D,Tt,$t,Mt,Kt,Ft);C.generateMipmaps=!1}else if(W){if(Ct){let Tt=Dt(St);e.texStorage2D(i.TEXTURE_2D,Wt,$t,Tt.width,Tt.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Kt,St)}else e.texImage2D(i.TEXTURE_2D,0,$t,Mt,Kt,St);x(C)&&p(st),Gt.__version=ct.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function O(P,C,Y){if(C.image.length!==6)return;let st=Lt(P,C),xt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let ct=n.get(xt);if(xt.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+Y);let Gt=ve.getPrimaries(ve.workingColorSpace),Et=C.colorSpace===Ls?null:ve.getPrimaries(C.colorSpace),qt=C.colorSpace===Ls||Gt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Yt=C.isCompressedTexture||C.image[0].isCompressedTexture,St=C.image[0]&&C.image[0].isDataTexture,Mt=[];for(let yt=0;yt<6;yt++)!Yt&&!St?Mt[yt]=g(C.image[yt],!0,s.maxCubemapSize):Mt[yt]=St?C.image[yt].image:C.image[yt],Mt[yt]=It(C,Mt[yt]);let Kt=Mt[0],$t=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),de=v(C.internalFormat,$t,Ft,C.colorSpace),W=C.isVideoTexture!==!0,Ct=ct.__version===void 0||st===!0,kt=xt.dataReady,Wt=b(C,Kt);vt(i.TEXTURE_CUBE_MAP,C);let Tt;if(Yt){W&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,de,Kt.width,Kt.height);for(let yt=0;yt<6;yt++){Tt=Mt[yt].mipmaps;for(let jt=0;jt<Tt.length;jt++){let fe=Tt[jt];C.format!==Ai?$t!==null?W?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,fe.width,fe.height,$t,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,fe.width,fe.height,$t,Ft,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,de,fe.width,fe.height,0,$t,Ft,fe.data)}}}else{if(Tt=C.mipmaps,W&&Ct){Tt.length>0&&Wt++;let yt=Dt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,de,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(St){W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Mt[yt].width,Mt[yt].height,$t,Ft,Mt[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,Mt[yt].width,Mt[yt].height,0,$t,Ft,Mt[yt].data);for(let jt=0;jt<Tt.length;jt++){let Ge=Tt[jt].image[yt].image;W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,Ge.width,Ge.height,$t,Ft,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,de,Ge.width,Ge.height,0,$t,Ft,Ge.data)}}else{W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,$t,Ft,Mt[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,$t,Ft,Mt[yt]);for(let jt=0;jt<Tt.length;jt++){let fe=Tt[jt];W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,$t,Ft,fe.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,de,$t,Ft,fe.image[yt])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),ct.__version=xt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function rt(P,C,Y,st,xt,ct){let Gt=r.convert(Y.format,Y.colorSpace),Et=r.convert(Y.type),qt=v(Y.internalFormat,Gt,Et,Y.colorSpace),Yt=n.get(C),St=n.get(Y);if(St.__renderTarget=C,!Yt.__hasExternalTextures){let Mt=Math.max(1,C.width>>ct),Kt=Math.max(1,C.height>>ct);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,ct,qt,Mt,Kt,C.depth,0,Gt,Et,null):e.texImage2D(xt,ct,qt,Mt,Kt,0,Gt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),K(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,xt,St.__webglTexture,0,re(C)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,xt,St.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let st=C.depthTexture,xt=st&&st.isDepthTexture?st.type:null,ct=y(C.stencilBuffer,xt),Gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=re(C);K(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ct,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ct,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,P)}else{let st=C.textures;for(let xt=0;xt<st.length;xt++){let ct=st[xt],Gt=r.convert(ct.format,ct.colorSpace),Et=r.convert(ct.type),qt=v(ct.internalFormat,Gt,Et,ct.colorSpace),Yt=re(C);Y&&K(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,qt,C.width,C.height):K(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,qt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,qt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(C.depthTexture);st.__renderTarget=C,(!st.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);let xt=st.__webglTexture,ct=re(C);if(C.depthTexture.format===$o)K(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(C.depthTexture.format===ua)K(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Ut(P){let C=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),st){let xt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,st.removeEventListener("dispose",xt)};st.addEventListener("dispose",xt),C.__depthDisposeCallback=xt}C.__boundDepthTexture=st}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let st=P.texture.mipmaps;st&&st.length>0?ut(C.__webglFramebuffer[0],P):ut(C.__webglFramebuffer,P)}else if(Y){C.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[st]),C.__webglDepthbuffer[st]===void 0)C.__webglDepthbuffer[st]=i.createRenderbuffer(),pt(C.__webglDepthbuffer[st],P,!1);else{let xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=C.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,ct)}}else{let st=P.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),pt(C.__webglDepthbuffer,P,!1);else{let xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(P,C,Y){let st=n.get(P);C!==void 0&&rt(st.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ut(P)}function L(P){let C=P.texture,Y=n.get(P),st=n.get(C);P.addEventListener("dispose",w);let xt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,Gt=xt.length>1;if(Gt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=C.version,a.memory.textures++),ct){Y.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[Et]=[];for(let qt=0;qt<C.mipmaps.length;qt++)Y.__webglFramebuffer[Et][qt]=i.createFramebuffer()}else Y.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Et=0;Et<C.mipmaps.length;Et++)Y.__webglFramebuffer[Et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let Et=0,qt=xt.length;Et<qt;Et++){let Yt=n.get(xt[Et]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&K(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Et=0;Et<xt.length;Et++){let qt=xt[Et];Y.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Et]);let Yt=r.convert(qt.format,qt.colorSpace),St=r.convert(qt.type),Mt=v(qt.internalFormat,Yt,St,qt.colorSpace,P.isXRRenderTarget===!0),Kt=re(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),vt(i.TEXTURE_CUBE_MAP,C);for(let Et=0;Et<6;Et++)if(C.mipmaps&&C.mipmaps.length>0)for(let qt=0;qt<C.mipmaps.length;qt++)rt(Y.__webglFramebuffer[Et][qt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt);else rt(Y.__webglFramebuffer[Et],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);x(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Et=0,qt=xt.length;Et<qt;Et++){let Yt=xt[Et],St=n.get(Yt),Mt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,St.__webglTexture),vt(Mt,Yt),rt(Y.__webglFramebuffer,P,Yt,i.COLOR_ATTACHMENT0+Et,Mt,0),x(Yt)&&p(Mt)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,st.__webglTexture),vt(Et,C),C.mipmaps&&C.mipmaps.length>0)for(let qt=0;qt<C.mipmaps.length;qt++)rt(Y.__webglFramebuffer[qt],P,C,i.COLOR_ATTACHMENT0,Et,qt);else rt(Y.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,Et,0);x(C)&&p(Et),e.unbindTexture()}P.depthBuffer&&Ut(P)}function _t(P){let C=P.textures;for(let Y=0,st=C.length;Y<st;Y++){let xt=C[Y];if(x(xt)){let ct=_(P),Gt=n.get(xt).__webglTexture;e.bindTexture(ct,Gt),p(ct),e.unbindTexture()}}}let gt=[],mt=[];function Rt(P){if(P.samples>0){if(K(P)===!1){let C=P.textures,Y=P.width,st=P.height,xt=i.COLOR_BUFFER_BIT,ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(P),Et=C.length>1;if(Et)for(let Yt=0;Yt<C.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);let qt=P.texture.mipmaps;qt&&qt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Yt=0;Yt<C.length;Yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Yt]);let St=n.get(C[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,Y,st,0,0,Y,st,xt,i.NEAREST),c===!0&&(gt.length=0,mt.length=0,gt.push(i.COLOR_ATTACHMENT0+Yt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(gt.push(ct),mt.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,mt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Yt=0;Yt<C.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Yt]);let St=n.get(C[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function re(P){return Math.min(s.maxSamples,P.samples)}function K(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function nt(P){let C=a.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function It(P,C){let Y=P.colorSpace,st=P.format,xt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Jr&&Y!==Ls&&(ve.getTransfer(Y)===Le?(st!==Ai||xt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=Q,this.setTextureCube=B,this.rebindTextures=tt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=K}function vv(i,t){function e(n,s=Ls){let r,a=ve.getTransfer(s);if(n===Hi)return i.UNSIGNED_BYTE;if(n===Ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return i.BYTE;if(n===$u)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===Ih)return i.INT;if(n===mr)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===gr)return i.HALF_FLOAT;if(n===ef)return i.ALPHA;if(n===nf)return i.RGB;if(n===Ai)return i.RGBA;if(n===$o)return i.DEPTH_COMPONENT;if(n===ua)return i.DEPTH_STENCIL;if(n===fa)return i.RED;if(n===Dh)return i.RED_INTEGER;if(n===sf)return i.RG;if(n===kh)return i.RG_INTEGER;if(n===Uh)return i.RGBA_INTEGER;if(n===Il||n===Pl||n===Ll||n===Dl)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nh||n===Fh||n===Oh||n===Bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zh||n===Vh||n===Hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zh||n===Vh)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===Zh||n===jh||n===Jh||n===Qh||n===$h||n===Kh||n===t0||n===e0||n===n0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$h)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===t0)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===e0)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===n0)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===i0||n===s0||n===r0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===i0)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===s0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===r0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===o0||n===a0||n===l0||n===c0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===o0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===a0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===l0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===c0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ha?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,Tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new bl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:bv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends Ts{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new Tf,p={},_=e.getContextAttributes(),v=null,y=null,b=[],M=[],w=new le,A=null,T=new pn;T.viewport=new _e;let S=new pn;S.viewport=new _e;let E=[T,S],R=new yh,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let O=b[z];return O===void 0&&(O=new ia,b[z]=O),O.getTargetRaySpace()},this.getControllerGrip=function(z){let O=b[z];return O===void 0&&(O=new ia,b[z]=O),O.getGripSpace()},this.getHand=function(z){let O=b[z];return O===void 0&&(O=new ia,b[z]=O),O.getHandSpace()};function N(z){let O=M.indexOf(z.inputSource);if(O===-1)return;let rt=b[O];rt!==void 0&&(rt.update(z.inputSource,z.frame,l||a),rt.dispatchEvent({type:z.type,data:z.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Q);for(let z=0;z<b.length;z++){let O=M[z];O!==null&&(M[z]=null,b[z].disconnect(O))}F=null,D=null,x.reset();for(let z in p)delete p[z];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,pt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?ua:$o,pt=_.stencil?ha:mr);let Ut={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new wi(d.textureWidth,d.textureHeight,{format:Ai,type:Hi,depthTexture:new vl(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wi(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(z){for(let O=0;O<z.removed.length;O++){let rt=z.removed[O],pt=M.indexOf(rt);pt>=0&&(M[pt]=null,b[pt].disconnect(rt))}for(let O=0;O<z.added.length;O++){let rt=z.added[O],pt=M.indexOf(rt);if(pt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=M.length){M.push(rt),pt=Ut;break}else if(M[Ut]===null){M[Ut]=rt,pt=Ut;break}if(pt===-1)break}let ut=b[pt];ut&&ut.connect(rt)}}let B=new G,ot=new G;function et(z,O,rt){B.setFromMatrixPosition(O.matrixWorld),ot.setFromMatrixPosition(rt.matrixWorld);let pt=B.distanceTo(ot),ut=O.projectionMatrix.elements,Ut=rt.projectionMatrix.elements,tt=ut[14]/(ut[10]-1),L=ut[14]/(ut[10]+1),_t=(ut[9]+1)/ut[5],gt=(ut[9]-1)/ut[5],mt=(ut[8]-1)/ut[0],Rt=(Ut[8]+1)/Ut[0],re=tt*mt,K=tt*Rt,nt=pt/(-mt+Rt),It=nt*-mt;if(O.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(It),z.translateZ(nt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ut[10]===-1)z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let Dt=tt+nt,P=L+nt,C=re-It,Y=K+(pt-It),st=_t*L/P*Dt,xt=gt*L/P*Dt;z.projectionMatrix.makePerspective(C,Y,st,xt,Dt,P),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ht(z,O){O===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(O.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let O=z.near,rt=z.far;x.texture!==null&&(x.depthNear>0&&(O=x.depthNear),x.depthFar>0&&(rt=x.depthFar)),R.near=S.near=T.near=O,R.far=S.far=T.far=rt,(F!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,D=R.far),R.layers.mask=z.layers.mask|6,T.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let pt=z.parent,ut=R.cameras;ht(R,pt);for(let Ut=0;Ut<ut.length;Ut++)ht(ut[Ut],pt);ut.length===2?et(R,T,S):R.projectionMatrix.copy(T.projectionMatrix),vt(z,R,pt)};function vt(z,O,rt){rt===null?z.matrix.copy(O.matrixWorld):(z.matrix.copy(rt.matrixWorld),z.matrix.invert(),z.matrix.multiply(O.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Kc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(z){return p[z]};let Lt=null;function q(z,O){if(h=O.getViewerPose(l||a),m=O,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let pt=!1;rt.length!==R.cameras.length&&(R.cameras.length=0,pt=!0);for(let L=0;L<rt.length;L++){let _t=rt[L],gt=null;if(f!==null)gt=f.getViewport(_t);else{let Rt=u.getViewSubImage(d,_t);gt=Rt.viewport,L===0&&(t.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(y))}let mt=E[L];mt===void 0&&(mt=new pn,mt.layers.enable(L),mt.viewport=new _e,E[L]=mt),mt.matrix.fromArray(_t.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(_t.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(gt.x,gt.y,gt.width,gt.height),L===0&&(R.matrix.copy(mt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pt===!0&&R.cameras.push(mt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(rt[0]);L&&L.isValid&&L.texture&&x.init(L,s.renderState)}if(ut&&ut.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<rt.length;L++){let _t=rt[L].camera;if(_t){let gt=p[_t];gt||(gt=new bl,p[_t]=gt);let mt=u.getCameraImage(_t);gt.sourceTexture=mt}}}}for(let rt=0;rt<b.length;rt++){let pt=M[rt],ut=b[rt];pt!==null&&ut!==void 0&&ut.update(pt,O,l||a)}Lt&&Lt(z,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),m=null}let j=new bm;j.setAnimationLoop(q),this.setAnimationLoop=function(z){Lt=z},this.dispose=function(){}}},ro=new Oi,Sv=new me;function wv(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,cf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,_,v):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===En&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===En&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(x.envMap.value=v,ro.copy(y),ro.x*=-1,ro.y*=-1,ro.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),x.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(ro)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,_,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=v*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let _=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",x));let b=v.program;n.updateUBOMapping(_,b);let M=t.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function h(_){let v=u();_.__bindingPointIndex=v;let y=i.createBuffer(),b=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,w=y.length;M<w;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let T=0,S=A.length;T<S;T++){let E=A[T];if(f(E,M,T,b)===!0){let R=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],D=0;for(let N=0;N<F.length;N++){let U=F[N],Q=g(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,R+D,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,D),D+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,v,y,b){let M=_.value,w=v+"_"+y;if(b[w]===void 0)return typeof M=="number"||typeof M=="boolean"?b[w]=M:b[w]=M.clone(),!0;{let A=b[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return b[w]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(_){let v=_.uniforms,y=0,b=16;for(let w=0,A=v.length;w<A;w++){let T=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,E=T.length;S<E;S++){let R=T[S],F=Array.isArray(R.value)?R.value:[R.value];for(let D=0,N=F.length;D<N;D++){let U=F[D],Q=g(U),B=y%b,ot=B%Q.boundary,et=B+ot;y+=ot,et!==0&&b-et<Q.storage&&(y+=b-et),R.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=Q.storage}}}let M=y%b;return M>0&&(y+=b-M),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ga=class{constructor(t={}){let{canvas:e=Yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Je;let M=0,w=0,A=null,T=-1,S=null,E=new _e,R=new _e,F=null,D=new Vt(0),N=0,U=e.width,Q=e.height,B=1,ot=null,et=null,ht=new _e(0,0,U,Q),vt=new _e(0,0,U,Q),Lt=!1,q=new ra,j=!1,z=!1,O=new me,rt=new G,pt=new _e,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function tt(){return A===null?B:1}let L=n;function _t(I,Z){return e.getContext(I,Z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),L===null){let Z="webgl2";if(L=_t(Z,I),L===null)throw _t(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let gt,mt,Rt,re,K,nt,It,Dt,P,C,Y,st,xt,ct,Gt,Et,qt,Yt,St,Mt,Kt,$t,Ft,de;function W(){gt=new G3(L),gt.init(),$t=new vv(L,gt),mt=new N3(L,gt,t,$t),Rt=new yv(L,gt),mt.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),re=new q3(L),K=new rv,nt=new _v(L,gt,Rt,K,mt,$t,re),It=new O3(y),Dt=new H3(y),P=new $2(L),Ft=new k3(L,P),C=new W3(L,P,re,Ft),Y=new Z3(L,C,P,re),St=new Y3(L,mt,nt),Et=new F3(K),st=new sv(y,It,Dt,gt,mt,Ft,Et),xt=new wv(y,K),ct=new av,Gt=new dv(gt),Yt=new D3(y,It,Dt,Rt,Y,f,c),qt=new gv(y,Y,mt),de=new Tv(L,re,mt,Rt),Mt=new U3(L,gt,re),Kt=new X3(L,gt,re),re.programs=st.programs,y.capabilities=mt,y.extensions=gt,y.properties=K,y.renderLists=ct,y.shadowMap=qt,y.state=Rt,y.info=re}W();let Ct=new Af(y,L);this.xr=Ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=gt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=gt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(U,Q,!1))},this.getSize=function(I){return I.set(U,Q)},this.setSize=function(I,Z,at=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,Q=Z,e.width=Math.floor(I*B),e.height=Math.floor(Z*B),at===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(U*B,Q*B).floor()},this.setDrawingBufferSize=function(I,Z,at){U=I,Q=Z,B=at,e.width=Math.floor(I*at),e.height=Math.floor(Z*at),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(ht)},this.setViewport=function(I,Z,at,lt){I.isVector4?ht.set(I.x,I.y,I.z,I.w):ht.set(I,Z,at,lt),Rt.viewport(E.copy(ht).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(vt)},this.setScissor=function(I,Z,at,lt){I.isVector4?vt.set(I.x,I.y,I.z,I.w):vt.set(I,Z,at,lt),Rt.scissor(R.copy(vt).multiplyScalar(B).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(I){Rt.setScissorTest(Lt=I)},this.setOpaqueSort=function(I){ot=I},this.setTransparentSort=function(I){et=I},this.getClearColor=function(I){return I.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,at=!0){let lt=0;if(I){let J=!1;if(A!==null){let At=A.texture.format;J=At===Uh||At===kh||At===Dh}if(J){let At=A.texture.type,Ot=At===Hi||At===mr||At===ca||At===ha||At===Ph||At===Lh,Zt=Yt.getClearColor(),zt=Yt.getClearAlpha(),ie=Zt.r,oe=Zt.g,te=Zt.b;Ot?(m[0]=ie,m[1]=oe,m[2]=te,m[3]=zt,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=ie,g[1]=oe,g[2]=te,g[3]=zt,L.clearBufferiv(L.COLOR,0,g))}else lt|=L.COLOR_BUFFER_BIT}Z&&(lt|=L.DEPTH_BUFFER_BIT),at&&(lt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Yt.dispose(),ct.dispose(),Gt.dispose(),K.dispose(),It.dispose(),Dt.dispose(),Y.dispose(),Ft.dispose(),de.dispose(),st.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",es),Ct.removeEventListener("sessionend",Cd),Vr.stop()};function kt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=re.autoReset,Z=qt.enabled,at=qt.autoUpdate,lt=qt.needsUpdate,J=qt.type;W(),re.autoReset=I,qt.enabled=Z,qt.autoUpdate=at,qt.needsUpdate=lt,qt.type=J}function Tt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function yt(I){let Z=I.target;Z.removeEventListener("dispose",yt),jt(Z)}function jt(I){fe(I),K.remove(I)}function fe(I){let Z=K.get(I).programs;Z!==void 0&&(Z.forEach(function(at){st.releaseProgram(at)}),I.isShaderMaterial&&st.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,at,lt,J,At){Z===null&&(Z=ut);let Ot=J.isMesh&&J.matrixWorld.determinant()<0,Zt=f2(I,Z,at,lt,J);Rt.setMaterial(lt,Ot);let zt=at.index,ie=1;if(lt.wireframe===!0){if(zt=C.getWireframeAttribute(at),zt===void 0)return;ie=2}let oe=at.drawRange,te=at.attributes.position,xe=oe.start*ie,Ne=(oe.start+oe.count)*ie;At!==null&&(xe=Math.max(xe,At.start*ie),Ne=Math.min(Ne,(At.start+At.count)*ie)),zt!==null?(xe=Math.max(xe,0),Ne=Math.min(Ne,zt.count)):te!=null&&(xe=Math.max(xe,0),Ne=Math.min(Ne,te.count));let sn=Ne-xe;if(sn<0||sn===1/0)return;Ft.setup(J,lt,Zt,at,zt);let qe,ze=Mt;if(zt!==null&&(qe=P.get(zt),ze=Kt,ze.setIndex(qe)),J.isMesh)lt.wireframe===!0?(Rt.setLineWidth(lt.wireframeLinewidth*tt()),ze.setMode(L.LINES)):ze.setMode(L.TRIANGLES);else if(J.isLine){let ee=lt.linewidth;ee===void 0&&(ee=1),Rt.setLineWidth(ee*tt()),J.isLineSegments?ze.setMode(L.LINES):J.isLineLoop?ze.setMode(L.LINE_LOOP):ze.setMode(L.LINE_STRIP)}else J.isPoints?ze.setMode(L.POINTS):J.isSprite&&ze.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))ze.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ee=J._multiDrawStarts,$e=J._multiDrawCounts,be=J._multiDrawCount,ai=zt?P.get(zt).bytesPerElement:1,Do=K.get(lt).currentProgram.getUniforms();for(let li=0;li<be;li++)Do.setValue(L,"_gl_DrawID",li),ze.render(ee[li]/ai,$e[li])}else if(J.isInstancedMesh)ze.renderInstances(xe,sn,J.count);else if(at.isInstancedBufferGeometry){let ee=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,$e=Math.min(at.instanceCount,ee);ze.renderInstances(xe,sn,$e)}else ze.render(xe,sn)};function Ge(I,Z,at){I.transparent===!0&&I.side===Ce&&I.forceSinglePass===!1?(I.side=En,I.needsUpdate=!0,Mc(I,Z,at),I.side=ws,I.needsUpdate=!0,Mc(I,Z,at),I.side=Ce):Mc(I,Z,at)}this.compile=function(I,Z,at=null){at===null&&(at=I),p=Gt.get(at),p.init(Z),v.push(p),at.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),I!==at&&I.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let lt=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let At=J.material;if(At)if(Array.isArray(At))for(let Ot=0;Ot<At.length;Ot++){let Zt=At[Ot];Ge(Zt,at,J),lt.add(Zt)}else Ge(At,at,J),lt.add(At)}),p=v.pop(),lt},this.compileAsync=function(I,Z,at=null){let lt=this.compile(I,Z,at);return new Promise(J=>{function At(){if(lt.forEach(function(Ot){K.get(Ot).currentProgram.isReady()&&lt.delete(Ot)}),lt.size===0){J(I);return}setTimeout(At,10)}gt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ee=null;function ms(I){Ee&&Ee(I)}function es(){Vr.stop()}function Cd(){Vr.start()}let Vr=new bm;Vr.setAnimationLoop(ms),typeof self<"u"&&Vr.setContext(self),this.setAnimationLoop=function(I){Ee=I,Ct.setAnimationLoop(I),I===null?Vr.stop():Vr.start()},Ct.addEventListener("sessionstart",es),Ct.addEventListener("sessionend",Cd),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(Z),Z=Ct.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Z,A),p=Gt.get(I,v.length),p.init(Z),v.push(p),O.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),q.setFromProjectionMatrix(O,Ni,Z.reversedDepth),z=this.localClippingEnabled,j=Et.init(this.clippingPlanes,z),x=ct.get(I,_.length),x.init(),_.push(x),Ct.enabled===!0&&Ct.isPresenting===!0){let At=y.xr.getDepthSensingMesh();At!==null&&au(At,Z,-1/0,y.sortObjects)}au(I,Z,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ot,et),Ut=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Ut&&Yt.addToRenderList(x,I),this.info.render.frame++,j===!0&&Et.beginShadows();let at=p.state.shadowsArray;qt.render(at,I,Z),j===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=x.opaque,J=x.transmissive;if(p.setupLights(),Z.isArrayCamera){let At=Z.cameras;if(J.length>0)for(let Ot=0,Zt=At.length;Ot<Zt;Ot++){let zt=At[Ot];Id(lt,J,I,zt)}Ut&&Yt.render(I);for(let Ot=0,Zt=At.length;Ot<Zt;Ot++){let zt=At[Ot];Rd(x,I,zt,zt.viewport)}}else J.length>0&&Id(lt,J,I,Z),Ut&&Yt.render(I),Rd(x,I,Z);A!==null&&w===0&&(nt.updateMultisampleRenderTarget(A),nt.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(y,I,Z),Ft.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],j===!0&&Et.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function au(I,Z,at,lt){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||q.intersectsSprite(I)){lt&&pt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(O);let Ot=Y.update(I),Zt=I.material;Zt.visible&&x.push(I,Ot,Zt,at,pt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||q.intersectsObject(I))){let Ot=Y.update(I),Zt=I.material;if(lt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),pt.copy(I.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),pt.copy(Ot.boundingSphere.center)),pt.applyMatrix4(I.matrixWorld).applyMatrix4(O)),Array.isArray(Zt)){let zt=Ot.groups;for(let ie=0,oe=zt.length;ie<oe;ie++){let te=zt[ie],xe=Zt[te.materialIndex];xe&&xe.visible&&x.push(I,Ot,xe,at,pt.z,te)}}else Zt.visible&&x.push(I,Ot,Zt,at,pt.z,null)}}let At=I.children;for(let Ot=0,Zt=At.length;Ot<Zt;Ot++)au(At[Ot],Z,at,lt)}function Rd(I,Z,at,lt){let J=I.opaque,At=I.transmissive,Ot=I.transparent;p.setupLightsView(at),j===!0&&Et.setGlobalState(y.clippingPlanes,at),lt&&Rt.viewport(E.copy(lt)),J.length>0&&bc(J,Z,at),At.length>0&&bc(At,Z,at),Ot.length>0&&bc(Ot,Z,at),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Id(I,Z,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[lt.id]===void 0&&(p.state.transmissionRenderTarget[lt.id]=new wi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?gr:Hi,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let At=p.state.transmissionRenderTarget[lt.id],Ot=lt.viewport||E;At.setSize(Ot.z*y.transmissionResolutionScale,Ot.w*y.transmissionResolutionScale);let Zt=y.getRenderTarget(),zt=y.getActiveCubeFace(),ie=y.getActiveMipmapLevel();y.setRenderTarget(At),y.getClearColor(D),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),Ut&&Yt.render(at);let oe=y.toneMapping;y.toneMapping=Ps;let te=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),p.setupLightsView(lt),j===!0&&Et.setGlobalState(y.clippingPlanes,lt),bc(I,at,lt),nt.updateMultisampleRenderTarget(At),nt.updateRenderTargetMipmap(At),gt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ne=0,sn=Z.length;Ne<sn;Ne++){let qe=Z[Ne],ze=qe.object,ee=qe.geometry,$e=qe.material,be=qe.group;if($e.side===Ce&&ze.layers.test(lt.layers)){let ai=$e.side;$e.side=En,$e.needsUpdate=!0,Pd(ze,at,lt,ee,$e,be),$e.side=ai,$e.needsUpdate=!0,xe=!0}}xe===!0&&(nt.updateMultisampleRenderTarget(At),nt.updateRenderTargetMipmap(At))}y.setRenderTarget(Zt,zt,ie),y.setClearColor(D,N),te!==void 0&&(lt.viewport=te),y.toneMapping=oe}function bc(I,Z,at){let lt=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,At=I.length;J<At;J++){let Ot=I[J],Zt=Ot.object,zt=Ot.geometry,ie=Ot.group,oe=Ot.material;oe.allowOverride===!0&&lt!==null&&(oe=lt),Zt.layers.test(at.layers)&&Pd(Zt,Z,at,zt,oe,ie)}}function Pd(I,Z,at,lt,J,At){I.onBeforeRender(y,Z,at,lt,J,At),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(y,Z,at,lt,I,At),J.transparent===!0&&J.side===Ce&&J.forceSinglePass===!1?(J.side=En,J.needsUpdate=!0,y.renderBufferDirect(at,Z,lt,J,I,At),J.side=ws,J.needsUpdate=!0,y.renderBufferDirect(at,Z,lt,J,I,At),J.side=Ce):y.renderBufferDirect(at,Z,lt,J,I,At),I.onAfterRender(y,Z,at,lt,J,At)}function Mc(I,Z,at){Z.isScene!==!0&&(Z=ut);let lt=K.get(I),J=p.state.lights,At=p.state.shadowsArray,Ot=J.state.version,Zt=st.getParameters(I,J.state,At,Z,at),zt=st.getProgramCacheKey(Zt),ie=lt.programs;lt.environment=I.isMeshStandardMaterial?Z.environment:null,lt.fog=Z.fog,lt.envMap=(I.isMeshStandardMaterial?Dt:It).get(I.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,ie===void 0&&(I.addEventListener("dispose",yt),ie=new Map,lt.programs=ie);let oe=ie.get(zt);if(oe!==void 0){if(lt.currentProgram===oe&&lt.lightsStateVersion===Ot)return Dd(I,Zt),oe}else Zt.uniforms=st.getUniforms(I),I.onBeforeCompile(Zt,y),oe=st.acquireProgram(Zt,zt),ie.set(zt,oe),lt.uniforms=Zt.uniforms;let te=lt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(te.clippingPlanes=Et.uniform),Dd(I,Zt),lt.needsLights=p2(I),lt.lightsStateVersion=Ot,lt.needsLights&&(te.ambientLightColor.value=J.state.ambient,te.lightProbe.value=J.state.probe,te.directionalLights.value=J.state.directional,te.directionalLightShadows.value=J.state.directionalShadow,te.spotLights.value=J.state.spot,te.spotLightShadows.value=J.state.spotShadow,te.rectAreaLights.value=J.state.rectArea,te.ltc_1.value=J.state.rectAreaLTC1,te.ltc_2.value=J.state.rectAreaLTC2,te.pointLights.value=J.state.point,te.pointLightShadows.value=J.state.pointShadow,te.hemisphereLights.value=J.state.hemi,te.directionalShadowMap.value=J.state.directionalShadowMap,te.directionalShadowMatrix.value=J.state.directionalShadowMatrix,te.spotShadowMap.value=J.state.spotShadowMap,te.spotLightMatrix.value=J.state.spotLightMatrix,te.spotLightMap.value=J.state.spotLightMap,te.pointShadowMap.value=J.state.pointShadowMap,te.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=oe,lt.uniformsList=null,oe}function Ld(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=ma.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function Dd(I,Z){let at=K.get(I);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function f2(I,Z,at,lt,J){Z.isScene!==!0&&(Z=ut),nt.resetTextureUnits();let At=Z.fog,Ot=lt.isMeshStandardMaterial?Z.environment:null,Zt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Jr,zt=(lt.isMeshStandardMaterial?Dt:It).get(lt.envMap||Ot),ie=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,oe=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),te=!!at.morphAttributes.position,xe=!!at.morphAttributes.normal,Ne=!!at.morphAttributes.color,sn=Ps;lt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(sn=y.toneMapping);let qe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ze=qe!==void 0?qe.length:0,ee=K.get(lt),$e=p.state.lights;if(j===!0&&(z===!0||I!==S)){let Hn=I===S&&lt.id===T;Et.setState(lt,I,Hn)}let be=!1;lt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==$e.state.version||ee.outputColorSpace!==Zt||J.isBatchedMesh&&ee.batching===!1||!J.isBatchedMesh&&ee.batching===!0||J.isBatchedMesh&&ee.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ee.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ee.instancing===!1||!J.isInstancedMesh&&ee.instancing===!0||J.isSkinnedMesh&&ee.skinning===!1||!J.isSkinnedMesh&&ee.skinning===!0||J.isInstancedMesh&&ee.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ee.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ee.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ee.instancingMorph===!1&&J.morphTexture!==null||ee.envMap!==zt||lt.fog===!0&&ee.fog!==At||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Et.numPlanes||ee.numIntersection!==Et.numIntersection)||ee.vertexAlphas!==ie||ee.vertexTangents!==oe||ee.morphTargets!==te||ee.morphNormals!==xe||ee.morphColors!==Ne||ee.toneMapping!==sn||ee.morphTargetsCount!==ze)&&(be=!0):(be=!0,ee.__version=lt.version);let ai=ee.currentProgram;be===!0&&(ai=Mc(lt,Z,J));let Do=!1,li=!1,ja=!1,Ke=ai.getUniforms(),bi=ee.uniforms;if(Rt.useProgram(ai.program)&&(Do=!0,li=!0,ja=!0),lt.id!==T&&(T=lt.id,li=!0),Do||S!==I){Rt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ke.setValue(L,"projectionMatrix",I.projectionMatrix),Ke.setValue(L,"viewMatrix",I.matrixWorldInverse);let $n=Ke.map.cameraPosition;$n!==void 0&&$n.setValue(L,rt.setFromMatrixPosition(I.matrixWorld)),mt.logarithmicDepthBuffer&&Ke.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ke.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,li=!0,ja=!0)}if(J.isSkinnedMesh){Ke.setOptional(L,J,"bindMatrix"),Ke.setOptional(L,J,"bindMatrixInverse");let Hn=J.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Ke.setValue(L,"boneTexture",Hn.boneTexture,nt))}J.isBatchedMesh&&(Ke.setOptional(L,J,"batchingTexture"),Ke.setValue(L,"batchingTexture",J._matricesTexture,nt),Ke.setOptional(L,J,"batchingIdTexture"),Ke.setValue(L,"batchingIdTexture",J._indirectTexture,nt),Ke.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&Ke.setValue(L,"batchingColorTexture",J._colorsTexture,nt));let Mi=at.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&St.update(J,at,ai),(li||ee.receiveShadow!==J.receiveShadow)&&(ee.receiveShadow=J.receiveShadow,Ke.setValue(L,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(bi.envMap.value=zt,bi.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Z.environment!==null&&(bi.envMapIntensity.value=Z.environmentIntensity),li&&(Ke.setValue(L,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&d2(bi,ja),At&&lt.fog===!0&&xt.refreshFogUniforms(bi,At),xt.refreshMaterialUniforms(bi,lt,B,Q,p.state.transmissionRenderTarget[I.id]),ma.upload(L,Ld(ee),bi,nt)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ma.upload(L,Ld(ee),bi,nt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ke.setValue(L,"center",J.center),Ke.setValue(L,"modelViewMatrix",J.modelViewMatrix),Ke.setValue(L,"normalMatrix",J.normalMatrix),Ke.setValue(L,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let Hn=lt.uniformsGroups;for(let $n=0,lu=Hn.length;$n<lu;$n++){let Hr=Hn[$n];de.update(Hr,ai),de.bind(Hr,ai)}}return ai}function d2(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function p2(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Z,at){let lt=K.get(I);lt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),K.get(I.texture).__webglTexture=Z,K.get(I.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:at,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let at=K.get(I);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0};let m2=L.createFramebuffer();this.setRenderTarget=function(I,Z=0,at=0){A=I,M=Z,w=at;let lt=!0,J=null,At=!1,Ot=!1;if(I){let zt=K.get(I);if(zt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(L.FRAMEBUFFER,null),lt=!1;else if(zt.__webglFramebuffer===void 0)nt.setupRenderTarget(I);else if(zt.__hasExternalTextures)nt.rebindTextures(I,K.get(I.texture).__webglTexture,K.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let te=I.depthTexture;if(zt.__boundDepthTexture!==te){if(te!==null&&K.has(te)&&(I.width!==te.image.width||I.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(I)}}let ie=I.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Ot=!0);let oe=K.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(oe[Z])?J=oe[Z][at]:J=oe[Z],At=!0):I.samples>0&&nt.useMultisampledRTT(I)===!1?J=K.get(I).__webglMultisampledFramebuffer:Array.isArray(oe)?J=oe[at]:J=oe,E.copy(I.viewport),R.copy(I.scissor),F=I.scissorTest}else E.copy(ht).multiplyScalar(B).floor(),R.copy(vt).multiplyScalar(B).floor(),F=Lt;if(at!==0&&(J=m2),Rt.bindFramebuffer(L.FRAMEBUFFER,J)&&lt&&Rt.drawBuffers(I,J),Rt.viewport(E),Rt.scissor(R),Rt.setScissorTest(F),At){let zt=K.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,zt.__webglTexture,at)}else if(Ot){let zt=Z;for(let ie=0;ie<I.textures.length;ie++){let oe=K.get(I.textures[ie]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ie,oe.__webglTexture,at,zt)}}else if(I!==null&&at!==0){let zt=K.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zt.__webglTexture,at)}T=-1},this.readRenderTargetPixels=function(I,Z,at,lt,J,At,Ot,Zt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt){Rt.bindFramebuffer(L.FRAMEBUFFER,zt);try{let ie=I.textures[Zt],oe=ie.format,te=ie.type;if(!mt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-lt&&at>=0&&at<=I.height-J&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Zt),L.readPixels(Z,at,lt,J,$t.convert(oe),$t.convert(te),At))}finally{let ie=A!==null?K.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(I,Z,at,lt,J,At,Ot,Zt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt)if(Z>=0&&Z<=I.width-lt&&at>=0&&at<=I.height-J){Rt.bindFramebuffer(L.FRAMEBUFFER,zt);let ie=I.textures[Zt],oe=ie.format,te=ie.type;if(!mt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.bufferData(L.PIXEL_PACK_BUFFER,At.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Zt),L.readPixels(Z,at,lt,J,$t.convert(oe),$t.convert(te),0);let Ne=A!==null?K.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,Ne);let sn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zp(L,sn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,At),L.deleteBuffer(xe),L.deleteSync(sn),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,at=0){let lt=Math.pow(2,-at),J=Math.floor(I.image.width*lt),At=Math.floor(I.image.height*lt),Ot=Z!==null?Z.x:0,Zt=Z!==null?Z.y:0;nt.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,at,0,0,Ot,Zt,J,At),Rt.unbindTexture()};let g2=L.createFramebuffer(),x2=L.createFramebuffer();this.copyTextureToTexture=function(I,Z,at=null,lt=null,J=0,At=null){At===null&&(J!==0?(Ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=J,J=0):At=0);let Ot,Zt,zt,ie,oe,te,xe,Ne,sn,qe=I.isCompressedTexture?I.mipmaps[At]:I.image;if(at!==null)Ot=at.max.x-at.min.x,Zt=at.max.y-at.min.y,zt=at.isBox3?at.max.z-at.min.z:1,ie=at.min.x,oe=at.min.y,te=at.isBox3?at.min.z:0;else{let Mi=Math.pow(2,-J);Ot=Math.floor(qe.width*Mi),Zt=Math.floor(qe.height*Mi),I.isDataArrayTexture?zt=qe.depth:I.isData3DTexture?zt=Math.floor(qe.depth*Mi):zt=1,ie=0,oe=0,te=0}lt!==null?(xe=lt.x,Ne=lt.y,sn=lt.z):(xe=0,Ne=0,sn=0);let ze=$t.convert(Z.format),ee=$t.convert(Z.type),$e;Z.isData3DTexture?(nt.setTexture3D(Z,0),$e=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(nt.setTexture2DArray(Z,0),$e=L.TEXTURE_2D_ARRAY):(nt.setTexture2D(Z,0),$e=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let be=L.getParameter(L.UNPACK_ROW_LENGTH),ai=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Do=L.getParameter(L.UNPACK_SKIP_PIXELS),li=L.getParameter(L.UNPACK_SKIP_ROWS),ja=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,qe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ie),L.pixelStorei(L.UNPACK_SKIP_ROWS,oe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,te);let Ke=I.isDataArrayTexture||I.isData3DTexture,bi=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let Mi=K.get(I),Hn=K.get(Z),$n=K.get(Mi.__renderTarget),lu=K.get(Hn.__renderTarget);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,$n.__webglFramebuffer),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,lu.__webglFramebuffer);for(let Hr=0;Hr<zt;Hr++)Ke&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,K.get(I).__webglTexture,J,te+Hr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,K.get(Z).__webglTexture,At,sn+Hr)),L.blitFramebuffer(ie,oe,Ot,Zt,xe,Ne,Ot,Zt,L.DEPTH_BUFFER_BIT,L.NEAREST);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||K.has(I)){let Mi=K.get(I),Hn=K.get(Z);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,g2),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,x2);for(let $n=0;$n<zt;$n++)Ke?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mi.__webglTexture,J,te+$n):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mi.__webglTexture,J),bi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Hn.__webglTexture,At,sn+$n):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Hn.__webglTexture,At),J!==0?L.blitFramebuffer(ie,oe,Ot,Zt,xe,Ne,Ot,Zt,L.COLOR_BUFFER_BIT,L.NEAREST):bi?L.copyTexSubImage3D($e,At,xe,Ne,sn+$n,ie,oe,Ot,Zt):L.copyTexSubImage2D($e,At,xe,Ne,ie,oe,Ot,Zt);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bi?I.isDataTexture||I.isData3DTexture?L.texSubImage3D($e,At,xe,Ne,sn,Ot,Zt,zt,ze,ee,qe.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D($e,At,xe,Ne,sn,Ot,Zt,zt,ze,qe.data):L.texSubImage3D($e,At,xe,Ne,sn,Ot,Zt,zt,ze,ee,qe):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,At,xe,Ne,Ot,Zt,ze,ee,qe.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,At,xe,Ne,qe.width,qe.height,ze,qe.data):L.texSubImage2D(L.TEXTURE_2D,At,xe,Ne,Ot,Zt,ze,ee,qe);L.pixelStorei(L.UNPACK_ROW_LENGTH,be),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ai),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Do),L.pixelStorei(L.UNPACK_SKIP_ROWS,li),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ja),At===0&&Z.generateMipmaps&&L.generateMipmap($e),Rt.unbindTexture()},this.initRenderTarget=function(I){K.get(I).__webglFramebuffer===void 0&&nt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?nt.setTextureCube(I,0):I.isData3DTexture?nt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?nt.setTexture2DArray(I,0):nt.setTexture2D(I,0),Rt.unbindTexture()},this.resetState=function(){M=0,w=0,A=null,Rt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var xr={Attack:{name:"Accurate",move:"Thrust",bonus:3},Strength:{name:"Aggressive",bonus:3},Defense:{name:"Defensive",bonus:3}},ya={fists:{name:"Unarmed",hands:0,ticks:4,accuracy:0,power:0,reach:1.34},dagger:{name:"Wooden dagger",hands:1,ticks:3,accuracy:10,power:1,reach:1.49,length:.335},shortSword:{name:"Wooden short sword",hands:1,ticks:4,accuracy:18,power:2,reach:1.63,length:.63},longSword:{name:"Wooden longsword",hands:2,ticks:6,accuracy:24,power:4,reach:1.79,length:.98}},Cf={name:"Wooden shield",slot:"offhand",defense:24,about:"Strapped willow planks. Requires a one-handed weapon. +24 guard."},lo=["dagger","shortSword","longSword","shield"],x0=Object.fromEntries(lo.map(i=>{if(i==="shield")return[i,Cf];let t=ya[i];return[i,{name:t.name,slot:"weapon",about:(t.hands===1?"One hand":"Two hands")+" \xB7 "+(t.ticks*.6).toFixed(1)+"s \xB7 +"+t.accuracy+" accuracy \xB7 +"+t.power+" power."}]})),ii=i=>ya[i.equipment.weapon?.id??"fists"];function Am(i,t,e){let n=e?x0[e]?.slot??(e==="torch"?"offhand":null):null;if(e&&(!n||i.equipment[n]?.id!==e))return"That isn\u2019t equipped.";let s=e?null:i.bag[t],r=n??(s?.id==="torch"?"offhand":x0[s?.id]?.slot);if(!r)return"You can\u2019t equip that.";if(s?.id==="shield"&&ii(i).hands!==1)return"Equip a one-handed weapon first.";if(s&&r==="offhand"&&ii(i).hands===2)return"The longsword takes both hands.";let a={...i.equipment,[r]:s},o=i.bag.slice();s&&(o[t]=null);let c=[i.equipment[r]],l=ya[a.weapon?.id??"fists"].hands;a.offhand&&(l===2||!l&&a.offhand.id==="shield")&&(c.push(a.offhand),a.offhand=null);for(let h of c){if(!h)continue;let u=s&&!o[t]?t:o.indexOf(null);if(u<0)return"Make room in your bag first.";o[u]=h}i.equipment=a,i.bag=o}var as=28,Oe={...x0,pork:{name:"Boar cut",about:"A thick cut of wild pork. Roast it at the quayside grill."},chop:{name:"Roast chop",food:6,about:"Crackling on one side. Charcoal on the other."},tusk:{name:"Boar tusk",about:"Ione buys these for the carver who makes her hairpins."},coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},torch:{name:"Pitch torch",slot:"offhand",about:"Pine heartwood bound in pitch-soaked linen. Equip it to light the way."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},rn={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},yr={chop:{level:1,cost:{pork:1},ticks:5,xp:15},grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},va={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{tusk:9,pork:3,fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{chop:7,grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},y0=["Fishing","Cooking",...Object.keys(xr),"Vitality"],Xn=i=>9+_r(i.xp.Vitality),Cm=i=>32*(i-1)*(i-1),_r=i=>1+Math.floor(Math.sqrt(i/32)),fi=(i,t)=>i.bag.reduce((e,n)=>e+(n?.id===t?n.qty:0),0),Av=i=>i.bag.filter(Boolean).length,_a=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function Ev(){let i=Array(as).fill(null);return i[0]={id:"line",qty:1},i[1]={id:"torch",qty:1},{equipment:{weapon:null,offhand:null},hp:10,style:"Attack",vitalityRemainder:0,issued:!1,bag:i,xp:Object.fromEntries(y0.map(t=>[t,0])),fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var Cv=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function Rm(i){let t=Ev();if(!i||!Array.isArray(i.bag)||i.bag.length!==as)return t;let e=r=>Object.hasOwn(Oe,r?.id)&&_a(r.qty)&&(Oe[r.id].stack||r.qty===1);t.bag=i.bag.map(r=>e(r)?{id:r.id,qty:r.qty}:null);for(let r of["fed","pending","casts","tick"])_a(i[r])&&(t[r]=i[r]);for(let r of["credit","paid","shrine"])t[r]=i[r]===!0;for(let r of y0)_a(i.xp?.[r])&&(t.xp[r]=i.xp[r]);Cv.includes(i.breakfast)&&(t.breakfast=i.breakfast),Array.isArray(i.ground)&&(t.ground=i.ground.filter(r=>e(r)&&Array.isArray(r.point)&&r.point.length===2&&r.point.every(Number.isFinite)).slice(0,as)),t.issued=i.issued===!0,Object.hasOwn(xr,i.style)&&(t.style=i.style),t.hp=_a(i.hp)?Math.min(i.hp,Xn(t)):Xn(t),t.vitalityRemainder=_a(i.vitalityRemainder)?i.vitalityRemainder%3:0;let n=i.equipment?.weapon;e(n)&&Oe[n.id].slot==="weapon"&&(t.equipment.weapon={id:n.id,qty:1});let s=i.equipment?.offhand;if(e(s)&&Oe[s.id].slot==="offhand"&&ii(t).hands!==2&&(s.id!=="shield"||ii(t).hands===1)&&(t.equipment.offhand={id:s.id,qty:1}),!i.equipment&&!fi(t,"torch")&&!t.ground.some(r=>r.id==="torch")){let r=t.bag.indexOf(null),a={id:"torch",qty:1};r<0?t.equipment.offhand=a:t.bag[r]=a}return t}function Ds(i,t={},e={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(t)){let a=r;for(let o=0;o<n.length&&a;o++){if(n[o]?.id!==s)continue;let c=Math.min(a,n[o].qty);a-=c,(n[o].qty-=c)||(n[o]=null)}if(a)return"You need "+r+" "+Oe[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(e)){let a=r;if(!a)continue;let o=Oe[s].stack,c=o&&n.find(l=>l?.id===s);if(c){c.qty+=a;continue}for(;a>0;){let l=n.indexOf(null);if(l<0)return"Bag full. Sell or drop something to make room.";let h=o?a:1;n[l]={id:s,qty:h},a-=h}}i.bag=n}function ks(i,t=0){t&&!i.paid&&(i.pending+=t,i.paid=!0),i.pending&&!Ds(i,{},{coin:i.pending})&&(i.pending=0)}function Rf(i,t,e,n){let s=va[t],r=(n?s?.buys:s?.stock)?.[e];return Number.isFinite(r)?n&&t==="fish"&&e==="fish"&&i.credit?r+1:r:null}var Em=Object.keys(rn),Fl=i=>Em[Math.floor(i/50)%Em.length];function Ol(i,t){return rn[t].gear.filter(e=>fi(i,e)).at(-1)}function co(i,t,e){let n=Object.hasOwn(rn,t)?rn[t]:null,s=n||(Object.hasOwn(yr,e)?yr[e]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(_r(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!Ol(i,t))return"Get a "+Oe[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[a,o]of Object.entries(s.cost??{}))if(fi(i,a)<o)return"Missing "+Oe[a].name.toLowerCase()+".";if(n&&Av(i)===as)return"Bag full. Sell your catch at the fish stall."}function Im(i,t,e){if(!rn[t])return yr[e].ticks;let n=Ol(i,t);return rn[t].ticks-(n==="net"?2:n==="rod"?1:0)}function Nl(i,t,e){let n=_r(i.xp[t]);i.xp[t]+=e;let s=_r(i.xp[t]);return{skill:t,xp:e,level:s,up:n<s}}function vr(i,t){let{type:e,id:n,shop:s,index:r}=t,a=Number.isInteger(r)?i.bag[r]:null;switch(e){case"buy":case"sell":{let o=e==="sell",c=t.qty??1,l=Rf(i,s,n,o);if(l===null||!_a(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!o&&["rod","net","line"].includes(n)&&(c>1||fi(i,n)))return{error:"You already have that tool."};let h={[n]:c},u={coin:l*c},d=Ds(i,o?h:u,o?u:h);return d?{error:d}:(ks(i),{text:(o?"Sold ":"Bought ")+c+" \xD7 "+Oe[n].name+" \xB7 "+(o?"+":"\u2212")+c*l+" obols"})}case"kit":return i.issued?{error:"You already have the practice set."}:Ds(i,{},Object.fromEntries(lo.map(c=>[c,1])))?{error:"Free four bag slots for the practice set."}:(i.issued=!0,{});case"stance":return Object.hasOwn(xr,n)?(i.style=n,{}):{error:"Unknown attack style."};case"equip":case"unequip":{if(e==="unequip"&&!n)return{error:"That isn\u2019t equipped."};if(e==="equip"&&!a)return{error:"Choose an item."};let o=Am(i,r,e==="unequip"?n:null);return o?{error:o}:(ks(i),{})}case"move":return!a||!Number.isInteger(t.to)||t.to<0||t.to>=as?{error:"Choose another slot."}:([i.bag[r],i.bag[t.to]]=[i.bag[t.to],a],{});case"drop":return!a||!Array.isArray(t.point)||t.point.length!==2||!t.point.every(Number.isFinite)||i.ground.length>=as?{error:"Pick something up first."}:(i.ground.push({...a,point:t.point.slice()}),i.bag[r]=null,ks(i),{text:"Dropped "+Oe[a.id].name+"."});case"pickup":{let o=i.ground[r];if(!o||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let c=Ds(i,{},{[o.id]:o.qty});return c?{error:c}:(i.ground.splice(r,1),{text:"Picked up "+Oe[o.id].name+"."})}case"eat":{let o=Oe[a?.id]?.food;if(!o)return{error:"That isn\u2019t a meal."};i.bag[r]=null;let c=Math.min(Xn(i)-i.hp,o);return i.hp+=c,i.fed+=o,ks(i),c?{text:"You recover "+c+" health."}:{text:"+25% Fishing XP for the next "+i.fed+" catches."}}case"catch":{let o=rn[n];if(!Object.hasOwn(rn,n))return{error:"Choose a fishing spot."};let c=co(i,n);if(c)return{error:c};let l=Fl(i.tick)===n,h=l&&(i.casts+1)%7===0,u=Ds(i,o.cost,{[o.catch]:1});if(u)return{error:u};i.casts++;let d=l&&!Ds(i,{},{[h?"pearl":o.catch]:1}),f=o.xp+(l?o.xp/2:0)+(i.fed?o.xp/4:0);return i.fed&&i.fed--,{caught:o.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...Nl(i,"Fishing",f)}}case"cook":{let o=yr[n];if(!Object.hasOwn(yr,n))return{error:"Choose a recipe."};let c=co(i,null,n)||Ds(i,o.cost,{[n]:1});return c?{error:c}:{cooked:n,...Nl(i,"Cooking",o.xp)}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[t.choice];if(typeof c!="string")return{error:"That errand has changed."};if(t.choice==="feed"&&!t.stall){let l=Ds(i,{fish:1});if(l)return{error:l}}if(i.breakfast=c,["jar","hired","regulars"].includes(c)){i.credit=!0;let l=!!Ds(i,{},{grilled:1});return l&&(i.pending+=4),ks(i),{text:"Thaleia now pays 3 obols per sardine. "+(l?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var km=[-2,26],Pm={boar:{name:"Wild boar",level:3,hp:9,guard:8,attack:7,max:2,ticks:5,size:1,loot:[["pork",1],["tusk",.26]],examine:"It has dug up the boundary stone. Nobody has volunteered to put it back."},tusker:{name:"Old Tusk",level:7,hp:19,guard:13,attack:12,max:3,ticks:5,size:1.24,loot:[["pork",1],["tusk",1]],charge:5,examine:"The orchard wall has a gap exactly his width."}},Rv=[["boar",.7,25.8],["boar",3.45,29.1],["boar",-2.6,32.6],["boar",.9,36.8],["tusker",7.6,35.6]],ba=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),Lm=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),Um=i=>(i.size-1)*.85,Pf=(i,t)=>ii(i).reach+Um(t),If=1.8;function _0(i){let t=ii(i),e=s=>_r(i.xp[s])+8+(s===i.style?xr[s].bonus:0),n=i.equipment.offhand?.id==="shield"?Cf.defense:0;return{attack:e("Attack")*(64+t.accuracy),guard:e("Defense")*(64+n),max:1+t.power+Math.floor((e("Strength")-9)/3),ticks:t.ticks,reach:t.reach}}function Iv(i,t){return i>t?1-(t+2)/(2*(i+1)):i/(2*(t+1))}function Dm(i,t,e,n){return i()<Iv(t,e)?1+Math.floor(i()*n):0}function Pv(i,t,e){if(!e)return[];let n=Xn(i),s=e*4+i.vitalityRemainder;i.vitalityRemainder=s%3;let r=[Nl(i,t,4*e),Nl(i,"Vitality",Math.floor(s/3))];return i.hp+=Xn(i)-n,r}function Nm(i,t,e=Math.random){let n=Rv.map(([v,y,b],M)=>({id:"game-"+M,type:v,spec:Pm[v],home:[y,b],point:[y,b],yaw:M*1.8,hp:Pm[v].hp,next:0,dead:0,steps:0,rest:3+M*2,goal:null})),s=null,r=!1,a=null,o=null,c=0,l=0,h=0,u=0,d=(v,y,b)=>ba(v,y.point)<=b+.21+Um(y.spec)&&t.clear(v,y.point);function f(){s&&(s.rest=l+5),s=null,r=!1,a=o=null}function m(){r=!1,a=null}function g(v,y){let b=n.find(M=>M.id===v);return!b||b.dead||!d(y,b,If)?!1:(s!==b&&(f(),s=b,b.goal=null,b.steps=0,b.next=Math.max(b.next,l+3)),r=!0,!0)}function x(v,y,b){let M=ba(v.point,y);if(M<.001)return;let w=Math.min(1,b/M),A=v.point.map((T,S)=>T+(y[S]-T)*w);if(!t.clear(v.point,A)){v.goal=null;return}v.yaw=Lm(v.point,y),v.point=A}function p(v,y,b){if(v.dead){if(l<v.dead)return;v.dead=0,v.point=v.home.slice(),v.hp=v.spec.hp,v.rest=l+4}if(!(b===v.id||l<v.rest)){if(v.hp<v.spec.hp&&v.hp++,!v.goal){let M=(y*7+l)*2.39996,w=1.34+.51*Math.sin(M*4),A=[v.home[0]+Math.sin(M)*w,v.home[1]+Math.cos(M)*w];v.goal=t.clear(v.point,A)?A:v.home.slice()}x(v,v.goal,.33),(!v.goal||ba(v.point,v.goal)<.01)&&(v.goal=null,v.rest=l+5+(l+y)%8)}}function _(v,y,b){if(v<=l)return[];l=v;let M=[];if(n.forEach((R,F)=>{R!==s&&p(R,F,b)}),!s)return l>=u&&i.hp<Xn(i)&&(i.hp++,u=l+9,M.push({type:"heal"})),M;let w=s,A=w.spec;u=l+12;let T=ba(y,w.point);if(T>5||ba(y,w.home)>6||!t.clear(y,w.point))return f(),[{type:"escape"}];let S=(R,F={})=>M.push({type:R,id:w.id,...F});if(w.yaw=Lm(w.point,o?.aim??y),a&&l>=a.at){if(d(y,w,a.reach)){let R=Math.min(w.hp,Dm(e,a.attack,A.guard*64,a.max));if(w.hp-=R,S("strike",{damage:R,gains:Pv(i,a.style,R)}),!w.hp){w.dead=l+24;let F=[];for(let[D,N]of A.loot)e()<N&&F.push(D);return S("slain",{drops:F}),f(),M}}a=null}if(o&&l>=o.at){let R=o.aim,F=R?ba(y,R)<.89:d(y,w,If),D=F?R?A.charge:Dm(e,A.attack*64,_0(i).guard,A.max):0;if(i.hp=Math.max(0,i.hp-D),S("hurt",{damage:D,avoided:!F,blocked:F&&D===0}),o=null,!i.hp)return i.hp=Xn(i),w.hp=A.hp,f(),S("defeat"),M}if(!r&&b===w.id)return M;let E=Pf(i,A);if(!o&&r&&T<E-.12&&T>.001&&x(w,y,Math.max(-.38,T-E)),!o&&!d(y,w,ii(i).reach))return!r&&T>3.2?(f(),S("escape"),M):(x(w,y,Math.min(.72,Math.max(0,T-E))),M);if(r&&!a&&l>=c&&d(y,w,ii(i).reach)){let R=_0(i);a={...R,style:i.style,at:l+1},c=l+R.ticks,S("swing",{weapon:i.equipment.weapon?.id,style:i.style})}if(!o&&l>=w.next&&d(y,w,If)){let R=A.charge&&++w.steps%3===2;o={at:l+(R?3:1),aim:R?y.slice():null},w.next=l+A.ticks+(R?2:0),S(R?"charge":"lunge",{aim:o.aim})}return M}return{herd:n,engage:g,interrupt:m,step:_,leave:f,get active(){return s},get attacking(){return r},get canEat(){return l>=h},eat(){h=l+3,s&&(c=Math.max(l,c)+2)}}}var Bl={value:0};function ls(i,t,e=1){let n=typeof t=="function"?t:s=>Math.max(0,t-s.y)*e;return i.traverse(s=>{s.isMesh&&(s.userData.wind=n)}),i}function Fm(i){i.uniforms.harborTime=Bl,i.vertexShader=`attribute float freeEdge;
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
}`)}var Om=new oa({depthPacking:h0,side:Ce});Om.onBeforeCompile=Fm;var v0;function Bm(i,t){if(!v0){let e=i.material;v0=e.clone(),v0.onBeforeCompile=(n,s)=>{e.onBeforeCompile(n,s),Fm(n)}}i.geometry.setAttribute("freeEdge",new Qe(t,1)),i.material=v0,i.customDepthMaterial=Om}var dt=Math.PI,Pt=dt*2,k=Math.sin,X=Math.cos,bt=(...i)=>new G(...i),Ht=(i,t,e)=>Math.max(t,Math.min(i,e));function ke(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function V(i,t=0,e=0,n=0,s=0){let r=new Ms;return r.position.set(t,e,n),r.rotation.y=s,i?.add(r),r}var zm=new ni({vertexColors:!0,roughness:.91,side:Ce}),Lv=new hr().toNonIndexed(),Dv=new fr(1,0),kv=new fr(1,1);function bn(i,t,e,n=0,s=0,r=0){let a=new ge(t,e);return i.add(a),a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,a}function Df(i,t,e,n,s,r,a=1,o=1,c=1){let l=bn(i,e,zm,n,s,r);return l.scale.set(a,o,c),l.userData.pigment=new Vt(t),l}var H=(i,t,e,n,s,r,a,o)=>Df(i,t,Lv,e,n,s,r,a,o),$=(i,t,e,n,s,r,a=r,o=r,c=!1)=>Df(i,t,c?kv:Dv,e,n,s,r,a,o);function Qt(i,t,e){let n=new Me;return n.setAttribute("position",new se(e.flat(),3)),n.computeVertexNormals(),Df(i,t,n,0,0,0)}function tn(i,t,e,n=10,s=dt/n){let r=[],a=e.map(([o,c,l=c,h=0,u=0,d=0])=>Array.from({length:n},(f,m)=>{let g=m*Pt/n+s+d;return[h+c*k(g),o,u+l*X(g)]}));for(let o=1;o<a.length;o++){let c=a[o-1],l=a[o];for(let h=0;h<n;h++){let u=(h+1)%n;r.push(c[h],c[u],l[h],l[h],c[u],l[u]),o===1&&h&&u&&r.push(c[0],c[u],c[h]),o===a.length-1&&h&&u&&r.push(l[0],l[h],l[u])}}return Qt(i,t,r)}function it(i,t,e,n,s,r,a,o=r,c=12){let l=tn(i,t,[[-a/2,r],[a/2,o]],c);return l.position.set(e,n,s),l}function ft(i,t,e,n,s,r=s,a=7){let o=bt(...e),c=bt(...n),l=o.clone().lerp(c,.5),h=it(i,t,l.x,l.y,l.z,s,o.distanceTo(c),r,a);return h.quaternion.setFromUnitVectors(bt(0,1,0),c.sub(o).normalize()),h}function Te(i,t,e,n,s=n,r=7){for(let a=1;a<e.length;a++)ft(i,t,e[a-1],e[a],n+(s-n)*(a-1)/(e.length-1),n+(s-n)*a/(e.length-1),r)}function Bt(i){let t=0,e=[];i.traverse(d=>{d.isMesh&&(e.push(d),t+=d.geometry.attributes.position.count)});let n=e.some(d=>d.userData.wind||d.geometry.attributes.freeEdge)?new Float32Array(t):null,s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=bt(),c=new me,l=new he;i.updateWorldMatrix(!0,!0);let h=i.matrixWorld.clone().invert(),u=0;for(let d of e){c.multiplyMatrices(h,d.matrixWorld),l.getNormalMatrix(c);let{position:f,normal:m,color:g}=d.geometry.attributes,x=d.userData.pigment;for(let p=0;p<f.count;p++)o.fromBufferAttribute(f,p).applyMatrix4(c),o.toArray(s,u),n&&(n[u/3]=d.userData.wind?.(o)??d.geometry.attributes.freeEdge?.getX(p)??0),o.fromBufferAttribute(m,p).applyNormalMatrix(l).toArray(r,u),g?o.fromBufferAttribute(g,p).toArray(a,u):x.toArray(a,u),u+=3}if(i.clear(),t){let d=new Me;for(let[m,g]of Object.entries({position:s,normal:r,color:a}))d.setAttribute(m,new Qe(g,3));let f=bn(i,d,zm);n&&Bm(f,n)}return i}var Lf;function cs(i,t,e,n,s,r=s){if(!Lf){let o=document.createElement("canvas");o.width=o.height=64;let c=o.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(40,18,24,.56)"),l.addColorStop(.55,"rgba(51,26,21,.22)"),l.addColorStop(1,"rgba(61,42,40,0)"),c.fillStyle=l,c.fillRect(0,0,64,64),Lf=new De({map:new An(o),transparent:!0,depthWrite:!1})}let a=bn(i,new cn(s,r),Lf,t,e,n);return a.castShadow=a.receiveShadow=!1,a.rotation.x=-dt/2,a}function b0(i){i.traverse(t=>t.geometry?.dispose()),i.removeFromParent()}var Re=(i,t=1)=>new Vt(i).multiplyScalar(t),ho=(i,t,e)=>new Vt(i).lerp(new Vt(t),e),Un="#773e20",Wi="#472519",Mn="#d69236",Us="#ffd577";var kf=new Map;function Uv(i,t){if(!kf.has(t)){let s=ke(4831),r=new Uint8Array(16384*4);for(let c=0;c<16384;c++){let h=255-(t?14*((c+(c>>7))%2)+7*((c>>7)%3):0)-s()*(t?56:39);r.set([h,h,h,255],4*c)}let a=new ss(r,128,128);a.wrapS=a.wrapT=is,a.generateMipmaps=!0,a.minFilter=Ti,a.magFilter=Tn,a.needsUpdate=!0;let o=i.material.clone();o.map=a,o.color.multiplyScalar(1.025),kf.set(t,o)}i.material=kf.get(t);let e=i.geometry.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=t?2.77:4.53;n[2*s]=r*(e.getX(s)+e.getZ(s)*.74),n[2*s+1]=r*(e.getY(s)-e.getZ(s)*.33)}i.geometry.setAttribute("uv",new se(n,2))}function qn(i,t,e){let n=V(i);return n.name=t,e(n),Bt(n),Uv(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(t)),n}function Xi(i,t,e,{closed:n=!0,cap:s=n}={}){let r=[],a=[],o=[],c=Re(t),l=e[0].length,h=(...g)=>{for(let x of g){r.push(x),a.push([x[0],x[1],x[2]]);let p=x[3]??1;o.push(c.r*p,c.g*p,c.b*p)}};for(let g=1;g<e.length;g++){let x=e[g-1],p=e[g];for(let _=0;_<(n?l:l-1);_++){let v=(_+1)%l;(g+_)%2?(h(x[_],x[v],p[_]),h(x[v],p[v],p[_])):(h(x[_],x[v],p[v]),h(x[_],p[v],p[_])),s&&_>0&&v&&(g===1&&h(x[0],x[v],x[_]),g===e.length-1&&h(p[0],p[_],p[v]))}}let u=Qt(i,t,a),d=u.geometry.attributes.normal,f=new Map,m=bt();for(let g=0;g<r.length;g++){let x=r[g];f.has(x)||f.set(x,bt()),f.get(x).add(m.fromBufferAttribute(d,g))}for(let g of f.values())g.normalize();for(let g=0;g<r.length;g++){let x=f.get(r[g]);m.fromBufferAttribute(d,g),m.dot(x)>.46&&m.lerp(x,n?.265:.155).normalize(),d.setXYZ(g,m.x,m.y,m.z)}return u.geometry.setAttribute("color",new se(o,3)),u}function Ue(i,t,e,n=12,s=null,r=!0){return Xi(i,t,e.map(([a,o,c=o,l=0,h=0,u=1],d)=>Array.from({length:n},(f,m)=>{let g=Pt*m/n,x=[l+o*k(g),a,h+c*X(g),u];return s?s(x,g,d,m):x})),{cap:r})}function Se(i,t,e,n=7,s=[0,0,1]){let r=bt(...s),a=e.map(c=>bt(c[0],c[1],c[2])),o=e.map(([c,l,h,u,d=u,f=1],m)=>{let g=a[Math.min(m+1,a.length-1)].clone().sub(a[Math.max(m-1,0)]).normalize();Math.abs(g.dot(r))>.998&&(r=Math.abs(g.x)<.8?bt(1,0,0):bt(0,1,0));let x=g.clone().cross(r).normalize();return r=x.clone().cross(g).normalize(),Array.from({length:n},(p,_)=>{let v=Pt*(_+.5)/n;return[...a[m].clone().addScaledVector(x,u*k(v)).addScaledVector(r,d*X(v)).toArray(),f*(.94+.06*X(v))]})});return Xi(i,t,o)}function qi(i,t,e){return Xi(i,t,e,{closed:!1})}var uo=i=>Ht(i,0,1);var Nv="#be7136",Vm="#fdc779",Ma="#63351e",Uf="#934622",br="#d79342",Sa={offset:.178,radius:.023};function Nf(i){let t=V(i,.048,0,.094);t.name="Forearm strap";let e=[[.085,0],[.077,-.098]];for(let n=1;n<=12;n++)e.push([.077*X(dt*n/12),-.098-.077*k(dt*n/12)]);e.push([-.085,0]);for(let n=1;n<e.length;n++){let[s,r]=e[n-1],[a,o]=e[n],c=H(t,Ma,0,(s+a)/2,(r+o)/2,.064,Math.hypot(a-s,o-r)+.004,.012);c.rotation.x=Math.atan2(o-r,a-s);for(let l of[-1,1])ft(t,Uf,[l*.026,s,r-.005],[l*.026,a,o-.005],.003)}for(let n of[-1,1]){H(t,Uf,0,.096*n,-.006,.071,.04,.014);for(let s of[-.022,.022])$(t,br,s,.098*n,-.015,.006)}return t}function Ff(i,t){if(t==="shield"){let l=-Sa.offset;it(i,Ma,l,0,0,Sa.radius,.244);for(let u of[-1,1])it(i,br,l,.092*u,0,.026,.013);for(let u of[-1,1])H(i,Ma,l,u*.11,.057,.042,.028,.118);for(let u=-3;u<=3;u++){let d=u*.074,f=Math.sqrt(.277**2-(Math.abs(d)+.037)**2);H(i,u%2?"#94552d":"#a86635",d,0,.103,.071,2*f,.01)}for(let u of[-1,1]){H(i,Ma,0,.117*u,.094,.432,.033,.017);for(let d of[-.19,.19])$(i,br,d,.117*u,.083,.009)}let h=V(i,0,0,.104);h.rotation.x=dt/2,tn(h,"#643720",[[0,.29],[.028,.311],[.055,.307],[.061,.277]],24),it(h,br,0,.053,0,.305,.016,.302,24),it(h,"#6c3218",0,.061,0,.275,.01,.274,24);for(let u=-4;u<=4;u++){let d=.06*u,f=(m,g)=>[m,.068,g*Math.sqrt(.272**2-m*m)];for(let m=-2;m<2;m++){let g=d+m*.0146,x=g+.0146,p=f(g,-1),_=f(g,1),v=f(x,1),y=f(x,-1);Qt(h,u%2?"#b97438":"#ca8843",[p,_,v,v,y,p])}}for(let u=0;u<12;u++){let d=Pt*u/12;$(h,Vm,.288*k(d),.065,.288*X(d),.012);let f=(m,g)=>[g*k(d+m),.07,g*X(d+m)];Qt(h,u%2?"#91492b":"#f0bd63",[f(-.19,.083),f(.19,.083),f(0,u%2?.17:.225)])}tn(h,br,[[.067,.107],[.078,.112],[.087,.092],[.118,.061],[.13,.024]],14);return}let e=ya[t],n=e.hands===2,s=n?-.314:-.128,r=.11,a=n?.151:.105;ft(i,Ma,[0,s,0],[0,r,0],.026);for(let l=s+.014;l<r-.008;l+=.031)it(i,Uf,0,l,0,.028,.025,.027,9).rotation.z=.1;it(i,Nv,0,s,0,.041,.042,.038,9),it(i,br,0,s+.02,0,.042,.014,.043,9),H(i,Ma,0,r,0,a*2,.043,.053);for(let l of[-1,1])H(i,br,l*a,r+.007,0,.028,.057,.059).rotation.z=l*.24,it(i,br,0,r,.029*l,.022,.008,.022,8).rotation.x=dt/2;let o=e.length,c=[[.126,.038],[.169,.046],[.127+.73*o,t==="dagger"?.054:.036],[.127+o,.003]];for(let l=1;l<c.length;l++){let[h,u]=c[l-1],[d,f]=c[l];for(let m of[-1,1])for(let g of[-1,1]){let x=[0,h,.021*g],p=[m*u,h,0],_=[m*f,d,0],v=[0,d,(l===3?.003:.021)*g];Qt(i,m*g>0?"#e7a95e":"#bf723a",[x,p,_,_,v,x]),ft(i,Vm,p,_,.0035,.0035,4)}}for(let l of[-1,1])ft(i,"#935022",[0,.184,.021*l],[0,.123+o*.673,.021*l],.004,.001)}function Hm(i,t){let e=V(i);Ff(e,t),e.rotation.x=dt/2,t==="shield"?(Nf(e),e.rotation.x=-dt/2):e.position.z=-ya[t].length*.44}var zl={brass:["#fff8b2","#ffd560","#d48723","#874021"],bronze:["#ffe299","#dc9148","#a35426","#5c2920"],ash:["#ffd795","#be7941","#8c4325","#482018"],iron:["#fffbea","#c2dfe1","#7293a2","#354056"],flax:["#ffffd8","#f8db94","#cd9551","#85532b"],pine:["#c8f09a","#80bd69","#43835c","#1f4544"],plum:["#ffe0f6","#db91cd","#99558e","#55345e"],sea:["#88e8ed","#4595bb","#23537b","#152e4c"],jade:["#a5eee1","#4fb7ac","#286770","#193445"],reef:["#ffde87","#ff8d51","#cc4841","#752438"],rose:["#ffc6a4","#ed806d","#c14756","#642745"],wine:["#ffab87","#d6533f","#9f2d2c","#541b28"],roast:["#fff0a0","#ffb444","#c86626","#763429"]};function M0(i){return i>=50?3:i>=10?2:i>1?1:0}var Ze={west:-5.5,east:46.5,north:-22,south:20},Cn={west:-5.5,east:110.5,north:-68,south:68},Yi=[14.5,-13.5],S0=[14.5,0],Zi=[21,12.5],Gm=[16.6,8.64],Ns=(i=0,t=0)=>[Yi[0]+i,Yi[1]+t],ji=(i=0,t=0)=>[Zi[0]+i,Zi[1]+t],w0=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],Wm=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],T0=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],A0=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],Vl=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],We={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},Hl=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],Of={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},Ta=[...[49,51.3,53.6,55.9].map(i=>[i,15,13]),...[43,45.3,47.6].map(i=>[i,21,7])],Gl=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],Wl=(i,t)=>i>=Ze.west&&i<=Ze.east&&t>=Ze.north&&t<=Ze.south,wa=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Mr=(i,t)=>Math.abs(i-We.x-.45*Math.sin(t*.36)-.32*Math.cos(t*.68)),Bf=(i,t)=>Math.abs(i-We.x)<=4.55&&We.crossings.some(e=>Math.abs(t-e)<=1.85);function Be(i,t){let e=Math.max(0,i-46.5,-22-t,t-20),n=Mr(i,t),s=wa((e-4)/21)*wa((n-4)/16),r=.79+.64*Math.sin(.095*i+.04*t)+.58*Math.cos(.146*t-.031*i)+.16*Math.cos(.32*i)*Math.sin(.28*t),a=wa(Math.max((i-106)/11,(Math.abs(t)-62)/12));return r*s+a*(6+1.9*Math.sin(.43*i+.2*t))-1.62*wa((3.38-n)/1.3)-.53*wa((-i-3.7)/2.31)*wa((e-1)/9)}var Nn=(i,t)=>Bf(i,t)?0:Be(i,t);function Xm(i){let t=[],e=[],n=[];for(let o=0;o<i;o++){let c=t.length/3;for(let l=0;l<=9;l++)for(let h=0;h<8;h++){let u=h*Pt/8,d=l/9;if(t.push(X(u),d,k(u)),e.push(o*2.4,o?1:0,o?.64+.22*k(o*4.3):1),l<9){let f=c+l*8+h,m=c+l*8+(h+1)%8;n.push(f,f+8,m,m,f+8,m+8)}}}let a=new Me;return a.setAttribute("position",new se(t,3)),a.setAttribute("part",new se(e,3)),a.setIndex(n),a.boundingSphere=new Fi(bt(0,.57,0),1.75),a}var Fv=Xm(8),Ov=Xm(1);function Bv(i,t){return new vn({uniforms:{clock:i,seed:{value:t}},transparent:!0,side:Ce,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
   }`})}function zv(i,t,e){let n=new Me,s=[];for(let o=0;o<16;o++)s.push(k(o*8.37)*.26,o/16,X(o*3.82)*.27);n.setAttribute("position",new se(s,3));let r=new vn({uniforms:{clock:t,seed:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,seed; varying float life;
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
   }`}),a=new ur(n,r);a.renderOrder=3,i.add(a)}function Vv(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[n,s]of[[0,1],[.11,.62],[.32,.21],[.62,.048],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new An(i)}function zf(i){let t=V(i);it(t,"#76452b",0,.103,0,.032,.71,.05,9);for(let e=0;e<6;e++)it(t,e%2?"#4e3024":"#a56837",0,-.153+e*.049,0,.043,.044,.043,9);for(let e of[-.227,.176,.379])it(t,"#e89945",0,e,0,.053,.032,.054,10);it(t,"#44261c",0,.452,0,.054,.156,.102,10);for(let e=0;e<5;e++)it(t,e%2?"#66351d":"#bd652a",0,.415+e*.032,0,.077+e*.006,.029,.085+e*.006,9);return Bt(t)}function qm(i){let t={value:0},e={value:0},n=[],s=Vv(),r=Array.from({length:6},()=>{let b=new la("#ffab5a",0,7,1.7);return i.add(b),b});function a(b,M,w,A,T,S=!1){let E=new xl(new sa({map:s,color:"#ff982c",transparent:!0,blending:El,depthWrite:!1}));E.scale.setScalar(T),E.position.y=M,E.raycast=()=>{},E.renderOrder=2,b.add(E);let R={parent:b,power:w,range:A,onlyNight:S,glow:E,position:bt(),seed:n.length*3.427};return n.push(R),R}function o(b,M,w,A,T,S=!1){let E=V(b);E.scale.set(w,M,w);let R=a(b,M*.37,A,T,Math.max(w*3,M*2.64)),F=new ge(S?Ov:Fv,Bv(t,R.seed));return F.renderOrder=1,E.add(F),S||zv(E,t,R.seed),R}let c=new De({color:"#976034"}),l=new Vt("#b97630"),h=new Vt("#ffde79"),u=new De({color:"#ffbd53",transparent:!0,opacity:0,depthWrite:!1}),d=new cn(.99,1.168);function f(b){let M=new ge(d,u);b.localToWorld(M.position.set(0,0,.037)),b.getWorldQuaternion(M.quaternion),i.add(M)}function m(b,M,w,A=0){let T=V(i,b,M,w,A);H(T,"#462f26",0,.1,0,.17,.59,.128),ft(T,"#524032",[0,.39,0],[0,.39,.51],.036),ft(T,"#4b3931",[0,.13,.02],[0,.39,.39],.029),ft(T,"#b98c4a",[0,.39,.43],[0,.237,.43],.022);for(let E of[-1,1]){it(T,"#83502c",0,E*.18,.43,.177,.062,.167,8);for(let R of[-1,1])H(T,"#543323",E*.087,0,.43+R*.087,.028,.352,.028)}it(T,"#ac6932",0,.227,.43,.189,.087,.037,8),Bt(T);let S=V(T,0,0,.43);S.add(new ge(new Ml(.12,.12,.32,8),c)),a(S,0,6.4,6.2,2.13,!0)}let g=zf(i),x=o(V(g,0,.55,0),.52,.271,4.9,6.1),p=new la("#ffad57",0,6.1,1.29);i.add(p);let _=bt(0,1,0),v=bt(),y=0;return{night:e,flame:o,lantern:m,windowAt:f,torch:g,setNight(b){y=Number(b)},update(b,M,w,A,T){t.value=b,e.value+=Ht(y-e.value,-M*.97,M*.97);let S=e.value;c.color.copy(l).lerp(h,S),u.opacity=S*.91,g.visible=T,T&&(v.set(.35+.034*k(3*b),1,.29).normalize().applyQuaternion(A.root.getWorldQuaternion(g.quaternion)),g.position.copy(A.carryTorch(b,v)),g.quaternion.setFromUnitVectors(_,v)),p.intensity=0;let E=[];for(let F of n){let{glow:D,seed:N,onlyNight:U,power:Q,range:B}=F;if(F===x&&!T)continue;D.getWorldPosition(F.position);let ot=.95+.061*k(b*8+N)+.043*k(b*13.73-N)+.033*k(b*2.17),et=w.distanceTo(F.position);D.material.opacity=ot*(U?S*.51:.18+.22*S),F.strength=ot*Q*(U?S:.49+.51*S),F===x?(p.position.copy(F.position).addScaledVector(v,.21),p.intensity=F.strength):et<B+16&&F.strength>0&&(F.weight=F.strength/(4+et*et),E.push(F))}E.sort((F,D)=>D.weight-F.weight);let R=E[r.length]?.weight??0;for(let[F,D]of r.entries()){let N=E[F];if(!N){D.intensity=0;continue}D.position.copy(N.position),D.distance=N.range,D.intensity=N.strength*Ht(3*(1-R/N.weight),0,1)}}}}var{brass:Fs,bronze:Ym,ash:fo,iron:Aa,flax:Ei,jade:Zm,sea:Hv,pine:Vf,reef:Hf,plum:Jm,rose:Xl,wine:Wf,roast:Gf}=zl,C0="#352029";function Gv(i,t){let e=[[[0,0,1]],[[-.065,-.027,1],[.058,.048,1]],[[-.093,-.05,3],[.09,.05,2],[-.052,.09,1]],[[-.098,-.06,6],[.094,-.04,3],[-.02,.093,2]]][t];for(let[n,s,r]of e){let a=V(i,n,0,s),o=t?.095:.133;for(let l=0;l<r;l++)it(a,Fs[2],0,.012+l*.027,0,o,.023,o,14),it(a,Fs[1],0,.023+l*.027,0,o,.006,o*.97,14);let c=.027*r;it(a,Fs[2],0,c,0,o*.77,.007,o*.77,14),$(a,Fs[0],-.012,c+.006,0,o*.41,.009,o*.175);for(let l of[-1,1])ft(a,Fs[0],[.012,c+.005,0],[.049,c+.005,l*.026],.006,.011,5)}}function Wv(i){let t=(e,n)=>[n*X(e),.245-.77*n,n*k(e)];for(let e=0;e<14;e++){let n=e*Pt/14;for(let s of[.275,.214,.145,.084]){let r=t(n,s);for(let a of[-1,1])ft(i,Ei[1],r,t(n+a*.266,s-.066),.008,.008,5);ft(i,Zm[2],r,t(n+Pt/14,s),.013,.013,5)}e%2===0&&$(i,Aa[2],...t(n,.278),.047,.036,.047,!0),Qt(i,Zm[e%3?2:1],[t(n,.278),t(n+Pt/14,.278),[0,.207,0]])}it(i,Wf[1],0,.225,0,.059,.063,.046),Te(i,Ei[1],[[0,.24,0],[.081,.3,0],[.134,.269,0],[.101,.206,0],[0,.244,0]],.016)}function Xv(i){let t=V(i,-.079,.077,-.035,-.23);H(t,fo[1],0,0,0,.156,.063,.39);for(let n of[-1,1]){H(t,fo[2],0,0,n*.192,.197,.089,.044);for(let s of[-1,1])H(t,fo[1],s*.074,0,n*.218,.048,.071,.069)}for(let n=-3;n<=3;n++)ft(t,n%2?Ei[0]:Ei[1],[0,0,n*.04-.02],[0,0,n*.04+.018],.097,.099,10).scale.z=.71;Te(i,Ei[1],[[-.04,.14,.01],[.067,.063,-.092],[.131,.022,-.147],[.194,.019,-.112],[.173,.019,.02]],.008);let e=[[.174,.024,-.036],[.179,.024,.126],[.137,.024,.168],[.078,.024,.158],[.066,.024,.101],[.084,.024,.066]];Te(i,Aa[1],e,.016,.011),ft(i,Aa[0],e.at(-1),[.11,.023,.094],.018,.002)}function qv(i){let t=V(i,0,.041,-.024);ft(t,Fs[1],[-.456,0,0],[.468,0,0],.034,.012),ft(t,fo[2],[-.457,0,0],[-.246,0,0],.044,.039);for(let e=0;e<7;e++){let n=-.434+e*.143,s=e<2?.047:.039-e*.003;ft(t,e<2?Fs[1]:fo[3],[n,0,0],[n+.033,0,0],s,s)}Te(t,Ei[0],[[.468,0,0],[.37,-.016,.097],[.177,-.019,.131],[.043,0,.121]],.006),$(t,Wf[1],0,.007,.118,.092,.046,.043,!0),ft(t,Ei[0],[0,.007,.118],[.038,.007,.118],.048,.044,9)}function Qm(i){for(let t=-1;t<=1;t++){let e=V(i,-.169,.021,0,t*.56);ft(e,Vf[2],[0,.01,0],[.385,.033,0],.015,.008);for(let n=1;n<=5;n++){let s=n%2?1:-1,r=V(e,.08+.045*n,.04+.006*n,s*.035,s*-.87);$(r,Vf[n%2?1:0],0,0,0,.066,.019,.041)}for(let n=0;n<4;n++)$(e,Jm[1+n%2],.35+n*.019,.057+n%2*.023,.012*k(n*2),.033)}ft(i,Ei[1],[-.16,.036,0],[-.125,.036,0],.038,.041)}function Yv(i){it(i,Ym[1],0,.099,0,.129,.194,.18,14),it(i,fo[3],0,.112,0,.167,.06,.178,14),it(i,Ei[1],0,.117,0,.176,.021,.18,14),it(i,Ym[2],0,.202,0,.187,.042,.197,14),it(i,C0,0,.223,0,.163,.007,.163,14);for(let t of[-1,1]){let e=V(i,0,0,0,t*1.47),n=[[.025,.237,.018],[.057,.285,-.026],[.128,.296,-.038],[.185,.251,.004],[.216,.158,.013],[.199,.121,.075],[.161,.134,.107]];Te(e,Xl[1],n,.037,.021,7);for(let s of n)$(e,Hf[2],...s,.03)}}function E0(i,t,e){let n=e?Gf:t?Hf:Hv,s=V(i,0,.079,0);s.scale.z=t?1.19:1;let r=[[-.214,.026,.024],[-.138,.064,.047],[-.013,.098,.074],[.113,.099,.078],[.195,.071,.06],[.269,.015,.022]];function a([o,c,l],h){return[o,l*k(h*Pt/12),c*X(h*Pt/12)]}for(let o=0;o<12;o++)for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c],u=o<2?e?Ei[1]:Aa[0]:o===2?e?Gf[1]:t?Hf[1]:Aa[1]:o<5?n[1]:n[2];Qt(s,u,[a(l,o),a(l,o+1),a(h,o),a(h,o),a(l,o+1),a(h,o+1)])}for(let o of[-1,1])Qt(s,n[1],[[-.18,.003,0],[-.302,.009,o*.088],[-.277,.016,0]]),ft(s,n[2],[-.2,0,0],[-.302,.009,o*.088],.018,.007);if(Qt(s,n[2],[[-.094,0,-.061],[-.114,.011,-.148],[.045,0,-.08]]),$(s,Ei[0],.168,.054,-.018,.036,.017,.036,!0),$(s,C0,.174,.069,-.018,.019,.008,.021,!0),e){for(let o=-1;o<=1;o++)Te(s,fo[3],[[o*.063-.024,.052,-.066],[o*.063,.078,0],[o*.063+.029,.056,.065]],.012,.008);if(t){let o=V(s,.056,.045,.075,-.58);o.scale.setScalar(.49),Qm(o)}}else for(let o of t?[-.031,.011]:[0])Te(s,t?Fs[1]:Aa[0],[[-.182,.035,o*.55],[-.081,.068,o],[.03,.078,o],[.117,.077,o]],.008)}function Zv(i){for(let t=0;t<8;t++){let e=V(i,0,.032,0,t*Pt/8),n=[[0,.054,0],[.121,.022,.014],[.169,.013,.053],[.243,.007,.037],[.249,.001,-.032],[.204,.004,-.044]];Te(e,Xl[2],n,.049,.013);for(let s of n.slice(1,4))$(e,Xl[0],s[0],s[1]+.025,s[2],.016)}$(i,Xl[1],0,.129,-.028,.141,.157,.136,!0);for(let t of[-1,1])$(i,Fs[1],t*.078,.125,.085,.044,.043,.034,!0),$(i,C0,t*.078,.129,.114,.032,.015,.013)}function jv(i){ft(i,Ei[1],[-.367,.067,0],[.357,.067,0],.017,.009);for(let t=-1;t<=1;t++){let e=t*.16;$(i,Wf[1],e,.077,0,.087,.079,.117,!0),$(i,Gf[1],e,.131,-.012,.067,.029,.093);for(let n of[-.06,.004,.06])$(i,Xl[0],e,.154,n,.024,.01,.023);t<1&&H(i,Vf[1],e+.078,.069,0,.023,.111,.134)}}function jm(i,t){let e=t?"#f5d29a":"#ffefc7";Se(i,e,[[.017,.063,-.069,.045],[.119,.068,-.098,.033],[.197,.058,-.122,.026],[.233,.052,-.159,.033],[.246,.052,-.18,.03]],10),$(i,e,.248,.05,-.169,.035,.038,.027,!0),$(i,e,.225,.054,-.187,.032,.035,.027,!0);let n=[[-.179,.045],[-.143,.112],[-.069,.15],[.019,.156],[.1,.12],[.155,.04],[.191,-.061],[.17,-.123],[.107,-.15],[.01,-.162],[-.09,-.133],[-.151,-.077],[-.184,-.016]],s=(r,a,o,c=0,l=0)=>n.map(([h,u])=>[h*a+c-.061,r,u*a+l,o]);if(Xi(i,t?"#863824":"#b32f40",[s(.006,.87,.59),s(.026,.99,.83),s(.085,1,1),s(.104,.97,1.22)]),Xi(i,t?"#f19a45":"#ffe2bc",[s(.072,1.009,.65),s(.098,1.01,1),s(.12,.943,1.14),s(.121,.79,.89,.012,-.014)]),Xi(i,t?"#bc5720":"#e25051",[s(.119,.836,.68,.012,-.014),s(.13,.8,1,.012,-.014)]),t)for(let r of[-1,0,1]){let a=-.044+r*.063,o=-.016-r*.02,c=r===0?.092:.064;Se(i,"#65251b",[[a-.038,.131,o-c,.003],[a,.132,o,.011],[a+.037,.131,o+c,.005]])}else{let r="#ffc2a3";Se(i,r,[[-.174,.13,.032,.009],[-.119,.13,.018,.006],[-.052,.13,.045,.009],[.019,.13,.027,.007],[.084,.13,-.046,.003]]),Se(i,r,[[-.122,.13,.02,.006],[-.085,.13,-.023,.004],[-.068,.13,-.067,.002]]),Se(i,r,[[-.096,.13,-.137,.006],[-.078,.13,-.108,.005],[-.041,.13,-.09,.003],[.006,.13,-.048,.001]]),Se(i,"#a72a3a",[[-.12,.13,-.071,.002],[-.047,.13,-.092,.005],[.03,.13,-.093,.001]])}}function Jv(i){Se(i,"#ffedbf",[[-.18,.082,-.048,.069,.07,.54],[-.145,.08,-.011,.069,.07,.75],[-.095,.069,.035,.063,.068,.89],[-.029,.057,.068,.054,.057],[.043,.049,.076,.042,.048],[.107,.048,.059,.033,.038],[.161,.057,.021,.02,.026],[.205,.077,-.047,.002,.003]],12,[0,1,0]);let t=bt(-.18,.082,-.048),e=bt(.69,0,.73),n=s=>t.clone().addScaledVector(e,s).toArray();ft(i,"#b57a49",n(-.006),n(.016),.079,.081,12),ft(i,"#e4b776",n(.016),n(.034),.081,.078,12),ft(i,"#94643d",n(-.008),n(-.006),.049,.05,12),ft(i,"#cd9356",n(.044),n(.051),.075,.075,12)}var Qv={...Object.fromEntries(lo.map(i=>[i,t=>Hm(t,i)])),pork:i=>jm(i,!1),chop:i=>jm(i,!0),tusk:Jv,coin:Gv,rod:qv,line:Xv,net:Wv,bait:Yv,thyme:Qm,fish:i=>E0(i,!1,!1),mullet:i=>E0(i,!0,!1),grilled:i=>E0(i,!1,!0),roast:i=>E0(i,!0,!0),octopus:Zv,skewer:jv,pearl(i){$(i,Jm[2],0,.097,0,.129,.098,.127,!0),$(i,"#ffb6bd",0,.139,0,.133,.13,.133,!0),$(i,"#fff5e3",.028,.241,.038,.052,.027,.047,!0)},torch(i){let t=zf(i);t.position.set(-.155,.069,0),t.rotation.z=-dt/2+.063,$(i,C0,.39,.108,0,.025,.104,.109)}};function po(i,t,e=0){let n=V(i);return Qv[t](n,e),Bt(n)}function ql(i,t,e){let n=t,s=-1;for(let r of[.66,1.09,1.52,1.93])for(let a=0;a<18;a++){let o=.41+a*2.39996,c=[t[0]+r*X(o),t[1]+r*k(o)];if(!i.clear(t,c))continue;let l=Math.min(...e.map(({point:[h,u]})=>Math.hypot(h-c[0],u-c[1])));if(l>.61)return c;l>s&&(n=c,s=l)}return n}function $m(i,t){let e=new Map,n=new Kr(1,10,7),s=new De({visible:!1});function r(o,c){let l=o+":"+c;if(!e.has(l)){let h=po(null,o,c),u=h.children[0];u.geometry.computeBoundingBox();let d=u.geometry.boundingBox,f=d.getSize(bt()),m=d.getCenter(bt());u.position.y=-d.min.y;let g=Math.max(.39,f.x),x=Math.max(.38,f.z);cs(h,m.x,.001,m.z,g*1.42,x*1.48);let p=new ge(n,s);p.position.set(m.x,.083,m.z),p.scale.set(g*.59,Math.max(.143,f.y*.64),x*.59),h.add(p),e.set(l,h)}return e.get(l)}let a=Array.from({length:as},(o,c)=>{let l=V(i);return l.visible=!1,t("drop"+c,l,{verb:"Take",index:c,reach:.64,kind:"pickup"},["pickup"])});return o=>a.forEach((c,l)=>{let h=o.ground[l],u=c.root;if(u.visible=!!h,!h){u.clear(),c.model=null;return}let d=r(h.id,h.id==="coin"?M0(h.qty):0);c.model!==d&&(u.clear(),u.add(d.clone()),c.model=d),c.name=Oe[h.id].name+(h.qty>1?" \xD7 "+h.qty:""),c.examine=Oe[h.id].about,c.point=h.point.slice();let[f,m]=c.point,g=bt(Nn(f-.18,m)-Nn(f+.18,m),.36,Nn(f,m-.18)-Nn(f,m+.18)).normalize();u.position.set(f,Nn(f,m)+.016,m),u.quaternion.setFromUnitVectors(bt(0,1,0),g),u.rotateY(.48+.43*k(9*f+5*m))})}function Km(i,t,e){let n=V(i),s=V(n,0,.39),r=V(s),a=V(r,0,.151,.299);n.scale.setScalar(t.size);let o=t.charge?"#523933":["#885038","#81503b","#754834","#a06340"][e%4],c="#40282a",l="#23191b",h=t.charge?"#895d4a":"#ae714d",u="#fff0c5",d=V(r),f=V(a),m=(_,v,y)=>{tn(_,v,y,12).rotation.x=dt/2};m(d,o,[[-.555,.1,.128,0,-.035],[-.458,.244,.233,0,-.06],[-.24,.303,.284,0,-.072],[.01,.31,.316,0,-.095],[.223,.324,.336,0,-.143],[.39,.235,.26,0,-.157],[.47,.152,.157,0,-.14]]),$(d,"#59352a",0,-.046,-.036,.288,.178,.444,!0);for(let _=0;_<11;_++){let v=.39-.074*_,y=.49-.165*(.5-.5*X(_*.35));for(let b=-1;b<=1;b++){let M=b*.078,w=y-Math.abs(b)*.022,A=[M-.072,w-.074,v],T=[M+.072,w-.074,v],S=[M,w+.086+.019*k(3*_+b),v-.138],E=[M,w-.062,v+.127];Qt(d,_%3===0?"#52302a":c,[A,T,S,T,E,S,E,A,S])}}for(let _ of[-1,1])if($(d,o,.204*_,.005,-.32,.128,.218,.206,!0),$(d,o,.221*_,.051,.216,.13,.247,.195,!0),t.charge)for(let v=0;v<3;v++){let y=_*(.11+.038*v);ft(f,"#c98263",[y,.237-.015*v,.249-.019*v],[y+_*.047,.115,.306-.019*v],.009,.006,4)}Bt(d),m(f,o,[[-.047,.21,.22,0,-.075],[.144,.269,.27,0,-.074],[.281,.221,.215,0,-.021],[.422,.156,.131,0,.047],[.564,.127,.102,0,.055]]),$(f,"#56312a",0,-.143,.368,.153,.077,.19,!0),$(f,"#c47760",0,-.051,.559,.154,.102,.055,!0);for(let _ of[-1,1]){$(f,l,_*.064,-.048,.606,.029,.043,.013,!0);let v=[_*.082,.186,.15],y=[_*.231,.12,.159],b=[_*.314,.371,.052],M=[_*.155,.202,-.023];Qt(f,c,[v,y,b,y,M,b,M,v,b]),Qt(f,"#c87b64",[[_*.144,.196,.159],[_*.226,.161,.166],[_*.282,.322,.089]]),$(f,c,_*.164,.088,.307,.067,.054,.039,!0),$(f,"#e39d51",_*.171,.083,.337,.037,.032,.02,!0),$(f,l,_*.168,.083,.351,.021,.024,.013,!0),$(f,u,_*.164,.094,.361,.007),ft(f,c,[_*.094,.106,.36],[_*.226,.171,.241],.033,.052,6),$(f,h,_*.162,-.047,.248,.096,.106,.118);let w=t.charge?.26:.135;Te(f,u,[[_*.119,-.15,.398],[_*.176,-.114,.457],[_*.214,-.055,.475],[_*.224,-.02+w*.32,.454],[_*.2,-.02+w,.412]],.046,.004,9)}Bt(f);let g=[];for(let _ of[-1,1])for(let v of[-1,1]){let y=V(r,_*.186,-.014,v*.304);tn(y,o,[[-.28,.044,.054,0,-.018*v],[-.183,.072,.08,0,-.046*v],[-.05,.1,.112],[.097,.088,.094]],8),it(y,c,0,-.29,0,.059,.102,.054,8);for(let b of[-1,1])$(y,l,b*.027,-.342,.025,.037,.04,.076);Bt(y),g.push({leg:y,sign:_*v})}let x=V(r,0,.094,-.504);Te(x,c,[[0,0,0],[0,.004,-.124],[.052,-.103,-.151],[.007,-.206,-.132]],.025,.014),$(x,c,.01,-.196,-.144,.038,.068,.041),Bt(x),cs(n,0,.019,0,1.38,1.91);let p=0;return{root:n,pose(_,v,y,b,M,w,A,T=1.45,S=0,E=0){p+=v*8;let R=_+e*1.74,F=b*(1-S);r.position.set(.021*k(p)*y+.047*S,.01*k(3*R)+.032*y*Math.abs(k(p))-.055*M,Ht((T-.518+.24*E)/t.size-.943,0,.71)*F-.14*S-.134*M-.075*w),r.rotation.x=.092*M-.133*F+.09*w-.102*S,a.rotation.set(.28+.058*k(R*3)+.37*M-(.647-.45*(t.size-1))*F-.38*S-.25*w+.22*Math.max(0,k(R*1.46))*(1-y)*(1-b),.11*k(1.9*R)*(1-M)+.48*S,.052*k(2.12*R)-.245*S);for(let{leg:D,sign:N}of g)D.rotation.x=.52*N*y*k(p)+.21*M*N-.43*F*Math.sign(D.position.z)+.27*S*N,D.position.y=-.014+.066*y*Math.max(0,X(p)*N)+.041*M*Math.max(0,k(_*17)*N);x.rotation.y=.5*k(R*4),s.rotation.z=-1.49*A,s.position.y=.39-.119*A}}}function $v(i,t,e,n,s,r){let a=n.z,o=s+.019*r,c=n.x+t*o,l=n.y;Ue(i,e,[[l-.025,.016*r,.058*r,c,a],[l+.014,.022*r,.078*r,c,a],[l+.056,.034*r,.069*r,c*.78,a*.68],[-.012,.045*r,.052*r,0,a*.24],[.018,.039*r,.039*r,0]],10);for(let h=0;h<4;h++){let u=a+(.056-.037*h)*r,d=(h===3?.016:.019)*r,f=[.47,0,-.57,-1.24,-1.88,-2.54,-3.05,-3.28+h*.09];Se(i,e,f.map((m,g)=>{let x=g===7?.67:g===0?1.23:1;return[n.x+t*o*X(m),l+o*k(m),u-.004*g/7,d*x,d*x,g>5?.83:1]}),8)}Se(i,Re(e,1.025),[[.006*t,-.024,.026*r,.03*r,.034*r],[n.x*.72,l+o+.012,a+.046*r,.03*r,.031*r],[n.x-t*.56*o,l+o,a+.062*r,.026*r,.026*r],[n.x-t*(o+.016),l+.61*o,a+.058*r,.023*r,.023*r],[n.x-t*(o+.029),l+.005,a+.032*r,.021*r,.021*r],[n.x-t*(o+.027),l-.006,a+.021*r,.014*r,.015*r]],8)}function R0(i,t,e,n=!1){return n?bt(-i*(e+.006),-.092*t,.056*t):bt(-i*(e+.006),-.105*t-e*.33,0)}function t1(i,t,e,n,s){let r=.83+.19*s.arm,a=new Map,o;function c(){o&&(o.visible=!1),o=null,t.visible=!0}function l(h,u,d,f=!1){c();let m=R0(e,r,u,f),g=f?-u:u;if(!a.has(g)){let b=qn(i,"Grip",M=>$v(M,e,n,m,u,r));b.matrixAutoUpdate=!1,a.set(g,b)}o=a.get(g),o.visible=!0,t.visible=!1,i.rotation.set(0,0,0),i.updateWorldMatrix(!0,!1);let x=bt().setFromMatrixPosition(i.matrixWorld),p=h.clone().normalize(),_=d?.clone()??bt(1,0,0).transformDirection(i.matrixWorld);Math.abs(_.dot(p))>.98&&_.copy(bt(0,1,0).transformDirection(i.matrixWorld));let v=bt().crossVectors(p,_).normalize();_.crossVectors(v,p);let y=new me().makeBasis(_,v,p).setPosition(x);return o.matrix.copy(i.matrixWorld).invert().multiply(y),o.matrixWorldNeedsUpdate=!0,m.applyMatrix4(y)}return{grip:l,relax:c,width:r}}var Os=.416,Sr=.412,Ci=.098;function Kv(i,t,e){Ue(i,e,[[-.092,.042,.061,-.003*t,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],a=n===3?.014:.016;Se(i,e,[[.019*t,-.069,s,a*1.36,a,.89],[.021*t,-.11,s,a*1.12,a],[-.003*t,.024-r,s,a,a],[-.034*t,-r,s+.004,a*.88,a*.86,.82],[-.044*t,-r,s+.005,.008,.009,.61]],6)}Se(i,e,[[-.015*t,-.032,.02,.025,.029],[-.029*t,-.057,.057,.028,.026],[-.061*t,-.093,.07,.022,.02],[-.076*t,-.112,.048,.016,.014]],7)}function tb(i,t,e,n,s){Ue(i,t,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-e*.038,.003,1],[.053,.062,.072,-e*.069,0,.82]],11,([r,a,o,c],l,h,u)=>[r,a+.016*k(l)*e+(u%3===1?.012:0),o,c*(u%4===1?.89:1)]),Ue(i,s?n:Re(t,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,a,o,c],l,h,u)=>[r,a+.016*k(l)*e+(u%3===1?.012:0),o,c])}function e1(i,t,{fit:e,colors:n,clothing:s}){let{skin:r,cloth:a,scarf:o}=n,c=V(i,t*e.shoulder,.524,-.002);c.scale.y=.973+.066*e.arm,qn(c,"Upper arm",m=>{Ue(m,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*t,-.004],[-.277,.058,.065,-.007*t,.007],[-.198,.076,.082,.003*t,.014,1.06],[-.15,.083,.092,.006*t,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([g,x,p,_],v,y)=>[g,x+(y>1&&y<5?.025*k(v+y*.9):0),p,_*(1+.07*k(v*3+y*.8))]),tb(m,a,t,o,s.top==="bordered")}).scale.set(e.arm,1,e.arm);let h=V(c,0,-.318,0);qn(h,"Forearm",m=>{if($(m,r,0,0,0,.058,.047,.058,!0),Ue(m,r,[[-.298,.039,.041],[-.263,.042,.042,.004*t,.002],[-.221,.047,.051,.015*t,.003],[-.119,.065,.074,.022*t,.006],[-.076,.076,.078,.017*t,.005,1.06],[-.041,.069,.071,.01*t,.004],[-.014,.061,.06,.005*t,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){Ue(m,Un,[[-.275,.05,.053],[-.162,.066,.07,.014*t,.008]],12);for(let g of[0,1,2])$(m,Mn,.071*t-g*.008*t,-.18-g*.038,.012,.008)}}).scale.set(e.arm,1,e.arm);let d=V(h,0,-.279,.002),f=qn(d,"Hand",m=>Kv(m,t,r));return f.scale.set(e.arm*1.22,1.35*Math.pow(e.arm,.22),e.arm*1.18),{joint:c,fore:h,wrist:d,a:t,...t1(d,f,t,r,e)}}function eb(i,t,e){let n=t?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let a=t?0:Math.max(0,Math.min(1,(r+.312)/.106)),o=t?0:e*(.016*a-.005*(1-a)*Math.max(0,1-Math.abs(r+.312)*19)),c=t?(r+.39)*-.065:-.012*a;Ue(i,Un,[[r-.012,s,s*1.06,o,c,.62],[r-.008,s+.002,s*1.07,o,c,.93],[r+.012,s+.003,s*1.09,o,c,1.06],[r+.015,s+.002,s*1.07,o,c,.71]],12)}if(!t){Se(i,Wi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[e*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let a=0;a<9;a++){let o=a/8,c=(o-.5)*2.7*s,l=.061+o*(t?.033:.03)+.003*s;r.push([k(c)*l,-.375+o*.161,X(c)*l-.009*o,.012,.008])}Se(i,t?Wi:Un,r,6)}}function nb(i,t,e,n){let s=V(i);if(Ue(s,Wi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),Ue(s,n?Un:t,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)$(s,Un,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let a=.02-r*.0016;$(s,t,e*(-.055+r*.03),-.051,.192-.005*r,a,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let a=r>.1?-.021:.018;Se(s,n?Wi:Un,[[-.079,-.07,r,.026,.01],[-.077,a-.029,r,.026,.012],[-.046,a-.003,r,.026,.012],[0,a+.008,r,.026,.012],[.046,a-.003,r,.026,.012],[.077,a-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Se(s,Un,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),$(s,Mn,0,.002,.113,.008,.008,.009)}function n1(i,t,{fit:e,colors:n,footwear:s}){let r=n.skin,a=s==="boots",o=V(i,t*e.hips*.53,0,0);qn(o,"Thigh",f=>{Ue(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-t*.011,.012],[-.337,.074,.081,-t*.006,.008,1.079],[-.264,.095,.105,.013*t,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(e.leg,1,e.leg);let l=V(o,0,-Os,0);qn(l,"Calf",f=>{Ue(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*t],[-.206,.068,.074,.017*t,-.012],[-.148,.078,.089,.02*t,-.021],[-.096,.072,.077,.015*t,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([m,g,x,p],_,v)=>[m,g+(v>2&&v<7?.014*k(_*2+v*.59):0),x,p*(1+.067*X(_*3+v*.4))]),Ue(f,r,[[-.055,.025,.019,-t*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),a&&Ue(f,Un,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&eb(f,a,t)}).scale.set(e.leg,1,e.leg);let u=V(l,0,-Sr,0);return qn(u,"Footwear",f=>nb(f,r,t,a)).scale.set(e.leg*.83+.115,1,Math.sqrt(e.leg)),{hip:o,knee:l,foot:u,a:t}}var Yl=(i,t)=>i>=-5.27&&i<=Cn.east-.42&&t>=Cn.north+.42&&t<=Cn.south-.42||i>=-9.76&&i<=-5&&Math.abs(t+3.6)<=.91,Xf=(i,t)=>i>=-30&&i<=-8.17&&t>=-.03&&t<=17;function Fn(i,t){return Math.atan2(Math.sin(t-i),Math.cos(t-i))}function i1(i){let{x:t,bank:e,crossings:n,halfWidth:s}=We;i=i.slice();let r=Cn.north;for(let E of[...n,Cn.south+s]){let R=E-s;i.push([t,(r+R)/2,e,(R-r)/2]),r=E+s}let a=new Map,o=E=>Math.floor(E/4),c=(E,R)=>E+256*R;for(let E of i){let[R,F,D,N=D]=E;for(let U=o(F-N-.55);U<=o(F+N+.55);U++)for(let Q=o(R-D-.55);Q<=o(R+D+.55);Q++){let B=c(Q,U);a.has(B)||a.set(B,[]),a.get(B).push(E)}}let l=[],h=(E,R)=>a.get(c(o(E),o(R)))??l,u=.25,d=-11,f=Cn.north-1,m=Math.ceil((Cn.east-d)/u)+2,g=Math.ceil((Cn.south-f)/u)+2,x=(E,R)=>Math.round((E-d)/u)+m*Math.round((R-f)/u),p=E=>[E%m*u+d,Math.floor(E/m)*u+f],_=(E,R)=>Yl(E,R)&&!h(E,R).some(([F,D,N,U])=>U===void 0?(E-F)**2+(R-D)**2<N*N:Math.abs(F-E)<N&&Math.abs(D-R)<U),v=([E,R],[F,D])=>{if(!Yl(E,R)||!Yl(F,D))return!1;let N=F-E,U=D-R,Q=N*N+U*U;if(!Q)return _(E,R);if(E<-5.27!=F<-5.27&&Math.abs(R+U*(-5.27-E)/N+3.6)>.91)return!1;for(let[B,ot,et,ht]of Q<=.3?h(E,R):i){if(B+et<Math.min(E,F)||B-et>Math.max(E,F)||ot+(ht??et)<Math.min(R,D)||ot-(ht??et)>Math.max(R,D))continue;let vt=B-E,Lt=ot-R;if(ht===void 0){let q=Math.min(1,Math.max(0,(vt*N+Lt*U)/Q));if((vt-N*q)**2+(Lt-U*q)**2<et*et-1e-10)return!1}else{if(!N&&Math.abs(vt)>=et||!U&&Math.abs(Lt)>=ht)continue;let q=N?(vt-Math.sign(N)*et)/N:-1/0,j=U?(Lt-Math.sign(U)*ht)/U:-1/0,z=N?(vt+Math.sign(N)*et)/N:1/0,O=U?(Lt+Math.sign(U)*ht)/U:1/0;if(Math.max(0,q,j)<Math.min(1,z,O)-1e-10)return!1}}return!0},y=new Int8Array(g*m),b=E=>E<0||E>=y.length?!1:(y[E]||(y[E]=_(...p(E))?1:-1),y[E]===1);function M(E){if(_(...E))return E;let R=Math.max(-9.76,Math.min(Cn.east,E[0])),F=Math.max(Cn.north,Math.min(Cn.south,E[1])),D=x(R,F),N=1/0,U=null;function Q(B,ot){if(D%m+B<0||D%m+B>=m)return;let et=D+B+ot*m;if(!b(et))return;let ht=p(et),vt=Math.hypot(ht[0]-R,ht[1]-F);vt<N&&(N=vt,U=ht)}for(let B=0;B<Math.max(g,m)&&B*u<=N+u;B++){for(let ot=-B;ot<=B;ot++)Q(ot,B),Q(ot,-B);for(let ot=1-B;ot<B;ot++)Q(B,ot),Q(-B,ot)}return U}let w=[1,-1,m,-m,m+1,m-1,-m-1,-m+1],A=new Uint8Array(y.length),T=new Uint8Array(y.length);function S(E,R){if(R=M(R),!R||!_(...E))return[];if(v(E,R))return[R];let F=j=>Math.hypot(j[0]-R[0],j[1]-R[1]),D=j=>{if((j[0]-We.x)*(R[0]-We.x)>=0)return F(j);let z=1/0;for(let O of We.crossings){let rt=pt=>Math.hypot(pt[0]-We.x,Math.max(0,Math.abs(pt[1]-O)-We.halfWidth));z=Math.min(z,rt(j)+rt(R))}return z},N=x(...E),U=new Map,Q=[];function B(j){U.set(j.h,j);let z=Q.length;for(;z;){let O=z-1>>1;if(Q[O].score<=j.score)break;Q[z]=Q[O],z=O}Q[z]=j}function ot(){let j=Q[0],z=Q.pop();if(Q.length){let O=0;for(;O*2+1<Q.length;){let rt=O*2+1;if(rt+1<Q.length&&Q[rt+1].score<Q[rt].score&&rt++,Q[rt].score>=z.score)break;Q[O]=Q[rt],O=rt}Q[O]=z}return j}B({h:N,cost:0,score:0,p:E});let et=N,ht=F(E);for(;Q.length;){let j=ot(),{h:z,p:O}=j;if(U.get(z)!==j)continue;let rt=F(O);if(rt<ht&&(ht=rt,et=z),rt<u*.75&&v(O,R)){et=z;break}for(let pt=0;pt<8;pt++){let ut=z+w[pt],Ut=1<<pt;if(!b(ut))continue;let tt=p(ut),L=j.cost+(z===N?Math.hypot(tt[0]-O[0],tt[1]-O[1]):u*(pt<4?1:Math.SQRT2));if(!((U.get(ut)?.cost??1/0)<=L+1e-7)){if(z===N){if(!v(O,tt))continue}else if(T[z]&Ut||(T[z]|=Ut,v(O,tt)&&(A[z]|=Ut)),!(A[z]&Ut))continue;B({h:ut,from:z,p:tt,cost:L,score:L+1.16*D(tt)})}}}let vt=[];for(let j=et;j!==N;j=U.get(j).from)vt.unshift(U.get(j).p);v(U.get(et).p,R)&&vt.push(R);let Lt=[],q=E;for(;vt.length;){let j=vt.length-1;for(;j>0&&!v(q,vt[j]);)j--;Lt.push(q=vt[j]),vt.splice(0,j+1)}return Lt}return{free:_,route:S,clear:v,nearest:M}}var Bs=600,I0=1.64,P0=3.92,xo=[-9.32,-3.075],Ea=18,qf=21,mo=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),go=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),r1=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e];function ib(i,t,e,n,s){let r=[],a=0,o=i;for(let d of t){let f=mo(o,d);f<1e-7||(r.push({a:o,b:d,from:a,d:f}),a+=f,o=d)}if(!r.length)return null;e=Math.min(e,Math.sqrt(2*Ea*a));let c=Math.min(n,Math.sqrt((2*a+e*e/qf)/(1/qf+1/Ea))),l=Math.abs(c-e)/qf,h=Math.max(0,(a-(e+c)*l/2-c*c/(2*Ea))/c),u=l+h+c/Ea;return{steps:r,length:a,speed:e,peak:c,start:s,ramp:l,cruise:h,duration:u}}function s1(i,t){let e=i.find(n=>t<n.from+n.d);return e?r1(e.a,e.b,(t-e.from)/e.d):i.at(-1).b}function sb(i,t){let{steps:e,length:n,start:s,duration:r,peak:a,ramp:o,cruise:c}=i,l=(t-s)/1e3,h,u;if(l>=r)return{point:e.at(-1).b,speed:0,d:n,heading:go(e.at(-1).a,e.at(-1).b)};l<o?(h=i.speed+(a-i.speed)*l/o,u=(h+i.speed)*l/2):l<o+c?(h=a,u=(a+i.speed)*o/2+a*(l-o)):(h=Ea*(r-l),u=n-h*h/(2*Ea));let d=s1(e,u);return{point:d,speed:h,d:u,heading:go(d,s1(e,u+.11*h+.02))}}function rb(i,t,e){let{point:n,reach:s=.94,landing:r}=e;if(r){let h=i.route(t,r);return mo(h.at(-1)??t,r)<.19?h:null}let a=go(n,t),o=[];mo(t,n)<=s+.18&&mo(t,n)>s-.24&&o.push(t);for(let h=0;h<20;h++){let u=a+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[n[0]+s*Math.sin(u),n[1]+s*Math.cos(u)];i.free(...d)&&o.push(d)}let c=o.filter(h=>e.solid||i.clear(h,r1(n,h,.56))),l=c.find(h=>i.clear(t,h));if(l)return[l];for(let h of c){let u=i.route(t,h);if(mo(u.at(-1)??t,h)<=.12)return u}return null}function o1(i,t,e=[0,.29]){let n={at:0,point:e,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,a=n;function o(d,f){if(!d.route)return{...d,at:f};let{point:m,speed:g,d:x,heading:p}=sb(d.route,f),_=d.action?.point,v=_?Fn(p,go(m,_)):0,y=Math.max(0,1-(d.route.length-x)/.23);return{...d,at:f,point:m,speed:g,metres:d.route.base+x,route:g===0&&f>d.route.start?null:d.route,heading:p+v*y}}function c(d,f,m,g=d.running){let x=d.speed;f.length&&(x*=Math.max(0,Math.cos(Fn(d.heading,go(d.point,f[0])))));let p=ib(d.point,f,x,g?P0:I0,d.at);return p&&(p.base=d.metres),{...d,action:m,running:g,route:p,speed:p?x:0,focus:m?.id??null,heading:p?go(d.point,f[0]):m?go(d.point,m.point):d.heading}}function l(d,f,m){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let g=d.route.steps.filter(x=>x.from+x.d>d.metres-d.route.base+1e-7).map(x=>x.b);return c(d,g,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:c(d,i.route(d.point,f.point),null);case"act":{let g=t.get(f.id);if(!g?.verbs.includes(f.verb))return null;let x={id:f.id,verb:f.verb,point:m},p=rb(i,d.point,{...g,point:m});return p&&c(d,p,x)}case"stop":return c(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?t.get(d.id)?.point.slice():void 0,m=l(a,d,f);return m?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),a=m,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=n.at+Bs;){let m=n.at+Bs;for(let g of s)n=o(n,g.at),n=l(n,g.input,g.observed)??n;if(s=[],n=o(n,m),!n.route&&n.action){let g=n.action,x=t.get(g.id);x&&mo(x.point,g.point)<.15&&mo(n.point,x.landing??x.point)<=(x.landing?.2:(x.reach??.94)+.2)?f.push({...g,tick:m/Bs}):(n.focus=null,f.push({verb:"miss"})),n.action=null}a=n}return a=o(a,r),f}return{send:h,advance:u,respawn(d){s=[],n={...c(n,[],null),point:d.slice()},a=o(n,r)},get view(){return a},get snapshot(){return n}}}var L0=1.483,D0=2.686,a1=10,l1=.586,ob=.305,un=(i,t,e)=>i+(t-i)*e,k0=i=>i*i*(3-2*i),Zl=i=>Ht(i,0,1),U0=(i,t,e)=>k0(Zl((i-t)/(e-t))),c1=i=>un(l1*L0,ob*D0,i);function ab(i,t,e){let n=c1(t),s=n/e,r=un(.341,.309,t),a=un(.75,.637,t),o=un(-.199,-.079,t),c=.551/e-.096*t*(1-t),l=8*t,h,u,d;if(i<s){let f=i/s,m=Zl((i-c)/(s-c));h=o*(1-U0(f,0,.182))+a*k0(m)-l*(s-c)*m*m*(1-m);let g=h>0?.218:-.084;d=Ci*X(h)+g*k(h),u=r-i*e+g*(1-X(h))+Ci*k(h)}else{let f=(i-s)/(1-s),m=r-n+.218*(1-X(a))+Ci*k(a),g=r-.084*(1-X(o))+Ci*k(o),x=e*(1-s);u=un(m,g,k0(f))-x*f*(f-1)*(2*f-1);let p=(f*(1-f))**2,_=4.15*(2*f-1)+.38,v=23*f**14;u-=t*p*(_+v);let y=Ci*X(a)+.218*k(a),b=Ci*X(o)-.084*k(o);d=un(y,b,k0(f))+un(.041,.237,t)*k(dt*f)**2*(1.33-.97*f)+t*.078*k(dt*Zl((f-.625)/.375))**2,h=a+un(.044,.59,t)*k(dt*Zl(f*1.81))**2,h=un(h,o,U0(f,.21,.884));let M=l*(1-s)*f*(1-f)**8;h+=M,d+=M*(.218*X(a)-Ci*k(a)),u+=M*y}return{z:u,y:d,roll:h}}function Yf(i,t){let e=Ht(Math.hypot(i,t),.08,Os+Sr-1e-5),n=Math.acos(Ht((e*e+Os*Os-Sr*Sr)/(2*e*Os),-1,1)),s=Math.acos(Ht((e*e-Os*Os-Sr*Sr)/(2*Os*Sr),-1,1)),r=-Math.atan2(t,i)-n;return{hip:r,knee:s,ankle:-r-s}}function h1({pelvis:i,torso:t,head:e,eyes:n,tail:s,arms:r,legs:a,drape:o,fit:c},l){let h=e.userData.unit,{phase:u=.18,blend:d=0,run:f=0,raise:m=0}=l;return function(x,p,_=0,v=!1,y=!1){let b=(x+.28*k(x*1.47)+15.6)%3.9;n.userData.blink=1-.97*U0(b,1.72,1.8)*(1-U0(b,1.81,1.939)),n.scale.y=h*(n.userData.aperture??1)*n.userData.blink;let{look:M=0,turn:w=0,manner:A=0}=l,T=p>0?_/p:0,S=1-Math.exp(-p*(T>.01?14:11));d+=(Zl(T/.84)-d)*S;let E=un(L0,D0,f);f+=(Number(v)-f)*(1-Math.exp(-a1*p)),m+=(Number(y)-m)*(1-Math.exp(-p*8));let R=un(L0,D0,f),F=v?D0:L0,D=(_+T*Math.log(R/E)/a1)/F,N=Math.abs(w)*(1-d);u=(u+D/c.height+N*p*1.24)%1;let U=d,Q=f*U,B=1-U,ot=u*Pt,et=k(x*2.2),ht=k(ot-.162),vt=ot+dt*(l1-c1(f)/R),Lt=X(vt+.065),q=un(.078,.113,f)*Lt*U,j=un(.029,.014,f)*ht*U+B*(.011+.004*k(x*1.17)),z=un(.918+.0028*et,un(.875-.025*X(2*ot-.37),.855-.027*X(2*ot-1.41),f),U);for(let O of a){let{a:rt}=O,pt=(u+(rt===1?.5:0))%1,ut=ab(pt,f,R),Ut=un(.032*rt,ut.z,U)+k(q)*O.hip.position.x,tt=un(Ci,ut.y,U)+.081*N*Math.max(0,rt*ht),L=-j+rt*(B*(.045+c.arm*.058)-U*.014),_t=z-tt,gt=Yf(Math.hypot(_t,L),Ut),{hip:mt,knee:Rt,foot:re}=O;mt.rotation.order="ZXY",mt.rotation.set(gt.hip,0,Math.atan2(L,_t)),Rt.rotation.x=gt.knee,re.rotation.set(gt.ankle+ut.roll*U,rt*(.069+.355*B)-q,-mt.rotation.z)}if(i.position.set(j,z,0),i.rotation.y=q,t.rotation.set(.015+.061*U+.146*Q+.008*et*B,-q*2.06-.041*B+.017*k(x*1.04),-.022*ht*U-.012*B),e.rotation.set(-.036-.131*B-.061*U-.109*Q+.016*X(x*1.94)*B,q*.945+.076*B*k(x*.8)-.094*B,.201*B+.017*ht*U),l.manner!==void 0){let O=k(x*1.27+A*3)*B;t.rotation.x+=.026*A*U,t.rotation.y+=.25*M-.032*ht*U,t.rotation.z-=.103*w*U+.027*O,e.rotation.y+=.77*M+.117*k(x*1.35+A)*U+.13*O,e.rotation.x+=.029*k(2*ot+.7)*U+.047*O,e.rotation.z+=.049*w-.12*B+.025*A}s(x,U,Q,ot,ht);for(let{a:O,joint:rt,fore:pt,wrist:ut}of r){let Ut=O*X(vt),tt=.38*U+.264*Q,L=c.arm>1.3?.39:c.arm<.75?.263:.307;rt.rotation.set(.162+.023*U+.316*Q-Ut*tt,O*(-.092-.13*Q),O*(L+.02*B*et-.026*Ut*U)),pt.rotation.set(-.324-.206*U-.801*Q-.149*Ut*U+.026*et*B,0,-O*(.04+.116*B)),ut.rotation.set(.037+.055*U*Ut,O*.318,-O*(.057+.018*et)),l.manner!==void 0&&(rt.rotation.x-=U*(.048*A*Ut+.046*O*k(vt-.13)),rt.rotation.z+=O*(.043*ht*U+.036*A),pt.rotation.x+=U*(.105*A+.114*O*k(vt-.37)),ut.rotation.z+=.12*ht*U),O===-1&&m>.001&&(rt.rotation.z=un(rt.rotation.z,-1.1,m),rt.rotation.x=un(rt.rotation.x,-.42,m),pt.rotation.z=un(pt.rotation.z,-1.42+.21*k(x*9),m))}Object.assign(l,{phase:u,armCycle:vt,blend:d,run:f,raise:m}),o(-a[0].hip.rotation.x,-a[1].hip.rotation.x)}}function Ae(i,t,e){let n=Ht((e-i)/(t-i),0,1);return n*n*(3-2*n)}var N0=(i,t,e,n)=>Ae(0,t,i)*(1-Ae(e,n,i)),f1=bt(0,-1,0);function u1(i,t,e,n=0){let{joint:s,wrist:r}=i,a=s.parent.worldToLocal(t.clone()).sub(s.position),o=s.scale.y,c=i.fore.position.length()*o,l=r.position.length()+n,h=Ht(a.length(),.085,c+l*o-1e-4),u=a.normalize(),d=e.clone().addScaledVector(u,-e.dot(u)).normalize(),f=1-1/(o*o),m=(c*c+h*h-l*l)/(2*h);for(let g=0;g<6;g++)m=(c*c+h*h-l*l-f*(h*m/c-c)**2)/(2*h);return u.multiplyScalar(m).addScaledVector(d,Math.sqrt(Math.max(0,c*c-m*m)))}function Zf(i,t,e,n,s=0,r=!1,a=0){let{a:o,joint:c,fore:l,width:h}=i,u=R0(o,h,n,r),d=Math.hypot(u.x,u.y),f=bt(o*(.64+.88*s),-1+1.12*s,-.49);a&&f.lerp(o>0&&r?bt(.64,-1,.16):bt(o*.13,-.28,-1),a);let m=u1(i,t,f,d),g=bt(),x=bt();for(let p=0;p<3;p++){let _=c.parent.localToWorld(m.clone().add(c.position)),v=t.clone().sub(_).projectOnPlane(e);v.lengthSq()<1e-9&&v.copy(f).negate().transformDirection(c.parent.matrixWorld).projectOnPlane(e),v.normalize(),x.copy(t).addScaledVector(v,-d).addScaledVector(e,-u.z),g.crossVectors(e,v).multiplyScalar(-u.y/d).addScaledVector(v,u.x/d),m=u1(i,x,f)}return c.quaternion.setFromUnitVectors(f1,m.normalize()),l.quaternion.identity(),l.quaternion.setFromUnitVectors(i.wrist.position.clone().normalize(),l.worldToLocal(x).normalize()),i.grip(e,n,g,r)}function d1(i,t,e,n){i.position.copy(t),i.quaternion.setFromRotationMatrix(i.matrix.makeBasis(n,e,bt().crossVectors(n,e)))}function lb({pelvis:i,legs:t,drape:e},n,s,r,a){if(!(n<.001)){i.position.y-=n*(.047+.043*r+.057*a),i.position.z+=n*(.119*r-.059*s-.047*a);for(let{a:o,hip:c,knee:l,foot:h}of t){let u=.032*o+n*.162*o-i.position.z,d=Math.tan(c.rotation.z)*(.918-Ci),f=Yf(Math.hypot(i.position.y-Ci,d),u);c.rotation.x+=(f.hip-c.rotation.x)*n,l.rotation.x+=(f.knee-l.rotation.x)*n,h.rotation.x+=(f.ankle-h.rotation.x)*n,o===1&&(h.rotation.y-=.3*n)}e(-t[0].hip.rotation.x,-t[1].hip.rotation.x)}}var Ji=(i,t,e)=>i+(t-i)*e;function Rn(i,t,e,n,s,r=0){return{x:i,y:t,z:e,pitch:n,yaw:s,flare:r}}function yo(i,t,e,n=e){return Rn(Ji(i.x,t.x,e),Ji(i.y,t.y,e),Ji(i.z,t.z,e),Ji(i.pitch,t.pitch,n),Ji(i.yaw,t.yaw,n),Ji(i.flare,t.flare,e))}function cb(i,t,e,n){let{armCycle:s,blend:r,run:a}=i.motion,{arms:o,fit:c,pelvis:l}=i.rig,h=r*a,u=-X(s)*r,d=-X(s-.15)*r,f=(1-r)*k(2.32*t),m=(1-r)*k(1.39*t);if(e){let x=Math.max(0,c.shoulder-.2),p=Math.max(0,.2-c.shoulder);return{blade:Rn(-.08-.03*r+.053*u+.012*m,l.position.y-.077+.43*x+.28*p+.036*u+.011*f+.055*h+.031*r,.365+.59*x-.15*p+.068*u+.061*r+.095*h+.012*f,-.243+.034*r+.112*h+.074*d+.02*f,-.67+.08*u+.034*m)}}function g(x){let{a:p,joint:_,fore:v,wrist:y,width:b}=x,M=-p,w=-.158-.15*h+M*u*(.24+.108*a)+.021*m,A=.23+.096*r+.235*h+M*d*(.28+.17*a)+.028*f;if(p>0)return{upper:w*.82,lower:A+.098};let T=i.root.worldToLocal(_.getWorldPosition(bt())).divideScalar(c.height),S=v.position.length()*_.scale.y,E=y.position.length()*_.scale.y,R=.11*b/c.height,F=T.x-(.078+.038*c.arm+.015*r)+(n?.017+.012*r:0),D=T.y-c.torso*(S*X(w)+E*X(A))-R*X(A)+.011,N=T.z+S*k(w)+(E+R)*k(A);return Rn(F,D,N,A-.62-.11*d,-.16+.036*m)}return{blade:g(o[0]),shield:g(o[1])}}function hb(i,t,e){let n=t?1.35:e?.94:1.12,s=Ae(e?.637:.73,n,i),r=Ae(0,.285,i),a=Ae(.301,.608,i),o=Ae(.352,.636,i),c=Ae(.238,.544,i);return{wind:r,drive:a,edge:o,coil:Ae(0,.245,i)*(1-c),push:c*(1-s),arc:4*a*(1-a),follow:e?0:Ae(.55,.745,i)*(1-Ae(.753,n,i)),settle:s}}function ub(i,t,e,n,s){let{wind:r,drive:a,edge:o,arc:c,follow:l,settle:h}=n,u=Math.max(0,s-.21),d,f;e?(d=t?Rn(-.155,1.098,.405,.19,.08,.33):Rn(-s-.13,1.037,.212,.16,.084,.81),f=t?Rn(-.045,1.059,.894,-.411,.08,.8):Rn(-.061,1,.893,-.359,.059,.79)):(d=t?Rn(-.286+.35*u,1.71,.155+.65*u,2.209,.68,.36):Rn(-s-.237,1.682,.052+.49*u,2.284,.33,.66),f=t?Rn(-.019,1.047,.904,-.488,.01,.72):Rn(.018,1.009,.889,-.463,.08,.8));let m=yo(yo(i,d,r),f,a,o);m.x-=(e?.022:.089-.53*u)*c,m.y+=(e?.026:.164-.16*u)*c,m.z+=(e?.024:.14)*c,m.yaw-=(e?0:.46)*c;let g=yo(m,i,h);return g.x+=l*(t?.11:.15),g.y-=l*.139,g.z-=l*.122,g.pitch-=l*.155,g.yaw+=l*.36,g}function fb(i,t,e,n,{guard:s,protect:r,push:a,coil:o,hit:c,block:l,shove:h}){let{arms:u,fit:d}=i.rig,f=u[1],{joint:m,fore:g,wrist:x}=f,p=m.getWorldPosition(bt()),_=i.root.worldToLocal(p.clone()).divideScalar(d.height),v=B=>B.transformDirection(i.root.matrixWorld),y=bt(.046+.017*d.arm,-.29*X(n.upper),.32*k(n.upper)),b=bt(d.shoulder+.047+.044*a,1.003+.055*o,.158-.111*a+.072*o-.062*c),M=bt(.197+.39*a+.108*o,1.064-.094*l+.047*h,.49-.38*a+.114*h-.062*l);y.lerp(b.lerp(M,r).sub(_),s),m.quaternion.setFromUnitVectors(f1,m.parent.worldToLocal(p.add(v(y))).sub(m.position).normalize());let w=Ji(n.lower,Ji(1.67+.12*a,1.37-.13*l+.13*h,r),s),A=Ji(-.044,Ji(.39-.32*a,1.16-.74*a,r),s),T=v(bt(X(A),0,k(A))),S=v(bt(k(A)*k(w),X(w),-X(A)*k(w))),E=bt().crossVectors(T,S),R=.095*(1-s);S.applyAxisAngle(E,R),T.applyAxisAngle(E,R);let F=g.getWorldPosition(bt());g.quaternion.setFromUnitVectors(x.position.clone().normalize(),m.worldToLocal(F.sub(S)).sub(g.position).normalize());let D=R0(f.a,f.width,Sa.radius),N=T.multiplyScalar(-D.y).addScaledVector(S,-D.x).normalize(),U=f.grip(E,Sa.radius,N);d1(t,U.addScaledVector(S,Sa.offset),E,S);let Q=d.arm*d.height;e.scale.set(1,Q,(1+Q)*.5)}function p1(i){let t=Object.fromEntries(lo.map(n=>{let s=V(i);return s.name=n,Ff(s,n),Bt(s),s.visible=!1,[n,s]})),e=Nf(t.shield);return Bt(e),(n,s,r,a)=>{let{arms:o,torso:c,head:l,fit:h}=n.rig,u=s.equipment.weapon?.id,d=s.equipment.offhand?.id==="shield";for(let[tt,L]of Object.entries(t))L.visible=!a.busy&&(tt===u||tt==="shield"&&d);if(a.busy||!u&&a.guard<.001)return;let f=ii(s).hands===2,m=!u||u==="dagger"||a.style==="Attack",g=hb(a.swing,f,m),{coil:x}=g,p=N0(a.hurt,.094,.147,.44),_=Ae(0,1,a.guard),v=a.block??10,y=N0(v,d?.15:.174,.31,.65),b=N0(v,.269,.306,.508),M=(a.incoming??0)*(1-y),w=y+.46*M,A=a.swing-v,T=A>.32&&A<.93,S=T&&!d?N0(v,.181,.316,.633):0,E=g.push*(1-S),R=g.follow*(1-S),F=n.motion.blend,D=h.shoulder,N=_*(-.18-(f?.48:.6)*x+(f?.574:.87)*E+.17*R)+.13*p-(d?.29:.12)*y,U=_*(.07-.125*x+.265*E+.046*R)-.16*p-.058*y+.094*b;c.rotation.y+=N,c.rotation.x+=U,c.rotation.z+=_*((m?.03:.107)*x-.072*E),l.rotation.y-=N*.87,l.rotation.x+=.42*_-U*.68,l.rotation.z-=.17*_,lb(n.rig,_*(1-F),x,E,y);let Q=n.root;Q.updateWorldMatrix(!0,!1);let B=tt=>tt.transformDirection(Q.matrixWorld),ot=tt=>Q.localToWorld(bt(tt.x,tt.y,tt.z).multiplyScalar(h.height)),et=cb(n,r,f,d),ht=.014*k(2.35*r),vt=f?Rn(-.104,1.192+ht,.437,1.047,.123):Rn(-D-.124,1.142+ht,.416,1.16,.094),Lt=yo(et.blade,ub(vt,f,m,g,D),_);if(Lt.y-=.047*p,Lt.z-=.086*p,d)Lt.x-=.045*w*E+.243*w*R,Lt.yaw-=.27*w*R,Lt.z-=.089*w*E;else{let tt=f?Rn(.024,.864,.566,.012,-1.21,.16):Rn(-.228,.862,.519,.015,1.154,.29);if(tt.y+=(1-h.height)*.61,f&&(tt.pitch+=Math.max(0,D-.21)*1.4),T){let L=Ae(.078,.335,v),_t=Rn(-.112,1.115,.54,.835,.08,.2),gt=yo(_t,tt,L*(f?.61:.85));Lt=yo(Lt,gt,S)}else{tt.z+=.054*b,tt.y-=.033*b;let L=Math.abs(A)<.26?1-Ae(.124,.437,v):1;!f&&m&&Math.abs(A)<.26&&(Lt.z+=.14*x,Lt.pitch+=.3*x),Lt=yo(Lt,tt,(y+.405*M*(1-E))*L)}}let{yaw:q,pitch:j,flare:z}=Lt,O=u?j:1.35-.23*E,rt=B(bt(k(q)*X(O),k(O),X(q)*X(O))),pt=B(bt(X(q),0,-k(q))),ut=m?0:(.12*g.arc+(f?.3:.43)*Ae(.456,.608,a.swing)*(1-g.settle))*(1-S);pt.applyAxisAngle(rt,Ji(1.38,Math.PI/2+ut,_));let Ut=Zf(o[0],ot(Lt),rt,u?.027:.006,z,!!u,1-_);if(u&&d1(t[u],Ut,rt,pt),f)Zf(o[1],Ut.clone().addScaledVector(rt,-.187),rt,.027,z*(m?.47:.85)+.38*y*(1-S),!0,1-_);else if(d){let tt=w+(1-w)*(s.style==="Defense"?.28:0)*_;fb(n,t.shield,e,et.shield,{guard:_,protect:tt,push:E,coil:x,hit:p,block:y,shove:b})}else if(s.equipment.offhand?.id!=="torch"){let tt=o[1];if(u&&(tt.joint.rotation.z*=.71,tt.joint.rotation.x*=.54,tt.fore.rotation.x*=.65),!_)return;let L=ot(Rn(D+.035-.12*y,1.14+.08*y+ht,.36-.108*E,0,0)),_t=Ae(0,.86,_),gt=tt.joint.quaternion.clone(),mt=tt.fore.quaternion.clone();Zf(tt,L,B(bt(0,1,0)),.006),_t<1&&(tt.joint.quaternion.slerp(gt,1-_t),tt.fore.quaternion.slerp(mt,1-_t),_t<.78&&tt.relax())}}}function m1(){let i=document.createElement("div");i.className="world vitality",i.innerHTML="<div><i></i></div><b hidden></b>",i.hidden=!0,document.body.append(i);let t=i.querySelector("i"),e=i.querySelector("b"),n=-10;return{hit(s,r){n=s,e.textContent=String(r),e.classList.toggle("glance",r===0)},show(s,r,a,o,c,l,h){let u=s-n;if(i.hidden=!h&&u>1,i.hidden)return;let d=a.clone();if(d.y+=o,d.project(r),Math.abs(d.z)>1){i.hidden=!0;return}i.style.left=(d.x+1)*50+"%",i.style.top=(1-d.y)*50+"%",t.style.width=c*100/l+"%",e.hidden=u>=.94,e.hidden||(e.style.transform="translate(-50%,"+(32-22*u)+"px) scale("+(1+.28*Math.exp(-12*u))+")",e.style.opacity=String(1-Ae(.58,.94,u)))}}}var zs;function db(){if(window.AudioContext)try{zs??(zs=new AudioContext),zs.state==="suspended"&&zs.resume()}catch{}}function jl(i){if(zs?.state!=="running")return;let t=zs.currentTime,e={miss:[[610,140,.024,.13]],block:[[196,94,.12,.19],[424,286,.085,.145],[1333,719,.06,.079]],hit:[[175,50,.16,.2],[451,178,.058,.095]],grunt:[[127,58,.067,.33],[86,47,.07,.32]]};for(let[n,s,r,a]of e[i]){let o=zs.createOscillator(),c=zs.createGain();o.type=i==="grunt"?"sawtooth":"triangle",o.frequency.setValueAtTime(n,t),o.frequency.exponentialRampToValueAtTime(s,t+a),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+.009),c.gain.exponentialRampToValueAtTime(1e-4,t+a),o.connect(c).connect(zs.destination),o.start(t),o.stop(t+a+.01)}}function g1(i,t,e,n){let s=e.life,r=Nm(s,t.nav),a=p1(i),o=m1(),c=new Map;for(let[y,b]of r.herd.entries()){let M=Km(i,b.spec,y),w=M.root,A={id:b.id,kind:"beast",root:w,point:b.point,name:b.spec.name+" (Lv "+b.spec.level+")",height:b.spec.size,examine:b.spec.examine,get reach(){return Pf(s,b.spec)},verb:"Attack",verbs:["attack"]};w.userData.targetId=b.id,w.position.set(b.point[0],Nn(...b.point),b.point[1]),w.rotation.y=b.yaw,c.set(b.id,{...M,target:A,m:b,bar:m1(),hit:-10,bite:-10,repelled:-10,connected:-10,killed:-10,rage:-10}),t.targets.set(b.id,A)}t.beasts=r.herd;let l=new ge(new zi(.82,.9,40),new De({color:16743478,side:Ce,transparent:!0,depthWrite:!1}));i.add(l),l.rotation.x=-dt/2,l.visible=!1;let h=-10,u=-10,d=-10,f=s.style,m=0,g,x,p=-10;function _(y,b,M,w,A,T){let S=n.view,E=n.snapshot,R=y-(S.at-E.at)*.001,F=r.step(E.at/Bs,E.point,S.focus),D=!1,N=!1;for(let et of F){let ht=c.get(et.id);switch(et.type){case"swing":h=R,f=et.style,g=et.weapon;break;case"charge":p=R,x=et.id,ht.rage=R,ht.bite=R+1.2,l.position.set(et.aim[0],Nn(...et.aim)+.038,et.aim[1]),jl("grunt");break;case"lunge":ht.bite=R;break;case"strike":jl(et.damage?"hit":"miss"),ht.bar.hit(y,et.damage),et.damage&&(ht.hit=R,D=!0);for(let vt of et.gains)vt.up&&A(vt.skill+" is now level "+vt.level+".");break;case"hurt":if(et.avoided)break;o.hit(y,et.damage),et.blocked?(d=ht.repelled=R,jl("block")):(u=ht.connected=R,D=!0,jl("hit"));break;case"heal":D=!0;break;case"slain":ht.killed=R,jl("grunt");for(let vt of et.drops){if(s.ground.length>=as){A("Too many items on the ground. Pick some up first.");break}s.ground.push({id:vt,qty:1,point:ql(t.nav,ht.m.point,s.ground)})}N=!0,D=!0,n.send({type:"release"});break;case"defeat":n.respawn([0,.29]),w.stop(),w.close(),A("The dockhands carried you home. You kept your belongings."),h=u=d=-10,m=0,D=!0;break}}N&&t.sites.sync(s),D&&(e.save(),w.combatRefresh(N));let U=r.active;(!U||U.id!==x)&&(p=-10);let Q=g===s.equipment.weapon?.id?y-h:10,B=r.attacking||Q<.94&&!S.route;m+=((B?1:0)-m)*(1-Math.exp(-(B?14:8)*b)),!B&&m<.001&&(m=0);let ot=U?y-c.get(U.id).bite:10;l.visible=!!U&&y-p<1.8,l.visible&&(l.material.opacity=.64+.29*k(16*y));for(let et of c.values()){let{m:ht,root:vt,target:Lt}=et;if(Lt.point=ht.point,Lt.verbs=ht.dead?[]:["attack"],vt.visible=!ht.dead||y-et.killed<1.36,!vt.visible)continue;let[q,j]=ht.point,z=bt(q,Nn(q,j),j),O=z.distanceTo(vt.position),rt=Math.min(O,b*(ht===U?1.89:.55));O>2.3?vt.position.copy(z):O>0&&vt.position.lerp(z,rt/O),vt.rotation.y+=Fn(vt.rotation.y,ht.yaw)*(1-Math.exp(-9*b));let pt=y-et.bite,ut=y-et.rage,Ut=y-et.hit,tt=y-et.repelled,L=y-et.connected,_t=ht.dead?Ae(0,.48,y-et.killed):0;ht.dead&&(vt.position.y-=Ae(.83,1.36,y-et.killed)),et.pose(y,rt,Math.min(1,O*7),Ae(.29,.6,pt)*(1-Ae(.68,1.03,pt)),Ae(0,.24,ut)*(1-Ae(1.47,1.8,ut)),Ae(0,.08,Ut)*(1-Ae(.1,.32,Ut)),_t,Math.hypot(S.point[0]-q,S.point[1]-j),Ae(.124,.318,tt)*(1-Ae(.375,.73,tt)),Ae(0,.102,L)*(1-Ae(.115,.31,L)))}a(M,s,y,{busy:T,guard:m,style:f,swing:Q,hurt:y-u,block:y-d,incoming:Ae(.31,.59,ot)*(1-Ae(.61,.78,ot))})}function v(y,b,M,w){o.show(y,b,M,w.height+.17,s.hp,Xn(s),!!r.active);for(let{root:A,bar:T,m:S}of c.values())T.show(y,b,A.position,S.spec.size+.18,S.hp,S.spec.hp,S===r.active)}return{fight:r,unlock:db,update:_,project:v}}function x1(i,t,e){let n=i.querySelector("#history"),s=i.querySelector("#fold"),r=Array.from(i.querySelectorAll("#channels button:not(#fold)")),a="All",o,c=!1,l=()=>{c=!n.clientHeight,c||(n.scrollTop=n.scrollHeight)};new ResizeObserver(()=>{c&&l()}).observe(n);function h(f){i.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||l()}function u(f){a=f;for(let m of r)m.setAttribute("aria-pressed",m.textContent===a);for(let m of n.children)m.hidden=a!=="All"&&m.dataset.channel!==a;h(!1)}for(let f of r)f.onclick=()=>{e(),u(f.textContent)};s.onclick=()=>{e(),h(!i.classList.contains("folded"))};function d(f,m,g="Game",x){let p=n.scrollHeight-n.scrollTop-n.clientHeight<8;if(x&&o?.key===x.key&&o.channel===g)o.total+=x.quantity,o.row.textContent=x.summary(o.total);else{let _=document.createElement("div");if(_.dataset.channel=g,_.hidden=a!=="All"&&a!==g,m){let v=document.createElement("b");v.textContent=m+" \xB7 ",_.append(v)}_.append(f),n.append(_),n.children.length>100&&n.firstElementChild.remove(),o=x?{key:x.key,channel:g,row:_,total:x.quantity}:null}p&&l()}for(let f of t)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:l}}var _1="The First Thing You Hear",Ca=[3,7,14,12],Jf=[5,8,10,1];function v1(i=0){return{stage:"offer",layout:i,bells:Jf[i],pulls:0}}function b1(i){return v1((i.layout+1)%Jf.length)}var Sn={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},M1={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function Kl(i){return Sn[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:M1[i.stage]}function S1(i){let t=i?.layout,e=v1(Number.isInteger(t)&&Jf[t]?t:0);return!i||![...Object.keys(M1),...Object.keys(Sn)].includes(i.stage)||(e.stage=i.stage,e.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(e.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||e.pulls>0)&&(e.bells=i.bells)):e.stage!=="offer"&&e.stage!=="bells"&&(e.bells=0),Sn[e.stage]&&i.visited===!0&&(e.visited=!0)),e}function w1(i){let t;for(let e=1;e<=15;e++){let n=i,s=[];Ca.forEach((r,a)=>{e&1<<a&&(n^=r,s.push(a))}),!n&&(!t||s.length<t.length)&&(t=s)}return t}var pb={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function Qf({balance:i,pledge:t}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":t!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function T1(i,t,e){if(t==="witness"&&(!e||Qf(e)))return i;if(i.stage==="bells"&&Number.isInteger(t)&&Ca[t]){let s=i.bells^Ca[t];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(Sn[i.stage]&&t==="finish"&&!i.visited)return{...i,visited:!0};let n=pb[i.stage]?.[t];return typeof n!="string"?i:{...i,stage:n}}var Ra=(i,t,e)=>({who:i,text:t,mood:e}),ue=(i,t)=>Ra("Bion",i,t),pi=(i,t)=>Ra("Nikos",i,t),Jl=(i,t)=>Ra("Damaris",i,t),di=(i,t)=>Ra("you",i,t),en=(i,t,e)=>({who:t,text:i,silent:!0,mood:e}),Yn=(i,t,e)=>({label:i,to:t,mood:e}),Zn=(i,t,e)=>({label:i,to:t,event:e,silent:!0}),Ie=(i,...t)=>({lines:i,choices:t}),Vs=Zn("Walk away.","walk"),$l=Zn("Leave."),jf=Yn("What do you need the money for?","hand"),y1=Yn("Could Nikos buy your half?","short"),Ql=Zn("Back to the harbor.",null,"finish"),mb=Zn("Leave without signing.","lost","decline"),gb={offer:Ie([ue("How loud can you shout?","wary")],Yn("HOW MUCH?","loud","shout"),Yn("What do you need shouted?","job"),Zn("Pull your sleeve free.","walk")),loud:Ie([en("A dockhand drops a crate. Bion gives him a little wave.","Bion","startled"),ue("Lovely. That\u2019s about right.","smile"),ue("Five obols. Keep it down for a bit.","quiet")],Yn("What\u2019s the job?","job"),Vs),walk:Ie([en("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),ue("How loud can you shout?"),Ra("Ione","You know damn well how loud I can shout, Bion.","dry")],$l),job:Ie([ue("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),ue("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),ue("Five obols if you do it.")],Yn("Why\u2019s he got his fingers in his ears?","hermes"),Yn("Sell what?","boat"),Vs),hermes:Ie([ue("You whisper a question to Hermes, stop up your ears and walk out of the market."),ue("First thing you hear outside, that\u2019s his answer."),di("And you want it to be me."),ue("Well, he\u2019d know my voice.","dry")],Yn("What\u2019s he thinking of selling?","terms"),Vs),terms:Ie([ue("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),di("What will he do for work?"),ue("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],jf,Vs),boat:Ie([ue("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),ue("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),ue("So he\u2019s gone to ask Hermes."),di("And if I shout, he\u2019ll take that for an answer?"),ue("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],jf,Yn("Why don\u2019t you shout it?","voice"),Vs),voice:Ie([ue("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],jf,Vs),hand:Ie([en("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),ue("Dropped a jar of oil yesterday. That\u2019s the third.","down"),ue("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],y1,Yn("Does he know about your hand?","oil"),Vs),oil:Ie([ue("He knows about the oil."),di("What did you tell him?"),ue("That I\u2019d been drinking.","down"),di("And that\u2019s better?"),ue("I can tell him I\u2019ve stopped drinking.","quiet")],y1,Vs),short:Ie([ue("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),ue("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),di("Where\u2019s my five coming from, then?"),en("Bion counts five obols into his palm.","Bion"),ue("There goes the wine for opening night.","dry"),en("Four faint notes carry across the water from the town.","Bion"),ue("Oh, hell. Last time those went off he took it to mean he should join the navy."),ue("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),ue("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],Zn("Take the job. Quiet the bells.",null,"accept"),Vs),waiting:Ie([ue("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),ue("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],$l),question:Ie([pi("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],$l),answer:Ie([en("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos","curious")],{...Yn("Sell it!","sold","shout"),event:"sell"},{...Yn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},Zn("Keep quiet and listen.","figs","listen")),sold:Ie([en("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),pi("All right, then.","down"),en("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),ue("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],Zn("Let the evening pass.")),public:Ie([pi("Five? I\u2019ve been buying your bloody drinks all week.","stern"),ue("Can we do this somewhere else?","wary"),pi("No, I think we\u2019ve got a pretty good crowd.","dry"),en("Bion walks off. Nikos watches him go.","Nikos")],{...Yn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...Yn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:Ie([pi("His hand?"),di("He\u2019s losing his grip. He wants to take over the wine bar."),en("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),pi("Oh, shit. I made him pay for that jar.","down")],Zn("Let him catch up with Bion.")),alone:Ie([en("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],Zn("Let the evening pass.")),figs:Ie([Ra("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),en("The boy takes the figs. Nikos watches him run off.","Nikos"),pi("Did you hear that?"),di("I did."),pi("Come with me to the wine bar. I want the landlady to hear that word for word.")],Zn("Meet him at the wine bar.",null,"follow"),Zn("Repeat the words and go.","lost","decline")),lease:Ie([en("Nikos sets twenty obols on the counter.","Nikos"),pi("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),Jl("I\u2019ve already told him. Thirty up front.","dry"),pi("I asked Hermes. Go on, tell her what he said.")],Yn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:Ie([Jl("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),pi("Look, if I don\u2019t pay by spring, you can have my skiff."),en("She runs her thumb down the little stack of coins.","Damaris"),Jl("The little one tied up at the pier?"),pi("That\u2019s the one."),Jl("All right. I\u2019ll give your friend here two obols to witness it.")],{...Zn("Check the wax tablet.","seal","witness"),challenge:"lease"},mb),seal:Ie([en("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),Jl("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],Zn("Let the evening pass.")),lost:Ie([en("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],Zn("Let the evening pass.")),sale:Ie([en("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),di("Is Nikos coming?"),ue("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),en("Bion stirs the pot.","Bion"),ue("Have you eaten?")],Ql),grain:Ie([en("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),ue("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),di("And the boat?"),ue("Still ours."),en("He hands you the tablet.","Bion"),ue("Next time somebody asks about my hand, send them to me.","quiet")],Ql),hands:Ie([ue("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),di("Did you tell Nikos?"),ue("Showed him. He tried to straighten the fingers for me."),en("He looks towards the pier.","Bion"),ue("He was always a bit thick about what he could mend.","smile")],Ql),signed:Ie([en("Bion is behind the counter, pouring with his left hand.","Bion"),di("I thought you couldn\u2019t afford wine."),ue("I had five obols left over, didn\u2019t I?","smile"),en("He gives you the first cup.","Bion")],Ql),baths:Ie([ue("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),di("What will you do?"),ue("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],Ql)};function A1(i,t){return t==="afterBion"?Ie([ue(Sn[i.stage].bion)],$l):t==="afterNikos"?Ie([pi(Sn[i.stage].nikos)],$l):gb[t]}function E1(i,t){if(Sn[i.stage]&&t==="Nikos")return"afterNikos";if(i.visited&&t==="Bion")return"afterBion";if(t==="Bion"){if(i.stage==="offer"||Sn[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(t==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!Sn[i.stage])return"question"}if(t==="Damaris"&&i.stage==="lease")return"lease"}var C1="obol.port.player.v2";function R1(i){let t=!0;function e(c){try{return JSON.parse(i.getItem(c))}catch{return t=!1,null}}let n=e(C1),s=n?.oracle??e("obol.port.oracle.v1"),r=S1(s),a=Rm(n?.life);n||ks(a,Sn[r.stage]?.fee),a.issued||vr(a,{type:"kit"});let o={oracle:r,life:a,look:n?.look??e("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(c=>typeof c=="string").slice(-34):[],get saved(){return t},save(){try{i.setItem(C1,JSON.stringify({look:o.look,life:a,oracle:{...o.oracle,recent:o.recent}})),t=!0}catch{t=!1}return t}};return o}function I1(i){let t=null,e=0;function n({spot:c,dish:l,once:h=!1},u=e){let d=co(i,c,l);return d?{error:d}:(t={spot:c,dish:l,once:h,tool:c&&Ol(i,c),start:u,ticks:Im(i,c,l)},{})}function s(){t=null}function r(){if(t)return t.spot&&Ol(i,t.spot)!==t.tool?"Fishing gear changed. Cast again.":co(i,t.spot,t.dish)}function a(c){let l=[];for(;e<c;){if(e++,i.tick++,!t||e<t.start+t.ticks)continue;let{spot:h,dish:u,once:d}=t,f=r(),m=f?{error:f}:vr(i,h?{type:"catch",id:h}:{type:"cook",id:u}),g=m.error||r();d||g?s():t.start=e,l.push({...m,finished:!t,reason:h?g:null})}return l}function o(c){return t?Math.max(0,Math.min(1,(c-t.start)/t.ticks)):0}return{start:n,cancel:s,advance:a,progress:o,invalid:r,get job(){return t}}}function Ri(i,t,e,n,s,r=0){return{inner:i,outer:t,bias:e,eyes:n,smile:s,crook:r}}var ec={Wry:Ri(-1,0,6,1,9,12),Calm:Ri(5,-6,0,1,0),Warm:Ri(10,1,1,.84,23,1),Stern:Ri(-10,8,0,.75,-10),Curious:Ri(14,6,10,1.21,3,3),Weary:Ri(13,-13,-2,.64,-13,-2)},F0=Object.keys(ec),tc={smile:ec.Warm,wary:Ri(2,2,-10,.88,-6,3),dry:Ri(-2,-2,12,.73,1,8),down:Ri(16,-10,0,.8,-17),quiet:Ri(4,-6,-3,.77,-3),shout:Ri(-7,10,0,1.19,-4),startled:Ri(20,10,1,1.35,-4),stern:ec.Stern,curious:ec.Curious};function $f(i,t,e){let n={};for(let s in i)n[s]=i[s]+(t[s]-i[s])*e;return n}function P1(i,t,e,n){let{look:s,features:r}=n,a=ec[F0[s.expression]],o=e.children[0].geometry.attributes.position,c=o.array.slice(),l=i.userData.unit,h=t.scale.x,u=e.userData.span,d=i.getObjectByName("Portrait").children[0].geometry.attributes.position,f,m=0;function g(y){if(m!==y){if(m=y,!f){f=[];for(let b=0;b<d.count;b++){let M=d.getY(b),w=d.getZ(b),A=Ht((-M/l-88)/26,0,1)*Ht((w/l+12)/98,0,1);A&&f.push({i:b,y:M,z:w,weight:A})}}for(let{i:b,y:M,z:w,weight:A}of f)d.setXYZ(b,d.getX(b),M-l*A*y*14,w-l*A*y*1.5);d.needsUpdate=!0}}let x,p,_;function v(y,b=0,M=0,w=0){if(!(x===y&&m===b&&p===M&&_===w)){x=y,p=M,_=w,g(b),t.scale.y=l*y.eyes*(t.userData.blink??1),t.userData.aperture=y.eyes;for(let A=0;A<o.count;A++){let T=c[3*A],S=c[3*A+1],E=c[3*A+2],R=Math.abs(T)/h,F=Math.sign(T);if(S>0){let D=Ht((R-24)/69,0,1),N=y.inner*(1-D)+y.outer*D+F*y.bias+w*(F>0?1:.55);o.setXYZ(A,T,S+N*l,E+l*N*.14)}else{let D=Math.min(1,R/(67*u)),N=(y.smile+F*y.crook+r.smile*2)*D**1.55,U=1-D*D,B=Math.abs(S/l+96)<.001?Math.min(5,b*8)*U-1:S/l<-97?b*(3+21*U):0;o.setXYZ(A,T*(1-M*.24),S+l*(N-B),E+l*(M*(3+9*D)+Math.abs(N)*.07-1.5*b*U))}}o.needsUpdate=!0}}return v(a),{get rest(){return F0[s.expression]},get aperture(){return x.eyes},reset(){v(a)},react(y,b){if(b<=0||!Object.hasOwn(tc,y)){this.reset();return}v(b>=1?tc[y]:$f(a,tc[y],b))},cue(y){let b=x,M=Object.hasOwn(tc,y)?$f(a,tc[y],.88):a;return(w,A,T,S,E=!1)=>{let R=E?1:Ht(w/.19,0,1);v(R===1?M:$f(b,M,R*R*(3-2*R)),A,T,S)}}}}var wr={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},L1=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],D1=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],k1=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],U1=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],mi={form:["Masculine","Feminine"],build:L1.map(i=>i.name),face:D1.map(i=>i.name),expression:F0,style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:k1.map(i=>i.name),shoes:U1.map(i=>i.name)},Tr={...Object.fromEntries(Object.keys({...mi,...wr}).map(i=>[i,0])),build:1,skin:1};function N1(i={}){let t={...Tr};for(let[s,r]of Object.entries({...mi,...wr}))Number.isInteger(i[s])&&r[i[s]]&&(t[s]=i[s]);let e=Object.fromEntries(Object.entries(wr).map(([s,r])=>[s,r[t[s]]])),n={...L1[t.build]};return t.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:t,colors:e,fit:n,features:D1[t.face],clothing:k1[t.outfit],footwear:U1[t.shoes].part}}function F1(i,{pick:t,choose:e,options:n,hover:s,drag:r,zoom:a,dismiss:o}){let c=new Map,l=!1,h,u=null;function d(){s(null),u=null}i.onwheel=g=>{g.preventDefault(),d(),o();let x=g.deltaY*(g.deltaMode===1?20:g.deltaMode===2?innerHeight:1);a(Math.exp(Math.max(-250,Math.min(250,x))*.0016))},i.oncontextmenu=g=>g.preventDefault(),i.onpointerdown=g=>{d(),o(),clearTimeout(h);let{pointerId:x,clientX:p,clientY:_}=g;i.setPointerCapture(x),c.set(x,{x:p,y:_}),l=c.size>1||g.button===1,!l&&g.pointerType!=="mouse"&&(h=setTimeout(()=>{l=!0,n(t(p,_,!0),p,_)},440))};function f(){let[g,x]=c.values();return Math.hypot(g.x-x.x,g.y-x.y)}i.onpointermove=g=>{let{clientX:x,clientY:p}=g,_=c.get(g.pointerId);if(!_){g.pointerType==="mouse"&&(u={x,y:p},s(t(x,p),x,p));return}let v=x-_.x,y=p-_.y;if(!l&&Math.hypot(v,y)<(g.pointerType==="mouse"?5:9))return;l=!0,clearTimeout(h);let b=c.size===2?f():0;_.x=x,_.y=p,c.size===1?(i.style.cursor="grabbing",r(v,y)):b&&f()&&a(b/f())},i.onpointerleave=d,i.onpointercancel=i.onlostpointercapture=g=>{c.delete(g.pointerId)&&(clearTimeout(h),l=!0,i.style.cursor="")},i.onpointerup=g=>{if(clearTimeout(h),!c.delete(g.pointerId)||(i.style.cursor="",l))return;let x=g.clientX,p=g.clientY,_=t(x,p,g.pointerType!=="mouse");g.button===2?n(_,x,p):g.button===0&&e(_[0])};let m=0;return function(x){u&&x-m>.09&&(s(t(u.x,u.y),u.x,u.y),m=x)}}function O1(i,{title:t,hint:e,primary:n,actions:s,menu:r,tip:a,confirmTouch:o}){i.setAttribute("aria-label",e),i.setAttribute("aria-haspopup","true");let c=!1,l,h,u=!1,d=()=>clearTimeout(l),f=m=>{if(d(),c)return;c=!0;let g=i.getBoundingClientRect();r(s(),m.clientX||g.left+g.width/2,m.clientY||g.top+g.height/2,t)};i.onpointerdown=m=>{d(),c=!1,u=m.pointerType!=="mouse",h=m,u&&(l=setTimeout(()=>{i.isConnected&&f(m)},440))},i.onpointerup=i.onpointercancel=d,i.onpointermove=m=>{m.pointerType==="mouse"&&!m.buttons&&a(e,m.clientX,m.clientY),h&&Math.hypot(h.clientX-m.clientX,h.clientY-m.clientY)>9&&d()},i.onpointerleave=()=>{d(),a(null)},i.oncontextmenu=m=>{m.preventDefault(),f(m)},i.onclick=m=>{m.detail||(c=!1),!c&&(a(null),n&&!(o&&u)?n():f(m))}}var Xt="#24161b",Pe="#582822",we="#fff7ce",V1=i=>zl[i]||i==="pearl"?"url(#@"+i+")":i,Jt=(i,t,e=Xt,n=2.5)=>'<path d="'+i+'" fill="'+V1(t)+'" stroke="'+e+'" stroke-width="'+n+'"/>',fn=(i,t)=>Jt(i,t,"none"),wt=(i,t,e=1.7)=>Jt(i,"none",t,e),Ar=(i,t,e,n,s,r="none",a=2)=>'<ellipse cx="'+i+'" cy="'+t+'" rx="'+e+'" ry="'+n+'" fill="'+V1(s)+'" stroke="'+r+'" stroke-width="'+a+'"/>',ce=(i,t,e,n,s,r)=>Ar(i,t,e,e,n,s,r),Ve=(i,t)=>'<g transform="'+i+'">'+t+"</g>",La=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),Pa=(i,t,e)=>Ve("translate("+i+" "+t+") scale("+e+")",fn("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z",we));function xb(i){let t=La([0,2,4,6][i],n=>Ve("translate(0 "+n*-5+")",Jt("M5 43V49C6 58 41 58 41 49V43Z","bronze")+wt("M10 48v3m4-2v3m5-2v3m6-2v2","#ffcd59",2)+Ar(23,43,18,6,"brass",Pe,1.6)+wt("M9 43Q17 36 36 41",we))),e=ce(0,1,20,"bronze",Xt,2.6)+ce(-1,-1,19,"brass",Pe,1.4)+ce(-1,-1,14.8,"bronze","#ffe585",1.6)+ce(-2,-2,13.6,"brass","#9a501b",1.4)+Jt("M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z","#ffec91","#a6561e",1.7)+ce(-7,-3,1.15,"#864318")+wt("M-11 7Q-4 10 3 8","#b46524",1.8)+wt("M-18 -4Q-15 -16 -5 -18",we,2.1)+Pa(-13,-13,5);return t+Ve(i?"translate(41 37) rotate(-18) scale(.91)":"translate(32 32) rotate(-16) scale(1.31)",e)}var H1=Jt("M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z","#e7431d")+fn("M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z","#ff9722")+fn("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z","#ffdf44")+fn("M19 40 24 33 27 41 24 44Z",we)+ce(37,9,2,"#ffb33b")+ce(7,19,1.5,"#fff387"),yb=Ve("rotate(40 32 32)",Jt("M27 19 38 19 36 62 32 66 27 63Z","ash")+wt("M30 37 30 61","#eda354",2)+La(4,i=>Ve("translate(0 "+4*i+")",Jt("M26 40 38 37 38 41 26 44Z",i%2?"bronze":"ash",Xt,1.35)))+Jt("M25 56 38 53 38 58 26 61Z","brass",Pe,1.6)+Jt("M20 15 44 15 40 30 36 35 27 35 23 31Z","ash")+Ve("translate(18 -9) scale(.61 .7)",H1)+Jt("M20 17Q30 21 44 17L43 23Q32 26 21 23Z","bronze",Xt,2)+Jt("M23 26Q31 29 41 26L40 31 24 31Z","brass",Xt,2)+wt("M25 20 32 21M27 28 32 29",we)),_b=wt("M19 33C33 10 55 12 54 36",Xt,5)+wt("M19 33C33 10 55 12 54 36","#ffdd90",2.4)+Ve("translate(26 26) rotate(37)",Jt("M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z","ash")+wt("M-12 -20V-16L-9 -14 M-12 20V15L-6 10","#ffcb75",2.4)+La(6,i=>Ve("translate(0 "+(i*4.4-11)+")",Jt("M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z","flax","#834621",1.3)+wt("M-11 -3 -3 -2",we,1.4)))+wt("M-7 12 5 -12","#9c622e",4)+wt("M-7 11 5 -12","#ffe4a4",2.3))+Jt("M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z","iron",Xt,2.2)+wt("M54 41Q56 56 43 57","#eefaf7",1.9)+ce(54,35,4.5,"brass",Xt,2)+ce(54,35,1.8,Xt),vb=wt("M54 8 49 42",Xt,4)+wt("M54 8 49 42","#ffe3a3",1.9)+Jt("M5 54Q19 17 53 5L56 8Q26 24 13 60Z","brass")+wt("M20 32Q34 14 53 7",we,1.8)+wt("M23 27 28 31M35 16 38 20M45 10 47 13",Pe,3.4)+Jt("M4 54 15 36 23 41 13 61 5 59Z","ash")+wt("M7 50 15 54M13 39 21 44M11 44 16 47","#ffcb60",2.6)+Ve("rotate(10 49 44)",wt("M49 29V59",Xt,5)+wt("M49 29V59","#edbc59",2)+Ar(49,44,7,11,"wine",Xt,2.5)+fn("M42 43Q43 33 49 33Q55 33 56 43Z","flax")+wt("M43 45H55",we,2)+ce(46,39,2,"white")),bb=Jt("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z","jade")+fn("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z","#1d515f")+wt("M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56","#ffdb8c",2.2)+wt("M7 42Q30 60 57 45",Xt,7)+wt("M7 42Q30 60 57 45","#de933e",3.6)+[[8,44],[19,51],[33,54],[47,53],[56,47]].map(([i,t])=>ce(i,t,4.8,"iron",Xt,2)+ce(i-1,t-1.5,1.6,we)).join("")+wt("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18",Xt,6)+wt("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18","#ffd27a",3)+Jt("M26 13 39 12 40 19 26 21Z","wine",Xt,2)+wt("M28 15 36 14","#ff9163"),B1=Ve("rotate(36 32 32)",wt("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25",Xt,5)+wt("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25","#baa64d",2.9)+[[30,42,-60],[34,46,54],[36,35,18],[23,35,-42],[27,29,-4],[41,33,56],[18,30,-76],[32,23,-41],[33,19,40],[45,25,-4]].map(([i,t,e])=>Ve("translate("+i+" "+t+") rotate("+e+")",Jt("M0 1Q-11 -8 0 -19Q11 -10 0 1Z","pine","#1b3527",1.9)+wt("M-1 -5 0 -15","#c9eb8c",1.7))).join("")+[[31,6],[15,18],[44,15]].map(([i,t])=>Ve("translate("+i+" "+t+")",ce(0,0,4,"plum",Xt,1.3)+ce(-3,5,4,"plum",Xt,1.3)+ce(3,4,3,"#f7aada",Xt,1.1)+ce(-1,2,1.7,we))).join("")+Jt("M24 47 39 44 38 51 26 54Z","bronze",Pe,1.9)+wt("M26 49 35 47",we,1.8));function Kf(i){return wt(i,Xt,10)+wt(i,"#b83c3e",7)+Ve("translate(-.65 -1)",wt(i,"#ff895e",5))+'<g stroke-dasharray="1 4">'+wt(i,"#a64031",6)+"</g>"+Ve("translate(-1 -2)",wt(i,"#ffc787",1.6))}var Mb=Jt("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z","bronze")+fn("M13 32Q21 56 44 53L40 56Q9 62 10 33Z","#873025")+wt("M10 40Q28 47 53 40","#663224",6)+wt("M10 40Q28 47 53 40","#ffe598",2.3)+Ar(31,26,24,10,"bronze",Xt,2.5)+Ar(31,24,22,8,Xt,"#ffbf6f",2)+Kf("M13 24C18 4 38 8 40 23")+Kf("M24 24C39 8 58 21 51 36Q48 41 44 37")+Kf("M8 46C-1 18 22 14 28 26");function nc(i,t){let e=t?"bronze":i?"reef":"sea",n=t?"roast":i?"reef":"iron";return Ve("translate(32 32) rotate(-39)",Jt(i?"M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8":"M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",e,Xt,2.2)+Jt("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z",e,Xt,2.4)+wt("M-31 -6 -23 0 -31 6",i?"#ffca62":"#b2dbe1",1.5)+Jt(i?"M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z":"M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",n)+fn(i?"M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z":"M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",t?"#a54524":i?"#c23c30":"sea")+fn(i?"M-18 3Q13 10 30 2Q14 20 -18 3":"M-14 3Q13 6 29 3Q13 14 -14 3",t?"#ffd676":"#ffefd0")+(t?wt("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6","#72301f",3.3)+wt("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4","#ffe692",1.5):i?wt("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1","#ffdf63",2.1)+wt("M30 5q-2 10 -12 11M31 5q0 9 -6 12","#f5aa52",1.9):wt("M-16 -2Q0 -9 14 -7","#79ecff",2.8)+wt("M-12 0 10 -3","#fffde8",2.1)+La(5,s=>ce(-10+s*5,1.9,1.1,"#578189")))+Jt("M13 -8Q9 0 16 8L20 7Q13 2 15 -7",t?"#ffc76d":we,i||t?Pe:"#294556",1.3)+Jt("M11 1 -1 9 3 3Z",e,i||t?Pe:"#284763",1.5)+ce(23,-2,5.3,t?"#ffc15a":we,Xt,1.4)+ce(23.5,-2,3.4,"#17202c")+ce(22,-3.2,1.3,"white")+wt("M29 2 33 1",Xt,1.6)+wt("M-5 "+(i?"-10Q6 -15 16 -13":"-8Q5 -12 14 -9"),we,1.6))}var Sb=["M24 30C3 22 1 40 12 37","M40 31C59 23 62 41 52 37","M26 33C-3 42 14 60 19 49","M39 33C65 46 49 55 46 48","M30 33C17 55 30 62 31 53","M34 33C35 53 48 60 51 56"].map((i,t)=>wt(i,Xt,10)+wt(i,t<2?"#b84056":"#e16464",6.4)+Ve("translate(-.5 -1.3)",wt(i,"#ffad81",2))).join("")+Jt("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z","rose")+fn("M18 25Q15 9 32 7Q19 16 22 26Z","#ffa473")+wt("M21 16Q25 9 32 10","#ffdfb6",3)+[23,39].map(i=>ce(i,29,5.3,"brass","#662438",2)+Ar(i,29,3.6,1.9,Xt)+ce(i-1,28,1,we)).join("")+[[28,14],[33,13],[19,21],[43,19],[16,42],[12,46],[41,46],[26,50],[53,44]].map(([i,t])=>ce(i,t,1.6,"#ffc399")).join(""),wb=ce(31,34,22,"pearl",Xt,3)+wt("M12 36Q11 21 25 16","#fff6da",2.6)+fn("M17 44Q30 58 48 42Q34 62 17 44","#ffc49b")+Ar(24,25,6,5,"white")+ce(18,34,2,we)+Pa(48,12,10)+Pa(56,22,4),Tb=Ve("translate(32 32) rotate(42)",Jt("M-3 36V-28L0 -38 3 -28 3 36Z","flax")+La(3,i=>Ve("translate(0 "+(i*17-19)+") rotate("+(i%2?-9:6)+")",Jt("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z","wine")+fn("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z","roast")+wt("M-10 -4 -5 -5 2 -4",we,1.8)+wt("M-7 5 -5 8M1 4 3 8M8 2 10 5","#72232a",2.3)+ce(-9,0,2,"#ffbea1",Pe,1)+ce(-3,0,1.7,"#ffc994",Pe,.9)+(i<2?fn("M-6 9 -13 5 0 7 13 3 9 10Z","pine"):"")))),G1=[0,1,2,3].map(xb);function Ia(i,t=!1){let e=i==="dagger",n=i==="longSword",s=e?35:n?43:40,r=e?13:2;return Ve("rotate(43 32 32)",Jt("M28 "+s+"h8v"+(58-s)+"h-8Z","ash")+wt("M29 "+(s+5)+"l6 -2 m-6 7 6 -2 m-6 7 6 -2","#ffcd7d",1.6)+ce(32,58,4.1,"brass",Xt,2)+Jt("M26 "+s+" L"+(e?23:26)+" "+(r+12)+" 32 "+r+" "+(e?41:38)+" "+(r+12)+" 38 "+s+"Z",t?"iron":"ash")+fn("M27 "+(s-1)+"L"+(e?25:27)+" "+(r+12)+" 32 "+(r+3)+" 31 "+(s-1)+"Z",t?we:"#ffe4a5")+wt("M34 "+(r+15)+"l1 "+(s-r-18),t?"#526880":"#71301a",1.35)+Ve("translate(32 "+s+")",Jt(n?"M-16 4l2-8 14 2 14-2 2 8L0 2Z":"M-12 2v-6l12 2 12-2v6Z","bronze")+ce(0,0,3.6,n?"wine":"jade",Xt,1.5)))}var W1=ce(32,32,26,"bronze",Xt,3)+ce(32,32,21,"ash",Pe,2)+wt("M22 14v36 M32 11v42 M42 14v36",Pe,1.5)+wt("M24 15v34 M44 16v32","#f6b96b",1.3)+La(8,i=>Ve("rotate("+i*45+" 32 32)",ce(32,8,1.45,we,Pe,.8)))+ce(32,32,11,"bronze",Xt,2)+ce(32,32,7,"brass",Pe,1.3)+Pa(29,28,3),Ab=Jt("M32 56C22 48 4 34 5 21Q6 8 18 8Q27 8 32 17Q37 7 46 8Q60 10 59 23Q58 36 32 56Z","wine",Xt,3)+fn("M10 23Q13 10 21 13L16 17L13 26Z","#ffcd9c")+Pa(15,18,4);function z1(i){let t=i?"#f7ce8d":"#ffedc6";return Jt("M32 20Q45 16 49 9C52 2 60 6 58 12Q62 17 55 19L38 26Z","flax",Xt,2.6)+wt("M43 18L53 11",we,2.8)+Jt("M6 36Q6 21 24 16L40 15Q53 15 52 31Q50 47 36 55C24 62 5 54 6 43Z",i?"roast":"wine",Xt,3)+Jt("M6 36C5 23 20 14 34 14C46 12 54 17 51 29Q46 45 33 50C19 54 7 48 6 36Z",t,Pe,1.8)+Jt("M12 34Q12 24 28 20Q46 15 46 25Q44 37 33 43C23 48 11 43 12 34Z",i?"roast":"wine",Pe,1.6)+(i?wt("M18 31L23 40M24 25L31 38M32 22L38 33","#68261b",3.5)+wt("M15 46Q23 50 30 47",we,1.7):wt("M12 34Q17 30 23 34Q32 40 45 26M22 34L26 27","#ffb697",2.1)+wt("M16 34Q16 40 25 41","#ff897a",1.9)+wt("M21 22Q27 18 36 17",we,2.5))+wt("M17 51L18 53M23 53L24 55",Pe,1.4)}var Eb={dagger:Ia("dagger"),shortSword:Ia("shortSword"),longSword:Ia("longSword"),shield:W1,pork:z1(!1),chop:z1(!0),tusk:Jt("M13 6L34 13Q32 44 56 49Q36 61 19 43Q6 31 13 6Z","flax",Xt,3)+fn("M16 16Q13 39 38 48Q22 38 23 18Z",we)+fn("M12 11L33 17L31 24L11 18Z","#c08c50")+wt("M12 18L31 24M12 13L32 19",Pe,1.5)+Jt("M12 8Q13 3 25 7Q37 11 34 15Q32 18 21 14Q11 11 12 8Z","#dda663",Xt,2.4)+Ve("rotate(18 23 11)",Ar(23,10.7,5,1.45,Pe))+wt("M26 28Q28 45 46 49","#b58053",1.45),coin:G1[2],torch:yb,line:_b,rod:vb,net:bb,bait:Mb,thyme:B1,fish:nc(!1,!1),mullet:nc(!0,!1),octopus:Sb,pearl:wb,grilled:nc(!1,!0),roast:nc(!0,!0)+Ve("translate(25 30) scale(.51)",B1),skewer:Tb},X1=Object.fromEntries(Object.entries(zl).map(([i,t])=>[i,'<linearGradient id="@'+i+'" x1=".18" y1="0" x2=".61" y2="1">'+t.map((e,n)=>'<stop offset="'+[0,.31,.72,1][n]+'" stop-color="'+e+'"/>').join("")+"</linearGradient>"]));X1.pearl='<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';var Cb=wt("M19 24V13Q19 5 32 5T45 13V24",Xt,10)+wt("M19 24V13Q19 5 32 5T45 13V24","#ce7e3f",5)+wt("M22 8Q27 4 39 7",we,2)+Jt("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z","ash",Xt,3)+Jt("M11 25H51L50 53Q36 58 13 54Z","bronze",Pe,2)+wt("M16 41V51L44 50","#f9ae5a",2)+Jt("M6 18Q25 11 55 17L52 35Q30 46 7 34Z","bronze",Xt,3)+wt("M11 20Q25 16 49 19","#ffe299",2.4)+Jt("M26 15H37L36 47 31 52 26 47Z","ash",Pe,2)+Jt("M21 29H41V42H21Z","brass",Xt,2.6)+wt("M27 35H35",Pe,4)+ce(13,29,2.2,we)+ce(46,29,2.2,we),Rb=Jt("M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z","bronze",Xt,3)+Jt("M18 6Q32 20 46 6L44 18 32 26 20 18Z",Xt,Pe,2)+Jt("M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z","brass")+fn("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z","#924423")+wt("M12 25 18 19 25 23M37 22 45 19 48 22",we,2.7)+wt("M16 37 32 42 48 37M16 45 32 50 48 45",Pe,5)+wt("M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52","#ffcf72",2.8),Ib=Jt("M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z","ash",Xt,3)+Jt("M7 46Q31 51 57 47L56 54 48 58 7 56Z","bronze")+wt("M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",Pe,7)+wt("M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48","#eca052",4)+ce(21,36,4,"brass",Pe,1.8)+wt("M9 50Q31 55 54 51","#ffda89",2),Pb=Jt("M13 6H53Q60 7 59 20H9Q5 8 13 6Z","ash",Xt,3)+Jt("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z","flax",Xt,3)+Jt("M6 44H37Q35 53 42 57H10Q3 57 6 44Z","bronze",Xt,2.6)+wt("M21 16H40M22 23H41M23 30H33","#9b4d2b",3)+Jt("M40 40 35 61 45 57 53 61 52 42Z","wine")+ce(46,41,11,"wine",Xt,2.3)+ce(46,41,7,"#98282b","#ff9b46",2.4)+Pa(46,41,5),Lb=Jt("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z","flax",Xt,3)+fn("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z","jade")+wt("M23 7 24 52M40 13 42 57","#66492d",2.6)+wt("M8 35 16 26 27 29 38 36 48 30","#fff9ce",2.2)+wt("M14 21 22 24 33 18 46 33","#833d27",2.5)+wt("M39 28 53 42M39 42 53 28","#8a2422",7)+wt("M39 27 53 41M39 41 53 27","#f56037",3),Db=["wine","jade","brass"].map((i,t)=>Ve("translate("+(6+t*18)+" 0)",Jt("M0 54V"+(33-t*13)+"h14V54Z",i,Xt,2.8)+wt("M3 50V"+(36-t*13)+"h8",we,1.9))).join("")+Jt("M4 53H60L56 59H6Z","bronze",Xt,2),kb=ce(32,32,27,"brass",Xt,3)+ce(32,32,22,"jade",Pe,2.5)+wt("M23 24C23 11 42 11 42 23C42 31 31 30 31 37",Xt,10)+wt("M23 23C23 10 42 10 42 22C42 30 31 29 31 36",we,6)+ce(31,46,4.6,we,Xt,1.9),Ub=Ve("translate(-1 9) scale(1 .83)",nc(!1,!1))+wt("M6 50Q11 45 18 50T30 50T42 50T55 50",Xt,7)+wt("M6 49Q11 44 18 49T30 49T42 49T55 49","#70ded7",4),Nb=Ve("translate(5 1) scale(1.12 1.11)",H1)+wt("M10 46 54 56M54 46 10 56",Xt,10)+wt("M10 46 54 56M54 46 10 56","#c17939",5)+ce(10,55,4,"brass",Pe,1.6)+ce(54,55,4,"brass",Pe,1.6),Fb={...Eb,Attack:Ia("shortSword",!0),Strength:Jt("M6 34L14 23L24 28L28 36Q35 26 46 33L41 21L31 21L30 11L43 6L51 10L59 39Q52 56 29 56L9 48Z","bronze",Xt,3)+wt("M27 36Q30 46 43 40M42 21L49 18M34 11L37 16",Pe,2)+fn("M29 37Q39 29 44 36L37 35Z",we),Defense:W1,Vitality:Ab,combat:Ve("translate(64 0) scale(-1 1)",Ia("shortSword",!0))+Ia("longSword",!0),hunt:Jt("M5 33L13 32L22 22L18 11L32 17L42 15L55 23L59 39L43 48L19 46L7 41Z","ash",Xt,3)+Jt("M4 32L16 30L18 41L6 43Z","rose")+ce(24,28,3,we,Xt,1.6)+Jt("M20 40L14 36L13 28Q8 42 20 46Z","flax",Xt,1.6)+wt("M35 20L46 27M39 18L50 25",Pe,2),bag:Cb,gear:Rb,sandals:Ib,journalOpen:Pb,places:Lb,skills:Db,info:kb,Fishing:Ub,Cooking:Nb},Ob=0;function O0(i,t){let e=i==="coin"&&t!=null?G1[M0(t)]:Fb[i];if(typeof e!="string")throw Error("Missing icon "+i);let n=new Set(Array.from(e.matchAll(/#@(\w+)/g),r=>r[1]));return('<svg aria-hidden="true" viewBox="0 0 64 64"><defs>'+Array.from(n,r=>X1[r]).join("")+'</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">'+e+"</g></svg>").replaceAll("@","obol"+ ++Ob+"-")}var si=i=>document.getElementById(i);function je(i,t,e,n){let s=document.createElement(t);return s.className=e,n&&(s.textContent=n),i.append(s),s}function B0(i,t,e,n=""){let s=je(i,"button",n,t);return s.onclick=e,s}function Ii(i,t,e){let n=je(i,"span","mini");n.innerHTML=O0(t,e)}function q1({fight:i,account:t,world:e,player:n,travel:s,choose:r,say:a,away:o,clear:c,journal:l,menu:h,tip:u}){let d=t.life,f=si("ledger"),m=si("pages"),g=si("exchange"),x=si("stock"),p=si("receipt"),_=I1(d),v=null,y=null,b=null,M=Array.from(si("tabs").children),w={info:si("help"),journalOpen:si("journal"),gear:si("equipment")},A=window.matchMedia("(max-width: 720px), (max-height: 500px)"),T=[];for(let K of d.ground){let nt=e.nav.nearest(K.point)??[0,.29];K.point=T.some(({point:[It,Dt]})=>Math.hypot(It-nt[0],Dt-nt[1])<.14)?ql(e.nav,nt,T):nt,T.push(K)}e.sites.sync(d);function S(){return y?(c(),g.hidden=!0,y=null,v==="bag"&&mt(),u(null),!0):!1}function E(K){c(),A.matches&&K!=="bag"&&S(),v=K,b=null,f.hidden=!v,f.dataset.tab=K||"";for(let nt of M)nt.setAttribute("aria-expanded",nt.id===v);for(let[nt,It]of Object.entries(w))It.hidden=nt!==v;m.hidden=!!w[v],f.scrollTop=0,mt()}function R(){return v?b!==null?(b=null,mt(),!0):(E(null),!0):!1}for(let K of M)K.innerHTML=O0(K.id),K.title=K.getAttribute("aria-label"),K.setAttribute("aria-controls","ledger"),K.onclick=()=>E(v===K.id?null:K.id);function F(K){y=K,E("bag"),g.hidden=!1,p.textContent="",x.scrollTop=0,gt()}si("putAway").onclick=S;function D(K){if(K.type==="eat"&&!i.canEat){a("Finish chewing first.");return}let nt=vr(d,K);if(K.type==="eat"&&!nt.error&&i.eat(),!nt.error){let Dt=_.invalid();Dt&&(N(),a(Dt)),t.save(),e.sites.sync(d)}let It=!!K.shop;return nt.error&&It?p.textContent=nt.error:(p.textContent="",(nt.error||nt.text)&&a(nt.error||nt.text,null,It?"Trade":"Game")),re(),nt}function N(){return _.job?(_.cancel(),v==="skills"&&mt(),!0):!1}function U(K,nt,It=!1){let{error:Dt}=_.start({spot:K,dish:nt,once:It},s.snapshot.at/Bs);if(Dt){nt?p.textContent=Dt:a(Dt);return}S(),v==="skills"&&mt()}function Q({id:K,verb:nt}){nt==="fish"&&U(K),nt==="trade"&&F(K),nt==="cook"&&F("hearth"),nt==="pickup"&&D({type:"pickup",index:e.targets.get(K).index})}function B(K){if(K.error)a(K.error);else{t.save();let nt=K.caught||K.cooked,It=K.quantity??1,Dt=Oe[nt],P=Dt.name.toLowerCase(),C=K.caught?"catch":"cook",Y=st=>{let xt=/^[aeiou]/.test(P)?"an":"a",ct=st===1?xt+" "+P:st+" "+(Dt.plural||P+"s");return"You "+C+" "+ct+"."};a(Y(It),null,"Game",{key:nt,quantity:It,summary:Y}),K.pearl&&a("You find a rose pearl."),K.up&&a(K.skill+" is now level "+K.level+"."),K.reason&&a(K.reason)}mt()}function ot(K){for(let nt of _.advance(s.snapshot.at/Bs))B(nt);e.sites.update(K,d,n(),_.job,_.progress(s.view.at/Bs))}function et(K,nt){if(o()){a("Return to the dock first.");return}r({id:K,verb:nt}),A.matches&&E(null)}function ht(K,nt,It,Dt,P,C=!1){O1(K,{title:nt,hint:It,actions:Dt,primary:P,confirmTouch:C,menu:h,tip:u})}function vt(K,nt){A.matches&&E(null),a(K,nt)}function Lt(K){let nt=Oe[K];return{label:"Examine",run:()=>{let It=nt.about+(nt.food?" Heals "+nt.food+". +25% Fishing XP for "+nt.food+" catches.":"");y?p.textContent=It:vt(It,nt.name)}}}function q(K){return Object.entries(rn).filter(([,nt])=>!K||nt.gear.includes(K)).map(([nt,It])=>({label:"Fish",name:It.name,run:()=>et(nt,"fish")}))}function j(){let K=je(m,"div","pack");function nt(It,Dt){b=null,D({type:"move",index:It,to:Dt})}d.bag.forEach((It,Dt)=>{let P=je(K,"button","slot");if(P.setAttribute("aria-pressed",b===Dt),P.ondragover=Mt=>Mt.preventDefault(),P.ondrop=Mt=>{Mt.preventDefault();let Kt=Mt.dataTransfer.getData("application/x-obol");Kt!==""&&d.bag[+Kt]&&nt(+Kt,Dt)},It&&(Ii(P,It.id,It.qty),It.qty>1&&je(P,"b","",It.qty)),b!==null){P.onclick=()=>nt(b,Dt),P.setAttribute("aria-label","Move to slot "+(Dt+1));return}if(!It){P.setAttribute("aria-label","Empty slot "+(Dt+1));return}let{id:C,qty:Y}=It,st=Oe[C];P.draggable=!0,P.ondragstart=Mt=>{u(null),Mt.dataTransfer.setData("application/x-obol",String(Dt))};let xt=Mt=>()=>{d.bag[Dt]?.id===C&&D({type:Mt,index:Dt,point:Mt==="drop"?ql(e.nav,s.view.point,d.ground):void 0})},ct=va[y],Gt=ct?.buys[C]!=null,Et=!o()&&st.food,qt=!o()&&Object.values(yr).some(Mt=>Object.hasOwn(Mt.cost,C))&&C!=="thyme",Yt=()=>{let Mt=[];return ct?[...Gt?tt(C,!0):[],Lt(C)]:(st.slot&&Mt.push({label:"Equip",run:xt("equip")}),o()||(Et&&Mt.push({label:"Eat",run:xt("eat")}),Mt.push(...q(C)),qt&&Mt.push({label:"Go to grill",run:()=>et("hearth","cook")})),Mt.push({label:"Move",run:()=>{b=Dt,mt()}}),o()||Mt.push({label:"Drop",run:xt("drop")}),Mt.push(Lt(C)),Mt)},St=st.name+(Y>1?" \xD7 "+Y:"");if(ct){let Mt=St+" \xB7 "+(Gt?tt(C,!0)[0].name:"Not traded here");ht(P,St,Mt,Yt,()=>{let Kt=P.getBoundingClientRect();u(Mt,Kt.left,Kt.top)})}else{let Mt=st.slot||Et||qt?Yt()[0]:null;ht(P,St,Mt?Mt.label+" \xB7 "+St:St,Yt,Mt?.run)}})}function z(){let K=si("worn");K.replaceChildren();let nt=t.look||Tr;for(let[Dt,P]of[["outfit","gear"],["shoes","sandals"]]){let C=je(K,"div","trip");Ii(C,P),je(C,"span","label",mi[Dt][nt[Dt]??Tr[Dt]])}let It=je(K,"div","tools");for(let Dt of Object.values(d.equipment)){if(!Dt)continue;let{id:P}=Dt,C=Oe[P].name,Y=je(It,"button","slot");Ii(Y,P);let st=()=>D({type:"unequip",id:P});ht(Y,C,"Remove \xB7 "+C,()=>[{label:"Remove",run:st},Lt(P)],st)}for(let Dt of["line","rod","net"]){if(!fi(d,Dt))continue;let P=je(It,"button","slot");Ii(P,Dt);let C=Oe[Dt].name;ht(P,C,C,()=>[...o()?[]:q(Dt),Lt(Dt)])}}function O(){o()||(r({verb:"walk",point:km}),A.matches&&E(null))}function rt(){let K=B0(m,"",O,"trip trail");K.disabled=o(),Ii(K,"hunt"),je(K,"span","label","Boar pasture")}function pt(){let K=ii(d),nt=_0(d),It=je(m,"div","armName");Ii(It,d.equipment.weapon?.id??"Strength"),je(It,"h2","",K.name);let Dt=(nt.ticks*.6).toFixed(1)+"s \xB7 Max hit "+nt.max+" \xB7 Guard "+nt.guard;ht(It,K.name,Dt,()=>[{label:"Check stats",run:()=>vt(Dt,K.name)}]);let P=je(m,"div","pulse");Ii(P,"Vitality"),je(P,"span","",d.hp+" / "+Xn(d)).style.setProperty("--health",d.hp*100/Xn(d)+"%");let Y=je(m,"div","stances");for(let[st,xt]of Object.entries(xr)){let ct=st===d.style,Gt=B0(Y,"",()=>D({type:"stance",id:st}),"stance");Gt.setAttribute("aria-pressed",ct),Ii(Gt,st),je(Gt,"span","",xt.name);let Et="Trains "+st+" and Vitality \xB7 +"+xt.bonus+" "+st;ht(Gt,xt.name,xt.name+" \xB7 "+Et,()=>[{label:"Select",name:xt.name,run:()=>D({type:"stance",id:st})},{label:"Check style",run:()=>vt(Et,xt.name)}],()=>D({type:"stance",id:st}))}d.issued?rt():B0(m,"Claim practice set",()=>D({type:"kit"}),"goldButton")}function ut(){let K=je(m,"div","levels");for(let nt of y0){let It=d.xp[nt],Dt=_r(It),P=je(K,"button","level");Ii(P,nt),je(P,"span","",String(Dt));let C=nt+" \xB7 "+Dt,Y=C+" \xB7 "+It+" / "+Cm(Dt+1)+" XP";ht(P,C,Y,()=>{let st=[];return o()||(_.job&&(_.job.spot?"Fishing":"Cooking")===nt&&st.push({label:Rt(),run:N}),nt==="Fishing"&&st.push(...q()),nt==="Cooking"&&st.push({label:"Go to grill",run:()=>et("hearth","cook")})),st.push({label:"Check XP",run:()=>vt(Y+(nt==="Fishing"&&d.fed?" \xB7 +25% for "+d.fed+" catches":""))}),st})}}function Ut(){function K(nt,It,Dt,P){let C=B0(m,"",()=>et(nt,It),"trip");C.disabled=o(),C.dataset.place=nt,Ii(C,P),je(C,"span","label",Dt)}rt(),d.shrine&&K("arch","inspect","Bell arch","places"),K("hearth","cook","Quayside grill","grilled");for(let[nt,It]of Object.entries(rn))K(nt,"fish",It.name,It.catch);for(let[nt,It]of Object.entries(va))K(nt,"trade",It.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[nt]);d.ground.forEach((nt,It)=>K("drop"+It,"pickup",Oe[nt.id].name+" \xD7 "+nt.qty,nt.id))}function tt(K,nt){let It=y,Dt=Rf(d,It,K,nt),P=nt?fi(d,K):Oe[K].stack?5:1;return(P>1?[1,P]:[1]).map(C=>{let Y=C*Dt;return{label:(nt?"Sell ":"Buy ")+(nt&&C>1?"all":C),name:Y?Y+" obol"+(Y===1?"":"s"):"Free",run:()=>{It===y&&D({type:nt?"sell":"buy",shop:It,id:K,qty:C})}}})}function L(){let K=va[y],nt=je(x,"div","wares");for(let It of Object.keys(K.stock)){let Dt=je(nt,"button","slot");Ii(Dt,It);let P=Oe[It].name,C=tt(It,!1)[0],Y="Buy "+P+" \xB7 "+C.name;ht(Dt,P,Y,()=>[...tt(It,!1),Lt(It)],C.run,!0)}}function _t(){let K=je(x,"div","wares");for(let[nt,It]of Object.entries(yr)){let Dt=Oe[nt].name,P=co(d,null,nt),C=je(K,"button","slot");P&&C.classList.add("unavailable"),Ii(C,nt);let Y=()=>U(null,nt,!0),st="Cook "+Dt+(P?" \xB7 "+P:"");ht(C,Dt,st,()=>[{label:"Cook one",run:Y},{label:"Cook all",run:()=>U(null,nt)},{label:"Recipe",run:()=>{p.textContent="Level "+It.level+" \xB7 "+Object.keys(It.cost).map(xt=>Oe[xt].name).join(" + ")}},Lt(nt)],Y,!0)}}function gt(){if(!y)return;let K=x.scrollTop;x.replaceChildren(),si("ledgerTitle").textContent=y==="hearth"?"Quayside grill":va[y].name,si("pocket").hidden=y==="hearth",si("pocket").innerHTML=O0("coin",fi(d,"coin"))+fi(d,"coin"),y==="hearth"?_t():L(),x.scrollTop=K}function mt(){if(!v)return;u(null);let K=f.scrollTop;b!==null&&!d.bag[b]&&(b=null),m.replaceChildren(),v==="bag"&&j(),v==="gear"&&z(),v==="combat"&&pt(),v==="skills"&&ut(),v==="places"&&Ut(),v==="journalOpen"&&l(o()),f.scrollTop=K}function Rt(){return _.job?_.job.spot?"Stop fishing":"Stop cooking":null}function re(){mt(),gt()}return E(A.matches?null:"bag"),{update:ot,stop:N,arrive:Q,close:S,collapse:R,refresh:re,combatRefresh(K){if((v==="skills"||K&&v==="places")&&mt(),v==="combat"){let nt=m.querySelector(".pulse>span:last-child");nt.textContent=d.hp+" / "+Xn(d),nt.style.setProperty("--health",d.hp*100/Xn(d)+"%")}},get fishing(){return!!_.job?.spot},get working(){return Rt()}}}var On="#68412b",Hs="#e4ac51",Er="#ffe3b7",z0="#275f62",Bb="#ad4932";var on=ke(422),gi=i=>i[Math.floor(on()*i.length)];function H0(i){let t=new Map;return{leaf(e,n,s,r,a,o,c,l){t.has(l)||t.set(l,[]);let h=[e,n,s],u=[e+a*X(r),n+c,s+a*k(r)],d=[e+.45*a*X(r),n+c*.48+o*.48,s+.45*a*k(r)];for(let f of[-1,1]){let m=[d[0]-f*o*k(r),d[1]-o*.65,d[2]+f*o*X(r)];t.get(l).push(h,d,m,d,u,m)}},finish(){for(let[e,n]of t)Qt(i,e,n)}}}function V0(i,t,e,n,s=1){let r=H0(i);for(let a=0;a<15;a++){let o=a*2.4,c=(.16+on()*.46)*s,l=(.17+on()*.44)*s,h=t+l*k(o),u=n+l*X(o);ft(i,"#585c20",[t,e-.1*s,n],[h,e+c,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+on()*.7;r.leaf(t+f*(h-t),e+f*c,n+f*(u-n),o+d*2.4,.24*s,.072*s,s*(on()-.34)*.29,gi(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+o,m=gi(["#b62c54","#e34667","#ef6984","#c93979"]);for(let g=0;g<3;g++)r.leaf(h+k(f)*s*.1,e+c,u+X(f)*s*.1,g*2.094+f,.117*s,.062*s,.1*s,m)}}r.finish()}function G0(i,t,e,n,s=.65){let r=V(i,t,0,e);r.scale.setScalar(n);let a=H0(r),o="#715038";tn(r,o,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let c=0;c<7;c++){let l=c*2.4,h=k(l),u=X(l),d=1+on()*.49;Te(r,c%2?o:"#886043",[[s*h,.01,s*u],[.19*h,.24,.18*u],[.24+.129*h,1.1,.075+.14*u],[.11*h,1.57,.09*u]],.09,.046,5);let f=[d*h,2.3+on()*.71,d*u];Te(r,o,[[0,1.58,.04],[h*.52,1.87,u*.54],[h*1.03,2.02+on()*.14,u*.96],f],.145,.055,6);for(let m=0;m<4;m++){let g=l+1.75*m,x=m?.48:0,p=f[0]+x*k(g),_=f[2]+x*X(g),v=f[1]+on()*.45;$(r,gi(["#576636","#66743b","#788443"]),p,v,_,.64,.43,.58).rotation.set(g,.4*m,l*.17),$(r,gi(["#8b984d","#98a454","#b0af65"]),p-.1,v+.275,_,.59,.347,.56).rotation.y=g;for(let b=0;b<35;b++){let M=b*2.4+g,w=on()*1.9-1,A=Math.sqrt(1-w*w),T=p+.42*A*X(M),S=v+.11+w*.4,E=_+.42*A*k(M);a.leaf(T,S,E,M,.21+on()*.22,.076,(w-.16)*.32,w>0?gi(["#a2ad64","#b7bb71","#859452"]):gi(["#68773c","#819047","#485d37"]))}}}for(let c=0;c<4;c++){let l=.61*X(c*1.57),h=3.22+on()*.33,u=.61*k(c*1.57);$(r,"#91a053",l,h,u,.8,.56,.71);for(let d=0;d<62;d++){let f=d*2.4,m=Math.sqrt(on());a.leaf(l+.63*m*X(f),h+.44*Math.sqrt(1-m*m),u+.55*m*k(f),f,.27,.091,.18-.21*m,gi(["#869447","#aec16b","#abb763"]))}}a.finish()}function W0(i,t){tn(i,"#5a3928",[[-.18,.17],[.04,.15],[.32,.106],[1.33,.068]],9);let e=H0(i);for(let r=0;r<6;r++){let a=r*Pt/6;ft(i,r%2?"#644129":On,[.21*X(a),.01,.21*k(a)],[.064*X(a),.47,.064*k(a)],.048,.027)}let n=r=>.48*Math.sqrt(Math.min(1,r*6+.04))*(1-.971*r*r),s=r=>.52+(t-.52)*r;tn(i,"#324d32",Array.from({length:13},(r,a)=>[s(a/12),.85*n(a/12)]),9);for(let r=0;r<23;r++){let a=r*2.4,o=.48+.083*X(5*a),c=X(a),l=k(a),h=["#4e6635","#566e38","#395632"][r%3],u=V(i,0,o,0,dt/2-a);tn(u,h,[[0,.036,.046,0,.078],[.205,.093,.106,0,.229],[.432,.105,.1,0,.342],[.66+.09*c,.009,.012,0,.47]],5),e.leaf(.19*c,o+.142,.19*l,a,.32,.116,.51+.08*l,h)}for(let r=0;r<10;r++)for(let a=0;a<18;a++){let o=a*2.4+r,c=(r+.38+.32*X(o*4))/10,l=n(c),h=X(o),u=k(o),d=s(c),f=gi(r<3?["#425d32","#4d683a","#354e31"]:["#698348","#536e3a","#405b32"]),m=(t-.52)*Math.min(.154+.03*k(o*3),(1-c)*(.64+.23*k(o*5)));if(a%3===0){let g=l*.78,x=.39*l,p=V(i,g*h,d,g*u,dt/2-o);tn(p,f,[[0,.042],[m*.38,x,x,0,0,l*.11],[m,.02,.025,0,0,l*.11]],5)}e.leaf(l*.78*h,d,l*.78*u,o,l*(.32+.16*k(o*8)),.29*l,m*.79,f)}e.finish()}function Y1(i,t,e,n,s,r){let a=gi([z0,"#406866","#82412c","#4b6c75"]);for(let c=0;c<4;c++){let l=c%2?n:t,h=V(i,0,0,0,c*dt/2),u=V(h,0,0,(c%2?t:n)/2),d=Math.max(1,Math.floor(l/2.8));for(let f=0;f<d;f++){let m=c?(f+.5)*l/d-l/2:t*.225;if(!c&&(f||s%4===0||t<4.7))continue;let g=V(u,m,e>4.8?3.55:2.32,.015);(s+f*2+c)%3!==1&&r.windowAt(g),H(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){H(g,Er,x*.555,0,.024,.098,1.3,.159),H(g,On,x*.22,0,.049,.051,1.21,.05);let p=V(g,x*.59,0,.123,x*(-.19-on()*.49));for(let _=0;_<4;_++)H(p,a,x*(.063+_*.115),0,0,.108,1.15,.07);for(let _ of[-1,1])H(p,On,x*.244,.388*_,.04,.475,.065,.056)}H(g,"#c9a57c",0,.635,.08,1.32,.11,.27),H(g,Er,0,-.63,.091,1.36,.131,.36),(s+f+c)%3===0&&(H(g,Bb,0,-.444,.195,.93,.278,.25),V0(g,0,-.315,.202,.52))}if(c%2===0){for(let f=-t/2+.2;f<t/2;f+=.58)H(u,On,f,e-.195,.145,.128,.175,.41);H(u,On,0,e-.088,.095,t+.23,.113,.258)}for(let f=0;f<l*1.9;f++){let m=(on()-.5)*(l-.5),g=.38+on()*.53;H(u,gi(["#a75037","#bb6744","#be7551"]),m,g,.025,.09+on()*.27,.043+on()*.117,.005+f*42e-5)}}let o=V(i,-Math.min(.195*t,t/2-1.36),0,n/2);for(let c of[-1,1]){for(let l of[.83,2.46]){H(o,"#493932",.602*c,l,.171,.544,.069,.03);for(let h of[.43,.79])$(o,Hs,h*c,l,.193,.034)}it(o,"#4e3120",c*.196,1.552,.162,.128,.028,.128,12).rotation.x=dt/2;for(let l=0;l<9;l++){let h=u=>[c*.196+.082*k(u*Pt/9),1.47+.101*X(u*Pt/9),.241];ft(o,Hs,h(l),h(l+1),.016,.016,4)}}if(H(o,a,0,3.08,.36,2.12,.113,.042),H(o,Hs,0,3.08,.397,.173,.173,.04).rotation.z=dt/4,s%3===1){let c=V(i,t*.41,0,n*.5+.27);Te(c,On,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,e-.36,0],[-2.35,e-.42,0]],.056,.018,5);for(let l=0;l<7;l++)V0(c,-.41*l,e-.75-.42*k(l*.8),0,.61)}}function Z1(i,t){let e=V(i);for(let n=-5;n<=5;n++){let s=n*.311,r=n%2?t:"#ffe3b8",a=[],o=(l,h)=>[s+l*.1555,2.74-Math.abs(h)*.082-.084*k(Math.abs(h)*dt/5),h*.2],c=(l,h,u,d)=>a.push(l,h,u,l,u,d);for(let l=-5;l<5;l++)c(o(-1,l),o(1,l),o(1,l+1),o(-1,l+1));for(let l=0;l<6;l++){let h=d=>[s+.1555*(d/3-1),2.123-.109*k(d*dt/6),1.016],u=d=>[s+.1555*(d/3-1),2.33,1];c(u(l),u(l+1),h(l+1),h(l)),ft(e,"#efb767",h(l),h(l+1),.009,.009,4)}Qt(e,r,a)}ls(e,2.33,1.25),ft(i,On,[-1.68,2.672,0],[1.68,2.672,0],.046);for(let n of[-1,1]){let s=n*1.43;H(i,On,s,2.218,0,.089,.088,1.92),it(i,On,s,2.45,0,.044,.444),H(i,On,0,2.216,.658*n,3.14,.094,.09),ft(i,On,[-1.688,2.279,n*.94],[1.688,2.279,n*.94],.04);for(let r of[-1,1]){let a=r*.658;it(i,On,s,1.1,a,.053,2.2),ft(i,On,[s,1.845,a],[n*1.058,2.198,a],.038),Te(i,On,[[s,2.652,0],[s,2.356,r*.6],[s,2.278,r*.936]],.035);for(let o=0;o<3;o++)it(i,"#d6a367",s,2.085+o*.032,a,.062,.028,.062,9);$(i,Hs,s,2.218,a+r*.046,.027)}}}function Cr(i,t,e,n=1){let s=V(i,t,0,e);s.scale.setScalar(n);let r=(o,c,l)=>[c*k(o),l,c*X(o)];for(let o=0;o<14;o++){let c=o*Pt/14,l=c+.438,h=(u,d,f,m)=>[r(c,u,d),r(l,u,d),r(l,f,m),r(l,f,m),r(c,f,m),r(c,u,d)];Qt(s,gi(["#97572c","#b37239","#c8884e"]),[...h(.365,0,.43,.52),...h(.43,.52,.365,1.04)])}it(s,On,0,.52,0,.354,1.024,.354,14),it(s,"#562f1e",0,1.026,0,.348,.02,.348,14);let a=o=>Math.sqrt(Math.max(0,.335**2-o*o));for(let o=-3;o<=3;o++){let c=[];for(let l=0;l<5;l++){let h=o*.095-.045+l*.018,u=h+.018,d=[-a(h),1.043,h],f=[a(h),1.043,h],m=[-a(u),1.043,u],g=[a(u),1.043,u];c.push(d,m,f,m,g,f)}Qt(s,["#be8046","#b57b44","#ac6b37"][(o+3)%3],c)}it(s,"#764329",.06,1.05,0,.046,.018,.044,10),it(s,"#c28b51",.06,1.061,0,.034,.008,.034,9);for(let o=0;o<7;o++){let c=V(s,0,0,0,(o+.25)*Pt/7);for(let l of[.31,.77])H(c,"#a07c55",0,l,.414,.037,.034,.018)}for(let o of[.093,.31,.77,.967])it(s,"#484345",0,o,0,.384+.124*Math.min(o,1.04-o),.065,void 0,14);for(let o=0;o<14;o++){let c=o*Pt/14,l=c+.438,h=r(c,.365,1.04),u=r(l,.365,1.04),d=r(c,.337,1.047),f=r(l,.337,1.047);Qt(s,"#d89855",[h,u,d,d,u,f])}}function Gs(i,t,e,n,s){let r=V(i,t,e,n,(t+e+n)*3.7);J1(r,c=>{let l=c*Pt,h=s*(.458+.206*c+.038*k(2*l)+.026*X(3*l)+2.43*Math.max(0,c-2.88)**2);return[k(l)*h*1.036,.002*k(l*3),X(l)*h*.94]},3.19,148,.092*s)}function j1(i){J1(i,e=>[k(e*Pt)*.17,.043*e,X(e*Pt)*.17],3.68,111,.021),Te(i,"#b8834b",[[0,0,.17],[.039,.02,.185],[.083,.13,.16],[.089,.17,.135]],.018)}function J1(i,t,e,n,s){let r=[[],[],[]],a;for(let o=0;o<=n;o++){let c=e*o/n,[l,h,u]=t(c),d=t(c-.001),f=t(c+.001),m=Math.atan2(d[2]-f[2],f[0]-d[0]),g=Array.from({length:9},(x,p)=>{let _=p*Pt/9+o*.34,v=s*(p%3===0?.78:1.05);return[l+v*X(_)*k(m),h+v*k(_),u+v*X(_)*X(m)]});for(let x=0;x<9;x++){let p=(x+1)%9;a&&r[x%3].push(a[x],g[x],g[p],a[x],g[p],a[p]),(o===0||o===n)&&r[0].push([l,h,u],g[x],g[p])}a=g}r.forEach((o,c)=>Qt(i,["#b57f45","#e4b879","#cf9859"][c],o))}function Rr(i,t,e,n=3.31){let s=V(i,t,0,e);for(let[r,a,o,c]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,Er],[.393,.315,.12,z0],[n-.31,.299,.144,z0],[n-.18,.371,.096,Er],[n-.067,.424,.127,"#d2a46c"]])H(s,c,0,r,0,a*2,o,a*2);it(s,"#d7bc93",0,n/2,0,.273,n-.544,.231,14);for(let r=0;r<12;r++){let a=r*Pt/12;ft(s,Er,[.264*k(a),.45,.264*X(a)],[.233*k(a),n-.39,.233*X(a)],.037,.031,5)}for(let r of[.49,n-.456])it(s,Hs,0,r,0,.313,.043)}function Q1(i,t){let e=V(i,0,0,0,-t*.36);it(e,"#ad8d65",0,.15,0,.265,.3,.205,8),it(e,On,0,1.745,0,.052,3.46,.044,8),$(e,Hs,0,3.527,0,.093,.158,.093),ft(e,Hs,[-.077*t,3.29,0],[1.08*t,3.29,0],.039);let n=V(e),s=(r,a)=>[t*(.119+.111*r),3.29-a,(.014+.029*Math.min(a*3,1))*X(r*dt/2)+.045*a];for(let r=0;r<8;r++){let a=h=>1.61-Math.abs(4-h)*.082,o=h=>[0,.065,.096,.245,.395,.52,.64,.76,.88,1,1.17,a(h)-.092,a(h)-.058,a(h)],c=o(r),l=o(r+1);for(let h=1;h<c.length;h++){let u=s(r,c[h-1]),d=s(r+1,l[h-1]),f=s(r,c[h]),m=s(r+1,l[h]),g=r%2?"#235985":"#21547f",x=(v,y)=>Math.abs(v-4)+Math.abs(y-7)<=2||Math.abs(v-4)>2.7&&Math.abs(y-7)<.7,p=(v,y)=>h===2||h===12||x(v,y)?"#efbe61":g,_=r<4==h<=7;Qt(n,p(r+.33,h-(_?.67:.33)),_?[u,d,f]:[u,m,f]),Qt(n,p(r+.67,h-(_?.33:.67)),_?[f,d,m]:[u,d,m])}ft(n,Hs,s(r,a(r)),s(r+1,a(r+1)),.013,.013,5),r%2===0&&ft(e,"#154269",s(r,0),s(r+1,0),.048,.048,8)}ls(n,3.29,.82)}function $1(i,t,e){let n=H0(i);for(let s=0;s<110;s++){let r=on()*Pt,a=Math.sqrt(on()),o=t*a*k(r),c=e*a*X(r);if(s%3===0)$(i,gi(["#b29b77","#ccb994","#bda983"]),o,.032,c,.096,.082,.15);else for(let l=0;l<8;l++)n.leaf(o,0,c,l*2.4,.087+on()*.18,.046,.128+on()*.25,gi(["#9da043","#997f2c","#c6b448","#758031"]))}n.finish()}function K1(i){for(let t of[-3.33,-1.995,-.663,.663,1.995,3.33])Rr(i,t,0,4.07);H(i,z0,0,4.19,0,7.97,.239,.88);for(let t=-11;t<=11;t++)H(i,Er,.34*t,4.19,.464,.089,.248,.12);H(i,Er,0,4.426,0,8.24,.23,.99);for(let t of[-1,1]){Qt(i,"#b6593c",[[-4,4.53,.39*t],[4,4.53,.39*t],[0,5.76,.39*t]]);for(let e of[-1,1])ft(i,Er,[0,5.78,t*.425],[4.14*e,4.487,t*.425],.138,.133,8)}for(let t=-2;t<=2;t++)$(i,Hs,t*.85,4.882,.404,.214,t===0?.286:.163,.065,!0)}var Da=class i extends ge{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new pn;let n=this,s=e.color!==void 0?new Vt(e.color):new Vt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Kn,u=new G,d=new G,f=new G,m=new me,g=new G(0,0,-1),x=new _e,p=new G,_=new G,v=new _e,y=new me,b=this.camera,M=new wi(r,a,{samples:l,type:gr}),w=new vn({name:c.name!==void 0?c.name:"unspecified",uniforms:u0.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=M.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(A,T,S){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),_.subVectors(d,g),_.reflect(u).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(u),b.lookAt(_),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=b.projectionMatrix;v.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],v.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],v.z=-1,v.w=(1+R.elements[10])/R.elements[14],x.multiplyScalar(2/x.dot(v)),R.elements[2]=x.x,R.elements[6]=x.y,R.elements[10]=x.z+1-o,R.elements[14]=x.w,n.visible=!1;let F=A.getRenderTarget(),D=A.xr.enabled,N=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(M),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(T,b),A.xr.enabled=D,A.shadowMap.autoUpdate=N,A.setRenderTarget(F);let U=S.viewport;U!==void 0&&A.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};Da.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var _o=-.68;function oc(i,t,e){return _o+.056*k(1.45*i+.66*t-e*1.6)+.034*k(2.5*t-.75*i-e*1.95)+.016*X(4.1*i+2.9*t+e*2.3)}var td=13.5,ed=-4.35,eg={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},reflection:{value:1},night:{value:0},stream:{value:0},wake:{value:new _e}},vertexShader:`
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
    float i=floor((p.y+${-ed})/${td}+.5);
    vec2 rock=vec2(75.+1.34*sin(i*4.+.3),i*${td}-${-ed});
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
 }`};function zb(){let i=new cn(2,2,168,168),t=i.attributes.position,e=n=>24*n+52*n**7;for(let n=0;n<t.count;n++)t.setXY(n,Math.min(11.42,e(t.getX(n))),1.7*e(t.getY(n)));return i}function ng(i){let t=i.onBeforeRender;i.onBeforeRender=function(...e){this.material.uniforms.reflection.value>0&&t.apply(this,e)}}function ig(i,t){let e=V(i);for(let s=-4;s<=4;s++){let r=75+1.34*k(s*4+.3),a=s*td+ed,o=.44+.105*X(s*3.72),c=V(e,r,-.53,a,s*2.17);$(c,"#665e53",0,-.119,0,o*1.13,o*.91,o*.94,!0),$(c,"#998770",-.032,.016,.014,o*.89,o*.79,o*.73).rotation.z=.21;for(let l=1;l<=3;l++){let h=l*2.38;$(c,l%2?"#635a4d":"#807061",X(h)*o*1.31,-.026,k(h)*o*1.31,o*.48,o*.39,o*.33)}}Bt(e);let n=new Da(new cn(10,152,23,336),{textureWidth:576,textureHeight:336,shader:eg,clipBias:.001,multisample:0});return ng(n),n.material.uniforms.stream.value=1,n.material.uniforms.night=t,n.rotation.x=-dt/2,n.position.set(75,-.53,0),i.add(n),n}function sg(i,t){let e=new Da(zb(),{textureWidth:640,textureHeight:384,shader:eg,clipBias:.001,multisample:0});return ng(e),e.material.uniforms.night=t,e.rotation.x=-dt/2,e.position.set(-16,_o,0),e.raycast=()=>{},e.geometry.computeBoundingSphere(),i.add(e),(n,s,r,a)=>{e.material.uniforms.reflection.value=Ht((41-a.x)/11,0,1);let{clock:o,wake:c}=e.material.uniforms;o.value=n;let l=s.rotation.y;c.value.set(s.position.x,s.position.z,k(l)*r,X(l)*r)}}var hs="#744128",Ua="#c88243",ic="#874420",ka="#e8ae5b",tg="#22435a",rc="#aa3524",sc="#ffedbd";function Na(i,t,e,n,s=1,r=!1){let a=V(i,t,_o,e,n),o=V(a);a.scale.setScalar(s);let c=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let l=1;l<c.length;l++){let[h,u,d]=c[l-1],[f,m,g]=c[l];for(let x of[-1,1]){let p=[0,-.393,h*.84],_=[0,-.393,f*.84];for(let[b,M,w]of[[.68,.41,hs],[.87,.63,ic],[.94,.73,Ua],[.97,.8,tg],[1,.93,rc],[1,1,ka]]){let A=[u*b*x,-.393+(d+.393)*M,h*(.84+.16*M)],T=[m*b*x,-.393+(g+.393)*M,f*(.84+.16*M)];Qt(o,w,[p,_,A,A,_,T]),p=A,_=T}ft(o,Ua,p,_,.048);let v=[u*.94*x,.22,h*.954],y=[m*.94*x,.22,f*.954];Qt(o,hs,[p,_,y,y,v,p]),Qt(o,"#be804c",[v,y,[0,.22,f*.954],[0,.22,h*.954],v,[0,.22,f*.954]]),ft(o,hs,[0,.223,h*.954],v,.009)}}for(let l of[-1,1])H(o,Ua,0,.344,l*1.19,1.24,.086,.32),$(o,sc,l*.325,.285,1.855,.056,.089,.133,!0),$(o,tg,l*.357,.287,1.864,.047,.068,.071);Te(o,ic,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),Gs(o,0,.242,-.735,.213);for(let l of[-1,1]){for(let h of[-1.19,1.19])it(o,ka,l*.49,.391,h,.032,.017,.032,7),ft(o,hs,[l*.508,.241,h],[l*.554,.324,h],.036);for(let[h,u,d]of c.slice(2,-2))$(o,ka,l*(u+.01),d-.078,h*.98,.023)}if(r){for(let u=0;u<4;u++)it(o,Ua,0,.48+.041*u,0,.11,.031);for(let u=0;u<=9;u++){let d=f=>[(u/9-.5)*(2.9-f*.062),3.4-f*.269,.408*k(f*dt/8)+.05*f+.011];ft(o,hs,d(0),[d(0)[0],3.486,0],.019);for(let f=0;f<8;f++)ft(o,"#d59c61",d(f),d(f+1),.009,.009,4)}it(o,ic,0,2,0,.083,3.8,.047),it(o,ka,0,3.85,0,.104,.114),ft(o,ic,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let u=0;u<9;u++)for(let d=0;d<8;d++){let f=(m,g)=>[(m/9-.5)*(2.9-g*.062),3.4-g*.269,.408*k(g*dt/8)+.05*g];Qt(o,[rc,sc,sc][u%3],[f(u,d),f(u+1,d),f(u,d+1),f(u,d+1),f(u+1,d),f(u+1,d+1)])}for(let u of[-1,1])u<0&&ft(o,hs,[0,3.74,0],[0,.651,u*2.11],.014),ft(o,hs,[1.45*u,3.42,0],[.64*u,.41,-.98],.014),ft(o,hs,[1.203*u,1.248,.4],[.56*u,.41,1.24],.014);let l=V(o),h=(u,d)=>[0,3.61+d*(1-u),-.89*u];for(let u=0;u<10;u++){let d=u/10,f=(u+1)/10;Qt(l,u===1?sc:rc,[h(d,.1),h(f,.1),h(d,-.13),h(d,-.13),h(f,.1),h(f,-.13)])}ls(l,u=>u.z*1.6)}else for(let l of[-1,1])ft(o,hs,[.48*l,.39,-1.55],[.49*l,.394,.87],.024),H(o,ka,.49*l,.395,1.09,.122,.045,.58);return Bt(o),a}function rg(i,t){let{x:e,z:n}=i.position,s=i.rotation.y,r=(a,o)=>oc(e+a*X(s)+o*k(s),n-a*k(s)+o*X(s),t);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function og(i){let t=V(i,0,.22,1.06),e=V(t);it(e,hs,0,1.42,0,.052,2.84,.031),it(e,ka,0,2.84,0,.065,.094);for(let o=0;o<3;o++)it(e,Ua,0,.2+o*.054,0,.066,.035);Bt(e);let n=V(t,0,0,.029);ft(n,ic,[-1.13,1.49,0],[.872,3.266,0],.032);for(let o=0;o<10;o++){let c=(l,h)=>{let u=l/10;return[-1.023+u*1.831,1.591+1.596*u*h,.232*k(h*dt)*k(dt*u*.76)]};for(let l=0;l<6;l++){let h=l/6,u=(l+1)/6;Qt(n,o%3?sc:rc,[c(o,h),c(o+1,h),c(o+1,u),c(o+1,u),c(o,u),c(o,h)])}}ft(n,Ua,[-1.03,1.588,0],[.818,1.588,0],.023);let s=V(n),r=(o,c)=>[.803+.559*o,3.122+(1-o)*c,.036*o];for(let o=0;o<8;o++){let c=o/8,l=(o+1)/8;Qt(s,rc,[r(c,.091),r(l,.091),r(c,-.082),r(c,-.082),r(l,.091),r(l,-.082)])}ls(s,o=>Math.max(0,o.x-.803)*1.9),Bt(n);let a=0;return(o,c,l)=>{a=Ht(a+(l?c:-c)*1.8,0,1),t.visible=a>0,t.scale.y=Math.max(.001,a*a*(3-2*a)),n.rotation.y=.423+.081*k(o*2)}}function ag(i,t,e){let n=new Al,s=new Kn(bt(0,1,0),0),r=[...i.targets.values()].filter(h=>["pickup","beast"].includes(h.kind)),a=[...i.talk,...r],o=[...i.targets.values()].map(h=>h.root);o.push(t);function c(h,u){n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e);let d=n.intersectObjects(o,!0);for(let f of d){let m=f.object;if(!m.visible||m.material.transparent&&!m.userData.targetId)continue;for(;m&&m!==t&&!m.userData.targetId;)m=m.parent;if(!m)continue;if(m===t)return{id:"self"};let g=i.targets.get(m.userData.targetId);if(g.root.visible&&(g.kind!=="beast"||g.verbs.length))return g}}function l(h,u,d){if(n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e),!d){let m=n.intersectObjects(i.ground,!1)[0]?.point;if(m)return[m.x,m.z]}s.constant=d?-_o:0;let f=n.ray.intersectPlane(s,bt());return f?[f.x,f.z]:null}return(h,u,d,f)=>{let m=l(h,u,f);if(!m)return[];if(f)return[{verb:"sail",label:"Sail here",point:m},{verb:"board",label:"Return to dock"}];let g=c(h,u);if(!g||g.kind==="mosaic"){let y=d?23:10;for(let b of a){if(!b.root.visible)continue;let M=bt(b.point[0],b.root.position.y+(b.kind==="pickup"?.08:b.height*.53),b.point[1]).project(e),w=(M.x+1)*innerWidth/2,A=(1-M.y)*innerHeight/2,T=Math.hypot(w-h,A-u);T<y&&M.z<1&&c(w,A)===b&&(y=T,g=b)}}let x={verb:"walk",label:"Walk here",point:m};if(!g)return m[0]<-5.6&&!Yl(...m)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let p=(y,b)=>({verb:y,label:b,id:g.id,name:g.name}),_=g.verbs.map(y=>p(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??g.verb));if(g.kind==="pickup")for(let y of r)y.kind==="pickup"&&y!==g&&y.root.visible&&y.root.position.distanceTo(g.root.position)<.36&&_.push({verb:"pickup",label:"Take",id:y.id,name:y.name});g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let v=p("examine","Examine");return!_.length&&g.kind!=="mosaic"?_.push(v,x):_.push(x,v),_}}function Vb(i,t,e,n,s){let r=Math.cos(e),a=Math.sin(e);return[n[0]+(i*r+t*a)/s,n[1]+(t*r-i*a)/s]}function nd(i){return{line:(n,s,r)=>{i.beginPath();for(let a of n)i.lineTo(...a);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,a,o,c=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=a,i.fill(),o&&(i.lineWidth=c,i.strokeStyle=o,i.stroke())}}}function lg(i,t){let e=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=nd(e),a,o,c,l=Hb(t),h=document.createElement("canvas");h.width=h.height=i.width;let u=h.getContext("2d");u.translate(n,n),nd(u).circle(0,0,n,"#15292b");for(let m=0;m<72;m++)u.rotate(Math.PI/36),u.fillStyle=m%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,m%3?6:11);function d(m,g,x,p,_,v){if(a=[m.x,m.z],o=g,c=_?6:8.4,e.save(),e.translate(n,n),e.rotate(g),e.drawImage(h,-n,-n),e.save(),s(0,0,182,"#569e9a","#eac17d",4),e.clip(),e.scale(c,c),e.translate(-m.x,-m.z),e.drawImage(l,-16,-80,144,160),e.save(),e.translate(t.boat.position.x,t.boat.position.z),e.rotate(-t.boat.rotation.y),e.beginPath(),e.ellipse(0,0,.72,1.94,0,0,Math.PI*2),e.fillStyle="#8a5031",e.fill(),e.strokeStyle="#ffe7a2",e.lineWidth=.16,e.stroke(),e.restore(),!_)for(let[y,b]of Object.entries(rn)){e.save(),e.translate(...b.point),e.rotate(-g-.42);let M=y===Fl(v)?"#ffe180":"#f2ffef";e.fillStyle=M,e.strokeStyle="#16474a",e.lineWidth=.14,e.beginPath(),e.moveTo(-.56,-.32),e.lineTo(-.56,.32),e.lineTo(-.25,.1),e.quadraticCurveTo(.15,.48,.61,0),e.quadraticCurveTo(.15,-.48,-.25,-.1),e.closePath(),e.stroke(),e.fill(),e.restore()}for(let y of t.beasts??[])y.dead||s(...y.point,4.8/c,"#ee6d49","#531a12",2.3/c);for(let y of t.talk)s(...y.point,4.6/c,"#ffdc52","#492d1f",2.8/c);p.length&&(e.setLineDash([5/c,6/c]),r([a,...p],"#a03223",3.6/c),e.setLineDash([]),s(...p.at(-1),7/c,"#ba3924","#fff6cd",3/c)),e.restore(),e.save(),e.translate(0,-169),e.rotate(-g),s(0,0,21,"#8e3927","#efd294",2.5),e.fillStyle="#fff3c0",e.font="26px Cinzel",e.textAlign="center",e.fillText("N",0,9),e.restore(),e.rotate(-x),e.beginPath(),e.moveTo(0,18),e.lineTo(-12,-11),e.lineTo(0,-6),e.lineTo(12,-11),e.closePath(),e.lineWidth=4,e.strokeStyle="#162629",e.stroke(),e.fillStyle="#fffbe0",e.fill(),e.restore()}function f(m){let g=i.getBoundingClientRect(),x=(m.clientX-g.left)/g.width*i.width-n,p=(m.clientY-g.top)/g.height*i.height-n;return Math.hypot(x,p)>182?null:Vb(x,p,o,a,c)}return{draw:d,pick:f}}function Hb(i){let t=document.createElement("canvas");t.width=1440,t.height=1600;let e=t.getContext("2d"),{circle:n,line:s}=nd(e);e.scale(10,10),e.translate(16,80),e.fillStyle="#98a361",e.fillRect(Cn.west,-80,134,160),e.fillStyle="#747849",e.fillRect(Cn.east,-80,18,160),e.fillRect(Cn.west,-80,116,12),e.fillRect(Cn.west,68,116,12),e.lineJoin=e.lineCap="round";for(let[f,m]of Hl.entries())s(m,"#e5c58b",f<4?2.87:1.98);for(let[f,m,g,x]of Gl)e.fillStyle="#d9a33c",e.fillRect(f-g/2,m-x/2,g,x);for(let[f,m,g]of Ta)s([[f,m-g/2],[f,m+g/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,m)=>[We.x+.45*Math.sin((m-80)*.36)+.32*Math.cos((m-80)*.68),m-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of We.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,m,g,x]of i.landmarks??[])n(f,m,g,x,"#65482d",.1);let{west:a,east:o,north:c,south:l}=Ze,h=o-a,u=l-c;e.lineJoin="round";for(let f=1;f<5;f++)s([[a-f*.43,-80],[a-f*.43,80]],"#a3d9b788",.093);e.fillStyle="#edd1a1",e.fillRect(a,c,h,u),e.strokeStyle="#734f3a",e.lineWidth=.15,e.strokeRect(a,c,h,u);for(let f=0;f<13;f++)e.fillStyle=f%2?"#bc8755":"#ce9962",e.fillRect(-10+f*.35,-4.72,.35,2.24);e.strokeRect(-10,-4.72,4.55,2.24);let d=[[a,c],[o,c],[o,l],[a,l]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,m]of Vl){let g=f===o;e.fillStyle="#e8c790",e.fillRect(f-(g?.59:1.97),m-(g?1.97:.59),g?1.18:3.94,g?3.94:1.18);for(let x of[-1,1])n(f+(g?0:x*2.14),m+(g?x*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of w0)s(f,"#fff0c4",2.09);n(41,8.5,4,"#d79956","#926640",.26);for(let f of i.targets.values()){let[m,g]=f.point;if(e.save(),e.translate(m,g),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let x=f.w-.17,p=f.d-.17;if(e.fillStyle="#ad5436",e.fillRect(-x,-p,x*2,p*2),e.strokeStyle="#753f2e",e.lineWidth=.13,e.strokeRect(-x,-p,x*2,p*2),e.fillStyle="#da8450",e.fillRect(-x+.08,-p+.08,x*2-.16,p-.08),f.kind==="house")s([[-x,-p],[0,0],[x,-p]],"#e8a062",.09);else for(let _=-x+.19;_<x;_+=.5)e.fillStyle="#ffe7b5",e.fillRect(_,-p,.22,p*2)}if(f.kind==="temple"){e.fillStyle="#cda876",e.fillRect(-4,-.68,8,1.36);for(let x=0;x<6;x++)n(x*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&n(0,0,.62,"#596d3a"),f.kind==="banner"&&n(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let x of[-1,1])n(x*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(e.fillStyle="#397367",e.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(e.fillStyle="#ab784f",e.fillRect(-.42,-.42,.84,.84)),e.restore()}return t}function Gb(i,t){let e=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let a of r){let o=t==="shout"?.29:.143+Math.min(2,s.length/5)*.056;e.push({at:n,length:o,round:/[ou]/.test(a),size:/[aou]/.test(a)?1:.67}),n+=o}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=e.find(o=>o.at<=s&&s<o.at+o.length);if(!r)return[0,0];let a=k(Math.PI*(s-r.at)/r.length);return[a*r.size*(t==="quiet"?.44:t==="shout"?1.36:1),r.round?a:0]}}var Wb=i=>Ht(i,0,1);function cg(i){let t=new Es,e=new Rs(-1,1,1,-1,.01,10),n=new Vi("#fff3d6",2.56);n.position.set(-3,4,5);let s=new Vi("#ffcd7f",3);s.position.set(2,1,-3),t.add(n,s,new Cs("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),a,o,c,l,h,u,d,f,m,g,x;function p(){u?.face?.reset(),o?.removeFromParent(),l=c=o=u=null}function _(y,b,M){if(a||(a=new ga({canvas:i,antialias:!0,alpha:!0}),a.setSize(256,256,!1)),u!==y){p(),u=y,o=y.root.clone(),t.add(o),o.position.set(0,0,0),o.rotation.set(0,b.who==="you"?-.245:.245,0),l=o.getObjectByName("Head"),l&&(h=l.getObjectByName("Lids"),x=l.userData.unit);let w=l?l.getWorldPosition(bt()):bt(0,.28,0),A=l?303*l.userData.unit*l.getWorldScale(bt()).y:.302;Object.assign(e,{left:-A,right:A,top:A,bottom:-A}),e.position.set(w.x,w.y+.068,3),e.lookAt(w.x,w.y-(l?.075*A:0),0),e.updateProjectionMatrix()}g=b.mood,c=y.face?.cue(g),d=Gb(b.silent?"":b.text,g),f=M,m=-1/0,v(M)}function v(y){if(!o||y-m<1/40||r.matches&&m>=f)return;m=y;let b=r.matches?0:y-f,[M,w]=d(b);if(l){let A=Math.max(0,1-Math.abs(y%3.77-.92)/.105),T=k(Wb(b*1.38)*Math.PI),S=g==="wary"||g==="smile";l.rotation.set(-.04+.025*k(b*3)+M*.047+(g==="down"?.23:g==="quiet"?.107:g==="shout"?-.16:0),.04*k(1.9*b)+(S?-.46*T:0),-.036+(g==="dry"?.13:0)),c?.(b,M,w,T*(S?8:4),r.matches),h.scale.y=x*(u.face?.aperture??1)*(1-(r.matches?0:.968*A))}else o.rotation.z=.055*k(b*2);a.render(t,e)}return{begin:_,update:v,release:p}}var Xb={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function X0(i){let[t,e]=Xb[i.breakfast];return{id:t,label:e,verb:t==="bowl"?"feed":"talk"}}var hg=(i,t,e)=>({who:i,text:t,mood:e}),Qi=(i,t)=>hg("you",i,t),ac=(i,t)=>({who:i,text:t,silent:!0}),dn=(i,t)=>({label:i,run:t,silent:!0});function ug({account:i,sequence:t,choose:e,say:n,leave:s,save:r,world:a}){let o=i.life,c=dn("Leave.",s),l=(d,f=!1)=>{let m=vr(o,{type:"breakfast",choice:d,stall:f});a.sites.sync(o),r(),s(),n(m.error??m.text??X0(o).label,o.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let m=dn("Ask about something else.",f),g=(x,p)=>hg(d,x,p);if(d==="Nikos"&&o.breakfast==="new")return t([g("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.","quiet")],[dn("Why can\u2019t you do it?",()=>t([Qi("Why can\u2019t you do it?","curious"),g("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),g("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[dn("Take the coin.",()=>l("take")),c])),dn("Take the coin to Thaleia.",()=>l("take")),m,c]),!0;if(d==="Myrto"&&o.breakfast==="errand")return t([g("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[dn("Somebody\u2019s paid for tomorrow.",()=>t([Qi("Somebody\u2019s paid for tomorrow."),g("Friday, then.","dry"),Qi("Is everybody doing this?","startled"),g("Oh, I hope so.","smile"),g("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),Qi("Did it work?"),g("He gave me a stool. An hour in, I\u2019d be asleep."),ac(d,"She wipes the wet coin on her skirt."),g("He\u2019d wake me up to pay me.","quiet")],[dn("I\u2019ll tell her about the stool. Keep your coin.",()=>l("hear"))])),m,c]),!0;if(d==="Thaleia"){let x=dn("Trade at the stall.",()=>e({verb:"trade",id:"fish"}));if(["errand","story"].includes(o.breakfast)){let _=[dn("Put it in the jar.",()=>t([g("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[dn("I\u2019ll feed him.",()=>l("pool"))])),dn("Would you like me to give it back?",()=>t([g("Please. Tell him the stall\u2019s doing all right."),Qi("Is it?","wary"),g("It will be if I can get them to buy their own bloody dinners.","dry")],[dn("Take the coin back.",()=>l("return"))])),dn("Let me think.",s)];return o.breakfast==="story"&&_.unshift(dn("Myrto told me about her first job.",()=>t([Qi("Your father used to pay Myrto in fish. Could you do that for somebody?"),g("Pay them to do what?"),Qi("Keep the gulls off tomorrow."),ac(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),g("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),g("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[dn("I\u2019ll feed him.",()=>l("hire"))]))),t([g("Can I get you something?")],[dn("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>t([Qi("Somebody\u2019s paid for the cat\u2019s breakfast."),g("Was it Nikos?"),Qi("I\u2019d rather keep that to myself."),ac(d,"She lifts the lid of a jar. There are eleven coins inside."),g("That\u2019s just this week.")],_)),x,m,c]),!0}let p={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[o.breakfast];if(p)return t([g(p)],[x,m,c]),!0}return d==="Nikos"&&o.breakfast==="refund"?(t([Qi("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),g("Well. In that case, I\u2019ll have a mullet."),ac(d,"He holds out the coin again."),Qi("You can do that bit yourself.")],[dn("Leave him to it.",()=>l("return"))]),!0):!1}function u(){let d=[];fi(o,"fish")&&d.push(dn("Give him one of your sardines.",()=>l("feed"))),d.push(dn("Use the fish Thaleia set aside.",()=>l("feed",!0)),dn("Catch a fresh one at the inner pier.",()=>e({verb:"fish",id:"shallows"})),c),t([ac("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var ae=i=>document.getElementById(i),vo=(i,t,e)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=t,e.append(n),n},lc=["I","II","III","IV"],Ir;function fg(i,t=!1){if(window.AudioContext)try{Ir??(Ir=new AudioContext),Ir.state==="suspended"&&Ir.resume();for(let e=0;e<4;e++){if(!(i&1<<e))continue;let n=Ir.currentTime+.058*e;for(let[s,r,a]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let o=Ir.createOscillator(),c=Ir.createGain();o.frequency.value=[392,493.88,587.33,783.99][e]*s,o.connect(c).connect(Ir.destination);let l=c.gain;l.setValueAtTime(1e-4,n),l.exponentialRampToValueAtTime(t?r*.32:r,n+.007),l.exponentialRampToValueAtTime(1e-4,n+(t?.1:a)),o.start(n),o.stop(n+a+.03)}}}catch{}}var qb={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function dg({account:i,world:t,view:e,anchor:n,camera:s,choose:r,say:a,player:o,clock:c,release:l,closeJournal:h,clear:u}){let d=cg(ae("portrait")),f=ae("conversation"),m=ae("ritual"),g=t.ritual,x=tt=>t.targets.get(tt),p=i.oracle,_=i.recent,v=0,y=null,b=0,M=!1,w,A,T;function S(){i.oracle=p,i.recent=_,i.save()}let E=ug({sequence:et,choose:r,say:a,leave:Q,save:S,world:t,account:i});function R(tt){_.push(tt),_=_.slice(-34)}function F(tt,L){let _t=T1(p,tt,L);if(_t===p)return!1;p=_t;let gt=Sn[p.stage];return gt&&tt!=="finish"&&(v=i.life.paid?0:gt.fee,ks(i.life,v),R(gt.text+(v?" +"+v+" obols.":""))),S(),!0}function D(){let[,tt]=Kl(p);ae("beacon").title=tt,ae("beacon").setAttribute("aria-label",tt),ae("beacon").hidden=!!p.visited,g.arrange(p,i.life.shrine),M=!1}D();function N(){if(p.visited)return U();let[tt]=Kl(p);r({verb:tt==="arch"?"inspect":"talk",id:tt})}ae("beacon").onclick=N;function U(tt=!1){let L=Sn[p.stage];ae("recap").textContent=L?.text??qb[p.stage],ae("purse").textContent="Purse \xB7 "+fi(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let _t=X0(i.life),gt=!i.life.shrine&&_t.id==="Nikos"&&["offer","bells"].includes(p.stage);ae("errand").textContent=gt?"Find Nikos at the shrine of Hermes":_t.label,ae("errand").disabled=tt||gt||!_t.id||!f.hidden,ae("errand").onclick=()=>{h(),r(_t)};let mt=!f.hidden||!!p.visited;ae("follow").hidden=!mt&&p.stage==="bells"&&!i.life.shrine,ae("follow").disabled=tt&&!mt,ae("follow").textContent=mt?"Return":Kl(p)[1],ae("follow").onclick=()=>{h(),mt||N()},ae("replay").hidden=!p.visited||!f.hidden,ae("replay").textContent="Replay quest",ae("replay").onclick=()=>{ae("replay").textContent="Replay? Fees are paid once.",ae("replay").onclick=()=>{h(),p=b1(p),_=[],S(),D()}}}function Q(){if(f.hidden&&!y)return;d.release(),x("Kore").root.visible=!0,x("counter").root.visible=!0,w=null,A=null,ae("tablet").open&&ae("tablet").close(),f.hidden=m.hidden=!0,y=null,document.body.classList.remove("inScene"),S();let tt=Sn[p.stage];M&&tt&&!p.visited&&a("The next day \xB7 "+(v?"+"+v+" obols \xB7 ":"")+"Find Bion to see how things turned out.",_1),D(),l()}ae("leave").onclick=ae("breakOff").onclick=Q;function B(tt){u(),w=tt,e.framePair(n.position,tt.root.position),f.hidden=!1,U()}function ot(tt,L){let _t=tt.who==="you"?o():x(tt.who),gt=tt.who==="you"?"You":_t.name;A=tt,ae("speaker").textContent=tt.silent?"Portus Debitum":gt,ae("role").textContent=tt.silent?"":_t.role??"",ae("line").textContent=tt.text,f.classList.toggle("aside",!!tt.silent),f.classList.toggle("player",tt.who==="you");let mt=ae("replies");mt.replaceChildren();for(let Rt of L){let re=vo(Rt.label,()=>{A===tt&&re.isConnected&&Rt.run()},mt);Rt.silent&&(re.className="action"),Rt.next&&(re.className="next")}f.scrollTop=0,R((tt.silent?"":gt+" \xB7 ")+tt.text),a(tt.text,tt.silent?null:gt,"Local"),d.begin(_t,tt,c())}f.querySelector(".speech").onclick=()=>f.querySelector(".next")?.click();function et(tt,L,_t=0){_t+1<tt.length?ot(tt[_t],[{label:"Continue",next:!0,run:()=>et(tt,L,_t+1)}]):ot(tt[_t],L)}function ht(tt){let L=ae("tablet"),_t=ae("sign"),gt={},mt="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",Rt=ae("waxHint");Rt.textContent=mt,_t.disabled=!0;for(let[re,K,nt]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let It=ae(re);It.replaceChildren();for(let[Dt,P]of nt){let C=vo(P,()=>{gt[K]=Dt;for(let Y of It.children)Y.setAttribute("aria-pressed",C===Y);_t.disabled=!(gt.balance&&gt.pledge),Rt.textContent=mt},It);C.setAttribute("aria-pressed",!1)}}ae("putBack").onclick=()=>L.close(),_t.onclick=()=>{let re=Qf(gt);if(re){Rt.textContent=re;return}F(tt.event,gt)&&(L.close(),R("\u203A Sealed for 10 obols against the skiff."),vt(tt.to))},L.showModal()}function vt(tt,L){let _t=A1(p,tt),gt=_t.choices.map(mt=>({...mt,run(){if(mt.challenge==="lease")return ht(mt);if(mt.event&&!F(mt.event)||(mt.silent&&R("\u203A "+mt.label),!mt.to))return Q();mt.to==="loud"&&(x("Bion").greet=c()+1.75,x("Doros").glance=c()+2.1),vt(mt.to,mt.silent?null:{who:"you",text:mt.label,mood:mt.mood})}}));et(L?[L,..._t.lines]:_t.lines,gt)}function Lt(tt){B(tt);let L=E1(p,tt.id);!["lease","public","figs"].includes(L)&&E.speak(tt.id,()=>q(tt,L))||q(tt,L)}function q(tt,L){if(L){M=!Sn[p.stage],vt(L);return}let _t=new Set;function gt(){let mt=[],Rt={Thaleia:"fish",Ione:"fruit"}[tt.id];return Rt&&mt.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:Rt,verb:"trade"})}),tt.replies.forEach(([re,K],nt)=>{_t.has(nt)||mt.push({label:re,run(){_t.add(nt),et([{who:"you",text:re},{who:tt.id,text:tt.id==="cat"&&nt===0&&t.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":K,silent:tt.id==="cat"}],gt())}})}),mt.push({label:tt.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:Q}),mt}ot({who:tt.id,text:tt.opening,silent:tt.id==="cat"},gt())}let j=lc.map((tt,L)=>vo(tt,()=>{if(y!=="cords"||!F(L))return;let _t=p.bells&Ca[L];fg(_t||Ca[L],!_t),z()},ae("cords")));m.addEventListener("click",tt=>{if(y!=="cords"||p.stage!=="bells"||tt.target!==m)return;let L=j.map(gt=>gt.getBoundingClientRect()),_t=L[1].x-L[0].x;L.forEach(({x:gt,y:mt,width:Rt},re)=>{Math.abs(tt.clientX-gt-Rt/2)<_t*.49&&tt.clientY>=mt-_t&&tt.clientY<mt+65&&j[re].click()})});function z(){let tt=p.stage==="ready",L=lc.filter((gt,mt)=>p.bells&1<<mt);ae("chapter").textContent=tt?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-L.length)+" of 4 quiet",ae("task").textContent=tt?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",j.forEach((gt,mt)=>{let Rt=!!(p.bells&1<<mt);gt.textContent=lc[mt],gt.classList.toggle("tied",!Rt),gt.dataset.state=Rt?"Rings":"Tied",gt.setAttribute("aria-label","Pull cord "+lc[mt]+", "+gt.dataset.state),gt.hidden=tt});let _t=ae("ritualActions");_t.replaceChildren(),tt?vo("Wave to Bion",()=>{if(y="walk",b=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return pt();ae("chapter").textContent="The first thing you hear",ae("task").textContent="Nikos whispers to Hermes and covers his ears.",_t.replaceChildren(),vo("Skip scene",pt,_t)},_t):(vo("Hear loose bells",()=>fg(p.bells),_t),vo("Hint",()=>{let gt=w1(p.bells);ae("task").textContent="Try cord "+lc[gt[0]]+" first. "+(gt.length===1?"That\u2019s the last one.":"You\u2019ll need "+(gt.length-1)+" more pull"+(gt.length===2?"":"s")+" after that.")},_t))}function O(){if(p.stage==="lease")Lt(x("Damaris"));else if(["signed","sale"].includes(p.stage))Lt(x("Bion"));else return!1;return!0}function rt(){return["bells","ready"].includes(p.stage)?(u(),y="cords",document.body.classList.add("inScene"),m.hidden=!1,z(),!0):!1}function pt(){y==="walk"&&(g.procession(4.5,.03),y="answer",M=!0,m.hidden=!0,B(x("Nikos")),vt("answer"))}function ut(tt,L,_t){if(!_t&&!i.life.shrine&&Math.hypot(n.position.x-Yi[0],n.position.z-Yi[1])<5.7&&(i.life.shrine=!0,S(),g.arrange(p,!0),ae("journal").hidden||U()),T=_t||!f.hidden||!!y||!ae("help").hidden,g.animate(tt,L,p.bells),d.update(tt),x("Doros").glance>tt&&w?.id==="Bion"&&(x("Doros").root.rotation.y=-1.72),!y){if(w&&Math.hypot(w.point[0]-Zi[0],w.point[1]-Zi[1])<2.2&&["Damaris","Nikos","Bion"].includes(w.id)){x("Kore").root.visible=!1;let nt=innerHeight<=500&&innerWidth>innerHeight;return{center:[Zi[0]+(nt?1.06:.05),1.18,Zi[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:nt?0:Math.min(innerHeight*.19,f.offsetHeight*.46)}}return}x("counter").root.visible=!1;let gt=tt-b,mt=s.aspect;if(y==="cords")return x("Doros").root.visible=!1,{center:[Yi[0],2.42,Yi[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/mt),shift:Math.min(innerHeight*.175,ae("prompt").offsetHeight*.6)};y==="walk"?(g.procession(gt,L),gt<1&&o().animate(tt,L,0,!1,!0),gt>=2&&!ae("task").textContent.startsWith("A boy")&&(ae("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),gt>=4.56&&pt()):g.procession(Math.max(4.56,gt),L,!1);let Rt=innerHeight<=500&&innerWidth>innerHeight,re=y==="walk"?Math.min(innerHeight*.16,85):Rt?0:Math.min(innerHeight*.2,f.offsetHeight*.47),K=y==="walk"?Ht(gt/4.5,0,1):1;return{center:[Yi[0]+(Rt&&y==="answer"?-.4:1.16),1.25,Yi[1]-.4+1.53*K],yaw:-.12+.24*K,pitch:.26,range:Math.max(7.9-1.25*K,7.61/mt),shift:re}}function Ut(){let tt=(_t,gt)=>(gt.project(s),_t.style.left=(gt.x+1)*50+"%",_t.style.top=(1-gt.y)*50+"%",gt),L=ae("beacon");if(y==="cords"&&g.bells.forEach(({pendulum:_t},gt)=>{let mt=_t.getWorldPosition(bt());mt.y-=.88,tt(j[gt],mt)}),L.hidden=!!(T||p.visited||p.stage==="bells"&&!i.life.shrine),!L.hidden){let _t=x(Kl(p)[0]),gt=tt(L,bt(_t.point[0],_t.height?_t.height+.42:3.56,_t.point[1]));L.hidden=gt.z>1||Math.abs(gt.x)>.93||Math.abs(gt.y)>.9}}return{speak:Lt,showJournal:U,bowl(){X0(i.life).id==="bowl"?(B(x("cat")),E.bowl()):(l(),a(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:Q,update:ut,project:Ut,atArch:rt,atCounter:O,get locked(){return!!y}}}function Yb(i,t,e){let n=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function pg(i,t){let e=bt(0,.74,.29),n={yaw:.32,pitch:.759,zoom:1.033},s={...n},r={...n},a=[...t.targets.values()].filter(m=>m.kind==="house"),o=document.getElementById("conversation"),c=document.querySelector("#north svg"),l=0,h=0,u=0,d=0;function f(m,g,x,p){for(let E in r){let R=E==="yaw"?Fn(r[E],s[E]):s[E]-r[E];r[E]+=Math.abs(R)<1e-5?R:R*(1-Math.exp(-(E==="zoom"?15:22)*m))}o.hidden&&(l=0),h+=(l-h)*(1-Math.exp(-6*m)),Math.abs(h-l)<1e-5&&(h=l);let _=r.yaw+h,{pitch:v,zoom:y}=r,b=g.clone();b.y+=.83,e.lerp(b,1-Math.exp(-14*m));let M=(x?16.8:15.28)*y*Ht(1/Math.sqrt(i.aspect),1,1.34);if(p&&(e.set(...p.center),_=p.yaw,v=p.pitch,M=p.range),i.position.copy(e).addScaledVector(bt(k(_)*X(v),k(v),X(_)*X(v)),M),!p){let E=i.position;E.y=Math.max(E.y,Be(E.x,E.z)+.48);for(let{bounds:R}of a){let F=Math.max(0,R.min.x-E.x,E.x-R.max.x,R.min.z-E.z,E.z-R.max.z),D=Ht(1-F/2,0,1);E.y+=Math.max(0,R.max.y+.44-E.y)*D*D*(3-2*D)}}i.lookAt(e);let w=innerHeight<=500&&innerWidth>innerHeight,A=p?0:w&&!o.hidden?-Math.min(innerWidth*.22,o.offsetWidth*.52):0,T=p?p.shift:!w&&!o.hidden&&innerWidth<=940?Math.min(innerHeight*.155,o.offsetHeight*.46):0,S=1-Math.exp(-9*m);u+=(A-u)*S,d+=(T-d)*S,Math.abs(u)+Math.abs(d)>.05?i.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),c.style.transform="rotate("+_+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(m,g){l=Yb(s.yaw,m,g)},reset(){l=0,Object.assign(s,n)},zoomBy(m){s.zoom=Ht(s.zoom*m,.37,1.62)},drag(m,g){s.yaw+=h,r.yaw+=h,l=h=0,s.yaw-=m*.007,s.pitch=Ht(s.pitch+g*.005,.23,1.34)}}}function Zb(i,t,e){let n=Ht((i-t)/(e-t),0,1);return n*n*(3-2*n)}function mg(i,t,e){let n=(M,w)=>Zb(t,M,w),s=(M,w,A,T)=>n(M,w)*(1-n(A,T)),r=s(0,.102,.105,.196),a=s(.096,.214,.235,.385),o=Ht((t-.17)/.192,0,1),c=s(.596,.631,.636,.67)+.45*s(.51,.532,.54,.56),l=s(.627,.702,.718,.829),h=n(.713,.966),u=s(.782,.909,.921,1),d=n(.175,.356)*(1-h),f=1-n(0,.14)+n(.903,1),m=.029*k(e*3.44),g=i==="net",x=i==="rod",p=k(dt*h),_=.105+.164*a+.076*d-.084*r-.155*l-.09*u+m*.42,v=(g?.52:.245)*(r-a*.84)+.23*l-.21*p,y=x?[.54+.37*r+.47*a+.23*d+.2*l,.77+.84*r-.33*a+.57*l+.28*u,.22,.13]:[.29-.54*r+.91*a+.48*d-.32*l+.52*p,1.04+.15*r-.72*a-.47*d+.96*l+.62*u,.32+.35*a-.49*r,.16+(g?.57:.27)*r],b=x?[.36+.34*d+.21*a-.32*l,.96-.45*d+.82*l+.41*p,-.56,.085]:[.32+.33*r+.48*a+.44*l-.19*p,.95-.4*a+.52*p+.16*u,-.34-.21*l,.15];return{right:y,left:b,lean:_,turn:v,breath:m,out:d,ready:f,windup:r,cast:a,bite:c,strike:l,lift:u,flight:o,haul:h,pull:p,pitch:.71+.96*r-.52*a-.35*d-.14*c+.48*l+.17*u+m}}function gg({arms:i,torso:t,head:e},n){t.rotation.set(n.lean,n.turn,-.046-.094*n.windup+.057*n.strike),e.rotation.set(.32-n.lean*.63+.1*n.lift-.16*n.windup,-n.turn*.81,.034);for(let s of i){let[r,a,o,c]=s.a<0?n.right:n.left;s.joint.rotation.set(-r+n.breath,o,c*s.a),s.fore.rotation.set(-a,o*.38,-s.a*.046)}}function xg(i,{look:t,colors:e,features:n,fit:s},r,a){let o=V(i),{form:c,build:l,beard:h}=t,{skin:u,hair:d}=e,f=s.head*.001;o.scale.set(f*[.934,1,1.098][l],f,f),r.scale.copy(o.scale);let m=V(a);m.scale.copy(o.scale);let g=n.jaw*(c?.814:1)*[.999,1.075,1.139][l],x=ho(u,"#a63122",c?.56:.225),p=ho(u,"#b13517",.19),_=(c?-155:-183)+(1-n.jaw)*24,v=n.smile,b=[[_,81*g,148,129,99,23,.66],[_+14,96*g,160,145,107,13,.82],[-119,109*g,154,141,98,-21,.94],[-99,113*g,155,139,96,-55,1],[-72,120*g**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([D,N,U,Q,B,ot,et],ht)=>{let vt=ht<3&&!c?h===3?.62:.89:1,q=[[0,ht===4?D+3:D,U,1],[N*.287,D,U-3,.99],[N*.6,ht===5?D+5:D,Q,.965],[N*.845,ht===5?D+8:D,B,.96],[N,ht<5?D+(5-ht)*4:D,B*.61,.9],[N*.994,D+Math.max(0,5-ht)*5,ot*.21,.81],[N*.8,D,ot*.725,.84],[N*.473,D,ot*.953,.9],[0,D,ot,.87]];return[...q,...q.slice(1,-1).reverse().map(([j,z,O,rt])=>[-j,z,O,rt])].map(([j,z,O,rt])=>[j,z,O,et*rt*vt])});Xi(o,u,b);let M=ho(d,"#170f12",.68),w=Re(M,.47);for(let D of[-1,1]){let N=V(o,153*D,-18,29,.41*D);$(N,p,D*6,0,0,38,47,26,!0),$(N,Re(p,.51),D*13,3,22,17,27,7,!0),Se(N,u,[[4*D,-10,24,5],[D*17,6,24,6],[D*6,15,22,4],[D,10,22,1]],5),c&&($(N,Mn,11*D,-39,13,10),$(N,Us,11*D,-53,13,7,15,7));let U=V(r,D*64,0,128,D*.393),Q=D===1?7*v:-4,B=c?1.105:1,ot=(O,rt,pt)=>[O*D,rt*B,pt],et=ot(42,2,1),ht=ot(-38,-3,1),vt=[ht,ot(-14,11+Q*.34,9),ot(9,13+Q*.43,11),ot(26,10,6),et],Lt=[ht,ot(-14,-12,9),ot(10,-12,10),ot(27,-5,6),et];qi(U,"#ffebc9",[Lt,vt]);let q=V(U,9-4*D,1,12);$(q,"#361c12",0,0,0,13,13,4,!0),$(q,"#150f12",0,1,2,8.4,11,3,!0),$(q,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Se(U,w,vt.map(([O,rt,pt],ut)=>[O,rt,pt+3,[1,3,4,4,c?3:1][ut]]),5),Se(U,Re(p,.581),Lt.map(([O,rt,pt],ut)=>[O,rt-1,pt+1,ut&&ut<4?1.6:.3]),4),qi(U,Re(u,.755),[vt,vt.map(([O,rt,pt],ut)=>[O,rt+[4,11,11,10,3][ut],pt+1])]);let j=(c?.74:1)*n.brow,z=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37,14,15],[27,39,10,10],[55,19,-9,1]];Se(V(m,D*64,0,128,D*.393),M,z.map(([O,rt,pt,ut])=>[O*D,rt+(D===1?1:-2),pt+5,ut*j,ut*1.17]),6)}jb(o,u,n.nose*(c?.77:1));for(let D of[-1,1]){let N=V(o,D*64,0,128,D*.393);Se(N,Re(u,.65),[[-21*D,-18,5,.7],[4*D,-23,10,1.8],[27*D,-18,7,1.3],[40*D,-11,3,.25]],5)}let A=V(m),T=Math.min(1.07,.19+.79*g);a.userData.span=T,A.scale.x=T;let S=[[-67,141],[-54,149],[-35,155],[-16,158],[0,159],[16,158],[35,155],[54,149],[67,141]],E=S.map(([D,N])=>[D,-95,N]),R=S.map(([D,N])=>[D,-99,N]);qi(A,Re(x,.16),[R,E]);let F=S.slice(1,-1);if(qi(A,"#ffe1b2",[F.map(([D,N])=>[D,-96,N+.7]),F.map(([D,N])=>[D,-95,N+.7])]),qi(A,x,[R.map(([D,N,U])=>[D,N-5*(1-(D/67)**2),U-1]),R]),Se(A,Re(x,.29),E.map(([D,N,U])=>[D,N,U,Math.abs(D)>65?.4:1.65]),6),Se(A,Re(u,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),h===1||h===2)Jb(o,A,d,g,h);else if(!c||h===3){let D=ke(371),N=[];for(let U=0;U<(h===3?1060:795);U++){let Q=Math.floor(D()*4),B=Math.floor(D()*4),ot=D(),et=D(),ht=D()<.5?-1:1,vt=(O,rt)=>O[B][rt]*(1-ot)+O[B+1][rt]*ot,Lt=O=>vt(b[Q],O)*(1-et)+vt(b[Q+1],O)*et,q=Lt(0)*ht,j=Lt(1),z=Lt(2)+1.41;j>-112+Math.max(0,Math.abs(q)-66)*.63||j<_+2||Math.abs(q)<31&&j>-119||N.push([q-1.95,j-2,z],[q+2,j-1.9,z],[q+D()*2-1,j+3.4,z])}Qt(o,Re(u,h===3?.22:.38),N)}}function jb(i,t,e){let n=[[-66.9,13,153,.64],[-65,16,161+22*e,.72],[-62,24,158+38*e,.78],[-57,27,155+45*e,.99],[-51,25,155+48*e,1.025],[-43,22,155+45*e,1.01],[-17,18,151+29*e,.99],[7,15,151+15*e,.93],[28,19,155,.91],[41,17,142,.86]],s=ho(t,"#b73e26",.27);Ue(i,s,n.map(([r,a,o,c])=>[r,a,(o-108)*.5,0,(o+108)*.5,c]),12,([r,a,o,c],l,h)=>[r,a,o-(h===2||h===3?7:0)*Math.sin(2*l)**2,c]);for(let r of[-1,1])$(i,Re(s,.88),r*19,-56,155,11,8,12,!0)}function Jb(i,t,e,n,s){let r=s===2,a=V(i);a.scale.x=r?n:.46,a.position.z=r?0:4,Ue(a,e,[[-211,39,34,0,90,.65],[-176,r?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Se(t,e,[[0,-82,159,6],[o*23,-80,158,10],[o*45,-84,152,8],[o*65,-92,142,2]]),r&&Se(i,e,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*n,-117,81,40],[o*74*n,-151,123,34],[o*31,-171,147,15]])}function yg(i,{look:t,colors:e,fit:n}){let{style:s,build:r}=t;if(s===4)return;let a=V(i),o=n.head*.001;a.scale.set(o*[.934,1,1.098][r],o,o),s===0&&(a.scale.x*=1.061,a.scale.z*=1.022);let c=e.hair,l=ke(237),h=(p,_=c,v=[0,0,1])=>Se(a,_,p,7,v),u=ho(c,"#d8aa87",.036);Ue(a,Re(c,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,m=s===3,g=s===5;for(let p of[-1,1])h([[p*115,123,87,29],[p*137,64,73,30],[p*132,20,82,23],[p*128,-28,90,8]],Re(c,.73));let x=g?25:16;for(let p=0;p<x;p++){let _=(p+.11)*Pt/x,v=X(_),y=k(_),b=v*78+34+13*k(p*3.3),M=(A,T,S,E,R=E)=>[k(_+S)*A,T,X(_+S)*A-8,E,R],w=Re(p%4?c:u,.97+.46*l());if(f||g){let A=g&&v<.54,T=[M(84,159,.16,29),M(142,106,.04,30),M(146,b,0,20)];if(A){for(let S=1;S<6;S++)T.push(M(167+8*k(S*2),b-S*(39+p%3*5),-.05+.05*k(S*1.6),S===5?8:17));p%3===0&&$(a,Mn,...T[6].slice(0,3),18,10,17)}h(T,w,[y,0,v])}else if(d)h([M(16,156+k(5*_)*7,.18,31),M(111,132+X(_*3)*11,.09,39),M(144,b+17,0,30),M(125,b-34,-.04,6)],w,[y,0,v]);else if(v<.65){let A=m?-169:-63,T=38+l()*21;h([M(99,138,-.14,45),M(142,119,.03,T),M(175,b+60,.088,T*.94),M(m?172:166,b+22,-.036,T*.76),M(m?154:153,b+A+(m?0:19*k(p*4.9)),-.192,24),M(m?181:171,b+A-19,-.33,5)],w,[y,0,v])}}if(f){$(a,c,0,165,-128,101,92,96,!0);for(let p=0;p<7;p++){let _=p*Pt/7;h([[28*k(_),133,-96+35*X(_),30],[74*k(_),157,-121+72*X(_),37],[57*k(_+.5),224,-147+62*X(_+.5),33],[0,237,-139,15]],Re(c,1+.28*(p%2)))}Ue(a,Mn,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||m){let p=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of p.entries())h(v,Re(_===1||_===5?u:c,_===6?.78:1.26));if(m||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Re(c,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],c),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Re(c,1.32))),m)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],u)}}var id=new Map;function sd(i,t,e){let n=[i,t,e].join("/");if(id.has(n))return id.get(n);let s=64,r=384,a=ke(842),o=[i,t].map(u=>new Vt(u).getRGB({},Je)),c=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,m=(u-309)/48,g=Math.abs(f-.5)+Math.abs(m-.5),x=0;m>=0&&m<1?e==="diamonds"?x=g<.38?1:0:e==="borderedDiamonds"?x=m<.14||m>.86||g<.36?1:0:x=m>.82||f<.13||f<.77&&m<.18||f>.64&&f<.77&&m<.64||f>.28&&f<.7&&m>.45&&m<.64||f>.28&&f<.41&&m>.29&&m<.61?1:0:e==="band"&&(m<-.22&&m>-.43||m>1.17&&m<1.26)&&(x=1);let{r:p,g:_,b:v}=o[x],y=e==="borderedDiamonds"?255:255-a()*34-(u+d)%2*14;c.set([p*y,_*y,v*y,255],4*(u*s+d))}let l=new ss(c,s,r);l.colorSpace=Je,l.wrapS=is,l.generateMipmaps=!0,l.magFilter=Tn,l.minFilter=Ti,l.needsUpdate=!0;let h=new ni({map:l,vertexColors:!0,roughness:.98,flatShading:e==="key"||e==="band",side:Ce});return id.set(n,h),h}function vg(i,t,e,n,s,r,a){let o=[],c=[],l=[],h=[];n.forEach((g,x)=>{for(let p=0;p<=e;p++){let[_,v,y,b]=a(p/e,g);if(o.push(_,v,y),c.push(b,b,b),l.push(p/e*r,g),x&&p){let M=x*(e+1)+p;h.push(M-e-2,M-1,M,M-e-2,M,M-e-1)}}});let u=new Me;u.setIndex(h);let d=new se(o,3);d.setUsage(kl),u.setAttribute("position",d),u.setAttribute("color",new se(c,3)),u.setAttribute("uv",new se(l,2));let f=bn(i,u,s);f.name=t;let m=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:m,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var q0=i=>i*i*(3-2*i),_g=i=>Math.sign(i)*Math.abs(i)**.79;function bg(i,{fit:t,colors:e,clothing:n}){let{hips:s,depth:r,waist:a,leg:o}=t,c=n.top==="bordered",l=c?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=e,f=c?"band":"key",m=[];function g(_){let v=_?sd("#834326","#c08148","diamonds"):sd(u,d,f),y=vg(i,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(b,M)=>{let w=_?(b-.5)*1.71:b*Pt,A=.052*k(9*w+2.31*M)+.028*X(6*w-M)+.024*k(15*w-M*3),T=1+A*(.62+.38*M),S=q0(uo((M-.09)*1.83)),E=a*1.035+(s*.53+o*.111+.016-a*1.035)*S+.013*M,R=r*(.946+.352*M),F=T*(_?1.086:1);return[_g(k(w))*E*F,.08-(l+.08)*M+.009*k(3*w+1)*M,_g(X(w))*R*F,.53+.48*M+A*3.71]});m.push(y)}g(!1),n.top==="apron"&&g(!0);let x=NaN,p=NaN;return(_,v)=>{if(!(Math.abs(_-x)+Math.abs(v-p)<25e-5)){x=_,p=v;for(let y of m){let{rest:b,pos:M}=y;for(let w=0;w<b.length;w+=3){let A=b[w],T=b[w+1],S=b[w+2],E=S<0?-1:1,R=Math.max(0,E*_),F=Math.max(0,E*v),D=Math.max(R*q0(uo(.84-A/(s*1.27))),F*q0(uo(.84+A/(s*1.27)))),N=uo((.056-T)/(.056+l)),U=k(D),Q=uo(Math.abs(S)/r),B=U*N;M.array[w]=A*(1+.05*B),M.array[w+1]=T+B*Q*(.63*Math.abs(S)+.343*l*U),M.array[w+2]=S+E*(B*(.079+l*.73)+.089*Math.max(0,o-1)*U*q0(uo((.069-T)/.057)))*Math.min(1,Math.abs(S)/(.54*r))}y.refresh()}}}}function Mg(i,{fit:t,colors:e}){let{shoulder:n,depth:s}=t,r=Array.from({length:16},(c,l)=>l/15),a=sd(e.scarf,e.cloth,"borderedDiamonds"),o=vg(i,"Mantle",36,r,a,16,(c,l)=>{let h=c*2-1,u=X(h*14+.48*k(l*3+h))+.34*k(24*h+l),d=1-Math.exp(-l*19),f=n*(.66+.18*d+.17*l)+.092*l;return[h*f,.639-l*(.834-.072*h*h)+.009*u*l,-s*(1.056+.234*d-.179*h*h)-.052*l-.019*u*d,.8+.16*u+.086*l]});return(c,l,h,u)=>{let{pos:d,rest:f}=o;for(let m=0;m<r.length;m++){let g=r[m],x=g*g,p=.085+.23*l+.21*h+.048*k(2.6*c-4*g)+.061*l*X(u*2-4*g);for(let _=0;_<=36;_++){let v=(m*37+_)*3,y=k(c*3+_*.34-g*4);d.array[v]=f[v]+x*(.031*k(c*1.77-g*4)+l*.056*k(u-3*g)),d.array[v+1]=f[v+1]+x*(p*p*.56+.012*y),d.array[v+2]=f[v+2]-x*(p+.039*y)}}o.refresh()}}function Qb(i,{fit:t}){let{waist:e,depth:n}=t;Ue(i,Wi,[[.066,e*1.108,n*1.031,0,0,.7],[.078,e*1.124,n*1.05],[.125,e*1.114,n*1.041],[.134,e*1.095,n*1.041,0,0,1.3]],18);let s=V(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])H(s,Mn,0,r*.029,0,.092,.011,.012),H(s,Mn,r*.042,0,0,.012,.059,.012),H(s,r>0?Us:Un,r*.071,0,-.009,.01,.062,.019);H(s,Us,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let a=.46+.122*r;$(i,Mn,k(a)*e*1.124,.106,X(a)*n*1.055,.0058)}}function $b(i,{fit:t,look:e}){let{waist:n,shoulder:s,depth:r}=t,a=n+.054,o=r*.741;for(let l of[-1,1]){let h=e.form&&l>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...l>0?[[a-.026,.122,o+.019],[a+.009,.087,o+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[a-.012,.074,-o+.032]]];qi(i,Un,u.map(([d,f,m],g)=>[-1,-.84,.84,1].map((x,p)=>[d+x*(g>5?.009:.021)*t.arm**.32,f+x*(g>5?.021:.014)*t.arm**.32,(m+(p===1||p===2?.017:.014)-(l<0?.019:0))*l,[.41,.94,.76,.35][p]])))}let c=V(i,a,-.007,o,1.196);c.rotation.z=.19,c.scale.set(.744*t.arm**.37,1.072,.75*t.arm**.44);for(let l=-4;l<=4;l++)H(c,Re(Un,1.71),l*.021,.011,.077-.017*Math.abs(l/4)**1.7,.009,.003,.004);for(let l of[-.024,.024])H(c,Mn,l,.119,.034,.005,.055,.008);for(let l of[.092,.147])H(c,Us,0,l,.034,.051,.006,.008);H(c,Un,0,.12,.027,.043,.062,.014),c.rotation.x=-.066,Ue(c,Wi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),Ue(c,Un,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),H(c,Wi,0,-.019,.076,.041,.11,.014),H(c,Mn,0,-.026,.084,.038,.031,.009),H(c,Us,0,-.023,.088,.025,.014,.006);for(let l of[-1,1])$(c,Mn,l*.089,.017,.058,.006)}function Kb(i,{colors:t,fit:e,look:n,clothing:s}){let{cloth:r,skin:a}=t,{arm:o,waist:c,shoulder:l,depth:h,neck:u}=e;if(Ue(i,r,[[.081,c*.98,h*.964,0,0,.64],[.125,c*1.072,h*1.032,0,0,.66],[.158,c*1.18,h*1.11,0,0,1.045],[.198,c*1.092,h*1.074],[.248,c*1.039,h*1.035],[.341,l*.918,h*1.099,0,.01],[.424,l,h*1.126,0,n.form?.028:.008],[.512,l*1.036,h],[.572,l*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*e.head,.09*e.head,0,-.006,.8]],18,([d,f,m,g],x,p,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][p],y=k(7*x+p*1.12)*.084+k(5*x-p*.42)*.066;return[d*(1+v*y),f+v*(k(x*3+p)*.026+X(x*5)*.016),m*(1+v*y),g*(1+v*y*2.82)*(p===7?.7:p===6?.86:1)]}),Ue(i,a,[[.537,.102,.098,0,0,.71],[.608,.106*e.head,.092*e.head,0,-.006,.86],[.65+u,.085*e.head,.085*e.head,-.014,.013,.56],[.705+u,.08*e.head,.085*e.head,-.014,.014,.51]],12,([d,f,m,g],x,p)=>[d,f,m,g*(.91+.14*X(4*x+p*.65))]),s.top==="apron"){let d=[[.086,c*.854,h*1.047],[.154,c*.921,h*1.117],[.251,c*.866,h*1.183],[.435,l*.55,h*1.157],[.473,l*.49,h*1.136]];qi(i,Un,d.map(([f,m,g])=>[-1,-.54,0,.54,1].map(x=>[x*m,f,g*(1-.285*x*x)+(f<.2?.006:n.form?.042:.014)])));for(let f of[-1,1])Se(i,Wi,[[f*l*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[f*l*.52,.515,h*.935,.021,.008],[f*l*.55,.573,h*.71,.021,.008],[f*l*.56,.604,0,.021,.009],[f*l*.55,.573,-h*.75,.021,.009],[f*l*.52,.51,-h*.93,.021,.009],[f*l*.503,.404,-h*1.026,.021,.009],[f*c*.651,.251,-h*.91,.021,.009],[f*c*.722,.108,-h*.847,.021,.009]]),$(i,Mn,f*l*.375,.447,h*.977+(n.form?.048:.029),.009)}}function tM(i,{fit:t,colors:e,clothing:n}){let{shoulder:s,depth:r}=t,{scarf:a}=e;Ue(i,Re(a,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*t.head,.094*t.head,0,-.002,.81]],20,([u,d,f,m],g,x)=>[u,d-.021*X(g)+.009*k(3*g+x*.5),f,m]);let o=n.neck==="sash"?.62:1,c=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,m],g)=>Array.from({length:24},(x,p)=>{let _=p*Pt/24,v=k(_),y=X(_),b=Math.max(0,y),M=Math.max(0,-y),w=k(5*_+g*.31)*.029+.032*X(3*_+g*.5),A=u*(1+w),S=.642+.041*v**6+.046*M+.014*k(3*_+.25)+.009*X(6*_)+f*v*b*1.43-d*o*(.376+.82*b**3),E=u?s*A*1.067:t.head*.078,R=u?r*A*(1.364+.063*b):t.head*.079;return[v*E,S,y*R,m*(.938+w*2)]}));if(Xi(i,a,[...c,c[0]],{cap:!1}),n.neck==="shawl")for(let u of[-1,1])qi(i,Re(a,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,m)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*X(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][m]])));let l=V(i,s*.754,.563,r*1.082+.037,.747);$(i,Re(a,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=Ht(s/.29,.78,1.17);l.scale.set(h,h,h*.72),l.rotation.x=-.245,$(l,Wi,0,0,0,.054,.057,.024,!0),$(l,Mn,0,0,.008,.049,.052,.025,!0),$(l,Us,-.004,.004,.018,.039,.041,.022,!0),$(l,Mn,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)$(l,Us,.024*k(u*Pt/10),.024*X(u*Pt/10),.037,.003)}function Sg(i,t){let{clothing:e,colors:n,fit:s}=t;if(qn(i,e.top,a=>{Kb(a,t),Qb(a,t),e.bag&&$b(a,t),e.neck&&tM(a,t)}),e.neck==="mantle")return Mg(i,t);if(!e.neck)return()=>{};let r=V(i,s.shoulder*.55,.617,-s.depth*.99);return qn(r,"Scarf ends",a=>{for(let o of[1,-1]){let c=[0,.22,.63,.87,1].map(l=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*l)*h-.057*l+o*.017*l,-l*(o===1?.224:.183)-.022*h*l,-.008-.082*l+.019*X(h*6+l)+o*.012,u%2?.81:1]));qi(a,Re(n.scarf,o>0?.71:1.04),c)}}),(a,o,c,l,h)=>{r.rotation.x=.068+.159*o+.241*c+.044*k(a*3.2+l)*(.45+.55*o),r.rotation.z=.044*h*o}}function Ws(i,t={},{ground:e=!0,motion:n={}}={}){let s=N1(t),{fit:r}=s,a=V(i),o=V(a),c=V(o),l=V(c);o.scale.setScalar(r.height),l.scale.y=r.torso;let h=V(l,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=V(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001;let d=qn(h,"Expression",v=>{qn(h,"Portrait",y=>{xg(y,s,u,v),yg(y,s)})}),f=P1(h,u,d,s);Bt(u);let m=Sg(l,s),g=bg(c,s),x=[-1,1].map(v=>e1(l,v,s)),p=[-1,1].map(v=>n1(c,v,s));e&&cs(a,0,.018,0,1.032,.559);let _=h1({pelvis:c,torso:l,head:h,eyes:u,arms:x,legs:p,drape:g,tail:m,fit:r},n);return _(0,0),{root:a,face:f,motion:n,rig:{arms:x,legs:p,drape:g,torso:l,head:h,pelvis:c,fit:r},animate(...v){for(let y of x)y.relax();_(...v)},angle(v){gg({arms:x,torso:l,head:h},v)},grip(v,y,b){return x[v==="left"?1:0].grip(y,b)},carryTorch(v,y=bt(0,1,0)){let{joint:b,fore:M}=x[1];return b.rotation.set(-.37+.025*Math.sin(v*3.12),-.23,.44),M.rotation.set(-1.72+.032*Math.cos(v*2.71),.07,.05),x[1].grip(y,.043)},reachForward(v){for(let{a:y,joint:b,fore:M,wrist:w}of x)b.rotation.x=-.5*v,b.rotation.z=y*(.12-.36*v),M.rotation.x=-.32-.87*v,w.rotation.z=y*1.3*v},coverEars(v){for(let{a:y,joint:b,fore:M,wrist:w}of x){let A=bt(0,-1,0),T=b.quaternion.clone(),S=T.clone().setFromUnitVectors(A,bt(.165*y,-.022,.27).normalize()),E=T.clone().setFromUnitVectors(A,bt(-.174*y,.174,-.173).normalize()),R=T.clone().setFromUnitVectors(A,bt(-.29*y,.87,-.36).normalize());b.quaternion.slerp(S,v),M.quaternion.slerp(S.invert().multiply(E),v),w.quaternion.slerp(E.invert().multiply(R),v)}},height:r.height*(.92+l.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:l,pelvis:c,rightHand:x[0].wrist,leftHand:x[1].wrist,rightFoot:p[0].foot,leftFoot:p[1].foot}}}function wg(){let i=new Es,t=new Rs(-1,1,1,-1,.1,25),e=document.createElement("canvas");e.width=e.height=768;let n=e.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new An(e),i.background.colorSpace=Je;let r=new Vi("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let a=new Vi("#ffd39e",2.41);a.position.set(-3,4,-4),i.add(r,a,new Cs("#f8f5ff","#f1b891",1.61));let o=new ge(new cn(16,16),new wl({opacity:.222,color:"#744b32",depthWrite:!1}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,i.add(o);let c=1,l=new ge(new zi(.439,.467,64),new De({color:11032366,side:Ce}));l.rotation.x=-Math.PI/2,l.scale.y=1.36,i.add(l);let h=1.29;function u(f){let m=t.left+f/innerWidth*(t.right-t.left),g=1+Math.round(m/h);if(g>=0&&g<=2)return g}function d(f,m,g,x,p){l.visible=p!==void 0,l.visible&&l.position.set((p-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),b=y.width>_*.74?_:y.left,M=document.getElementById("preview").getBoundingClientRect().top;c+=(1-Math.exp(-18*x))*(g-c);let w=Math.min(M/(m+.263),b/(l.visible?4.05:1.84))/c,A=Ht(1-c,0,.74)*m*.522,T=m*.5+A;t.left=-.5*b/w,t.right=t.left+_/w,t.top=M*.5/w,t.bottom=t.top-v/w,t.position.set(0,T+.478,6),t.lookAt(bt(0,T,0)),t.updateProjectionMatrix(),f.render(i,t)}return{scene:i,render:d,spacing:h,pickBuild:u}}function eM(i){let t=V(i);$(t,"#efefdb",0,0,0,.09,.085,.256),$(t,"#fff7da",0,.072,.18,.068),ft(t,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),Qt(t,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),Bt(t);let e=[-1,1].map(n=>{let s=V(t);return Qt(s,"#e9e4ce",[[0,0,.141],[n*.35,.095,.06],[0,0,-.107],[n*.35,.095,.06],[n*.32,.057,-.123],[0,0,-.107]]),Qt(s,"#37464a",[[n*.35,.095,.06],[n*.65,.036,-.237],[n*.32,.057,-.123]]),Bt(s),s});return(n,s,r,a,o,c)=>{t.position.set(s,r,a),t.rotation.set(0,o,c,"YXZ");let l=.54*k(n*8.83)*Math.max(0,k(n*1.48))**2;e[0].rotation.z=-l,e[1].rotation.z=l}}function nM(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"#fff"),s.addColorStop(1,"#fff0"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Me,a=[[41,3,-11.92],[44.12,1.38,-5.76],[95,Be(95,35.81)+.46,35.81],[3,Be(3,-50)+10.22,-50]],o=new Qe(new Float32Array(a.length*12*3),3);r.setAttribute("position",o);let c=new Qe(new Float32Array(o.count),1);r.setAttribute("density",c);let l=new Qr({color:"#e5dfd1",map:new An(e),transparent:!0,size:1.69,depthWrite:!1});l.onBeforeCompile=u=>{u.vertexShader=`attribute float density; varying float fade;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),u.fragmentShader=`varying float fade;
`+u.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let h=new ur(r,l);return h.frustumCulled=!1,i.add(h),u=>{l.opacity=1-t.value*.73;for(let[d,[f,m,g]]of a.entries())for(let x=0;x<12;x++){let p=(x/12+u*.257)%1;o.setXYZ(d*12+x,f+p*p*2.89+.22*k(x+u*2)*p,m+p*3.19,g+.54*p+.19*X(x+u*1.43)*p),c.setX(d*12+x,.29*k(p*3.14)*(1-p))}o.needsUpdate=c.needsUpdate=!0}}function Tg(i,t){let e=nM(i,t),n=Array.from({length:9},()=>eM(i)),s=ke(445),r=new Me,a=[];for(let h=0;h<210;h++)a.push(s()*25,s()*4,s()*25);r.setAttribute("position",new se(a,3));let o=new ur(r,new Qr({color:"#ffeb97",onBeforeCompile(h){h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));`)},size:.038,transparent:!0,opacity:.68,depthWrite:!1}));i.add(o);let c=new vn({uniforms:{night:t},side:En,depthWrite:!1,vertexShader:`varying vec3 direction;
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
     }`}),l=bn(i,new Kr(66,32,16),c);return l.castShadow=l.receiveShadow=!1,l.renderOrder=100,l.frustumCulled=!1,(h,u)=>{Bl.value=h,l.position.copy(u),e(h),o.material.opacity=.68+.28*t.value,o.material.size=.052+.036*t.value;let d=r.attributes.position;for(let f=0;f<d.count;f++){let m=f*3,g=(v,y)=>v-25*Math.round((v-y)/25),x=g(a[m]+.64*h+.27*k(h+f),u.x),p=g(a[m+2]+.17*h+.23*X(f*.48+h),u.z),_=Be(x,p)+a[m+1]+k(f+h)*.24;d.setXYZ(f,x,x>46||Math.abs(p)>22?_:-4,p)}d.needsUpdate=!0,o.frustumCulled=!1;for(let f=0;f<n.length;f++){let m=h*(.22+.014*f)+f*1.8,g=-6+X(m)*(9+f%3),x=(f<4?0:f<7?-39:39)+k(m)*13;n[f](h+4*f,g,4.51+t.value*18+.61*(f%4)+1.26*X(m*2),x,Math.atan2(-k(m)*(9+f%3),X(m)*13),.24+.09*k(m*3))}}}var cc={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}},us=([i,t],[e,n])=>Math.hypot(e-i,n-t),Fa=([i,t],[e,n],s)=>[i+s*(e-i),t+s*(n-t)];function Ag(i,t){let e=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],a=t[s],o=t[s+1],c=us(r,a),l=us(a,o),h=Math.min(.78,.41*c,.41*l);if(h<.05){e.push(a);continue}let u=Fa(a,r,h/c),d=Fa(a,o,h/l),f=[u];for(let m=1;m<=6;m++){let g=m/6;f.push(Fa(Fa(u,a,g),Fa(a,d,g),g))}f.every((m,g)=>i.clear(g?f[g-1]:e.at(-1),m))&&i.clear(d,o)?e.push(...f):e.push(a)}e.push(t.at(-1));let n=[0];for(let s=1;s<e.length;s++)n.push(n[s-1]+us(e[s-1],e[s]));return{length:n.at(-1),at(s){for(let r=1;r<e.length;r++)if(n[r]>s)return Fa(e[r-1],e[r],(s-n[r-1])/(n[r]-n[r-1]));return e.at(-1)}}}function iM(i,t,e,n){let s=us(t,e);if(s<.86||s>2.32||us(n,e)<1.3)return;let r=(e[0]-t[0])/s,a=(e[1]-t[1])/s,c=(n[0]-t[0])*a-(n[1]-t[1])*r<0?-1:1;for(let l of[c,-c]){let h=g=>[e[0]+r*g+l*a*1.04,e[1]+a*g-l*r*1.04],u=h(-.54),d=h(.62);if(!i.clear(t,u)||!i.clear(u,d)||!i.clear(d,n))continue;let f=Ag(i,[t.slice(),u,d,n]),m=!0;for(let g=0;g<=f.length;g+=.071)if(us(f.at(g),e)<.88){m=!1;break}if(m)return f}}function Eg(i,{stops:t,speed:e}){let n=t.map(([l,h],u)=>{let[d,f]=t[(u+1)%t.length];return Ag(i,[[l,h],...i.route([l,h],[d,f])])}),s=0,r=0,a=t[0][2],o=0,c=null;return(l,h,u,d)=>{let f=l.point,m=l.root.rotation.y;if(d)return o=0,[0,m];let g=c??n[s],x=[u.x,u.z],p=us(x,f);!c&&a<=0&&p<2.32&&us(x,g.at(r+p))<.82&&(c=iM(i,f,x,g.at(g.length)),c&&(g=c,r=0));let v=(A=>{let[T,S]=g.at(r+A);return Math.atan2(T-f[0],S-f[1])})(.42);if(a>0)return a-=h,[0,a<.235?v:t[s][3]];let y=g.length-r,b=Fn(m,v);o=Math.min(e,o+h*2.83,Math.sqrt(4.2*y));let M=Math.min(y,o*h*Math.max(0,Math.cos(b))),w=g.at(r+M);return us(x,w)<.805&&us(x,w)<p?(o=0,[0,Math.atan2(u.x-f[0],u.z-f[1])]):(r+=M,f[0]=w[0],f[1]=w[1],y-M<1e-6&&(c=null,r=o=0,s=(s+1)%t.length,a=t[s][2]),[M,v])}}var Cg="#32303a",Y0="#9e422d",bo="#f0d19b";function Rg(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s);let r=new An(n);return r.colorSpace=Je,r.anisotropy=4,new ni({map:r,transparent:!0,roughness:1,depthWrite:!1})}function sM(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,1),i.fillStyle=Cg,i.strokeStyle=Cg,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=bo,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function Ig(i,t,e,n,s){let r=Rg(1024,256,a=>{a.fillStyle=Y0,a.fillRect(0,208,1024,46),a.fillStyle=bo;for(let o=0;o<20;o++)a.save(),a.translate(o*52,212),a.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),a.restore();for(let o=0;o<7;o++)sM(a,64+o*146,123,o<4?1:-1)});bn(i,new cn(s,s/4),r,t,e,n).castShadow=!1}function Pg(i,t,e){let n=Rg(768,768,r=>{r.translate(384,384);let a=(c,l)=>{r.fillStyle=l,r.beginPath(),r.arc(0,0,c,0,Pt),r.fill()};a(382,Y0),a(373,bo),a(364,Y0),a(293,bo),a(281,Y0),a(274,bo),r.fillStyle=bo;for(let c=0;c<28;c++)r.rotate(Pt/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let c=0;c<2;c++)r.rotate(dt),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=bo,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let o=ke(53);for(let c=0;c<768;c+=8)for(let l=0;l<768;l+=8)r.fillStyle=o()>.5?"#ffffff14":"#602b0619",r.fillRect(c,l,8,8),r.fillStyle="#9e83665c",r.fillRect(c,l,1,8),r.fillRect(c,l,8,1)}),s=bn(i,new $r(1.88,72),n,t,.011,e);return s.rotation.x=-dt/2,s.castShadow=!1,s}function hc(i){let t=ke(),e=new Uint8Array(256*256);for(let s=0;s<e.length;s++)e[s]=t()*255;let n=new ss(e,256,256,fa);n.magFilter=Tn,n.minFilter=Ju,n.generateMipmaps=!0,n.wrapS=n.wrapT=is,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.uniforms.weather=Bl,s.vertexShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet;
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
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}var Lg=Hl.flatMap((i,t)=>i.slice(1).map(([e,n],s)=>{let[r,a]=i[s],o=e-r,c=n-a;return{x:r,z:a,a:o,b:c,len:o*o+c*c,r:t<4?1.47:1}}));function wo(i,t){let e=20;for(let n of Lg){let s=i-n.x,r=t-n.z;if(Math.abs(s)>Math.abs(n.a)+e+2||Math.abs(r)>Math.abs(n.b)+e+2)continue;let a=Ht((s*n.a+r*n.b)/n.len,0,1);e=Math.min(e,Math.hypot(s-a*n.a,r-a*n.b)-n.r)}return e}var uc=(i,t,e)=>Object.values(Of).some(([n,s,r])=>Math.hypot(n-i,s-t)<r+e),Mo=-10,So=-80,Oa=136,Ba=160;function rM(i){let t=document.createElement("canvas"),e=16;t.width=Oa*e,t.height=Ba*e;let n=t.getContext("2d",{willReadFrequently:!0}),s=ke(3929);n.scale(e,e),n.translate(-Mo,-So);function r(c,l,h,u){let d=n.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),n.fillStyle=d,n.fillRect(c-h,l-h,2*h,2*h)}n.fillStyle="#afaa5d",n.fillRect(Mo,So,Oa,Ba);for(let c=0;c<5200;c++){let l=Mo+Oa*s(),h=So+Ba*s(),u=s()+.16*X(l*.31)+.19*k(h*.24+l*.32),d=l<3?"#d6b175":l>87&&h>-17&&h<25?"#b9a07b":h<-36&&l>25&&l<71?"#76844c":Math.abs(l-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(l,h,.7+4*s(),d)}for(let[c,l,h]of Object.values(Of))r(c,l,h+1.3,"#c5a265");for(let[c,l,h,u]of Gl){n.fillStyle="#bc8f48",n.fillRect(c-h/2,l-u/2,h,u),n.fillStyle="#977039";for(let d=0;d<h;d+=.32)n.fillRect(c-h/2+d,l-u/2,.064,u)}for(let[c,l,h]of Ta)n.fillStyle="#a57b44",n.fillRect(c-.48,l-h/2,.96,h),n.fillStyle="#98713d",n.fillRect(c-.22,l-h/2,.44,h);n.lineCap=n.lineJoin="round";for(let[c,l]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of Hl.entries()){n.strokeStyle=l,n.lineWidth=(h<4?2.94:2)+c,n.beginPath(),n.moveTo(...u);for(let f of d)n.lineTo(...f);n.stroke()}for(let{x:c,z:l,a:h,b:u,r:d,len:f}of Lg){n.save(),n.translate(c,l),n.rotate(Math.atan2(u,h));for(let m=0;m<Math.sqrt(f)*29;m++){let g=s()*Math.sqrt(f),x=(s()-.5)*2*d;n.fillStyle=m%3?"#8a5e363b":"#f8dfb78d",n.fillRect(g,x,.046+s()**3*.283,.045+s()*.05)}n.restore()}for(let c=0;c<52500;c++){let l=Mo+Oa*s(),h=So+Ba*s();n.fillStyle=c%3?"#77522c27":"#ffedb74a",n.beginPath(),n.ellipse(l,h,.042+.137*s(),.03+.07*s(),s()*Pt,0,Pt),n.fill()}for(let[c,l,h,u]of i){n.save(),n.translate(c,l),n.scale(h,u);let d=n.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),n.fillStyle=d,n.fillRect(-1.56,-1.56,3.12,3.12),n.restore()}let a=new An(t);a.colorSpace=Je,a.anisotropy=4;let o=new ni({map:a,roughness:1});return hc(o),o}function oM(i,t){let e=rM(t),n=[];for(let s=Mo;s<Mo+Oa;s+=16)for(let r=So;r<So+Ba;r+=16){let a=[],o=[],c=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,m=r+u*.5,g=Be(f,m);if(f<Ze.west&&(g-=Math.min(2,(Ze.west-f)*(m>=Ze.north&&m<=Ze.south?3.2:1.5))),Bf(f,m)&&(g=Math.min(-.061,g)),a.push(f,g,m),o.push((f-Mo)/Oa,1-(m-So)/Ba),!d||!u||Wl(f-.25,m-.25))continue;let x=u*33+d;c.push(x-34,x-1,x-33,x-1,x,x-33)}if(!c.length)continue;let l=new Me;l.setAttribute("position",new se(a,3)),l.setAttribute("uv",new se(o,2)),l.setIndex(c),l.computeVertexNormals();let h=bn(i,l,e);h.castShadow=!1,n.push(h)}return n}function aM(i,t){let e=ke(107),n=new Map,s=new ni({vertexColors:!0,side:Ce,roughness:.98});s.onBeforeCompile=o=>{o.uniforms.breeze=t,o.vertexShader=`uniform float breeze; attribute float tip;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(o=>new Vt(o));function a(o,c,l,h,u,d=!1){let f=Math.floor(o/12)+32*Math.floor(c/12);n.has(f)||n.set(f,{p:[],c:[],t:[]});let{p:m,c:g,t:x}=n.get(f);function p(_,v,y,b,M,w){m.push(_,v,y),g.push(b.r*M,b.g*M,b.b*M),x.push(w)}for(let _=0;_<u;_++){let v=e()*Pt,y=l*e()*.86,b=l*(.53+e()*.67),M=.033+b*.079,w=o+y*X(v),A=c+y*k(v),T=Be(w,A)-.021;if(Math.abs(w-We.x)<4.93&&We.crossings.some(N=>Math.abs(A-N)<2.31))continue;let S=M*X(v),E=M*k(v),R=r[h],F=w+.36*b*k(v),D=A-.36*b*X(v);if(p(w-S,T,A-E,R,.44,0),p(w+S,T,A+E,R,.55,0),p(F,T+b,D,R,1.29,b),d&&_%3===0){let N=r[d];for(let U of[-1,1])p(F,T+b-.02,D,N,.7,b),p(F+U*S*1.13,T+b+.045,D+U*E*1.13,N,1.2,b),p(F-E,T+b+.042,D+S,N,1,b)}}}for(let o=0;o<24700;o++){let c=-4+117*e(),l=-69+138*e();if(c<47&&l>-22.52&&l<20.54||Mr(c,l)<3.1||wo(c,l)<-.12||uc(c,l,-.57))continue;let h=Math.abs(c-We.x)<6,u=h||l<-36&&c>29,d=k(c*.63+l*.14)+k(l*.77-c*.39),f=(.14+.23*e())*(h?1.68:1),m=u?9+o%2:d<0?o%3:2+o%4;if(a(c,l,f,m,6+Math.floor(e()*5),o%7===0?6+o%3:!1),o%15===0&&wo(c,l)>1)for(let g=0;g<6;g++){let x=Pt*e(),p=e()*.86;a(c+p*k(x),l+p*X(x),f*1.19,m,7,o%2?6:7)}}for(let[o,c,l,h]of Gl)for(let u=0;u<l*h*21;u++)a(o+(e()-.5)*l,c+(e()-.5)*h,.73+e()*.29,u%3?11:12,5);for(let{p:o,c,t:l}of n.values()){let h=new Me;h.setAttribute("position",new se(o,3)),h.setAttribute("color",new se(c,3)),h.setAttribute("tip",new se(l,1)),h.computeVertexNormals();let u=bn(i,h,s);u.castShadow=!1}}function Dg(i,t,e){let n={value:0},s=oM(i,t);aM(i,n);let r=ig(i,e);s.push(r);for(let a of We.crossings){let o=bn(i,new cn(9.12,3.7),new De({visible:!1}),We.x,0,a);o.rotation.x=-Math.PI/2,o.castShadow=!1,s.push(o)}return{ground:s,update(a,o){n.value=a,r.material.uniforms.reflection.value=Math.min(1,Math.max(0,(o.x-41)/10)),r.material.uniforms.clock.value=a}}}function kg(i,t){let e=ke(82);function n(o,c){let l=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,m=.15+e()*.51,g=m*k(f),x=m*X(f),p=.75-.72*m+e()*.14;$(o,d%2?"#637536":"#7a893c",g,p-.123,x,.39,.247,.364).rotation.y=f;for(let _=0;_<10;_++){let v=_*2.4+f,y=.38*e(),b=g+y*X(v),M=x+y*k(v),w=p+.074-y*.46,A=_%3?l:h,T=.12*k(v),S=.12*X(v);if(A.push([b,w-.08,M],[b+T,w+.129,M+S],[b-S,w+.08,M+T]),c&&_===0)for(let E=0;E<3;E++){let R=E*Pt/3;u.push([b,w+.079,M],[b+.142*k(R),w+.176,M+.142*X(R)],[b+.11*k(R+1.51),w+.163,M+.11*X(R+1.51)])}}}Qt(o,"#929e46",l),Qt(o,"#b4bb5f",h),c&&Qt(o,"#ffd79c",u)}let s=Array.from({length:4},(o,c)=>{let l=V(null);if(c<2)n(l,c===1);else if(c===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+e()*.51;$(l,h%3?"#aa8e6d":"#d2b590",k(u)*d,.024,X(u)*d,.068+e()*.14,.05+e()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+e()*.38,f=d*X(u),m=d*k(u),g=.59+e()*.48;Qt(l,h%2?"#839338":"#b1ae47",[[f-.049,-.08,m],[f+.062,-.08,m],[f*1.52,g,m*1.37]]),h%4===0&&(ft(l,"#8d8342",[f,0,m],[f,g,m],.021,.013,4),$(l,"#8b522b",f,g,m,.048,.123,.048))}return Bt(l).children[0]}),r=new Map,a=(o,c,l,h)=>{let u=o+4*(Math.floor(c/23)+16*Math.floor(l/23));r.has(u)||r.set(u,{i:o,items:[]});let d=new me().makeRotationY(Pt*e()).scale(new G(h,h,h));r.get(u).items.push(d.setPosition(c,Be(c,l),l))};for(let o=0;o<2500;o++){let c=-4+112*e(),l=e()*132-66;Wl(c,l)||Mr(c,l)<4||wo(c,l)<-.32||a(2,c,l,.39+e()*.64)}for(let[o,c,l]of[...t])if(!(l>2.3||e()>.67))for(let h=0;h<3;h++){let u=e()*Pt,d=.67+e()*1.04,f=o+d*k(u),m=c+d*X(u);if(wo(f,m)<.68||uc(f,m,.69)||Mr(f,m)<3.4||Wl(f,m))continue;let g=.39+e()*.62;a(h%2,f,m,g),t.push([f,m,g,g])}for(let o=0;o<300;o++){let c=e()*132-66,l=e()<.5?-1:1;if(We.crossings.some(u=>Math.abs(c-u)<2.84))continue;let h=75+.45*k(c*.36)+.32*X(c*.68)+l*(3.15+e()*.85);a(3,h,c,.53+e()*.74)}for(let{i:o,items:c}of r.values()){let l=s[o],h=new _l(l.geometry,l.material,c.length);c.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=o!==2,i.add(h)}}function Ug(i,t,{pot:e,crate:n}){let s=ke(779);i(94,-40,r=>{let a=Be(94,-40);for(let o=-5;o<=5;o++)for(let c=-5;c<=5;c++){let l=94+o*.832,h=-40+c*.832;if(Math.hypot(o,c)>5.7||s()<.17)continue;let u=H(r,o%4&&c%4?"#c6ae88":"#b79070",l-94,Be(l,h)-a-.061,h+40,.79,.156,.789);u.rotation.z=Be(l+.5,h)-Be(l-.5,h),u.rotation.x=Be(l,h-.5)-Be(l,h+.5),u.rotation.y=s()*.041}});for(let[r,a]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])i(r,a,o=>{for(let c=0;c<5;c++)H(o,c%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*c,.16)}),t.push([r+.31,a+.33,.93]);for(let[r,a]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])i(r,a,o=>{it(o,"#b69575",0,.11,0,.395,.5,.325,8),it(o,"#ecd1a1",0,.734,0,.253,.96,.209,8),it(o,"#52746a",0,1.18,0,.23,.13,.241,8),$(o,"#cb9242",0,1.32,0,.173,.167,.173);for(let c=0;c<4;c++)H(o,"#735232",0,.77-c*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-a)),t.push([r,a,.562]);for(let[r,a,o]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])i(r,a,l=>{let h=Be(r,a);for(let u=0;u<=o;u++){let d=u*1.74,f=Be(r+d,a)-h;if(H(l,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let m of[.33,.69])ft(l,"#ad7440",[d-1.74,Be(r+d-1.74,a)-h+m,.037],[d,f+m,.031],.059,.05,5)}}),t.push([r+o*1.74/2,a,o*1.74/2+.28,.338]);for(let[r,a]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])i(r,a,o=>{n(o,0,0,0),e(o,.63,0,.46,.281),e(o,.15,0,.693,.204)}),t.push([r+.26,a+.24,1,1])}var nn="#75452d",jn="#ad7040",Pi="#e8b976",Pr="#987e63",pc="#ffe4b7",ri="#e8c397",Va="#b34c31",lM="#43633b",dc="#305a6b",za="#eba641";function cM(i,t){let e="#754e39";tn(i,e,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let n=0;n<9;n++){let s=n*2.399,r=1.55*(1-n/12),a=3.03+n*.189,o=r*X(s),c=r*k(s);ft(i,e,[0,a-.94,0],[o,a+.05,c],.106,.052,5),n<6&&ft(i,e,[0,.21,0],[.72*X(s),-.06,.72*k(s)],.14,.049,5);for(let l=0;l<4;l++){let h=o+.46*k(s+l*1.57),u=c+.46*X(s+l*1.57);$(i,l%2?"#335339":"#4b6939",h,a,u,.94,.61,.79).rotation.y=s,$(i,t()<.42?"#657d3d":"#788949",h,a+.31,u,.79,.48,.77).rotation.y=s}}}function hM(i,t,e){for(let n of[-t/2,0,t/2])H(i,nn,n,.53,0,.106,1.68,.131),H(i,jn,n,1.19,0,.118,.106,.774);for(let n of[.81,1.22])H(i,jn,0,n,0,t,.059,.058);for(let n=0;n<t;n++){let s=V(i,-t/2+n+.5,0,0);Te(s,nn,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let a=r*2.39,o=.44*k(a),c=.35*X(a),l=1.23+e()*.21-.18*Math.abs(X(a));$(s,["#628131","#809536","#49682b","#99ab42"][r%4],o,l,c,.278,.097,.29).rotation.set(.44*X(a),a,.27*k(a))}for(let r of[-1,1])for(let a=0;a<8;a++)$(s,a%2?"#613969":"#50305c",r*.23+.095*k(a*2.4),.971-a*.045,r*.295+.091*X(a*2.4),.081-a*.0035)}}function uM(i,t){for(let e of[-1,1]){for(let n=0;n<6;n++)H(i,n%3?t:"#f7cc8d",e*.91,.991,(n-2.5)*.568,2.78,.054,.573).rotation.z=-e*.843;for(let n=-3;n<=3;n++)ft(i,n%3?t:Pi,[0,2.064,n*.568],[e*1.879,-.021,n*.568],.026,.037,5);for(let n of[-1,1]){let s=V(i,2.079*n,.044,e*2);it(s,nn,0,0,0,.047,.38,.046,6),it(s,Pi,0,.097,0,.063,.092,.061,6)}H(i,nn,0,.923,e*1.78,.082,2.44,.105);for(let n of[-1,1])ft(i,Pi,[0,2.09,e*1.72],[2.25*n,-.12,e*2.02],.027)}H(i,nn,0,2.09,0,.083,.105,4.07),Qt(i,t,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),H(i,"#775c45",0,.035,0,3.82,.217,3.58),Cr(i,-.68,1.69,.8)}var fc=6.12;function Ng(i,t){let e=t?6.84:8.67,n=t?2.1:2.67;tn(i,"#eed1a2",[[-.83,n],[.25,n],[e,n*.71]],14);for(let r=0;r<6;r++){let a=n*(1-r*.057)+.036;it(i,r%2?ri:t?dc:Va,0,e*r/5,0,a,r===5?.21:.145,a,14)}for(let r=0;r<7;r++){let a=V(i,0,0,0,r*Pt/7+dt/14);H(a,"#644538",0,e-.93,n*.73,.33,.76,.24),H(a,ri,0,e-1.31,n*.73,.44,.119,.33)}for(let r=0;r<14;r++){let a=V(i,0,0,0,r*Pt/14+dt/14);for(let o=0;o<6;o++){let c=(r*23+o*17)%29/29*(e-1.5)+.29;H(a,o%3?"#d8ad7b":"#d1a374",.67*k(r*12+o*7),c,n*(1-.29*c/e)*.975,.274,.112,.028)}r%2===0&&(H(a,t?dc:Va,0,e-.86,n*.738,.04,.72,.16),H(a,pc,0,e-.521,n*.738,.62,.095,.38))}let s=V(i,0,0,0,t?-dt/14:dt/14);for(let r of[-1,1]){for(let a=0;a<4;a++)H(s,a%2?"#995434":"#a66937",r*(a+.5)*.158,1.056,n*1.014,.15,2.09,.031);for(let a of[.53,1.78])H(s,"#503936",r*.313,a,n*1.026,.586,.079,.049);$(s,za,r*.132,1.09,n*1.04,.066)}H(s,nn,0,1.04,n*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)H(s,ri,r*.732,1.09,n*.958,.173,2.35,.255);if(H(s,jn,0,2.27,n*.952,1.89,.186,.33),t){for(let[r,a,o,c]of[[.27,2.17,.31,Pr],[2.49,1.976,.087,ri],[4.39,1.81,.124,jn],[6.52,1.62,.29,nn],[6.81,1.79,.21,jn]])it(i,c,0,r,0,a,o,a,14);for(let r=0;r<14;r++){let a=V(i,0,0,0,r*Pt/14+dt/14);if(H(a,jn,0,6.53,1.61,.123,.59,.33),r%3===0){let o=V(a,0,3.66,1.769);o.rotation.x=-.09,H(o,"#44352c",0,0,0,.534,.938,.084);for(let c of[-1,1])H(o,pc,c*.309,0,0,.101,1.117,.13),H(o,nn,c*.105,0,.065,.051,.958,.071),H(o,ri,0,c*.49,.078,.79,.112,.26)}for(let o=0;o<3;o++)H(a,r%3?Pr:"#99795c",(o-1)*.298,.55,2.027,.288,.189,.097)}for(let r=0;r<6;r++){let a=2.027-r*.311;it(i,r%2?"#b85134":"#c95e3a",0,7.093+r*.245,0,a,.286,a-.342,28);for(let o=0;o<28;o++){let c=V(i,0,0,0,o*Pt/28);ft(c,"#e58959",[0,6.958+r*.245,a],[0,7.192+r*.245,a-.29],.032,.026,5)}}$(i,za,0,8.56,0,.137,.23,.137),ft(i,nn,[0,fc,1.26],[0,fc,2.61],.196,.16,10);for(let r of[1.72,2.17])ft(i,za,[0,fc,r],[0,fc,r+.09],.218,.218,12);for(let r=0;r<6;r++)H(s,r%2?jn:nn,0,1.39+r*.121,2.192,.164,.094,.056);for(let r=0;r<3;r++)H(s,ri,0,.067+r*.116,2.212,1.94-r*.138,.128,.74-r*.189)}else{it(i,ri,0,8.81,0,2.37,.26,2.37,14),it(i,dc,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let a=r*dt/4;Rr(V(i,0,9.15,0),1.71*X(a),1.71*k(a),2.91)}it(i,Va,0,12.74,0,2.49,1.42,.23,12),it(i,za,0,13.53,0,.23,.47,.055,8),it(i,"#48382e",0,9.51,0,.47,.72,1.04)}}function fM(i,t){for(let e=-11;e<=11;e++){let n=V(i,e*.4,0,0);H(n,t?e%3?ri:"#f6dbb0":e%3?jn:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])t?H(n,e%3?Pr:ri,0,.12,s*1.88,.39,.29,.32):it(n,"#594539",0,.003,s*1.6,.026,.015,.026,5)}if(t)for(let e of[-1,1]){for(let n=0;n<4;n++)H(i,n%2?Pr:ri,e*3.58,-.212-n*.388,0,1.33,.374,3.94);for(let n=-9;n<=9;n++){let s=n*dt/19,r=V(i,3.05*k(s),-.917+.651*X(s),1.693*e);H(r,n%3?ri:"#d4aa7f",0,0,0,.49*X(s)+.043,.478,.38).rotation.z=-.22*k(s)}}else for(let e=-11;e<=11;e++){let n=V(i,.4*e,.002,0);for(let s=0;s<3;s++){let r=k(e*16+s*2.17)*.142,a=k(e*12+s)*1.23;H(n,s===1?"#865332":"#bf804c",r,0,a,.013,.005,.39+.19*X(e*s)).rotation.y=.025*k(s+e)}}for(let e of[-1,1]){H(i,t?Pr:nn,0,-.282,e*1.47,9.11,.237,.284);for(let n=-2;n<=2;n++){let s=V(i,n*2.16,0,e*1.87);if(t)H(s,ri,0,.41,0,.391,.861,.412),H(s,pc,0,.891,0,.467,.131,.463);else{it(s,nn,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)it(s,Pi,0,.661+r*.053,0,.15,.046,.148,8);it(s,Pi,0,.897,0,.112,.023,.111,8),it(s,nn,0,.91,0,.058,.008,.055,8),it(s,"#583724",0,-.361,0,.139,.181,.143,8),n<2&&ft(s,nn,[0,-.753,0],[1.074,-.158,0],.075,.071,6),n>-2&&ft(s,nn,[0,-.753,0],[-1.074,-.158,0],.075,.071,6),n<2&&Te(s,Pi,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}if(t)for(let n=-4;n<=4;n++)H(i,n%3?ri:"#f6d5ae",n*.961,.614,e*1.88,.946,.199,.27),Math.abs(n)%2===1&&H(i,Pr,n*.961,.761,e*1.88,.096,.092,.235)}}function Fg(i,t,e,{pot:n,crate:s,lights:r}){let a=ke(227),o=[],c=[],l=[];function h(y,b,M,w=0){let A=V(i,y,Be(y,b),b,w);return M(A),Bt(A),A}function u(y,b,M,w,A,T,S="#c49665",E=0,R){let F=h(y,b,M,E);return t.push([y,b,w,R]),o.push([y,b,w*.84,S]),l.push([y,b,w,R??w]),e("site-"+y+"-"+b,F,{name:A,examine:T,kind:"site"},[]),F}for(let[y,b]of We.crossings.entries()){let M=V(i,We.x,0,b);fM(M,!y);let w=-4.32;it(M,nn,w,1.63,-1.87,.095,1.65,.087,8);for(let A of[1.01,1.93,2.32])it(M,za,w,A,-1.87,.108,.06,.108,8);r.lantern(We.x+w,1.985,b-1.79),Bt(M);for(let A of[-1,1])t.push([75,b+A*1.894,4.78,.344])}let d=u(3,-50,y=>Ng(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");r.flame(V(d,0,9.846,0),1.712,1.38,24,11),u(13,-27.8,y=>{H(y,nn,0,.41,0,8.4,.29,.15);for(let b=-4;b<=4;b++){let M=V(y,b,0,0),w=1.61-.061*b*b;H(M,jn,0,.17,0,.263,.405,2.98);for(let A of[-1,1])Te(M,nn,[[0,.48,0],[0,.71,A*w*.66],[0,1.19,A*w],[0,2,A*w*1.12]],.104,.079),ft(M,jn,[0,0,A*1.67],[0,1.12,A*w],.096)}for(let b of[-1,1])for(let M=0;M<4;M++){let w=Array.from({length:9},(A,T)=>[T-4,.865+M*.196,b*(1.61-.061*(T-4)**2)*(.83+M*.097)]);Te(y,M%2?jn:"#cc9055",w,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,b,M]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])u(y,b,w=>{for(let A=0;A<6;A++){let T=A<3?0:A<5?1:2,S=(A-[1,3.5,5][T])*.47,E=T*.398+.21;ft(w,nn,[S,E,-1.84],[S,E,1.84],.233,.224,9);for(let R of[-1,1])ft(w,Pi,[S,E,1.837*R],[S,E,1.86*R],.19,.19,9),ft(w,jn,[S,E,1.86*R],[S,E,1.87*R],.09,.088,9)}},M>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",M,M>1?1.3:2.26);let f=u(39,47,y=>Ng(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",dt),m=dt+3*dt/14;r.lantern(39+1.931*k(m),f.position.y+2.07,47+1.931*X(m),m);let g=V(f,0,fc,2.51);g.name="Mill sails";for(let y=0;y<8;y++){let b=V(g);b.rotation.z=y*dt/4,ft(b,nn,[0,.025,0],[0,3.36,0],.071,.039,7);for(let w of[.58,2.97,3.14])ft(b,Pi,[0,w,0],[0,w+.046,0],.067,.064,8);let M=(w,A)=>[w*A*1.013,.69+2.46*A-w*A*.105,.022-.135*w+.17*A*k(dt*w)];for(let w=0;w<8;w++)for(let A=0;A<5;A++){let T=A/5,S=w/8,E=M(T,S),R=M(T+.2,S),F=M(T+.2,S+.125),D=M(T,S+.125);Qt(b,w===7?y%2?Va:dc:A%2?"#f1cb8c":pc,[E,R,F,F,D,E])}ft(b,Pi,M(0,0),M(1,1),.022),ft(b,Pi,M(1,1),[2.31,2.31,0],.019),ft(b,Pi,[0,3.32,0],[2.35,2.35,0],.015)}ft(g,jn,[0,0,-.13],[0,0,.146],.35,.279,12),ft(g,za,[0,0,.15],[0,0,.193],.259,.23,12),$(g,nn,0,0,.197,.129,.129,.081),Bt(g),c.push(y=>g.rotation.z=-.394*y+.103*k(y*.7));for(let[y,b,M]of Ta)u(y,b,w=>hM(w,M,a),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",dt/2,M/2+.36);for(let[y,b]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])u(y,b,M=>G0(M,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",a()*Pt);for(let[y,b]of[[53,48.8],[60,42],[16,45.8]])u(y,b,M=>{for(let w of[-1,1])Cr(M,0,w*.47);Cr(M,.93,0),Gs(M,0,1.069,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,b,M]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])u(y,b,w=>uM(w,M?Va:dc),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",M?"#b85a38":"#365d69",M?1.27:-1.98,2.41);h(95,35.81,y=>{for(let b=0;b<12;b++)$(y,Pr,.74*k(b*.524),.053,.74*X(b*.524),.236,.217,.23);it(y,"#493029",0,.055,0,.694,.123,.66,14);for(let b=0;b<7;b++){let M=V(y,0,.157+.026*b,0,b*2.41);ft(M,b%2?"#41281f":"#693826",[0,0,-.591],[0,0,.571],.107,.092,8);for(let w of[-1,1])ft(M,"#ae643a",[0,0,w*.554],[0,0,w*.599],.082,.081,8),ft(M,"#744128",[0,0,w*.598],[0,0,w*.603],.05,.046,8)}}),t.push([95,35.81,1.11]),r.flame(V(i,95,Be(95,35.81)+.223,35.81),1.21,1.04,11.9,7.82);for(let[y,b,M]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])u(y,b,w=>{H(w,Pr,0,-.117,0,1.27,.4,1.27),Rr(w,0,0,M);for(let A=0;A<12;A++){let T=2.4*A;$(w,A%3?lM:"#859143",.31*X(T),.09+.097*A,.31*k(T),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");h(88,-40.5,y=>{H(y,ri,0,4.89,0,.98,.554,4.22),H(y,pc,0,5.24,0,1.16,.164,4.48);for(let b=-9;b<=9;b++)H(y,Va,-.5,4.92,b*.2,.036,.144,.142).rotation.x=dt/4});for(let[y,b]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])u(y,b,M=>{for(let w=0;w<5;w++){let A=w*2.4,T=$(M,w%2?"#726153":"#998374",.67*X(A),.226,.75*k(A),.896,.655+.155*w,.84);T.rotation.y=A;for(let S=1;S<4;S++)$(M,S%2?"#c46b3a":"#69917d",1.18*X(A),.41+.14*S,1.22*k(A),.236,.211,.273).rotation.y=A}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");h(101,21,y=>{for(let b of[-1,1])H(y,nn,b*1.41,1.66,0,.28,3.62,.31),ft(y,jn,[b*1.41,1.92,0],[b*.55,3.03,0],.11);H(y,jn,0,3.21,0,3.82,.31,.316),it(y,nn,0,2.59,0,.27,.27).rotation.z=dt/2,ft(y,Pi,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),t.push([101,21,1.86,.784]),Ug(h,t,{pot:n,crate:s});let x=["#ac916e","#b49f83","#93816e","#d4b68d"],p=Array.from({length:5},(y,b)=>{let M=V(null);return b<3?cM(M,a):W0(M,4.48+a()),Bt(M),M}),_=[];for(let[y,b,M,w,A]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let T=0;T<A;T++){let S=y+M*(2*a()-1),E=b+w*(2*a()-1);if(S<-.3||S>108||Math.abs(E)>63||Mr(S,E)<4.9||wo(S,E)<1.49||uc(S,E,1.51)||t.some(([U,Q,B,ot=B])=>Math.abs(S-U)<B+1.04&&Math.abs(E-Q)<ot+1.04)||_.some(([U,Q])=>Math.hypot(U-S,Q-E)<2.91))continue;_.push([S,E]),l.push([S,E,1.63,1.63]);let R=E<-29||S>80,F=R?T%3:3+T%2,D=.79+a()*.47,N=p[F].clone();i.add(N),N.position.set(S,Be(S,E),E),N.rotation.y=a()*Pt,N.scale.setScalar(D),t.push([S,E,.61*D]),o.push([S,E,R?1.17:.67,R?"#43633b":"#4d7134"])}function v(y,b,M,w,A){h(y,b,T=>{for(let S=0;S<5;S++){let E=S*2.4,R=S?.64:0,F=$(T,x[Math.floor(a()*4)],M*R*X(E),-.34,M*R*k(E),M*(S?.73:1.09),S?w*(.4+a()*.36):w,M*.85);F.rotation.y=E,F.rotation.z=.11*a()}}),A&&(l.push([y,b,M*1.78,M*1.78]),t.push([y,b,M*1.26+.19]),o.push([y,b,M*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let b=-4;b<=115;b+=2.6+a()*2.32)Math.abs(b-75)>3.6&&v(b,(y?1:-1)*(68+1.33*a()),2.54+a(),2+5*a(),!0);for(let y=-65;y<66;y+=3.36)v(111+a(),y,2.39+a(),3+6*a(),!0);for(let[y,b,M,w]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])v(y,b,M,w,!0);for(let y=-65;y<66;y+=5)h(75,y,b=>{for(let M=0;M<20;M++){let w=a()*5,A=M%2?1:-1;if(We.crossings.some(E=>Math.abs(E-y-w)<2.17))continue;let T=75+A*(2.87+a()*.54)+.45*k((y+w)*.36)+.32*X((y+w)*.68),S=.14+a()*.316;$(b,x[M%4],T-75,Be(T,y+w)-Be(75,y),w,S,S*.9,S*.83)}}),!(y>=-25&&y<21)&&h(-6,y,b=>{for(let M=0;M<13;M++)$(b,x[M%4],-.36-a()*1.37,-.53-Be(-6,y),a()*5,.4+a()*.53,.44+a()*.42,.66)});return kg(i,l),{landmarks:o,shade:l,update(y){for(let b of c)b(y)}}}var $i="#f2d8ac",Lr="#d0a372",Ha="#b38761",Z0="#b04c33",xi="#764126",Ga="#e8ad49",rd="#286062",yi="#433b37",mc=ke(301);function od(i,t){it(i,"#745334",0,.082,0,t-.034,.164,t-.034,12);for(let n=0;n<12;n++){let s=n*Pt/12-dt/12+.008,r=s+dt/6-.016,a=(l,h,u)=>[h*k(l),u,h*X(l)],o=(l,h,u,d,f)=>Qt(i,l,[h,u,d,h,d,f]),c=[[t-.078,0],[t+.069,0],[t+.069,.052],[t+.081,.066],[t+.081,.09],[t+.069,.099],[t+.069,.217],[t+.052,.235],[t-.078,.235]];for(let l=1;l<c.length;l++){let h=l===4?Lr:n%3?$i:"#ddb786",u=c[l-1],d=c[l];o(h,a(s,...u),a(r,...u),a(r,...d),a(s,...d));for(let f of[s,r])o(h,a(f,...u),a(f,...d),a(f,t-.078,d[1]),a(f,t-.078,u[1]))}o(Lr,a(s,t-.078,0),a(s,t-.078,.235),a(r,t-.078,.235),a(r,t-.078,0))}let e=V(i,0,.157,0);e.scale.setScalar(t*.94),$1(e,.61,.61)}function Og(i,t,{crate:e,pot:n,lights:s}){function r(o,c,l,h=0){let u=V(i,o,0,c,h);return l(u),Bt(u),u}function a(o,c,l,h=!1){let u=Math.ceil((c-o)/1.14),d=(c-o)/u,[f,m]=h?[l,(o+c)/2]:[(o+c)/2,l];t.push([f,m,...h?[.52,(c-o)/2]:[(c-o)/2,.52]]),r(f,m,g=>{let x=h?2.27:1.74;H(g,Ha,0,x/2,0,d*u,x,.46);for(let p=0;p<u;p++){let _=V(g,(p-(u-1)/2)*d,0,0);for(let v=0;v<4;v++)H(_,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(mc()*4)],0,x*(v+.5)/4,0,d-.017,x/4-.019,.51+.04*mc());H(_,$i,0,x+.088,0,d-.012,.172,.68),p%2&&H(_,Lr,0,x+.396,0,.67,.46,.54)}},h?dt/2:0)}for(let o of[Ze.north,Ze.south]){let c=Ze.west;for(let[l]of Vl.filter(h=>h[1]===o))a(c,l-1.93,o),c=l+1.93;a(c,Ze.east,o)}a(Ze.north,-.96,Ze.east,!0),a(3.92,Ze.south,Ze.east,!0);for(let[o,c]of Vl){let l=o===Ze.east,h=l?2.95:2.14,u=l?5.04:3.03,d=l?1.54:.83;if(l)for(let f of[-1,1])s.lantern(o+d/2,2.47,c+f*h,dt/2);else s.lantern(o-h,2.03,c+Math.sign(c)*d/2,c<0?dt:0);r(o,c,f=>{for(let m of[-1,1]){let g=V(f,m*h,0,0);t.push([o+(l?0:m*h),c+(l?m*h:0),d/2+.29,d/2+.29]);for(let x=0;x<9;x++)H(g,x%3?Lr:$i,0,(x+.5)*u/9,0,d,u/9-.011,d);for(let x of[.24,u-.44,u])H(g,$i,0,x,0,d+.22,.2,d+.22);for(let x of[-1,1])H(g,l?Z0:rd,0,u*.64,x*(d*.5+.03),d*.59,u*.48,.055),H(g,Ga,0,u*.7,x*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(l)for(let x of[-1,1])for(let p of[-1,1])H(g,Lr,x*.59,u+.35,p*.59,.45,.58,.45);else it(g,Ga,0,u+.21,0,.19,.29,.084,7)}if(l){H(f,Ha,0,3.84,0,4.47,.56,1.04),H(f,$i,0,4.18,0,4.55,.17,1.29);for(let m=-6;m<7;m++){let g=m*.216;H(f,m%2?"#e9c59a":$i,k(g)*2.22,1.71+X(g)*2.22,0,.471,.42,1.18).rotation.z=-g}for(let m of[-1,1])$(f,Ga,0,3.89,m*.63,.29,.3,.07,!0)}},l?dt/2:0)}for(let[o,c,l,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,dt/2],[30.11,-11.79,5.73,dt/2]])r(o,c,u=>{let d=f=>3.86-.48*(1-(2*f/l)**2);for(let f=0;f<12;f++){let m=(f/12-.5)*l,g=m+l/12;ft(u,xi,[m,d(m),0],[g,d(g),0],.019,.019,4)}for(let f=0;f<4;f++){let m=(f-1.5)*.9,g=V(u),x=.57+.19*(f%3),p=[rd,$i,Z0,$i][f];for(let _=0;_<7;_++){let v=(y,b)=>[m+(y-3.5)*.104,d(m+(y-3.5)*.104)-x*b+.03*b*k(y*.71),b*(.071+.045*X(y*2.03))];for(let[y,b,M]of[[0,.22,p],[.22,.43,p],[.43,.61,p],[.61,.79,p],[.79,.85,Ga],[.85,1,p]])Qt(g,M,[v(_,y),v(_,b),v(_+1,b),v(_,y),v(_+1,b),v(_+1,y)])}ls(g,_=>Math.max(0,d(_.x)-_.y));for(let _ of[-1,1])H(u,xi,m+_*.24,d(m+_*.24),.024,.042,.19,.057)}},h);r(41.24,4.37,o=>{for(let c of[-1,1])H(o,Ha,c*.74,.244,0,.31,.49,.47);H(o,$i,0,.511,0,2.37,.141,.62)}),t.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,o=>{for(let c of[-.47,.47])H(o,xi,c,.54,.63,.09,.128,3.17);for(let c=0;c<7;c++)H(o,c%2?"#aa6135":"#995c34",0,.64,(c-3)*.227,1.36,.11,.219);for(let c of[-1,1]){ft(o,xi,[.76*c,.536,0],[.9*c,.536,0],.092);for(let l=0;l<3;l++)H(o,xi,c*.67,.76+l*.144,0,.079,.118,1.67);for(let l=0;l<12;l++){let h=V(o,c*.81,.549,0);h.rotation.x=l*Pt/12,H(h,yi,0,.516,0,.095,.073,.29),H(h,xi,0,.46,0,.11,.086,.261),l%2&&H(h,xi,0,.216,0,.07,.446,.066)}n(o,0,.71,c*.35,.33)}}),t.push([34.35,-3.18,1.14,1.91]),r(41,8.5,o=>{for(let c=-2;c<=2;c++)Rr(o,3.89,c*1.45,3.17),t.push([44.89,8.5+c*1.45,.66]);H(o,Z0,3.89,3.29,0,.87,.24,7),H(o,$i,3.89,3.5,0,1.12,.19,7.29);for(let c of[-1,1]){let l=V(o,c*1.48,0,3.57);t.push([41+c*1.48,12.07,1.24,.56]);for(let h of[-1,1])H(l,xi,h*.81,.68,0,.145,1.39,.15);H(l,xi,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=V(l,h*.42,.89,-.14);u.rotation.x=dt/2,it(u,Ga,0,0,0,.424,.124,.415,16),it(u,c===1?rd:Z0,0,-.08,0,.364,.069,.37,16),$(u,Ga,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,o=>{tn(o,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[c,l]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])it(o,Lr,0,c,0,l,.14,l,16);it(o,yi,0,3.018,0,.418,.036,.422,16),H(o,yi,0,.58,1.54,.938,1.07,.11);for(let c=-3;c<=3;c++){let l=c*.442;H(o,$i,.61*k(l),.83+.61*X(l),1.53,.258,.244,.28).rotation.z=-l}for(let c=0;c<4;c++)n(o,-2.08-c*.19,0,c*.89,.35+.092*mc());for(let c=0;c<3;c++)Cr(o,2.1,1.21*c,.84)}),t.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.flame(V(i,41,.08,-10.21),.91,.63,5.8,5),r(44.3,-5.67,o=>{H(o,Ha,0,.43,0,1.79,.86,2.3),H(o,yi,0,.922,0,1.86,.132,2.39);for(let c=0;c<33;c++)$(o,c%4?yi:"#ed5523",mc()-.53,1.04,mc()*1.52-.78,.141);for(let c=0;c<7;c++){for(let l=-2;l<=2;l++)H(o,(c+l)%3?"#944731":"#b46442",.77,.981+c*.187,l*.472,.273,.176,.456);for(let l of[-1,1])for(let h=0;h<3-c*.5;h++)H(o,c%2?"#8a4533":"#c1734a",.412-h*.423,.99+c*.184,l*1.071,.408,.169,.221)}for(let c=0;c<6;c++)H(o,"#c29261",.761,2.238,(c-2.5)*.425,.38,.138,.416);ft(o,yi,[.93,1.12,0],[.39,1.12,0],.142,.092,10);for(let c of[-1,1])for(let l=0;l<4;l++)H(o,l%2?Lr:Ha,-.901,.132+l*.208,c*.54,.061,.184,1.061);it(o,xi,-1.68,.426,.8,.389,.852,.354,9),H(o,yi,-1.68,.961,.8,.47,.21,.49),H(o,yi,-1.68,1.11,.8,.52,.15,.88),ft(o,yi,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),it(o,yi,-1.56,.341,-.92,.324,.68,.427,12);for(let c of[.123,.574,.672])it(o,"#85766a",-1.56,c,-.92,.354+c*.14,.043,.359+c*.14,12);it(o,"#377374",-1.56,.695,-.92,.391,.016,.399,12);for(let c of[-1,1])ft(o,yi,[-1.42,.708,-.89],[-1.68,.988,-.93+c*.09],.021)}),t.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.flame(V(i,44.09,1.071,-5.67),1.07,.786,8.6,6.4);for(let o of[-1,1])s.flame(V(i,44.06,1.073,-5.67+o*.517),.55,.472,0,0);r(-4,-29,o=>{it(o,Ha,0,.23,0,.985,.46,.9,10),it(o,xi,0,2.29,0,.23,4.24,.18,8),H(o,xi,-1.1,4,0,5.6,.24,.23),ft(o,xi,[0,1.66,0],[-3.27,4,0],.132);for(let c of[.48,1.72,3.82,4.16])it(o,yi,0,c,0,.256,.1);ft(o,yi,[-3.63,4,0],[-3.63,1.96,0],.032);for(let c=-1;c<=1;c++)ft(o,Lr,[-3.63,1.96,0],[-3.63,1.21,c*.66],.026);for(let c=0;c<2;c++)e(o,-3.63,.35,c*.89-.44);for(let c of[-1,1])Gs(o,.28,.032,c*1.26,.32)}),t.push([-4,-29,1.21])}function Bg(i){let{west:t,east:e,north:n,south:s}=Ze,r=e-t,a=s-n,o=52,c=document.createElement("canvas");c.width=r*o,c.height=a*o;let l=c.getContext("2d",{willReadFrequently:!0}),h=ke(774),u=p=>p[Math.floor(h()*p.length)];l.scale(o,o),l.translate(-t,-n),l.fillStyle="#b79570",l.fillRect(t,n,r,a);for(let p=0;p<56;p++){let _=n+p*.75;for(let v=t-h();v<e;){let y=.65+Math.floor(h()*5)*.18,b=.038+h()*.086,M=v+y-.01,w=_+.74,A=new Path2D;A.moveTo(v+b,_+.009),A.lineTo(M-.052,_+.006),A.lineTo(M,_+b*.42),A.lineTo(M-.007,w-.054),A.lineTo(M-.071,w),A.lineTo(v+.049,w-.002),A.lineTo(v+.008,w-b),A.lineTo(v+.004,_+b),A.closePath(),l.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),l.fill(A),l.save(),l.clip(A),l.fillStyle="#fff4d496",l.fillRect(v,_,y,.023),l.fillStyle="#6f43242b",l.fillRect(v,w-.018,y,.04),l.fillStyle="#fff9e723",l.fillRect(v,_,.033,.75);for(let T=0;T<9;T++)l.fillStyle=T%3?"#8d623414":"#f9ebc742",l.fillRect(v+h()*y,_+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(l.beginPath(),l.moveTo(v,_+.39),l.lineTo(v+.21,_+.3),l.lineTo(v+.24,_+.17),l.lineTo(v+.45,_),l.strokeStyle="#86613e89",l.lineWidth=.012,l.stroke()),l.restore(),v+=y}}let d=(p,_,v,y)=>{let b=l.createRadialGradient(p,_,0,p,_,v);b.addColorStop(0,y),b.addColorStop(1,y.slice(0,7)+"00"),l.fillStyle=b,l.fillRect(p-v,_-v,2*v,2*v)};for(let p=0;p<370;p++)d(t+r*h(),n+a*h(),.55+h()*2,p%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=c.width,f.height=c.height,f.getContext("2d").drawImage(c,0,0);let m=l.createPattern(f,"no-repeat");m.setTransform(l.getTransform().inverse()),l.lineJoin="round",l.lineCap="butt",l.beginPath();for(let[p,..._]of w0){l.moveTo(...p);for(let v of _)l.lineTo(...v)}for(let[p,_]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,m],[1.98,"#fff3cf4d"]])l.lineWidth=p,l.strokeStyle=_,l.stroke();for(let[p,_,v]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){l.beginPath(),l.arc(p,_,v,0,Pt),l.fillStyle=m,l.fill(),l.fillStyle="#f5ddad77",l.fill();for(let[y,b]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])l.lineWidth=y,l.strokeStyle=b,l.stroke();l.setLineDash([.022,.114]),l.lineWidth=.276,l.strokeStyle="#efddbea8",l.stroke(),l.setLineDash([])}for(let[p,_]of[...T0,...A0]){d(p,_,1.42,"#78422198");for(let v=0;v<38;v++){let y=Pt*h(),b=.7+.52*h();l.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),l.beginPath(),l.ellipse(p+b*X(y),_+b*k(y),.062,.019,y*2,0,Pt),l.fill()}}l.beginPath(),l.arc(41,8.5,4.04,0,Pt),l.fillStyle="#d9aa71",l.fill(),l.lineWidth=.19,l.strokeStyle="#9b6542",l.stroke();for(let p=0;p<1450;p++){let _=Pt*h(),v=3.9*Math.sqrt(h());l.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),l.fillRect(41+X(_)*v,8.5+k(_)*v,.032+h()*.143,.027)}for(let p of[2.97,1.176])l.beginPath(),l.arc(41,8.5,p,0,Pt),l.lineWidth=.063,l.strokeStyle="#fae1a1",l.stroke();let g=new An(c);g.colorSpace=Je,g.anisotropy=4;let x=bn(i,new cn(r,a),new ni({map:g,roughness:.99}),(t+e)/2,0,(n+s)/2);return x.rotation.x=-Math.PI/2,x.castShadow=!1,x}var Dr=bt(0,1,0),J0="#f2d49b",gc="#794126",j0="#edaf53";function zg(i){let e=new Qe(new Float32Array(180),3),n=new Me,s=[];for(let u=0;u<56;u++){let d=u%4===3?u-3:u+1;s.push(u,d,d+4,u,d+4,u+4)}n.setIndex(s),n.setAttribute("position",e.setUsage(kl));let r=new ge(n,new De({color:J0,side:Ce}));i.add(r),r.frustumCulled=!1;let a=bt(),o=bt(),c=bt(),l=bt(),h=bt();return(u,d,f,m)=>{let g=o.subVectors(d,u);Math.hypot(g.x,g.z)<1e-4?o.set(1,0,0):o.set(g.z,0,-g.x).normalize();for(let x=0;x<=14;x++){let p=x/14;l.lerpVectors(u,d,p).y-=f*4*p*(1-p),a.subVectors(d,u).y-=f*4*(1-2*p),c.crossVectors(o,a).normalize();for(let _=0;_<4;_++)h.copy(l).addScaledVector(_%2?o:c,_<2?m:-m),e.setXYZ(x*4+_,h.x,h.y,h.z)}e.needsUpdate=!0}}function dM(i){let t=V(i);it(t,gc,0,0,0,.026,.31,.026);for(let s of[-.144,-.108,.109,.142])it(t,j0,0,s,0,.028,.014);Bt(t);let e=t,n=[];for(let s=0;s<6;s++){e=V(e,0,s?.229:.145,0);let r=.021-.0025*s;it(e,s%2?"#ce8744":"#d1974a",0,.114,0,r,.234,r-.0025,8),it(e,"#70381e",0,.216,0,r+.002,.031,r+.002,8),it(e,j0,0,.213,0,r+.0025,.009,r+.0025,8),Bt(e),n.push(e)}return(s,r,a)=>(t.position.copy(s),t.rotation.set(dt/2-a.pitch,r,0,"YXZ"),n.forEach((o,c)=>{o.rotation.x=(c+1)*(.005+.024*a.bite+.023*a.strike-.016*a.cast)}),e.localToWorld(bt(0,.23,0)))}function pM(i){let t=V(i);it(t,gc,0,.043,0,.023,.314,.023);for(let e of[.097,.189])it(t,gc,0,e,0,.079,.017,.078,11);for(let e=0;e<6;e++)it(t,e%2?J0:"#d1995c",0,.11+.013*e,0,.061,.014,.061,14);return it(t,j0,0,.202,0,.021,.014),Bt(t)}function mM(i){let t=V(i);return it(t,gc,0,.018,0,.011,.247),$(t,"#bf402b",0,0,0,.054,.091,.054,!0),it(t,"#fff4d2",0,.016,0,.055,.039),it(t,j0,0,.122,0,.015,.032),Bt(t)}function gM(i){let t=V(i),e=V(i),n=16,s=7,r=(l,h)=>{let u=h/s,d=(l+.5*(h%2))*Pt/n,f=.06+.94*u;return[f*k(d),-u,f*X(d)]};for(let l=0;l<n;l++){for(let d=0;d<s;d++){let f=r(l,d);for(let m of[l,l+(d%2?1:-1)])ft(t,J0,f,r(m,d+1),.006,.006,4)}let h=r(l,s),u=r(l+1,s);ft(t,"#c18a49",h,u,.018,.018,5),ft(t,gc,r(l,0),r(l+1,0),.017,.017,5),l%4===0&&ft(t,"#f4c273",[0,.13,0],h,.012,.012,5),$(e,"#564835",h[0],0,h[2],.052,.036,.052,!0)}Bt(t),Bt(e);let a=t.children[0],o=a.geometry,c=o.attributes.position.clone();for(let l=0;l<c.count;l++){let h=Ht(-c.getY(l),0,1),u=.06+.94*h,f=(.06+.27*h+.79*k(h*dt*.88)**1.4)/u;c.setXYZ(l,c.getX(l)*f,c.getY(l),c.getZ(l)*f)}return o.morphAttributes.position=[c],a.updateMorphTargets(),(l,h)=>{let u=h.flight*h.flight*(3-2*h.flight)*(1-h.haul),d=.133+.539*u*(1-.53*h.strike-.44*h.pull),f=.454-.257*u+.159*h.strike;t.position.copy(l),t.scale.set(d,f,d),e.position.copy(l),e.position.y-=f;let m=1-Ht(h.flight*2,0,1)*(1-Ht(h.haul*2.7,0,1));a.morphTargetInfluences[0]=m;let g=d*(1-.475*m);return e.scale.set(g,.2+g,g),{bridle:l.clone().addScaledVector(Dr,.13*f),depth:f}}}function xM(i){let t=new De({color:15007733,transparent:!0,depthWrite:!1,side:Ce}),e=new ge(new zi(.93,1,38),t);e.rotation.x=-dt/2,i.add(e);let n=V(i);for(let s=0;s<12;s++)$(n,"#c2f4ed",k(s*2.4),.42+.41*k(s*4),X(s*2.4),.052,.119,.052);return Bt(n),(s,r,a)=>{let o=Ht((r-.355)*7,0,1);if(e.visible=n.visible=o>0&&o<1,!e.visible)return;let c=(a?.49:.04)+.51*o;e.position.copy(s).y+=.034,e.scale.setScalar(c),t.opacity=.78*(1-o),n.position.copy(s),n.scale.set(c,4*o*(1-o)*(a?.39:.22),c)}}function yM(i){let t=V(i),e=new Map,n;return(s,r,a,o,c,l)=>{if(t.visible=r>.7&&r<1,!t.visible)return;let h=l>0;if(!e.has(s)){let d=po(t,s);d.position.y=-.079,e.set(s,d)}n&&(n.visible=!1),n=e.get(s),n.visible=!0,n.position.x=h?0:-.269,t.position.copy(o);let u=k(21*a);h?(t.position.y-=l*(s==="octopus"?.69:.56),t.rotation.set(.07*u,c+.27*k(a*8),s==="octopus"?0:dt/2,"YXZ")):(t.position.y-=.106,t.rotation.set(.28*u,c+.43*k(a*10),dt/2+.18*u,"YXZ")),t.scale.setScalar((h?.47:.69)*Ht((r-.7)*45,0,1)*Ht((1-r)*34,0,1))}}function Vg(i){let t=V(i),e=V(t),n=V(t),s=pM(t),r=mM(t),a=dM(e),o=gM(n),c=zg(t),l=zg(t),h=xM(t),u=V(t);it(u,J0,0,0,0,1,1,1,6),Bt(u);let d=yM(t);return t.name="Fishing tackle",(f,m,g,x)=>{if(t.visible=!!m?.spot,!t.visible)return;let p=n.visible=m.tool==="net",_=e.visible=m.tool==="rod";s.visible=!_,r.visible=!p;let v=mg(m.tool,x,g);f.angle(v);let[y,b]=rn[m.spot].point,M=f.root.getWorldPosition(bt()),w=Math.atan2(y-M.x,b-M.z),A=bt(k(w),0,X(w)),T=_?A.clone().multiplyScalar(X(v.pitch)).addScaledVector(Dr,k(v.pitch)):Dr,S=f.grip("right",T,_?.026:p?.013:.008),E=f.grip("left",Dr,_?.009:.023);s.position.copy(E),u.position.copy(_?E:S);let R=p?.012:.007;u.scale.set(R,.185,R);let F=E.clone().addScaledVector(Dr,_?-.091:.146),D=_?S.clone().addScaledVector(T,.166):S.clone().addScaledVector(Dr,.09);c(F,D,.056+.105*v.ready,_?.006:.009);let N=_?a(S,w,v):S.clone().addScaledVector(Dr,-.083),U=bt(y,0,b).addScaledVector(A,_?.62:p?.113:.03);U.x+=.055*k(g*1.23),U.z+=.059*X(g),U.y=oc(U.x,U.z,g),h(U,x,p);let Q=_?F.clone():N.clone();Q.addScaledVector(A,.103).y-=p?.084:.154;let B=U.clone();B.y+=p?.178-.145*v.strike:.036-.165*v.bite;let ot=v.flight,et=Q.clone().lerp(B,ot);et.y+=4*ot*(1-ot)*(_?.97:p?.615:.57),et.lerp(Q,v.haul),et.y+=v.pull*(p?.462:.36);let ht=p?o(et,v):null,vt=ht?.bridle??et.clone().addScaledVector(Dr,.14);d(rn[m.spot].catch,x,g,et,w,ht?.depth??0),r.position.copy(et);let Lt=.018+.14*k(ot*dt)+(_?.093:.014)*v.ready;l(N,vt,Lt,p?.013:.006)}}function ad(i,t){let e=V(i);$(e,t,0,0,0,.061,.086,.183,!0),$(e,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])$(e,"#253541",n*.048,.02,.09,.012),$(e,t,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return Bt(e)}function _M(i,t){let e=[];for(let[r,a]of Object.entries(rn)){let[o,c]=a.point,l=V(i,o,0,c);t(r,l,{name:a.name,verb:"Fish",landing:a.landing,examine:Oe[a.catch].name+" water. Watch for the gull."},["fish"]);let h=new De({color:12515565}),u=[0,1].map(()=>{let m=new ge(new Sl(.68,.016,5,48),h);return m.rotation.x=-dt/2,l.add(m),m}),d=new ge(new $r(.72,26),new De({visible:!1}));d.rotation.x=-dt/2,l.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(m=>ad(l,m));e.push((m,g)=>{l.position.y=oc(o,c,m)+.055,h.color.set(g===r?16771236:11725795),u.forEach((x,p)=>{let _=(.46*m+.5*p)%1;x.scale.setScalar(.42+_*.78),x.position.y=.046*(1-_)}),f.forEach((x,p)=>{let _=m*1.9+p*2.08;x.position.set(.42*k(_),.26*Math.max(0,k(_*1.5))-.059,-.39*X(_)),x.rotation.set(-.65*X(_*1.5),dt/2-_,0,"YXZ")})})}let n=V(i);$(n,"#fff4d8",0,0,0,.084,.089,.21,!0),$(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),ft(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Bt(n);let s=[-1,1].map(r=>{let a=V(n);return ft(a,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ft(a,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Bt(a)});return(r,a)=>{let o=Fl(a),[c,l]=rn[o].point;e.forEach(f=>f(r,o));let[h,u]=rn[o].landing,d=Math.hypot(c-h,l-u);n.position.set(c+.88*(c-h)/d+.64*k(r*1.7),1.79+.16*k(r*2.5),l+.88*(l-u)/d+.64*X(r*1.7)),n.rotation.y=dt/2+r*1.7,s.forEach((f,m)=>f.rotation.z=(m?1:-1)*(.3+.56*k(8*r)))}}function vM(i,t,e,n){let a=V(i,-2.94,0,-1.07);it(a,"#87634f",0,.19,0,.395,.38,.47,14);for(let o=0;o<12;o++){let c=o*Pt/12;H(a,o%2?"#b48663":"#c29879",k(c)*.421,.201,X(c)*.421,.207,.254,.073).rotation.y=c}it(a,"#543b32",0,.104,0,.463,.038,.463,12),it(a,"#502e21",0,.383,0,.415,.035);for(let o=0;o<16;o++){let c=Pt*o/16;H(a,["#c87e54","#aa5534","#dc9263"][o%3],k(c)*.443,.409,X(c)*.443,.167,.125,.109).rotation.y=c,$(a,o%2?"#b44220":"#f18d22",k(c)*.246,.411,X(c)*.246,.1,.073,.1)}for(let o=-3;o<=3;o++)H(a,"#3e3030",o*.101,.52,0,.022,.024,.99-Math.abs(o)*.067);for(let o of[-1,1])H(a,"#58433b",0,.506,o*.307,.786,.035,.031);Bt(a),cs(a,0,.017,0,1.7),n.flame(V(a,0,.397,0),.453,.502,2.73,4),t("hearth",a,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),e.push([-2.94,-1.07,.53])}function bM(i,t){let e=V(i,-1.83,0,3.44);it(e,"#b84f31",0,.081,0,.128,.142,.23),it(e,"#ffd487",0,.16,0,.235,.033),it(e,"#77351d",0,.18,0,.198,.01),Bt(e);let n=ad(e,"#70a7b2");n.position.y=.218,n.rotation.y=.88,t("bowl",e,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=V(i,-3.21,0,3.97);for(let a=0;a<3;a++)ft(s,"#7d4a2c",[k(a*2.1)*.213,0,X(a*2.1)*.213],[k(a*2.1)*.149,.427,X(a*2.1)*.149],.037);it(s,"#b7773d",0,.441,0,.274,.074),Bt(s);let r=V(i,-2.62,0,2.917);$(r,"#b76132",0,.17,0,.187,.199,.187,!0),it(r,"#f4bb76",0,.337,0,.111,.049,.136),it(r,"#986034",0,.365,0,.121,.01);for(let a=0;a<6;a++)it(r,"#ffce54",k(4*a)*.053,.381+a*.004,X(4*a)*.071,.033,.011);return Bt(r),a=>{n.visible=["jar","hired"].includes(a.breakfast),s.visible=a.breakfast==="hired",r.visible=a.breakfast==="jar"}}function MM(i){let t=bt(0,1,0);function e(c,l,h){let u=h.clone().sub(l);c.position.copy(l),c.scale.y=u.length(),c.quaternion.setFromUnitVectors(t,u.normalize())}let n=Vg(i),s=V(i);it(s,"#794122",0,.5,0,.014,1),Bt(s);let r=ad(i,"#ee9859"),a=po(i,"chop"),o=V(i);ft(o,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let c=-1;c<=1;c++)$(o,"#d45c3d",0,0,.114*c,.073,.059,.054,!0),it(o,"#f7a163",0,.036,.114*c,.054,.027,.061,9);return Bt(o),(c,l,h,u)=>{if(n(c,l,h,u),s.visible=!!l?.dish,o.visible=l?.dish==="skewer",a.visible=l?.dish==="chop",r.visible=s.visible&&!o.visible&&!a.visible,!s.visible)return;let d=Math.max(0,1-6*Math.min(1-u,u))**2;c.reachForward(.66+.24*d+.032*k(h*4));let f=bt(-2.94,.667+d*.164,-1.07),m=c.sockets.rightHand.getWorldPosition(bt());e(s,m,f);let g=a.visible?a:o.visible?o:r;g.position.copy(f),g.rotation.set(h*2,dt/2,.14)}}function Hg(i,t,e,n,s){let r=_M(i,t),a=MM(i);vM(i,t,n,s);let o=bM(i,t),c=$m(i,t);for(let u of["fruit","fish"])e.get(u).verbs.unshift("trade");e.get("counter").verbs.push("trade");let l=e.get("cat"),h=l.examine;return{fed:!1,sync(u){o(u),c(u),this.fed=["jar","hired"].includes(u.breakfast),l.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,m,g){r(u,d.tick),a(f,m,u,g)}}}var Ki="#efd6ad",In="#cf9852",Q0="#b33421",_i="#ffd071",vi="#713e2c",kr="#256461",[Wa,To]=Yi,Xs=i=>i*i*(3-2*i);function SM(i,t,e){let n=V(i,Wa,0,To);for(let r of[-1.8,1.8]){t.push([r+Wa,To,.59]);for(let[a,o,c,l]of[[.12,.82,.24,In],[.31,.69,.15,Ki],[.48,.56,.2,kr],[2.72,.55,.13,kr],[2.84,.68,.13,Ki],[2.94,.79,.09,In]])H(n,l,r,a,0,o,c,o);it(n,Ki,r,1.6,0,.286,2.17,.238,12);for(let a=0;a<12;a++){let o=a*dt/6;ft(n,"#ffeac6",[r+.267*X(o),.57,.267*k(o)],[r+.226*X(o),2.66,.226*k(o)],.03,.024)}for(let a of[.59,.66,2.56,2.65])it(n,In,r,a,0,a<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let a=r===0,o=(f,m,g)=>{let x=(r+f*.5)*.156,p=1.99+m*(a?.315:.2105);return[p*k(x),1.78+p*X(x),g*(a?.34:.27)]},c=f=>[o(-1,-1,f),o(1,-1,f),o(1,1,f),o(-1,1,f)],l=c(1),h=c(-1),u=[],d=(f,m,g,x)=>u.push(f,m,g,f,g,x);d(...l),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!a&&(f===1&&r<6||f===3&&r>-6))continue;let m=(f+1)%4;d(l[m],l[f],h[f],h[m])}Qt(n,a?In:r%2?"#e5be91":Ki,u)}H(n,vi,0,3.04,0,4,.116,.27),H(n,kr,0,3.14,0,4.12,.098,.33),H(n,_i,0,3.16,.17,4.1,.025,.022),$(n,kr,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let a=0;a<3;a++)$(n,_i,r*(.19+a*.069),3.77+a*.063,.39,.129,.037,.026).rotation.z=r*.38;H(n,_i,0,3.78,.417,.145,.145,.026).rotation.z=dt/4;for(let r=-5;r<=5;r++){if(!r)continue;let a=r*.156;H(n,In,1.996*k(a),1.78+1.996*X(a),.275,.061,.061,.024).rotation.z=dt/4-a}Bt(n);let s=[];for(let r=0;r<4;r++){let a=(r-1.5)*.685,o=V(n,a,3.04,.09);it(o,vi,0,-.163,0,.019,.33),$(o,_i,0,-.28,0,.066),tn(o,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])it(o,_i,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);it(o,vi,0,-.665,0,.182,.02),$(o,In,0,-.703,0,.056),Bt(o);let c=V(o);it(c,Q0,0,-.871,0,.018,.335),it(c,Q0,0,-1.05,0,.057,.142,.028),$(c,_i,0,-.97,0,.049),Bt(c);let l=V(n,a,2.52,.09);for(let h of[-.03,.033])it(l,kr,0,h,0,.17,.066);H(l,_i,0,0,.175,.076,.076,.02).rotation.z=dt/4,Bt(l),s.push({pendulum:o,wrap:l,cord:c})}return e("arch",n,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:Ns(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new ei().setFromObject(n)}),s}function wM(i,t,e,n){let s=V(i,Wa-.32,0,To-2.42);t.push([...Ns(-.32,-2.42),.87,.6]);for(let[r,a,o,c]of[[.1,1.5,.2,In],[.58,1.19,.78,kr],[1,1.38,.11,In],[1.1,1.48,.12,Ki]])H(s,c,0,r,0,a,o,.61);H(s,_i,0,.58,.32,.26,.26,.02).rotation.z=dt/4,it(s,Ki,0,1.35,0,.21,.375,.26),$(s,Ki,0,1.64,0,.221,.261,.209,!0),$(s,In,0,1.815,0,.36,.095,.28,!0),$(s,_i,0,1.91,0,.19,.12,.18),$(s,In,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){$(s,Ki,.203*r,1.622,0,.041,.066,.045);for(let a=0;a<3;a++)$(s,_i,r*(.29+a*.044),1.92+.064*a,0,.038,.133,.058).rotation.z=-r*.76;$(s,In,r*.077,1.694,.194,.07,.015,.015);for(let a=0;a<4;a++)$(s,"#d2a371",r*(.04+a*.05),1.762-a*a*.014,.164-a*.021,.051,.064,.061);for(let a=0;a<4;a++)H(s,In,r*(.265+a*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)it(s,_i,.33*X(r*1.83),1.165,.14+.086*k(r),.044,.014);for(let r of[-1,1])$(s,Ki,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,$(s,vi,r*.077,1.65,.19,.024,.018,.016),$(s,Q0,r*.52,1.22,.09,.163,.086,.147);Bt(s);for(let r of[-1,1])n.flame(V(s,r*.52,1.29,.09),.226,.155,1.14,2.92,!0);e("hermes",s,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:Ns(-1.49,-1.92)})}function TM(i,t,e){let n=V(i,Zi[0],0,Zi[1],dt);t.push([...Zi,1.63,.54]),H(n,vi,0,.51,0,2.62,1,.52);for(let r=-6;r<=6;r++)H(n,r%2?"#9f5935":"#b16a37",r*.2,.51,.26,.185,.97,.046);H(n,In,0,1.04,0,2.82,.099,.644);for(let r of[-1.24,1.24]){it(n,vi,r,1.22,0,.061,2.44),H(n,vi,r,2.578,-.294,.085,.092,1.81).rotation.x=.254,ft(n,vi,[r,1.94,0],[r,2.72,-.96],.042),ft(n,vi,[r,1.99,0],[r*.69,2.39,0],.038),$(n,_i,r,2.365,.056,.039);for(let a of[.16,.84,2.27])it(n,In,r,a,0,.081,.08)}H(n,vi,0,2.402,0,2.89,.102,.1);for(let r of[-1.14,.53])H(n,vi,0,2.57-(r+.294)*.26,r,2.96,.066,.074);let s=V(n);for(let r=-6;r<=6;r++){let a=r%2?kr:Ki;H(n,a,r*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254;let o=(c,l)=>[(r+c/6-.5)*.234,2.479-l*(.257+.087*k(c*dt/6)),.62+.022*l];for(let c=0;c<6;c++)for(let[l,h,u]of[[0,.91,a],[.91,.958,In],[.958,1,a]]){let d=o(c,l),f=o(c+1,l),m=o(c,h),g=o(c+1,h);Qt(s,u,[d,f,m,m,f,g])}}ls(s,2.479,1.2);for(let r of[-.978,-.636,.574,.958]){let a=V(n,r,1.1,.04);tn(a,r<0?Q0:kr,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),it(a,_i,0,.31,0,.076,.032),it(a,Ki,0,.165,0,.136,.027),it(a,"#592324",0,.327,0,.057,.01);for(let o of[-1,1])ft(a,In,[o*.069,.298,0],[o*.135,.178,0],.016)}for(let r=0;r<14;r++)$(n,r%2?"#683858":"#953752",-.284+.113*X(r*4),1.141+.057*k(r),.098+.095*k(r*3),.055);Bt(n),e("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:ji(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function Gg(i,t,e,n,s){let r=SM(i,t,e);wM(i,t,e,s),TM(i,t,e);let a=Ws(i,{expression:4,build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});a.root.scale.setScalar(.61),a.sockets.head.scale.setScalar(1.29),a.root.position.set(Wa+3.01,0,To+1.78),a.root.rotation.y=-1.54;let o=V(i,Wa+2.51,.85,To+1.77);it(o,In,0,0,0,.113,.161,.25);for(let g=0;g<12;g++)$(o,"#90334d",.148*X(g*2),.099+g*.005,.15*k(g*2),.073);Bt(o);let c=V(o);for(let g of[-.107,.107])for(let x of[-1,1])ft(c,vi,[g,-.85,x*.17],[g,-.055,-x*.119],.031);it(c,vi,0,-.036,0,.226,.063),Bt(c);let l=V(o);for(let g of[-.036,.047])$(l,"#743557",g,0,0,.055,.069,.055,!0);Bt(l);let h=g=>n.get(g);function u(g,x,p,_){let v=h(g);v.x=x,v.z=p,v.yaw=_,v.point=[x,p],v.root.position.set(x,0,p),v.root.rotation.y=_}function d(g,x=!1){for(let b of[h("Nikos"),h("Ione"),a])b.face.reset();let p=["sale","signed"].includes(g.stage),_=g.stage==="lease",v=Sn[g.stage];h("arch").verb=["ready","bells"].includes(g.stage)?"Tend":"Check",h("Bion").role=v?.role??"Quay porter",h("Bion").landing=p?ji(-.77,-.94):null,h("Damaris").landing=v?null:ji(.08,-.92),u("Damaris",...v?[-2.43,-3.99,-1.27]:[...ji(.04,.81),dt]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...p?[...ji(-.75,.75),dt]:v?[-3.68,-3.94,1.25]:g.stage!=="offer"&&x?[...Ns(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",..._?[...ji(1.28,-.95),-2]:v?[-5.013,-4.719,.9]:["public","figs"].includes(g.stage)?[...Ns(-.21,1.18),1.2]:[...Ns(-.15,-1.39),dt]);let y=["public","figs"].includes(g.stage);u("Ione",...y?[...Ns(2.17,1.78),1.57]:[15.46,7.11,-2.479]),o.visible=a.root.visible=y,h("counter").examine=p?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=v?"Former landlady":"Landlady",h("counter").verb=_?"Witness lease at":p?"Visit":"Inspect",h("counter").landing=p?ji(-.77,-.94):ji(.08,-.92)}function f(g,x,p=!0){let _=h("Nikos"),v=_.root.position;_.directed=!0,h("Doros").root.visible=!1;let y=Ht((g-1.15)/2.44,0,1),b=Ht((g-.28)/.83,0,1),M=To-1.39+2.57*Xs(y);_.root.rotation.y=dt*(1-Xs(b))+1.2*Xs(Ht((g-3.49)/.83,0,1)),_.animate(g,x,Math.abs(M-v.z)),v.z=M,_.point[1]=M,_.coverEars(Xs(Ht(g/.8,0,1))*(1-Xs(Ht((g-3.5)/.62,0,1))));let w=h("Ione");if(w.root.visible=o.visible=a.root.visible=!0,w.root.position.set(Wa+2.17,0,To+1.78),w.point=Ns(2.17,1.78),w.root.rotation.y=1.57,a.animate(g,x,0),p){let S=(E,R)=>Xs(Ht((g-E)/.28,0,1))*Xs(Ht((R-g)/.32,0,1));_.face.react("wary",S(.08,4.48)),a.face.react("down",S(1.35,3.86)),w.face.react("startled",S(2.4,4.48))}let A=Xs(Ht((g-1.6)/.85,0,1)),T=Xs(Ht((g-3.1)/1.15,0,1));a.reachForward(1-A*.74+T*.42),w.reachForward(.15+T*.72),l.position.set(.26*(1-A)+.09*T,.17+.094*T-.154*(1-A),.072),w.sockets.head.rotation.x=.25,a.sockets.head.rotation.x=-.19}function m(g,x,p){r.forEach(({pendulum:_,wrap:v,cord:y},b)=>{let M=!!(p&1<<b);v.visible=!M,_.rotation.z=M?.19*k(g*4.7+b*2):0,y.visible=M})}return{arrange:d,procession:f,animate:m,bells:r}}var ld={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},cd={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var Ao="#ebc899",AM="#b73d29",$0="#ca603b",qs="#fff0c6",Ys="#70402b",Zs="#bd7b44",K0="#975731",Xg="#45281f",fd="#2e3b40",Xa="#e4a039";var Bn=ke(16);function Ur(i){return i[Math.floor(Bn()*i.length)]}function hd(i,t,e,n,s){let r=V(i,t,e,n,Bn()*Pt);r.scale.setScalar(s),tn(r,Ur([$0,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[a,o,c]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])it(r,fd,0,a,0,o,c,o,13);for(let a=0;a<13;a++){let o=V(r,0,1.4,0,a*Pt/13);H(o,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=dt/4}it(r,Xg,0,2.391,0,.48,.01);for(let a of[-1,1])Te(r,$0,[[.46*a,2.2,0],[.89*a,2.19,0],[1.08*a,1.99,0],[.938*a,1.63,0]],.095)}function ud(i,t,e,n,s=.86){let r=V(i,t,e,n,(Bn()-.5)*.32);H(r,Ys,0,s/2,0,s,s,s);for(let a=0;a<5;a++)H(r,Zs,(a-2)*s/5,s,0,s*.19,.026,s);for(let a=0;a<4;a++){let o=V(r,0,s/2,0,a*dt/2);for(let c=0;c<5;c++)H(o,c%2?K0:"#a56a37",(c-2)*s/5,0,.505*s,s*.19,s,.023);for(let c of[-1,1])H(o,Zs,c*.448*s,0,.528*s,.084*s,s,.05),H(o,Zs,0,.448*s*c,.53*s,.84*s,.104*s,.05);for(let c of[-1,1])for(let l of[-1,1])$(o,"#533a29",c*.448*s,l*.399*s,.528*s+.026,.025);H(o,Zs,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function Wg(i,t){H(i,Ys,0,.418,0,2.92,.78,1.36);for(let e=0;e<17;e++)H(i,e%2?Zs:"#b16b39",1.36-.17*e,.43,.687,.158,.78,.036);for(let e of[-1,1])H(i,Zs,0,.885,.667*e,3.01,.156,.056);Z1(i,t?"#cc8235":AM);for(let e of[-1,1]){H(i,Ys,1.29*e,.436,.733,.108,.83,.083);for(let n of[.156,.725])$(i,Xa,1.29*e,n,.789,.027)}for(let e=-1;e<=1;e++){let n=V(i,e*.918,.875,0);n.rotation.x=.24,H(n,Ys,0,0,0,.895,.092,1.272);for(let s of[-1,1])H(n,Zs,s*.427,.023,0,.061,.19,1.29);if(t){let s=[["#b2bc50","#869b30","#a4b232"],["#d95527","#ee9633","#de7626"],["#733864","#943d67","#562e55"]][e+1];for(let r=0;r<39;r++){let a=r>=24,o=a?(r-24)%3:r%4,c=Math.floor(a?(r-24)/3:r/4),l=Ur(s),h=(o-(a?1:1.5))*.193+(Bn()-.5)*.012,u=Bn()*Pt,d=(c-(a?2:2.5))*.19+(Bn()-.5)*.012,f=V(n,h,a?.272:.136,d,u);if(f.rotation.z=.18*k(u*4),$(f,l,0,0,0,.097,.094,.096,!0),!!a&&(ft(f,Ys,[0,.078,0],[.009,.119,.003],.008,.006,5),r%3!==1)){let m=[.004,.103,0],g=[.098,.138,.012];Qt(f,"#536729",[m,[.047,.13,-.022],g,g,[.053,.106,.028],m])}}}else for(let s=0;s<4;s++){let r=po(n,e===0?"mullet":"fish");r.position.set(0,.046,.392-.271*s),r.rotation.y=dt+.14*(Bn()-.5),r.scale.set(1.14,1,.91)}}}function EM(i,t,e,n,s,r){Y1(i,t,e,n,s,r);let a=["#a84930","#486c6a","#bd7841","#994c37"][s%4];H(i,Ur(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,e/2,0,t,e,n),H(i,a,0,.57,0,t+.048,1.14,n+.047);for(let l of[.17,1.11,1.24,e-.1])H(i,l===.17?Ao:l===1.24?a:qs,0,l,0,t+.145,l===.17?.34:.089,n+.145);for(let l of[-1,1])for(let h=0;h<Math.floor(e/.482);h++)H(i,h%2?qs:Ao,l*(t/2-.154),.24+h*.482,n*.5,.39,.468,.23);let o=-Math.min(t*.195,t/2-1.36),c=V(i,o,0,n/2);H(c,Xg,0,1.5,.026,1.95,2.95,.089);for(let l=-4;l<=4;l++)H(c,l%2?K0:"#91502e",l*.202,1.59,.093,.192,2.71,.055);for(let l of[-1,1]){H(c,qs,l*.999,1.62,.147,.254,2.94,.33),H(c,Ys,0,1.64+.822*l,.133,1.78,.123,.055);for(let h of[-1,1]){let u=V(c,l*.759,1.64+h*.822,.167);H(u,"#473a30",0,0,0,.314,.149,.023);for(let d of[-1,1])$(u,"#c69b5c",d*.091,0,.012,.028)}H(c,"#64402a",l*.197,1.533,.145,.136,.231,.053),$(c,Xa,l*.197,1.552,.162,.082)}H(c,qs,0,3.06,.142,2.429,.32,.42);for(let l=0;l<3;l++)H(c,l%2?Ao:qs,0,.085+.17*l,.517-l*.166,3.19-l*.22,.17,1.141-.33*l);if(s===0){ft(c,Ys,[1.18,2.84,.09],[1.18,2.84,1.15],.049),Te(c,Xa,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let l of[-1,1]){let h=.722+.38*l;for(let u of[-1,1])ft(c,Xa,[1.18,2.13,h],[1.18,1.772,h+u*.138],.014);it(c,Xa,1.18,1.761,h,.105,.05,.176)}}for(let l of[-1,1]){let h=n*.22;Qt(i,Ao,[[t/2*l,e,-n/2],[t/2*l,e,n/2],[t/2*l,e+h,0]]);let u=Math.atan2(h,n/2),d=n*.59,f=V(i,0,e+h-d*.5*k(u),d*.5*X(u)*l);f.rotation.x=u*l,H(f,"#923f29",0,0,.014*l,t+.53,.166,d-.056);let m=Math.floor((t+.53)/.348);for(let g=0;g<=m;g++)it(f,Ur([$0,"#db7444","#ce5833"]),-t/2-.26+g*(t+.52)/m,.08,0,.131,d,.134,7).rotation.x=dt/2;for(let g=0;g<m;g++){let x=(g+.5)*(t+.52)/m-t/2-.26;for(let p=-2;p<=2;p++)H(f,Ur(["#c45835","#b64c2d","#c5623d"]),x,.094,d*.195*p,.245,.038,.193*d)}for(let g=1;g<6;g++)H(f,"#b44e30",0,.093,n*.102*(g-3),t+.61,.073,.048)}it(i,$0,0,e+n*.22+.132,0,.163,t+.91,.163,10).rotation.z=dt/2}function CM(i){for(let[t,e,n,s]of[[.13,1.592,.26,Ao],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,qs],[.75,1.319,.029,"#409c99"],[.943,.324,.51,Ao],[1.34,.266,.38,qs],[1.55,.714,.111,Ao],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,qs]])it(i,s,0,t,0,e,n,e,22);for(let t=0;t<22;t++){let e=V(i,0,0,0,t*Pt/22);H(e,t%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),H(e,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=dt/4,$(e,"#db9e5c",0,.458,1.432,.072,.072,.027);let n=.48+Bn()*.72;it(e,"#ffe094",0,.769,n,.039,.009,.039,7)}}function qg(i){let t=V(i),e=V(i),n=[],s=[],r=qm(i),a=sg(i,r.night),o=Na(i,-9.85,-1.5,-dt/2),c=og(o),h=[Na(i,-10.7,-7.56,-.43,1.58,!0),Na(i,-21,-10,1.48,1.31,!0),Na(i,-18,20,1.97,1.8,!0),Na(i,-35,1,.5,1.45,!0)],u=(q,j,z,O)=>cs(i,q,.013,j,z,O),d=new Map;function f(q,j,z,O,rt={}){let pt=[j.position.x,j.position.z],ut={id:q,root:j,point:pt,verbs:O,...z,...rt};return d.set(q,ut),j.userData.targetId=q,ut}f("boat",o,cd.boat,["board"],{landing:xo});function m(q,j,z={}){let O=cd[q],rt=O.verb?q:q+"-"+d.size;return f(rt,j,O,O.verb?["inspect"]:[],{kind:q,...z})}function g(q,j,z,O,rt,pt,ut){let Ut=V(i,j,0,z,O);rt(Ut),Bt(Ut);let tt=q==="house"?new ei().setFromObject(Ut):void 0;return m(q,Ut,{w:pt,d:ut,yaw:O,bounds:tt}),pt&&(n.push([j,z,pt,ut]),u(j,z,pt*3,(ut||pt)*3)),Ut}let{west:x,east:p,north:_,south:v}=Ze,y=Bg(i);Og(i,n,{crate:ud,pot:hd,lights:r}),hc(y.material),H(t,"#ac8863",(x+p)/2,-.816,(_+v)/2,p-x,1.582,v-_);for(let q=_;q<v;q++){H(t,qs,-5.474,-.145,q+.5,.372,.318,.98);for(let j=0;j<3;j++)H(t,j?"#977757":"#c59969",-5.493,-.526-j*.48,q+.494,.272,.461,.973)}for(let q=0;q<13;q++)H(t,Ur([K0,Zs,"#aa6d3b"]),-5.671-q*.348,-.091,-3.6,.331,.182,2.26);for(let q=1;q<13;q++)for(let j of[-1,1]){let z=-5.671-q*.348;it(t,"#504138",z,.001,-3.6+j*.817,.025,.011,.025,6),H(t,"#905931",z+.09,.002,-3.6+j*.46,.011,.005,.26+Bn()*.63)}Gs(t,-6.94,.022,-4.32,.217);for(let q of[-6.25,-8.234,-9.862])for(let j of[-4.72,-2.48])it(t,Ys,q,-.619,j,.153,2.24),it(t,"#b98550",q,.506,j,.133,.015,.133,10),it(t,K0,q,.523,j,.065,.019,.065,8),j1(V(t,q,.208,j,q+j)),n.push([q,j,.335]);m("mosaic",Pg(i,2.189,1.484));for(let[q,[j,z,O,rt,pt,ut]]of Wm.entries()){let Ut=Math.abs(ut)===1,tt=g("house",j,z,ut*dt/2,_t=>EM(_t,O,rt,pt,q,r),(Ut?pt:O)/2+.25,(Ut?O:pt)/2+.25);if(q!==0&&q!==8){let _t=tt.localToWorld(bt(-Math.min(O*.195,O/2-1.36)+1.038,2.51,pt/2+.31));r.lantern(_t.x,_t.y,_t.z,tt.rotation.y)}q%4===0&&Ig(tt,O*.201,2.34,pt/2+.019,O*.415);let L=tt.localToWorld(bt(-Math.min(O*.195,O/2-1.36),0,pt/2+.53));n.push([L.x,L.z,Ut?.82:1.84,Ut?1.84:.82])}g("fish",-3.978,1.411,1.22,q=>Wg(q,!1),1.364,1.956),g("fruit",...Gm,-2.98,q=>Wg(q,!0),1.96,1.26);for(let[q,j,z]of T0)g("tree",q,j,0,O=>{od(O,.69),G0(V(O,0,.143,0),0,0,z,Math.min(.65,.54/z))},.99);for(let[q,j]of A0)g("cypress",q,j,0,z=>{od(z,.445),W0(V(z,0,.14,0),4.2+Bn()*1.9)},.714);for(let q of[4.65,7.98])g("column",q,-4.73,0,j=>Rr(j,0,0),.7);for(let q of[4.65,7.98])r.lantern(q,2.32,-4.464);it(t,Ys,-6.25,1.49,-4.72,.095,2.04,.089),it(t,Zs,-6.25,2.52,-4.72,.13,.08),r.lantern(-6.25,2.02,-4.72,dt);for(let q of[-4.39,-8.73])for(let j of[-1,1])g("banner",S0[0]+j*2.53,q,0,z=>Q1(z,-j),.449);g("temple",S0[0],-19.36,0,K1,4,.68);for(let[q,j,z,O]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])g(O?"flowers":"pot",q,j,0,rt=>{hd(rt,0,0,0,z),O&&V0(rt,0,z*2.31,0,z*2.91)},z+.19);for(let[q,j,z]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])g("crate",q,j,0,O=>{for(let rt=0;rt<z;rt++)ud(O,0,rt*.876,0);z===1&&q<0&&j<-2&&Gs(V(O,0,0,0,q+j),0,.893,0,.215)},.714,.714);for(let[q,j]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])g("barrel",q,j,0,z=>Cr(z,0,0),.66);let[b,M]=S0,w=V(i,b,0,M);CM(w),n.push([b,M,1.799]),u(b,M,5.15);for(let[q,j]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])it(w,"#bb8043",0,q,0,j,.044,j,24);let A=[],T=V(w,0,1.688,0,-.831),S="#347c74",E="#65aca0";Te(T,S,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),$(T,S,-.069,.447,.279,.153,.147,.181,!0),ft(T,E,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let q of[-1,1])$(T,Xa,q*.123-.059,.454,.342,.018),Qt(T,S,[[q*.096-.059,.491,.2],[q*.351,.321,-.048],[q*.101,.428,.015]]);Qt(T,S,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let q=0;q<8;q++){let j=V(w,0,0,0,Pt*q/8);Te(j,"#9be8e4",Array.from({length:9},(z,O)=>[0,1.632-.873*(O/8)**2,.631+.487*O/8]),.027,.014);for(let z=0;z<3;z++){let O=q*Pt/8+z*.07,rt=bn(i,new fr(.045,0),new De({color:"#d4ffef"}),b+k(O)*1.118,.768,M+X(O)*1.118);A.push(rt)}}Bt(w),m("fountain",w);for(let q=0;q<29;q++){let j=-76+q*5.6;$(e,Ur(["#878962","#96866e","#728068"]),-42-Bn()*8,-2,j,7+Bn()*7,4+Bn()*9,8,!0)}for(let[q,j]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){$(e,"#b0976f",q,-1.6,j,7.39,3.26,6,!0);for(let z=0;z<9;z++)$(e,Ur(["#65723e","#4a5b3b","#576631"]),q+Bn()*6-3,1.1,j+Bn()*5-2.5,.41,2+Bn()*2,.453,!0)}Bt(e),Bt(t),hc(t.children[0].material);function R(q,j,z,O,rt){let pt=Ws(i,{outfit:1,...rt});pt.root.position.set(q,Nn(q,j),j),pt.root.rotation.y=z;let ut=f(O,pt.root,ld[O],["talk"],{...pt,name:O,x:q,z:j,yaw:z});return s.push(ut),!cc[O]&&!["Nikos","Bion","Ione","Damaris"].includes(O)&&n.push([q,j,.414]),ut}R(-2.363,1.7,1.419,"Thaleia",{expression:3,form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),R(4.11,-2.38,-1.94,"Doros",{expression:4,build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),R(-5.013,-4.719,.9,"Nikos",{expression:5,skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),R(6.3,-4.28,-.277,"Lysias",{expression:1,build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),R(15.46,7.11,-2.479,"Ione",{expression:2,form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),R(16.427,-1.19,-1.64,"Myrto",{expression:0,form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),R(-.834,-3.6,1.55,"Bion",{expression:0,beard:2,hair:2,build:0,cloth:2}),R(1.82,8.97,1.55,"Kore",{expression:4,style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),R(...ji(.04,.81),dt,"Damaris",{expression:3,form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let F=Gg(i,n,f,d,r),D=V(i,-2.4,0,3.326,.383);$(D,"#c06427",0,.196,0,.114,.115,.262,!0);for(let q of[-1,1])for(let j of[-1,1])ft(D,"#e99550",[.066*q,.174,.147*j],[.072*q,.012,.158*j],.046,.031);Te(D,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Bt(D);let N=V(D,0,.305,.177);$(N,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let q of[-1,1]){it(N,q>0?"#c66527":"#468098",q*.071,.126,0,.053,.119,.003,5),$(N,"#f7c284",q*.029,-.008,.118,.042,.037,.031,!0),$(N,"#ffe986",q*.049,.039,.111,.022,.024,.012,!0),$(N,fd,q*.049,.039,.121,.009,.023,.005,!0);for(let j of[-1,1])ft(N,"#ebddae",[q*.034,-.015,.143],[q*.152,j*.021,.175],.002)}$(N,"#723b33",0,.007,.15,.017,.012,.009),Bt(N);let U=V(N);$(U,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),$(U,fd,-.107,-.039,.167,.009);for(let q of[-1,1])$(U,"#50808c",.197,-.052+.025*q,.132,.048,.027,.013).rotation.z=q*.65;Bt(U),s.push(f("cat",D,ld.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let Q=Hg(i,f,d,n,r),B=Fg(i,n,f,{pot:hd,crate:ud,lights:r}),ot=Tg(i,r.night),et=Dg(i,B.shade,r.night);et.ground.push(y);let ht={Phaon:{expression:4,form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{expression:2,form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{expression:3,build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{expression:5,build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{expression:2,form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{expression:1,build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{expression:4,form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[q,j]of Object.entries(ht)){let[z,O,,rt]=cc[q].stops[0];R(z,O,rt,q,j)}let vt=i1(n);for(let q of s)cc[q.id]&&(q.step=Eg(vt,cc[q.id]));let Lt=d.get("cat");return Lt.z=3.326,Lt.animate=q=>{let j=Q.fed;U.visible=!j,N.rotation.x=j?.46+.14*k(q*5):.07*X(q*2)},{sites:Q,lights:r,ground:et.ground,landmarks:B.landmarks,boat:o,talk:s,targets:d,ritual:F,nav:vt,animate(q,j,z,O,rt,pt){et.update(q,pt),B.update(q),ot(q,pt),c(q,j,O);for(let ut of[o,...h])rg(ut,q);a(q,o,z,pt);for(let[ut,Ut]of A.entries())Ut.position.y=.743+.134*Math.abs(k(q*4.48+ut));for(let ut of s){if(ut.directed)continue;let Ut=ut.root.position,tt=ut.id===rt,L=Math.hypot(pt.x-Ut.x,pt.z-Ut.z),_t=ut===Lt&&Q.fed?1.376:ut.yaw,gt=0;ut.step&&([gt,_t]=ut.step(ut,j,pt,tt),Ut.set(ut.point[0],Nn(...ut.point),ut.point[1])),tt&&L<2.7&&(_t=Math.atan2(pt.x-Ut.x,pt.z-Ut.z));let mt=Fn(ut.root.rotation.y,_t);if(ut.step){let Rt=Math.max(-4.12,Math.min(4.12,mt*7));ut.root.rotation.y+=Math.sign(mt)*Math.min(Math.abs(mt),Math.abs(Rt)*j);let re=Fn(_t,Math.atan2(pt.x-Ut.x,pt.z-Ut.z)),K=!tt&&L<3.2&&Math.abs(re)<1.32?.56*re:0,nt=ut.motion;nt.look=(nt.look||0)+(Math.max(-.72,Math.min(.72,mt*.72+K))-(nt.look||0))*(1-Math.exp(-9*j)),nt.turn=(nt.turn||0)+(Rt/4.12-(nt.turn||0))*(1-Math.exp(-7*j)),nt.manner=k(ut.x*4.76+ut.z*.59)}else ut.root.rotation.y+=mt*(1-Math.exp(-10*j));L>40&&!tt||(ut.animate?.(q+ut.z,j,gt,!1,ut.greet>q),ut.id==="Nikos"&&ut.point[1]<-14&&!tt&&(ut.reachForward(.85),ut.sockets.head.rotation.x=.21+.044*k(q*2)))}}}}var ne=i=>document.getElementById(i),dd=ne("game"),Eo;try{Eo=new ga({canvas:dd,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw ne("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}Eo.shadowMap.enabled=!0;Eo.shadowMap.type=_h;var zn=new Es,zr=new pn(36,1,.24,69);zn.background=new Vt("#cce5eb");zn.fog=new ml("#d6e3db",16,64);var tu=new Cs("#e0ebff","#e6c0b5",1.425);zn.add(tu);var ts=new Vi("#ffe5ba",2.827),vd=bt(-10,16,6).normalize(),Jg=bt(0,1,0).cross(vd).normalize(),RM=vd.clone().cross(Jg);function IM(i){let t=34/pd,e=ts.target.position.copy(i);for(let n of[Jg,RM]){let s=e.dot(n);e.addScaledVector(n,Math.round(s/t)*t-s)}ts.position.copy(e).addScaledVector(vd,31)}zn.add(ts.target);ts.castShadow=!0;Object.assign(ts.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var pd=innerWidth<720?1024:2048;ts.shadow.mapSize.set(pd,pd);ts.shadow.normalBias=.023;ts.shadow.bias=-24e-5;zn.add(ts);var yc=wg(),Qn=qg(zn),{boat:Js,nav:PM}=Qn,eu=ne("night");function LM(i){Qn.lights.setNight(i),eu.setAttribute("aria-pressed",String(i)),eu.title=i?"Switch to day":"Switch to night"}eu.onclick=()=>LM(eu.getAttribute("aria-pressed")!=="true");var DM=new Vt("#ffe6c2"),kM=new Vt("#9bbcff"),UM=new Vt("#e0ebff"),NM=new Vt("#849ddd"),FM=new Vt("#e6c0b5"),OM=new Vt("#70648f"),BM=new Vt("#d6e3db"),zM=new Vt("#202f50");function VM(){let i=Qn.lights.night.value;tu.color.copy(UM).lerp(NM,i),tu.groundColor.copy(FM).lerp(OM,i),tu.intensity=1.404-.791*i,ts.color.copy(DM).lerp(kM,i),ts.intensity=2.78-2.094*i,zn.fog.color.copy(BM).lerp(zM,i),zn.background.copy(zn.fog.color),zn.fog.far=64-16*i}var Ks=R1({getItem:i=>localStorage.getItem(i),setItem:(i,t)=>localStorage.setItem(i,t)}),Ya={...Tr};try{let i=Ks.look;for(let[t,e]of Object.entries({...mi,...wr}))Number.isInteger(i?.[t])&&e[i[t]]&&(Ya[t]=i[t])}catch{}var He=V(zn,0,0,.29),ps=Ws(He,Ya);He.rotation.y=-.05;var xn=0,js=[],xc=!1,Xe=!1,tr=!1,Li=!1,Nr=0,md=null,Fr=He.rotation.y,su=.095,gd=0,Co=!1,qa=!1,xd=0,Ro=1,wn=o1(PM,Qn.targets),Qs=g1(zn,Qn,Ks,wn),Or=pg(zr,Qn),Qg=lg(ne("map"),Qn),HM=ag(Qn,He,zr),$s=V(zn),$g=new De({color:"#fff2a0",side:Ce}),GM=new De({color:"#9b5124",side:Ce});function yd(i,t,e,n,s,r){let a=new ge(new zi(i,t,32,1,e,n),s);a.rotation.x=-dt/2,a.position.y=r,$s.add(a)}yd(.07,.107,0,dt*2,$g,.003);for(let i=0;i<4;i++){let t=i*dt/2;yd(.255,.34,t+.09,dt/2-.18,GM,0),yd(.276,.321,t+.11,dt/2-.22,$g,.004)}$s.visible=!1;var Kg=0;function t2(i){$s.visible=!!i,Kg=xn,i&&$s.position.set(i[0],Xe?_o+.133:Nn(...i)+.036,i[1])}function e2(){Eo.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),Eo.setSize(innerWidth,innerHeight,!1),zr.aspect=innerWidth/innerHeight,zr.updateProjectionMatrix()}e2();addEventListener("resize",e2);function ru(){if(Li){Za=!1,Ro=1,su=-.435;return}Or.reset()}ne("north").onclick=ru;ne("pace").onclick=()=>{xc=!xc,wn.send({type:"pace",running:xc}),ne("pace").setAttribute("aria-pressed",xc),ne("pace").title=xc?"Walk":"Run",ne("pace").setAttribute("aria-label",ne("pace").title)};var n2=x1(ne("chat"),Ks.recent,()=>oi.leave()),{say:Vn}=n2;function i2(i,t=null){js=i,md=t,t2(js.at(-1))}var Io=[-9.85,-1.5],Jn;function s2(i){let t=He.getWorldPosition(bt());zn.attach(He),Jn={toSea:i,start:t,elapsed:0},Fr=i?-.31:dt-.31,ne("sail").disabled=ne("edit").disabled=!0,an.refresh()}function WM(i){let{toSea:t,start:e}=Jn;Jn.elapsed+=i;let n=Ht(Jn.elapsed/.53,0,1),s=t?Js.localToWorld(bt(0,.235,0)):bt(xo[0],0,xo[1]);He.position.copy(e).lerp(s,n),He.position.y+=k(n*dt)*.43,He.rotation.y+=Fn(He.rotation.y,Fr)*(1-Math.exp(-16*i)),ps.animate(xn,i,i*1.16),n>=1&&(Jn=null,ne("sail").disabled=ne("edit").disabled=!1,XM(t))}function XM(i){Xe=i,tr=!1,Nr=0,ne("sail").title=Xe?"Return to dock":"Board skiff",ne("pace").hidden=ne("edit").hidden=Xe,an.refresh(),ne("sail").setAttribute("aria-label",ne("sail").title),Xe?(Js.add(He),He.position.set(0,.235,0),He.rotation.set(0,0,0),Fr=-dt/2,ru()):(zn.add(He),He.position.set(xo[0],0,xo[1]),Fr=dt/2,He.rotation.set(0,Fr,0),Js.rotation.y=-dt/2,Js.position.x=Io[0],Js.position.z=Io[1],wn.send({type:"stop"}),Vn("Back on the pier."))}function qM(){tr||Jn||(Xe?(tr=!0,i2([[Io[0],-.03],Io],()=>s2(!1)),Vn("Heading back to the pier\u2026")):vc({type:"act",id:"boat",verb:"board"}))}ne("sail").onclick=()=>Br({verb:"board"});var fs=ne("menu"),ds=ne("tag"),r2=ne("conversation");function Lo(){fs.hidden=ds.hidden=!0}document.addEventListener("pointerdown",i=>{fs.contains(i.target)||Lo()});var oi=dg({account:Ks,world:Qn,view:Or,anchor:He,camera:zr,choose:Br,say:Vn,player:()=>ps,clock:()=>xn,release(){wn.send({type:"release"}),an.refresh(),n2.bottom()},closeJournal:()=>an.collapse(),clear(){an.close(),Lo()}}),bd=oi.leave,an=q1({fight:Qs.fight,account:Ks,world:Qn,player:()=>ps,travel:wn,choose:Br,say:Vn,away:()=>!!(Xe||Jn||tr),journal:oi.showJournal,menu:a2,tip(i,t,e){if(!i||!fs.hidden){ds.hidden=!0;return}_d=null,ds.textContent=i,ds.hidden=!1,Md(ds,t+12,e>64?e-ds.offsetHeight-10:e+18)},clear:Lo});function vc(i){if(i.verb==="attack"&&Qs.fight.attacking&&Qs.fight.active.id===i.id)return;Qs.fight.interrupt(),wn.send(i)||(wn.send({type:"stop"}),Vn("There\u2019s no clear way to get close enough.")),t2(wn.view.route?.steps.at(-1)?.b)}function YM(i){let t=Qn.targets.get(i.id);switch(i.verb){case"attack":Qs.fight.engage(i.id,wn.snapshot.point)||(wn.send({type:"release"}),Vn("It slipped away."));break;case"board":s2(!0);break;case"trade":case"fish":case"cook":case"pickup":an.arrive(i),wn.send({type:"release"});break;case"feed":oi.bowl();break;case"talk":oi.speak(t);break;case"pet":t.pets=(t.pets??0)+1,Vn(t.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),wn.send({type:"release"});break;case"inspect":if(t.id==="arch"&&oi.atArch()||t.id==="counter"&&oi.atCounter())break;t.line=((t.line??-1)+1)%t.lines.length,Vn(t.lines[t.line],t.name),wn.send({type:"release"});break;case"miss":Vn("They\u2019ve moved on. Try again.")}}function ZM(i){if(tr)return;Xf(...i)||Vn("Stay inside the bay. Select Return to dock to go ashore.");let t=[Ht(i[0],-30,-8.17),Ht(i[1],-.03,17)];i2(Js.position.z<-.04?[[Io[0],-.03],t]:[t])}function Br(i){if(Lo(),Li&&i?.verb==="build"){Pn.build=i.id,_c=Po[i.id].motion;for(let s of nu)s();return}if(!i||Li||Jn||tr||oi.locked)return;let{verb:t,id:e,point:n}=i;if(t==="attack"&&Qs.unlock(),!(Xe&&!["sail","board","examine"].includes(t)))switch(t!=="examine"&&an.stop(),an.close(),bd(),t){case"walk":vc({type:"walk",point:n});break;case"examine":{let s=Qn.targets.get(e);Vn(s.examine,s.name);break}case"board":qM();break;case"sail":ZM(n);break;case"stopWork":break;case"edit":Ad();break;default:vc({type:"act",id:e,verb:t})}}function o2(i,t){if(i.textContent=t.label,t.name){let e=document.createElement("b");e.textContent=t.name,i.append(" ",e)}}function Md(i,t,e){i.style.left=Ht(t,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=Ht(e,5,innerHeight-i.offsetHeight-5)+"px"}function a2(i,t,e,n){if(!i.length)return;ds.hidden=!0;let s=document.createElement("small");s.textContent=n||"Choose action",fs.classList.toggle("itemActions",!!n),fs.replaceChildren(s);for(let r of[...i,{label:"Cancel"}]){let a=document.createElement("button");o2(a,r),a.onclick=()=>{Lo(),r.run?r.run():r.verb&&Br(r)},fs.append(a)}fs.hidden=!1,Md(fs,t-24,e-17)}var _d,jM=F1(dd,{pick:(i,t,e)=>{if(Li&&Co){let s=yc.pickBuild(i);return s===void 0?[]:[{id:s,label:"Select",name:mi.build[s],verb:"build"}]}if(Li||Jn||tr||oi.locked)return[];let n=HM(i,t,e,Xe);return an.working&&n[0]?.verb==="edit"&&n.unshift({verb:"stopWork",label:an.working}),n},hover(i,t,e){let n=i?.[0],s=n&&fs.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(ds.hidden=!s,dd.style.cursor=s?"pointer":"",s){let r=n.label+n.name;_d!==r&&(o2(ds,n),_d=r),Md(ds,t+16,e-45)}},dismiss:Lo,choose:Br,options:a2,drag(i,t){Li?su+=i*.013:Or.drag(i,t)},zoom(i){Li?(Co&&i<1&&Td(!1),Za=!1,Ro=Ht(Ro*i,.321,1.18)):Or.zoomBy(i)}});ne("map").onclick=i=>{let t=Qg.pick(i);if(!t){ru();return}if(Xe&&!Xf(...t)&&!tr){Vn("Choose a spot in the bay, or return to dock.");return}if(!Xe){for(let[e,n]of Object.entries(rn))if(Math.hypot(t[0]-n.point[0],t[1]-n.point[1])<.87){Br({verb:"fish",id:e});return}}if(!Xe&&t[0]<-5.6&&Math.abs(t[1]+3.6)>1.15){Math.hypot(t[0]-Io[0],t[1]-Io[1])<1.65?Br({verb:"board"}):Vn("The skiff is tied up beside the pier.");return}Br({verb:Xe?"sail":"walk",point:t})};function Sd(i){ne("editor").classList.toggle("colors",i),ne("colors").setAttribute("aria-pressed",i),ne("body").setAttribute("aria-pressed",!i),ne("fields").scrollTop=0}ne("colors").onclick=()=>Sd(!0);ne("body").onclick=()=>Sd(!1);var Za=!1,Pn,Po=[],_c,JM={form:"Frame",build:"Build",face:"Face",expression:"Expression",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},QM={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},nu=[];for(let[i,t]of Object.entries(JM)){let a=function(o,c,l){let h=document.createElement("button");return h.textContent=o,h.setAttribute("aria-label",c),h.title=c,h.onclick=()=>{l(),i==="expression"&&!Co?Za||(Ro=.36,su=-.16,Za=!0):["outfit","build","shoes","form"].includes(i)&&ou(),wd()},s.append(h),h},e=mi[i]||wr[i],n=document.createElement("div"),s=document.createElement("div");n.className=mi[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=t,n.append(r,s),ne("fields").append(n),mi[i]){let o=document.createElement("span");a("\u2039","Previous "+t,()=>Pn[i]=(Pn[i]+e.length-1)%e.length),i==="expression"&&o.setAttribute("aria-live","polite"),s.append(o),a("\u203A","Next "+t,()=>Pn[i]=(Pn[i]+1)%e.length),nu.push(()=>o.textContent=e[Pn[i]])}else e.forEach((o,c)=>{let l=a("",t+" \xB7 "+QM[i][c],()=>Pn[i]=c);l.style.setProperty("--swatch",o),nu.push(()=>l.setAttribute("aria-pressed",Pn[i]===c))})}function ou(){Za&&(Ro=1),Za=!1}function wd(){for(let i of Po)b0(i.root);Po=Co?mi.build.map((i,t)=>{let e=t===Pn.build?_c:{..._c},n=Ws(yc.scene,{...Pn,build:t},{motion:e});return n.root.position.x=(t-1)*yc.spacing,n}):[Ws(yc.scene,Pn,{motion:_c})];for(let i of nu)i()}var l2=document.querySelectorAll("#preview [data-motion]");function c2(i){qa=i,ne("freeze").textContent=qa?"Resume":"Pause",ne("freeze").title=qa?"Resume animation":"Pause the pose",ne("freeze").setAttribute("aria-pressed",qa)}function h2(i){ou(),gd=i,c2(!1),l2.forEach((t,e)=>t.setAttribute("aria-pressed",e===i))}function Td(i){ou(),Co=i,Ro=1,ne("compare").setAttribute("aria-pressed",i),ne("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",wd()}l2.forEach((i,t)=>i.onclick=()=>h2(t));ne("compare").onclick=()=>Td(!Co);ne("freeze").onclick=()=>c2(!qa);function Ad(i=!1){if(Qs.fight.active){Vn("Get clear of the fight first.");return}Xe||Li||Jn||(an.stop(),an.close(),Pn=i?{...Tr}:{...Ya},xd=0,_c={},bd(),vc({type:"stop"}),Nr=0,Li=!0,He.visible=!1,ne("tag").hidden=!0,ne("preview").hidden=ne("editor").hidden=!1,document.body.classList.add("edit"),ru(),Sd(!1),h2(0),Td(i||location.hash==="#builds"))}ne("edit").onclick=()=>Ad();function Ed(i){for(let t of Po)b0(t.root);Po=[],i&&(Ya=Pn,b0(ps.root),ps=Ws(He,Ya),Ks.look=Ya,Ks.save()||Vn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),He.visible=!0,Li=!1,an.refresh(),ne("preview").hidden=ne("editor").hidden=!0,document.body.classList.remove("edit")}ne("cancel").onclick=()=>Ed(!1);ne("done").onclick=()=>Ed(!0);ne("dice").onclick=()=>{ou();for(let[i,t]of Object.entries({...mi,...wr}))Pn[i]=Math.floor(Math.random()*t.length);Pn.form&&(Pn.beard=0),wd()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!ne("tablet").open)if(Li)Ed(!1);else if(!fs.hidden)Lo();else if(oi.locked||!r2.hidden)bd();else{if(an.close()||an.stop()||an.collapse())return;!Xe&&!Jn&&(an.stop(),vc({type:"stop"}))}});function $M(i,t){if(Jn){WM(i);return}if(!Xe){let a=wn.view.metres,o=wn.advance(t),c=wn.view;He.position.set(c.point[0],Nn(...c.point),c.point[1]),He.rotation.y+=Fn(He.rotation.y,c.heading)*(1-Math.exp(-17*i)),ps.animate(xn,i,c.metres-a,c.running),c.route||($s.visible=!1);for(let l of o)YM(l);return}let e=Js,n=Js.position;Nr+=(js.length?4.82-Nr:-Nr)*(1-Math.exp(-4*i));let r=Nr*i;for(;js.length&&r>0;){let[a,o]=js[0],c=a-n.x,l=o-n.z,h=Math.hypot(c,l);h>.001&&(Fr=Math.atan2(c,l));let u=Math.min(r,h);if(h>0&&(n.x+=c/h*u,n.z+=l/h*u),r-=u,u>=h)js.shift();else break}if(Xe&&n.z<-.026&&(Fr=-dt/2),e.rotation.y+=Fn(e.rotation.y,Fr)*(1-Math.exp(-5*i)),!js.length){$s.visible=!1,Nr=0;let a=md;md=null,a?.()}ps.animate(xn,i,0)}var Yg=-1,Zg,jg;function KM(i){let t=wn.view,e=Xe?js:t.route?.steps.filter(r=>r.from+r.d>t.metres-t.route.base).map(r=>r.b)??[];if((t.route||js.length||xn-Yg>.09||Zg!==Or.yaw||jg!==He.rotation.y)&&(Yg=xn,Zg=Or.yaw,jg=He.rotation.y,Qg.draw(i,Or.yaw,Xe?Js.rotation.y:He.rotation.y,e,Xe,Ks.life.tick)),$s.visible){let r=1+.45*Math.exp(-10*(xn-Kg))+.045*k(xn*6);$s.scale.setScalar(r),$s.rotation.y=xn*.56}let n=Qn.targets.get(t.focus),s=ne("marker");if(s.hidden=!0,n?.height&&n.kind!=="beast"&&!Xe&&r2.hidden&&!oi.locked){let r=n.root.position.clone();r.y+=n.height+.18,r.project(zr),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*k(xn*4)+"px)")}}var iu=performance.now();document.addEventListener("visibilitychange",()=>{iu=performance.now()});function u2(i){let t=Math.max(0,Math.min(i-iu,500)),e=t*.001;if(iu=i,xn+=e,Li){let n=qa?0:e;xd+=n;for(let s of Po)s.root.rotation.y=su,s.animate(xd,n,[0,I0,P0][gd]*n,gd===2);yc.render(Eo,Math.max(...Po.map(s=>s.height)),Ro,e,Co?Pn.build:void 0)}else{$M(e,t);let n=He.getWorldPosition(bt());IM(n),Qn.animate(xn,e,Xe?Nr/4.82:0,Xe&&!Jn,wn.view.focus,n),an.update(xn),Qs.update(xn,e,ps,an,Vn,!!(an.working||Xe||Jn||oi.locked));let s=oi.update(xn,e,Xe||Jn||tr);Qn.lights.update(xn,e,n,ps,!an.fishing&&Ks.life.equipment.offhand?.id==="torch"),VM(),Or.update(e,n,Xe,s),oi.project(),Qs.project(xn,zr,n,ps),KM(n),jM(xn),Eo.render(zn,zr)}requestAnimationFrame(u2)}(location.hash==="#builds"||location.hash==="#study")&&Ad(location.hash==="#study");u2(iu);ne("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
