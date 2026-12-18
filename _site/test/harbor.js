(()=>{var Xd=0,U0=1,qd=2;var N0=1,hh=2,ts=3,_s=0,An=1,Se=2,Ts=0,Gr=1,_l=2,F0=3,B0=4,Yd=5,rr=100,Zd=101,jd=102,Jd=103,$d=104,Qd=200,Kd=201,tp=202,ep=203,Oc=204,zc=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,uh=0,fh=1,dh=2,Wr=3,ph=4,mh=5,gh=6,xh=7,O0=0,up=1,fp=2,As=0,dp=1,pp=2,mp=3,gp=4,xp=5,yp=6,_p=7;var z0=300,Jr=301,$r=302,yh=303,_h=304,vl=306,Qi=1e3,ir=1001,Vc=1002,Kn=1003,vp=1004;var bl=1005;var wn=1006,vh=1007;var Ti=1008,V0=1008,Oi=1009,H0=1010,G0=1011,ia=1012,bh=1013,ur=1014,zi=1015,fr=1016,Mh=1017,Sh=1018,sa=1020,W0=35902,X0=35899,q0=1021,Y0=1022,Ai=1023,qo=1026,ra=1027,oa=1028,wh=1029,Z0=1030,Th=1031;var Ah=1033,Ml=33776,Sl=33777,wl=33778,Tl=33779,Eh=35840,Ch=35841,Rh=35842,Ih=35843,Ph=36196,Lh=37492,Dh=37496,kh=37808,Uh=37809,Nh=37810,Fh=37811,Bh=37812,Oh=37813,zh=37814,Vh=37815,Hh=37816,Gh=37817,Wh=37818,Xh=37819,qh=37820,Yh=37821,Zh=36492,jh=36494,Jh=36495,$h=36283,Qh=36284,Kh=36285,tu=36286;var Qa=2300,Hc=2301,Bc=2302,A0=2400,E0=2401,C0=2402;var bp=3200,eu=3201;var j0=0,Mp=1,Es="",je="srgb",Xr="srgb-linear",Ka="linear",Re="srgb";var Hr=7680;var R0=519,Sp=512,wp=513,Tp=514,J0=515,Ap=516,Ep=517,Cp=518,Rp=519,Gc=35044,Al=35048;var $0="300 es",Di=2e3,tl=2001;var vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var t0=Math.PI/180,Wc=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Zg(i,t){return(i%t+t)%t}function e0(i,t,e){return(1-e)*i+e*t}function $i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var le=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==m){let x=1-a,p=c*d+l*f+h*m+u*g,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),M=Math.atan2(b,p*v);x=Math.sin(x*M)/b,a=Math.sin(a*M)/b}let y=a*v;if(c=c*x+d*y,l=l*x+f*y,h=h*x+m*y,u=u*x+g*y,x===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return n0.copy(this).projectOnVector(t),this.sub(n0)}reflect(t){return this.sub(n0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},n0=new V,xd=new bs,he=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],x=s[3],p=s[6],v=s[1],_=s[4],y=s[7],b=s[2],M=s[5],T=s[8];return r[0]=o*g+a*v+c*b,r[3]=o*x+a*_+c*M,r[6]=o*p+a*y+c*T,r[1]=l*g+h*v+u*b,r[4]=l*x+h*_+u*M,r[7]=l*p+h*y+u*T,r[2]=d*g+f*v+m*b,r[5]=d*x+f*_+m*M,r[8]=d*p+f*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(i0.makeScale(t,e)),this}rotate(t){return this.premultiply(i0.makeRotation(-t)),this}translate(t,e){return this.premultiply(i0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},i0=new he;function Q0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function el(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=el("canvas");return i.style.display="block",i}var yd={};function Yo(i){i in yd||(yd[i]=!0,console.warn(i))}function Pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _d=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let i={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Xo(s.r),s.g=Xo(s.g),s.b=Xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xr]:{primaries:t,whitePoint:n,transfer:Ka,toXYZ:_d,fromXYZ:vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:_d,fromXYZ:vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var be=jg();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Co,Xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Co===void 0&&(Co=el("canvas")),Co.width=t.width,Co.height=t.height;let s=Co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Co}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=el("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jg=0,Zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(s0(s[o].image)):r.push(s0(s[o]))}else r=s0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function s0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $g=0,r0=new V,Gn=class i extends vs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ir,s=ir,r=wn,o=Ti,a=Ai,c=Oi,l=i.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=sr(),this.name="",this.source=new Zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(r0).x}get height(){return this.source.getSize(r0).y}get depth(){return this.source.getSize(r0).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==z0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=z0;Gn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(f+1)/2,b=(p+1)/2,M=(h+d)/4,T=(u+g)/4,C=(m+x)/4;return _>y&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=T/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Gn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nl=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(t.matrixWorld),this.union(pc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ha),mc.subVectors(this.max,Ha),Ro.subVectors(t.a,Ha),Io.subVectors(t.b,Ha),Po.subVectors(t.c,Ha),$s.subVectors(Io,Ro),Qs.subVectors(Po,Io),Br.subVectors(Ro,Po);let e=[0,-$s.z,$s.y,0,-Qs.z,Qs.y,0,-Br.z,Br.y,$s.z,0,-$s.x,Qs.z,0,-Qs.x,Br.z,0,-Br.x,-$s.y,$s.x,0,-Qs.y,Qs.x,0,-Br.y,Br.x,0];return!o0(e,Ro,Io,Po,mc)||(e=[1,0,0,0,1,0,0,0,1],!o0(e,Ro,Io,Po,mc))?!1:(gc.crossVectors($s,Qs),e=[gc.x,gc.y,gc.z],o0(e,Ro,Io,Po,mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new V,new V,new V,new V,new V,new V,new V,new V],Ii=new V,pc=new ti,Ro=new V,Io=new V,Po=new V,$s=new V,Qs=new V,Br=new V,Ha=new V,mc=new V,gc=new V,Or=new V;function o0(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Or.fromArray(i,r);let a=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),c=t.dot(Or),l=e.dot(Or),h=n.dot(Or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qg=new ti,Ga=new V,a0=new V,ki=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ga.subVectors(t,this.center);let e=Ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(a0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ga.copy(t.center).add(a0)),this.expandByPoint(Ga.copy(t.center).sub(a0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fs=new V,l0=new V,xc=new V,Ks=new V,c0=new V,yc=new V,h0=new V,jo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){l0.copy(t).add(e).multiplyScalar(.5),xc.copy(e).sub(t).normalize(),Ks.copy(this.origin).sub(l0);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xc),a=Ks.dot(this.direction),c=-Ks.dot(xc),l=Ks.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(l0).addScaledVector(xc,d),f}intersectSphere(t,e){fs.subVectors(t.center,this.origin);let n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,n,s,r){c0.subVectors(e,t),yc.subVectors(n,t),h0.crossVectors(c0,yc);let o=this.direction.dot(h0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ks.subVectors(this.origin,t);let c=a*this.direction.dot(yc.crossVectors(Ks,yc));if(c<0)return null;let l=a*this.direction.dot(c0.cross(Ks));if(l<0||c+l>o)return null;let h=-a*Ks.dot(h0);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Lo.setFromMatrixColumn(t,0).length(),r=1/Lo.setFromMatrixColumn(t,1).length(),o=1/Lo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d+g*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,g=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=g-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kg,t,t2)}lookAt(t,e,n){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),tr.crossVectors(n,li),tr.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),tr.crossVectors(n,li)),tr.normalize(),_c.crossVectors(li,tr),s[0]=tr.x,s[4]=_c.x,s[8]=li.x,s[1]=tr.y,s[5]=_c.y,s[9]=li.y,s[2]=tr.z,s[6]=_c.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],x=n[10],p=n[14],v=n[3],_=n[7],y=n[11],b=n[15],M=s[0],T=s[4],C=s[8],S=s[12],w=s[1],A=s[5],R=s[9],N=s[13],F=s[2],U=s[6],k=s[10],Z=s[14],O=s[3],tt=s[7],rt=s[11],ut=s[15];return r[0]=o*M+a*w+c*F+l*O,r[4]=o*T+a*A+c*U+l*tt,r[8]=o*C+a*R+c*k+l*rt,r[12]=o*S+a*N+c*Z+l*ut,r[1]=h*M+u*w+d*F+f*O,r[5]=h*T+u*A+d*U+f*tt,r[9]=h*C+u*R+d*k+f*rt,r[13]=h*S+u*N+d*Z+f*ut,r[2]=m*M+g*w+x*F+p*O,r[6]=m*T+g*A+x*U+p*tt,r[10]=m*C+g*R+x*k+p*rt,r[14]=m*S+g*N+x*Z+p*ut,r[3]=v*M+_*w+y*F+b*O,r[7]=v*T+_*A+y*U+b*tt,r[11]=v*C+_*R+y*k+b*rt,r[15]=v*S+_*N+y*Z+b*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+g*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+x*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],v=u*x*l-g*d*l+g*c*f-a*x*f-u*c*p+a*d*p,_=m*d*l-h*x*l-m*c*f+o*x*f+h*c*p-o*d*p,y=h*g*l-m*u*l+m*a*f-o*g*f-h*a*p+o*u*p,b=m*u*c-h*g*c-m*a*d+o*g*d+h*a*x-o*u*x,M=e*v+n*_+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=v*T,t[1]=(g*d*r-u*x*r-g*s*f+n*x*f+u*s*p-n*d*p)*T,t[2]=(a*x*r-g*c*r+g*s*l-n*x*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*T,t[4]=_*T,t[5]=(h*x*r-m*d*r+m*s*f-e*x*f-h*s*p+e*d*p)*T,t[6]=(m*c*r-o*x*r-m*s*l+e*x*l+o*s*p-e*c*p)*T,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*T,t[8]=y*T,t[9]=(m*u*r-h*g*r-m*n*f+e*g*f+h*n*p-e*u*p)*T,t[10]=(o*g*r-m*a*r+m*n*l-e*g*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*T,t[12]=b*T,t[13]=(h*g*s-m*u*s+m*n*d-e*g*d-h*n*x+e*u*x)*T,t[14]=(m*a*s-o*g*s-m*n*c+e*g*c+o*n*x-e*a*x)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,g=o*h,x=o*u,p=a*u,v=c*l,_=c*h,y=c*u,b=n.x,M=n.y,T=n.z;return s[0]=(1-(g+p))*b,s[1]=(f+y)*b,s[2]=(m-_)*b,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+p))*M,s[6]=(x+v)*M,s[7]=0,s[8]=(m+_)*T,s[9]=(x-v)*T,s[10]=(1-(d+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Lo.set(s[0],s[1],s[2]).length(),o=Lo.set(s[4],s[5],s[6]).length(),a=Lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);let l=1/r,h=1/o,u=1/a;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,e.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Di,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Di)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===tl)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Di)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===tl)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Lo=new V,Pi=new ge,Kg=new V(0,0,0),t2=new V(1,1,1),tr=new V,_c=new V,li=new V,bd=new ge,Md=new bs,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Md.setFromEuler(this),this.setFromQuaternion(Md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e2=0,Sd=new V,Do=new bs,ds=new ge,vc=new V,Wa=new V,n2=new V,i2=new bs,wd=new V(1,0,0),Td=new V(0,1,0),Ad=new V(0,0,1),Ed={type:"added"},s2={type:"removed"},ko={type:"childadded",child:null},u0={type:"childremoved",child:null},yn=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Ui,n=new bs,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new he}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.multiply(Do),this}rotateOnWorldAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.premultiply(Do),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return Sd.copy(t).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vc.copy(t):vc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Wa,vc,this.up):ds.lookAt(vc,Wa,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(ds),this.quaternion.premultiply(Do.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),ko.child=t,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s2),u0.child=t,this.dispatchEvent(u0),u0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),ko.child=t,this.dispatchEvent(ko),ko.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,n2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,i2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new V(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new V,ps=new V,f0=new V,ms=new V,Uo=new V,No=new V,Cd=new V,d0=new V,p0=new V,m0=new V,g0=new _e,x0=new _e,y0=new _e,gs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),ps.subVectors(n,e),f0.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(ps),c=Li.dot(f0),l=ps.dot(ps),h=ps.dot(f0),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ms.x),c.addScaledVector(o,ms.y),c.addScaledVector(a,ms.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return g0.setScalar(0),x0.setScalar(0),y0.setScalar(0),g0.fromBufferAttribute(t,e),x0.fromBufferAttribute(t,n),y0.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(g0,r.x),o.addScaledVector(x0,r.y),o.addScaledVector(y0,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),ps.subVectors(t,e),Li.cross(ps).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Li.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Uo.subVectors(s,n),No.subVectors(r,n),d0.subVectors(t,n);let c=Uo.dot(d0),l=No.dot(d0);if(c<=0&&l<=0)return e.copy(n);p0.subVectors(t,s);let h=Uo.dot(p0),u=No.dot(p0);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Uo,o);m0.subVectors(t,r);let f=Uo.dot(m0),m=No.dot(m0);if(m>=0&&f<=m)return e.copy(r);let g=f*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(No,a);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return Cd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Cd,a);let p=1/(x+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(Uo,o).addScaledVector(No,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},bc={h:0,s:0,l:0};function _0(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Zg(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_0(o,r,t+1/3),this.g=_0(o,r,t),this.b=_0(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return be.workingToColorSpace(Pn.copy(this),t),Math.round(ye(Pn.r*255,0,255))*65536+Math.round(ye(Pn.g*255,0,255))*256+Math.round(ye(Pn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=je){be.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(er),this.setHSL(er.h+t,er.s+e,er.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(er),t.getHSL(bc);let n=e0(er.h,bc.h,e),s=e0(er.s,bc.s,e),r=e0(er.l,bc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Vt;Vt.NAMES=Lp;var r2=0,Ni=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=Gr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=zc,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==zc&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==R0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Te=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=O0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var an=new V,Mc=new le,o2=0,Je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mc.fromBufferAttribute(this,e),Mc.applyMatrix3(t),this.setXY(e,Mc.x,Mc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gc&&(t.usage=this.usage),t}};var il=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sl=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},a2=0,Si=new ge,v0=new yn,Fo=new V,ci=new ti,Xa=new ti,xn=new V,ve=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Q0(t)?sl:il)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return v0.lookAt(t),v0.updateMatrix(),this.applyMatrix4(v0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xa.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ci.min,Xa.min),ci.expandByPoint(xn),xn.addVectors(ci.max,Xa.max),ci.expandByPoint(xn)):(ci.expandByPoint(Xa.min),ci.expandByPoint(Xa.max))}ci.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xn.fromBufferAttribute(a,l),c&&(Fo.fromBufferAttribute(t,l),xn.add(Fo)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new V,c[C]=new V;let l=new V,h=new V,u=new V,d=new le,f=new le,m=new le,g=new V,x=new V;function p(C,S,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(A),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[C].add(g),a[S].add(g),a[w].add(g),c[C].add(x),c[S].add(x),c[w].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,S=v.length;C<S;++C){let w=v[C],A=w.start,R=w.count;for(let N=A,F=A+R;N<F;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new V,y=new V,b=new V,M=new V;function T(C){b.fromBufferAttribute(s,C),M.copy(b);let S=a[C];_.copy(S),_.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(M,S);let A=y.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,A)}for(let C=0,S=v.length;C<S;++C){let w=v[C],A=w.start,R=w.count;for(let N=A,F=A+R;N<F;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rd=new ge,zr=new jo,Sc=new ki,Id=new V,wc=new V,Tc=new V,Ac=new V,b0=new V,Ec=new V,Pd=new V,Cc=new V,me=class extends yn{constructor(t=new ve,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ec.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(b0.fromBufferAttribute(u,t),o?Ec.addScaledVector(b0,h):Ec.addScaledVector(b0.sub(e),h))}e.add(Ec)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),zr.copy(t.ray).recast(t.near),!(Sc.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Sc,Id)===null||zr.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(Rd.copy(r).invert(),zr.copy(t.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=o[x.materialIndex],v=Math.max(x.start,f.start),_=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=v,b=_;y<b;y+=3){let M=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=Rc(this,p,t,n,l,h,u,M,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let v=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);s=Rc(this,o,t,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=o[x.materialIndex],v=Math.max(x.start,f.start),_=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let y=v,b=_;y<b;y+=3){let M=y,T=y+1,C=y+2;s=Rc(this,p,t,n,l,h,u,M,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let v=x,_=x+1,y=x+2;s=Rc(this,o,t,n,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function l2(i,t,e,n,s,r,o,a){let c;if(t.side===An?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===_s,a),c===null)return null;Cc.copy(a),Cc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cc);return l<e.near||l>e.far?null:{distance:l,point:Cc.clone(),object:i}}function Rc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,wc),i.getVertexPosition(c,Tc),i.getVertexPosition(l,Ac);let h=l2(i,t,e,n,wc,Tc,Ac,Pd);if(h){let u=new V;gs.getBarycoord(Pd,wc,Tc,Ac,u),s&&(h.uv=gs.getInterpolatedAttribute(s,a,c,l,u,new le)),r&&(h.uv1=gs.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=gs.getInterpolatedAttribute(o,a,c,l,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};gs.getNormal(wc,Tc,Ac,d.normal),h.face=d,h.barycoord=u}return h}var or=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(g,x,p,v,_,y,b,M,T,C,S){let w=y/T,A=b/C,R=y/2,N=b/2,F=M/2,U=T+1,k=C+1,Z=0,O=0,tt=new V;for(let rt=0;rt<k;rt++){let ut=rt*A-N;for(let yt=0;yt<U;yt++){let Pt=yt*w-R;tt[g]=Pt*v,tt[x]=ut*_,tt[p]=F,l.push(tt.x,tt.y,tt.z),tt[g]=0,tt[x]=0,tt[p]=M>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(yt/T),u.push(1-rt/C),Z+=1}}for(let rt=0;rt<C;rt++)for(let ut=0;ut<T;ut++){let yt=d+ut+U*rt,Pt=d+ut+U*(rt+1),Y=d+(ut+1)+U*(rt+1),Q=d+(ut+1)+U*rt;c.push(yt,Pt,Q),c.push(Pt,Y,Q),O+=6}a.addGroup(f,O,S),f+=O,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=Qr(i[e]);for(let s in n)t[s]=n[s]}return t}function c2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function K0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var nu={clone:Qr,merge:Ln},h2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h2,this.fragmentShader=u2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qr(t.uniforms),this.uniformsGroups=c2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rl=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new V,Ld=new le,Dd=new le,fn=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(t0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(t0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(t0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bo=-90,Oo=1,Zc=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Bo,Oo,t,e);s.layers=this.layers,this.add(s);let r=new fn(Bo,Oo,t,e);r.layers=this.layers,this.add(r);let o=new fn(Bo,Oo,t,e);o.layers=this.layers,this.add(o);let a=new fn(Bo,Oo,t,e);a.layers=this.layers,this.add(a);let c=new fn(Bo,Oo,t,e);c.layers=this.layers,this.add(c);let l=new fn(Bo,Oo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ol=class extends Gn{constructor(t=[],e=Jr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jc=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Ts});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=wn),new Zc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xs=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},f2={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var al=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ms=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=sr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new V,ll=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$i(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qo=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zo,qa=new V,Vo=new V,Ho=new V,Go=new le,Ya=new le,Dp=new ge,Ic=new V,Za=new V,Pc=new V,kd=new le,M0=new le,Ud=new le,cl=class extends yn{constructor(t=new Qo){if(super(),this.isSprite=!0,this.type="Sprite",zo===void 0){zo=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jc(e,5);zo.setIndex([0,1,2,0,2,3]),zo.setAttribute("position",new ll(n,3,0,!1)),zo.setAttribute("uv",new ll(n,2,3,!1))}this.geometry=zo,this.material=t,this.center=new le(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vo.setFromMatrixScale(this.matrixWorld),Dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ho.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vo.multiplyScalar(-Ho.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Lc(Ic.set(-.5,-.5,0),Ho,o,Vo,s,r),Lc(Za.set(.5,-.5,0),Ho,o,Vo,s,r),Lc(Pc.set(.5,.5,0),Ho,o,Vo,s,r),kd.set(0,0),M0.set(1,0),Ud.set(1,1);let a=t.ray.intersectTriangle(Ic,Za,Pc,!1,qa);if(a===null&&(Lc(Za.set(-.5,.5,0),Ho,o,Vo,s,r),M0.set(0,1),a=t.ray.intersectTriangle(Ic,Pc,Za,!1,qa),a===null))return;let c=t.ray.origin.distanceTo(qa);c<t.near||c>t.far||e.push({distance:c,point:qa.clone(),uv:gs.getInterpolation(qa,Ic,Za,Pc,kd,M0,Ud,new le),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lc(i,t,e,n,s,r){Go.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ya.x=r*Go.x-s*Go.y,Ya.y=s*Go.x+r*Go.y):Ya.copy(Go),i.copy(t),i.x+=Ya.x,i.y+=Ya.y,i.applyMatrix4(Dp)}var Ki=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Kn,h=Kn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hl=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wo=new ge,Nd=new ge,Dc=[],Fd=new ti,d2=new ge,ja=new me,Ja=new ki,ul=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,d2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Fd.copy(t.boundingBox).applyMatrix4(Wo),this.boundingBox.union(Fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Ja.copy(t.boundingSphere).applyMatrix4(Wo),this.boundingSphere.union(Ja)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(n),t.ray.intersectsSphere(Ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wo),Nd.multiplyMatrices(n,Wo),ja.matrixWorld=Nd,ja.raycast(t,Dc);for(let o=0,a=Dc.length;o<a;o++){let c=Dc[o];c.instanceId=r,c.object=this,e.push(c)}Dc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,oa,zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},S0=new V,p2=new V,m2=new he,Qn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=S0.subVectors(n,e).cross(p2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(S0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m2.getNormalMatrix(t),s=this.coplanarPoint(S0).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vr=new ki,g2=new le(.5,.5),kc=new V,Ko=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],x=r[10],p=r[11],v=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,f-h,p-m,b-v).normalize(),s[1].setComponents(l+o,f+h,p+m,b+v).normalize(),s[2].setComponents(l+a,f+u,p+g,b+_).normalize(),s[3].setComponents(l-a,f-u,p-g,b-_).normalize(),n)s[4].setComponents(c,d,x,y).normalize(),s[5].setComponents(l-c,f-d,p-x,b-y).normalize();else if(s[4].setComponents(l-c,f-d,p-x,b-y).normalize(),e===Di)s[5].setComponents(l+c,f+d,p+x,b+y).normalize();else if(e===tl)s[5].setComponents(c,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(t){Vr.center.set(0,0,0);let e=g2.distanceTo(t.center);return Vr.radius=.7071067811865476+e,Vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(kc.x=s.normal.x>0?t.max.x:t.min.x,kc.y=s.normal.y>0?t.max.y:t.min.y,kc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qr=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bd=new ge,I0=new jo,Uc=new ki,Nc=new V,ar=class extends yn{constructor(t=new ve,e=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,t.ray.intersectsSphere(Uc)===!1)return;Bd.copy(s).invert(),I0.copy(t.ray).applyMatrix4(Bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,g=f;m<g;m++){let x=l.getX(m);Nc.fromBufferAttribute(u,x),Od(Nc,x,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,g=f;m<g;m++)Nc.fromBufferAttribute(u,m),Od(Nc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Od(i,t,e,n,s,r,o){let a=I0.distanceSqToPoint(i);if(a<e){let c=new V;I0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tn=class extends Gn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fl=class extends Gn{constructor(t,e,n=ur,s,r,o,a=Kn,c=Kn,l,h=qo,u=1){if(h!==qo&&h!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dl=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Yr=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new V,h=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pl=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],x=n/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function v(){let y=new V,b=new V,M=0,T=(e-t)/n;for(let C=0;C<=r;C++){let S=[],w=C/r,A=w*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,F=N*c+a,U=Math.sin(F),k=Math.cos(F);b.x=A*U,b.y=-w*n+x,b.z=A*k,u.push(b.x,b.y,b.z),y.set(U,T,k).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-w),S.push(m++)}g.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let w=g[S][C],A=g[S+1][C],R=g[S+1][C+1],N=g[S][C+1];(t>0||S!==0)&&(h.push(w,A,N),M+=3),(e>0||S!==r-1)&&(h.push(A,R,N),M+=3)}l.addGroup(p,M,0),p+=M}function _(y){let b=m,M=new le,T=new V,C=0,S=y===!0?t:e,w=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*w,0),d.push(0,w,0),f.push(.5,.5),m++;let A=m;for(let R=0;R<=s;R++){let F=R/s*c+a,U=Math.cos(F),k=Math.sin(F);T.x=S*k,T.y=x*w,T.z=S*U,u.push(T.x,T.y,T.z),d.push(0,w,0),M.x=U*.5+.5,M.y=k*.5*w+.5,f.push(M.x,M.y),m++}for(let R=0;R<s;R++){let N=b+R,F=A+R;y===!0?h.push(F,F+1,N):h.push(F+1,F,N),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $c=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new V,y=new V,b=new V;for(let M=0;M<e.length;M+=3)f(e[M+0],_),f(e[M+1],y),f(e[M+2],b),c(_,y,b,v)}function c(v,_,y,b){let M=b+1,T=[];for(let C=0;C<=M;C++){T[C]=[];let S=v.clone().lerp(y,C/M),w=_.clone().lerp(y,C/M),A=M-C;for(let R=0;R<=A;R++)R===0&&C===M?T[C][R]=S:T[C][R]=S.clone().lerp(w,R/A)}for(let C=0;C<M;C++)for(let S=0;S<2*(M-C)-1;S++){let w=Math.floor(S/2);S%2===0?(d(T[C][w+1]),d(T[C+1][w]),d(T[C][w])):(d(T[C][w+1]),d(T[C+1][w+1]),d(T[C+1][w]))}}function l(v){let _=new V;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new V;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=x(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],b=o[v+4],M=Math.max(_,y,b),T=Math.min(_,y,b);M>.9&&T<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function m(){let v=new V,_=new V,y=new V,b=new V,M=new le,T=new le,C=new le;for(let S=0,w=0;S<r.length;S+=9,w+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),M.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),b.copy(v).add(_).add(y).divideScalar(3);let A=x(b);g(M,w+0,v,A),g(T,w+2,_,A),g(C,w+4,y,A)}}function g(v,_,y,b){b<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=b/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var lr=class i extends $c{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ln=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let v=p*d-o;for(let _=0;_<l;_++){let y=_*u-r;m.push(y,-v,0),g.push(0,0,1),x.push(_/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,y=v+l*(p+1),b=v+1+l*(p+1),M=v+1+l*p;f.push(_,y,M),f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fi=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new V,m=new le;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let p=r+x/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<s;g++){let x=g*(n+1);for(let p=0;p<n;p++){let v=p+x,_=v,y=v+n+1,b=v+n+2,M=v+1;a.push(_,y,M),a.push(y,b,M)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Zr=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,d=new V,f=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(M+y,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],b=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&f.push(_,y,M),(p!==n-1||c<Math.PI)&&f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ml=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,u=new V,d=new V;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let g=m/s*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,v=(s+1)*f+m;o.push(g,x,v),o.push(x,p,v)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var gl=class extends Ni{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Vt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ei=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=j0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ta=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qc=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function x2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var jr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends jr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:A0,endingEnd:A0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case E0:r=t,a=2*e-n;break;case C0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case E0:o=t,c=2*n-e;break;case C0:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,v=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,_=(-1-f)*x+(1.5+f)*g+.5*m,y=f*x-f*g;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[l+b]+_*o[c+b]+y*o[u+b];return r}},th=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},eh=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fc(e,this.TimeBufferType),this.values=Fc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fc(t.times,Array),values:Fc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case Bc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&x2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Hc;var cr=class extends hi{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Qa;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="color";var ih=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="number";var sh=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)bs.slerpFlat(r,0,o,l-a,o,l,c);return r}},xl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}};xl.prototype.ValueTypeName="quaternion";xl.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends hi{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Qa;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};rh.prototype.ValueTypeName="vector";var oh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kp=new oh,ah=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ss=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},w0=new ge,zd=new V,Vd=new V,lh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(zd),Vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vd),e.updateMatrixWorld(),w0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(w0,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(w0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hd=new ge,$a=new V,T0=new V,P0=class extends lh{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$a.setFromMatrixPosition(t.matrixWorld),n.position.copy($a),T0.copy(n.position),T0.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(T0),n.updateMatrixWorld(),s.makeTranslation(-$a.x,-$a.y,-$a.z),Hd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd,n.coordinateSystem,n.reversedDepth)}},na=class extends ea{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new P0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ws=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},L0=class extends lh{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new L0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ch=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var tf="\\[\\]\\.:\\/",y2=new RegExp("["+tf+"]","g"),ef="[^"+tf+"]",_2="[^"+tf.replace("\\.","")+"]",v2=/((?:WC+[\/:])*)/.source.replace("WC",ef),b2=/(WCOD+)?/.source.replace("WCOD",_2),M2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),S2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),w2=new RegExp("^"+v2+b2+M2+S2+"$"),T2=["material","materials","bones","map"],D0=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y2,"")}static parseTrackName(t){let e=w2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=D0;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var Gd=new ge,yl=class{constructor(t,e,n=0,s=1/0){this.ray=new jo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(t,e=!0,n=[]){return k0(t,this,n,e),n.sort(Wd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)k0(t[s],this,n,e);return n.sort(Wd),n}};function Wd(i,t){return i.distance-t.distance}function k0(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)k0(r[o],t,e,!0)}}function nf(i,t,e,n){let s=A2(n);switch(e){case q0:return i*t;case oa:return i*t/s.components*s.byteLength;case wh:return i*t/s.components*s.byteLength;case Z0:return i*t*2/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case Y0:return i*t*3/s.components*s.byteLength;case Ai:return i*t*4/s.components*s.byteLength;case Ah:return i*t*4/s.components*s.byteLength;case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:case Ih:return Math.max(i,16)*Math.max(t,8)/4;case Eh:case Rh:return Math.max(i,8)*Math.max(t,8)/2;case Ph:case Lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zh:case jh:case Jh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $h:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kh:case tu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A2(i){switch(i){case Oi:case H0:return{byteLength:1,components:1};case ia:case G0:case fr:return{byteLength:2,components:1};case Mh:case Sh:return{byteLength:2,components:4};case ur:case bh:case zi:return{byteLength:4,components:1};case W0:case X0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function C2(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var R2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I2=`#ifdef USE_ALPHAHASH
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
#endif`,P2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U2=`#ifdef USE_AOMAP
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
#endif`,N2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F2=`#ifdef USE_BATCHING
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
#endif`,B2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H2=`#ifdef USE_IRIDESCENCE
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
#endif`,G2=`#ifdef USE_BUMPMAP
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
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q2=`#define PI 3.141592653589793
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
} // validated`,K2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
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
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Ex=`struct PhysicalMaterial {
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
}`,Cx=`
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,by=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ry=`uniform sampler2D t2D;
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Ny=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`uniform float scale;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define LAMBERT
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define MATCAP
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
}`,Zy=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,$y=`#define PHONG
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
}`,Qy=`#define STANDARD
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
}`,Ky=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,e_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:R2,alphahash_pars_fragment:I2,alphamap_fragment:P2,alphamap_pars_fragment:L2,alphatest_fragment:D2,alphatest_pars_fragment:k2,aomap_fragment:U2,aomap_pars_fragment:N2,batching_pars_vertex:F2,batching_vertex:B2,begin_vertex:O2,beginnormal_vertex:z2,bsdfs:V2,iridescence_fragment:H2,bumpmap_pars_fragment:G2,clipping_planes_fragment:W2,clipping_planes_pars_fragment:X2,clipping_planes_pars_vertex:q2,clipping_planes_vertex:Y2,color_fragment:Z2,color_pars_fragment:j2,color_pars_vertex:J2,color_vertex:$2,common:Q2,cube_uv_reflection_fragment:K2,defaultnormal_vertex:tx,displacementmap_pars_vertex:ex,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ox,envmap_fragment:ax,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:bx,envmap_vertex:ux,fog_vertex:fx,fog_pars_vertex:dx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:_x,lights_pars_begin:vx,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:wx,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Ex,lights_fragment_begin:Cx,lights_fragment_maps:Rx,lights_fragment_end:Ix,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:kx,map_fragment:Ux,map_pars_fragment:Nx,map_particle_fragment:Fx,map_particle_pars_fragment:Bx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:zx,morphinstance_vertex:Vx,morphcolor_vertex:Hx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Wx,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:Yx,normal_pars_fragment:Zx,normal_pars_vertex:jx,normal_vertex:Jx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:ty,iridescence_pars_fragment:ey,opaque_fragment:ny,packing:iy,premultiplied_alpha_fragment:sy,project_vertex:ry,dithering_fragment:oy,dithering_pars_fragment:ay,roughnessmap_fragment:ly,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:hy,shadowmap_pars_vertex:uy,shadowmap_vertex:fy,shadowmask_pars_fragment:dy,skinbase_vertex:py,skinning_pars_vertex:my,skinning_vertex:gy,skinnormal_vertex:xy,specularmap_fragment:yy,specularmap_pars_fragment:_y,tonemapping_fragment:vy,tonemapping_pars_fragment:by,transmission_fragment:My,transmission_pars_fragment:Sy,uv_pars_fragment:wy,uv_pars_vertex:Ty,uv_vertex:Ay,worldpos_vertex:Ey,background_vert:Cy,background_frag:Ry,backgroundCube_vert:Iy,backgroundCube_frag:Py,cube_vert:Ly,cube_frag:Dy,depth_vert:ky,depth_frag:Uy,distanceRGBA_vert:Ny,distanceRGBA_frag:Fy,equirect_vert:By,equirect_frag:Oy,linedashed_vert:zy,linedashed_frag:Vy,meshbasic_vert:Hy,meshbasic_frag:Gy,meshlambert_vert:Wy,meshlambert_frag:Xy,meshmatcap_vert:qy,meshmatcap_frag:Yy,meshnormal_vert:Zy,meshnormal_frag:jy,meshphong_vert:Jy,meshphong_frag:$y,meshphysical_vert:Qy,meshphysical_frag:Ky,meshtoon_vert:t_,meshtoon_frag:e_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:o_,sprite_frag:a_},Ut={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},es={basic:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Ln([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Ln([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Ln([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Ln([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Ln([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Ln([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Ln([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Ln([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Ln([Ut.common,Ut.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Ln([Ut.lights,Ut.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};es.physical={uniforms:Ln([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var iu={r:0,b:0,g:0},Kr=new Ui,l_=new ge;function c_(i,t,e,n,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function g(_){let y=!1,b=m(_);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===vl)?(h===void 0&&(h=new me(new or(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Qr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Kr.copy(y.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(Kr)),h.material.toneMapped=be.getTransfer(b.colorSpace)!==Re,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new me(new ln(2,2),new _n({name:"BackgroundMaterial",uniforms:Qr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=be.getTransfer(b.colorSpace)!==Re,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(iu,K0(i)),n.buffers.color.setClear(iu.r,iu.g,iu.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:g,addToRenderList:x,dispose:v}}function h_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,A,R,N,F){let U=!1,k=u(N,R,A);r!==k&&(r=k,l(r.object)),U=f(w,N,R,F),U&&m(w,N,R,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(w,A,R,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,A,R){let N=R.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let U=F[A.id];U===void 0&&(U={},F[A.id]=U);let k=U[N];return k===void 0&&(k=d(c()),U[N]=k),k}function d(w){let A=[],R=[],N=[];for(let F=0;F<e;F++)A[F]=0,R[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:N,object:w,attributes:{},index:null}}function f(w,A,R,N){let F=r.attributes,U=A.attributes,k=0,Z=R.getAttributes();for(let O in Z)if(Z[O].location>=0){let rt=F[O],ut=U[O];if(ut===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function m(w,A,R,N){let F={},U=A.attributes,k=0,Z=R.getAttributes();for(let O in Z)if(Z[O].location>=0){let rt=U[O];rt===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor));let ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),F[O]=ut,k++}r.attributes=F,r.attributesNum=k,r.index=N}function g(){let w=r.newAttributes;for(let A=0,R=w.length;A<R;A++)w[A]=0}function x(w){p(w,0)}function p(w,A){let R=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;R[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),F[w]!==A&&(i.vertexAttribDivisor(w,A),F[w]=A)}function v(){let w=r.newAttributes,A=r.enabledAttributes;for(let R=0,N=A.length;R<N;R++)A[R]!==w[R]&&(i.disableVertexAttribArray(R),A[R]=0)}function _(w,A,R,N,F,U,k){k===!0?i.vertexAttribIPointer(w,A,R,F,U):i.vertexAttribPointer(w,A,R,N,F,U)}function y(w,A,R,N){g();let F=N.attributes,U=R.getAttributes(),k=A.defaultAttributeValues;for(let Z in U){let O=U[Z];if(O.location>=0){let tt=F[Z];if(tt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor)),tt!==void 0){let rt=tt.normalized,ut=tt.itemSize,yt=t.get(tt);if(yt===void 0)continue;let Pt=yt.buffer,Y=yt.type,Q=yt.bytesPerElement,B=Y===i.INT||Y===i.UNSIGNED_INT||tt.gpuType===bh;if(tt.isInterleavedBufferAttribute){let W=tt.data,pt=W.stride,vt=tt.offset;if(W.isInstancedInterleavedBuffer){for(let ht=0;ht<O.locationSize;ht++)p(O.location+ht,W.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ht=0;ht<O.locationSize;ht++)x(O.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let ht=0;ht<O.locationSize;ht++)_(O.location+ht,ut/O.locationSize,Y,rt,pt*Q,(vt+ut/O.locationSize*ht)*Q,B)}else{if(tt.isInstancedBufferAttribute){for(let W=0;W<O.locationSize;W++)p(O.location+W,tt.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let W=0;W<O.locationSize;W++)x(O.location+W);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let W=0;W<O.locationSize;W++)_(O.location+W,ut/O.locationSize,Y,rt,ut*Q,ut/O.locationSize*W*Q,B)}}else if(k!==void 0){let rt=k[Z];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(O.location,rt);break;case 3:i.vertexAttrib3fv(O.location,rt);break;case 4:i.vertexAttrib4fv(O.location,rt);break;default:i.vertexAttrib1fv(O.location,rt)}}}}v()}function b(){C();for(let w in n){let A=n[w];for(let R in A){let N=A[R];for(let F in N)h(N[F].object),delete N[F];delete A[R]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let A=n[w.id];for(let R in A){let N=A[R];for(let F in N)h(N[F].object),delete N[F];delete A[R]}delete n[w.id]}function T(w){for(let A in n){let R=n[A];if(R[w.id]===void 0)continue;let N=R[w.id];for(let F in N)h(N[F].object),delete N[F];delete R[w.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function u_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function f_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ai&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Oi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zi&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function d_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let v=r?0:n,_=v*4,y=p.clippingState||null;c.value=y,y=h(m,d,_,f);for(let b=0;b!==_;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,y=f;_!==g;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function p_(i){let t=new WeakMap;function e(o,a){return a===yh?o.mapping=Jr:a===_h&&(o.mapping=$r),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yh||a===_h)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var la=4,Up=[.125,.215,.35,.446,.526,.582],no=20,sf=new ws,Np=new Vt,rf=null,of=0,af=0,lf=!1,eo=(1+Math.sqrt(5))/2,aa=1/eo,Fp=[new V(-eo,aa,0),new V(eo,aa,0),new V(-aa,0,eo),new V(aa,0,eo),new V(0,eo,-aa),new V(0,eo,aa),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],m_=new V,ou=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=m_}=r;rf=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),af=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rf,of,af),this._renderer.xr.enabled=lf,t.scissorTest=!1,su(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jr||t.mapping===$r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rf=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),af=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:fr,format:Ai,colorSpace:Xr,depthBuffer:!1},s=Bp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g_(r)),this._blurMaterial=x_(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,sf)}_sceneToCubeUV(t,e,n,s,r){let c=new fn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Np),u.toneMapping=As,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Te({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),x=new me(new or,g),p=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,p=!0):(g.color.copy(Np),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;su(s,y*b,_>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Jr||t.mapping===$r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;su(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,sf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fp[(s-r-1)%Fp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*no-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):no;x>no&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${no}`);let p=[],v=0;for(let T=0;T<no;++T){let C=T/g,S=Math.exp(-C*C/2);p.push(S),T===0?v+=S:T<x&&(v+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let y=this._sizeLods[s],b=3*y*(s>_-la?s-_+la:0),M=4*(this._cubeSize-y);su(e,b,M,3*y,2*y),c.setRenderTarget(e),c.render(u,sf)}};function g_(i){let t=[],e=[],n=[],s=i,r=i-la+1+Up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-la?c=Up[o-i+la-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,p=1,v=new Float32Array(g*m*f),_=new Float32Array(x*m*f),y=new Float32Array(p*m*f);for(let M=0;M<f;M++){let T=M%3*2/3-1,C=M>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(S,g*m*M),_.set(d,x*m*M);let w=[M,M,M,M,M,M];y.set(w,p*m*M)}let b=new ve;b.setAttribute("position",new Je(v,g)),b.setAttribute("uv",new Je(_,x)),b.setAttribute("faceIndex",new Je(y,p)),t.push(b),s>la&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bp(i,t,e){let n=new wi(i,t,e);return n.texture.mapping=vl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function su(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function x_(i,t,e){let n=new Float32Array(no),s=new V(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:no,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yf(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Op(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yf(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function zp(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function yf(){return`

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
	`}function y_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===yh||c===_h,h=c===Jr||c===$r;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ou(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ou(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function __(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v_(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],M=v[_+1],T=v[_+2];d.push(b,M,M,T,T,b)}}else if(m!==void 0){let v=m.array;g=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,M=_+1,T=_+2;d.push(b,M,M,T,T,b)}}else return;let x=new(Q0(d)?sl:il)(d,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function b_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,n,1)}function u(d,f,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*g[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function M_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function S_(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*u),T=new nl(M,y,b,u);T.type=zi,T.needsUpdate=!0;let C=_*4;for(let w=0;w<u;w++){let A=x[w],R=p[w],N=v[w],F=y*b*4*w;for(let U=0;U<A.count;U++){let k=U*C;f===!0&&(s.fromBufferAttribute(A,U),M[F+k+0]=s.x,M[F+k+1]=s.y,M[F+k+2]=s.z,M[F+k+3]=0),m===!0&&(s.fromBufferAttribute(R,U),M[F+k+4]=s.x,M[F+k+5]=s.y,M[F+k+6]=s.z,M[F+k+7]=0),g===!0&&(s.fromBufferAttribute(N,U),M[F+k+8]=s.x,M[F+k+9]=s.y,M[F+k+10]=s.z,M[F+k+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new le(y,b)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function w_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var rm=new Gn,Vp=new fl(1,1),om=new nl,am=new Yc,lm=new ol,Hp=[],Gp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),qp=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function au(i,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),pn(e,n)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Xp.set(n),i.uniformMatrix3fv(this.addr,!1,Xp),pn(e,n)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Wp.set(n),i.uniformMatrix4fv(this.addr,!1,Wp),pn(e,n)}}function L_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function N_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vp.compareFunction=J0,r=Vp):r=rm,e.setTexture2D(t||r,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||am,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lm,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||om,s)}function W_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return E_;case 35666:return C_;case 35674:return R_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return k_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return F_;case 36295:return B_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}function X_(i,t){i.uniform1fv(this.addr,t)}function q_(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function Y_(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function Z_(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function j_(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J_(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $_(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q_(i,t){i.uniform1iv(this.addr,t)}function K_(i,t){i.uniform2iv(this.addr,t)}function tv(i,t){i.uniform3iv(this.addr,t)}function ev(i,t){i.uniform4iv(this.addr,t)}function nv(i,t){i.uniform1uiv(this.addr,t)}function iv(i,t){i.uniform2uiv(this.addr,t)}function sv(i,t){i.uniform3uiv(this.addr,t)}function rv(i,t){i.uniform4uiv(this.addr,t)}function ov(i,t,e){let n=this.cache,s=t.length,r=au(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rm,r[o])}function av(i,t,e){let n=this.cache,s=t.length,r=au(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||am,r[o])}function lv(i,t,e){let n=this.cache,s=t.length,r=au(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lm,r[o])}function cv(i,t,e){let n=this.cache,s=t.length,r=au(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||om,r[o])}function hv(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return Z_;case 35674:return j_;case 35675:return J_;case 35676:return $_;case 5124:case 35670:return Q_;case 35667:case 35671:return K_;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W_(e.type)}},uf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}},ff=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function Yp(i,t){i.seq.push(t),i.map[t.id]=t}function uv(i,t,e){let n=i.name,s=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),o=cf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yp(e,l===void 0?new hf(a,i,t):new uf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ff(a),Yp(e,u)),e=u}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);uv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fv=37297,dv=0;function pv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jp=new he;function mv(i){be._getMatrix(jp,be.workingColorSpace,i);let t=`mat3( ${jp.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+pv(i.getShaderSource(t),a)}else return r}function gv(i,t){let e=mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xv(i,t){let e;switch(t){case dp:e="Linear";break;case pp:e="Reinhard";break;case mp:e="Cineon";break;case gp:e="ACESFilmic";break;case yp:e="AgX";break;case _p:e="Neutral";break;case xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ru=new V;function yv(){be.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),t=ru.y.toFixed(4),e=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function vv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function El(i){return i!==""}function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(i){return i.replace(Mv,wv)}var Sv=new Map;function wv(i,t){let e=pe[t];if(e===void 0){let n=Sv.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return df(e)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(Tv,Av)}function Av(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ev(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===N0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function Cv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jr:case $r:t="ENVMAP_TYPE_CUBE";break;case vl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$r&&(t="ENVMAP_MODE_REFRACTION"),t}function Iv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case O0:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case fp:t="ENVMAP_BLENDING_ADD";break}return t}function Pv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ev(e),l=Cv(e),h=Rv(e),u=Iv(e),d=Pv(e),f=_v(e),m=vv(r),g=s.createProgram(),x,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(El).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(El).join(`
`),p.length>0&&(p+=`
`)):(x=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),p=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==As?"#define TONE_MAPPING":"",e.toneMapping!==As?pe.tonemapping_pars_fragment:"",e.toneMapping!==As?xv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,gv("linearToOutputTexel",e.outputColorSpace),yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(El).join(`
`)),o=df(o),o=$p(o,e),o=Qp(o,e),a=df(a),a=$p(a,e),a=Qp(a,e),o=Kp(o),a=Kp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===$0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+x+o,y=v+p+a,b=Zp(s,s.VERTEX_SHADER,_),M=Zp(s,s.FRAGMENT_SHADER,y);s.attachShader(g,b),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(M)||"",U=R.trim(),k=N.trim(),Z=F.trim(),O=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,M);else{let rt=Jp(s,b,"vertex"),ut=Jp(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+rt+`
`+ut)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||Z==="")&&(tt=!1);tt&&(A.diagnostics={runnable:O,programLog:U,vertexShader:{log:k,prefix:x},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(b),s.deleteShader(M),C=new ca(s,g),S=bv(s,g)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,fv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=M,this}var Dv=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mf(t),e.set(t,n)),n}},mf=class{constructor(t){this.id=Dv++,this.code=t,this.usedTimes=0}};function kv(i,t,e,n,s,r,o){let a=new Jo,c=new pf,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,w,A,R,N){let F=R.fog,U=N.geometry,k=S.isMeshStandardMaterial?R.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),O=Z&&Z.mapping===vl?Z.image.height:null,tt=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let rt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ut=rt!==void 0?rt.length:0,yt=0;U.morphAttributes.position!==void 0&&(yt=1),U.morphAttributes.normal!==void 0&&(yt=2),U.morphAttributes.color!==void 0&&(yt=3);let Pt,Y,Q,B;if(tt){let Ae=es[tt];Pt=Ae.vertexShader,Y=Ae.fragmentShader}else Pt=S.vertexShader,Y=S.fragmentShader,c.update(S),Q=c.getVertexShaderID(S),B=c.getFragmentShaderID(S);let W=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),vt=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,Ot=!!S.map,lt=!!S.matcap,L=!!Z,bt=!!S.aoMap,gt=!!S.lightMap,mt=!!S.bumpMap,Rt=!!S.normalMap,ae=!!S.displacementMap,K=!!S.emissiveMap,et=!!S.metalnessMap,It=!!S.roughnessMap,Dt=S.anisotropy>0,P=S.clearcoat>0,E=S.dispersion>0,q=S.iridescence>0,it=S.sheen>0,ft=S.transmission>0,at=Dt&&!!S.anisotropyMap,Ht=P&&!!S.clearcoatMap,At=P&&!!S.clearcoatNormalMap,Wt=P&&!!S.clearcoatRoughnessMap,Xt=q&&!!S.iridescenceMap,Mt=q&&!!S.iridescenceThicknessMap,_t=it&&!!S.sheenColorMap,Kt=it&&!!S.sheenRoughnessMap,Jt=!!S.specularMap,Nt=!!S.specularColorMap,de=!!S.specularIntensityMap,G=ft&&!!S.transmissionMap,Et=ft&&!!S.thicknessMap,kt=!!S.gradientMap,Gt=!!S.alphaMap,St=S.alphaTest>0,xt=!!S.alphaHash,Yt=!!S.extensions,fe=As;S.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(fe=i.toneMapping);let ze={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Pt,fragmentShader:Y,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:vt,instancingColor:vt&&N.instanceColor!==null,instancingMorph:vt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Xr,alphaToCoverage:!!S.alphaToCoverage,map:Ot,matcap:lt,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:O,aoMap:bt,lightMap:gt,bumpMap:mt,normalMap:Rt,displacementMap:d&&ae,emissiveMap:K,normalMapObjectSpace:Rt&&S.normalMapType===Mp,normalMapTangentSpace:Rt&&S.normalMapType===j0,metalnessMap:et,roughnessMap:It,anisotropy:Dt,anisotropyMap:at,clearcoat:P,clearcoatMap:Ht,clearcoatNormalMap:At,clearcoatRoughnessMap:Wt,dispersion:E,iridescence:q,iridescenceMap:Xt,iridescenceThicknessMap:Mt,sheen:it,sheenColorMap:_t,sheenRoughnessMap:Kt,specularMap:Jt,specularColorMap:Nt,specularIntensityMap:de,transmission:ft,transmissionMap:G,thicknessMap:Et,gradientMap:kt,opaque:S.transparent===!1&&S.blending===Gr&&S.alphaToCoverage===!1,alphaMap:Gt,alphaTest:St,alphaHash:xt,combine:S.combine,mapUv:Ot&&g(S.map.channel),aoMapUv:bt&&g(S.aoMap.channel),lightMapUv:gt&&g(S.lightMap.channel),bumpMapUv:mt&&g(S.bumpMap.channel),normalMapUv:Rt&&g(S.normalMap.channel),displacementMapUv:ae&&g(S.displacementMap.channel),emissiveMapUv:K&&g(S.emissiveMap.channel),metalnessMapUv:et&&g(S.metalnessMap.channel),roughnessMapUv:It&&g(S.roughnessMap.channel),anisotropyMapUv:at&&g(S.anisotropyMap.channel),clearcoatMapUv:Ht&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:At&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&g(S.sheenRoughnessMap.channel),specularMapUv:Jt&&g(S.specularMap.channel),specularColorMapUv:Nt&&g(S.specularColorMap.channel),specularIntensityMapUv:de&&g(S.specularIntensityMap.channel),transmissionMapUv:G&&g(S.transmissionMap.channel),thicknessMapUv:Et&&g(S.thicknessMap.channel),alphaMapUv:Gt&&g(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Rt||Dt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(Ot||Gt),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&be.getTransfer(S.map.colorSpace)===Re,decodeVideoTextureEmissive:K&&S.emissiveMap.isVideoTexture===!0&&be.getTransfer(S.emissiveMap.colorSpace)===Re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Se,flipSided:S.side===An,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)w.push(A),w.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(v(w,S),_(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let w=m[S.type],A;if(w){let R=es[w];A=nu.clone(R.uniforms)}else A=S.uniforms;return A}function b(S,w){let A;for(let R=0,N=h.length;R<N;R++){let F=h[R];if(F.cacheKey===w){A=F,++A.usedTimes;break}}return A===void 0&&(A=new Lv(i,w,S,r),h.push(A)),A}function M(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function C(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:C}}function Uv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,d,f,m,g,x){let p=o(u,d,f,m,g,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,g,x){let p=o(u,d,f,m,g,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Nv),n.length>1&&n.sort(d||em),s.length>1&&s.sort(d||em)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Fv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new nm,i.set(n,[o])):s>=r.length?(o=new nm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Vt};break;case"SpotLight":e={position:new V,direction:new V,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zv=0;function Vv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hv(i){let t=new Bv,e=Ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new ge,o=new ge;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,g=0,x=0,p=0,v=0,_=0,y=0,b=0,M=0,T=0;l.sort(Vv);for(let S=0,w=l.length;S<w;S++){let A=l[S],R=A.color,N=A.intensity,F=A.distance,U=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*N,u+=R.g*N,d+=R.b*N;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],N);T++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,O=e.get(A);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=A.shadow.matrix,v++}n.directional[f]=k,f++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(R).multiplyScalar(N),k.distance=F,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[g]=k;let Z=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,Z.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[g]=Z.matrix,A.castShadow){let O=e.get(A);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=U,y++}g++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(R).multiplyScalar(N),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[x]=k,x++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let Z=A.shadow,O=e.get(A);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=A.shadow.matrix,_++}n.point[m]=k,m++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(N),k.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[p]=k,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==g||C.rectAreaLength!==x||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==b||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,C.directionalLength=f,C.pointLength=m,C.spotLength=g,C.rectAreaLength=x,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=b,C.numLightProbes=T,n.version=zv++)}function c(l,h){let u=0,d=0,f=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function im(i){let t=new Hv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new im(i),t.set(s,[a])):r>=o.length?(a=new im(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`;function qv(i,t,e){let n=new Ko,s=new le,r=new le,o=new _e,a=new ta({depthPacking:eu}),c=new Qc,l={},h=e.maxTextureSize,u={[_s]:An,[An]:_s,[Se]:Se},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new me(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=N0;let p=this.type;this.render=function(M,T,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ts),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=p!==ts&&this.type===ts,F=p===ts&&this.type!==ts;for(let U=0,k=M.length;U<k;U++){let Z=M[U],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let tt=O.getFrameExtents();if(s.multiply(tt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,O.mapSize.y=r.y)),O.map===null||N===!0||F===!0){let ut=this.type!==ts?{minFilter:Kn,magFilter:Kn}:{};O.map!==null&&O.map.dispose(),O.map=new wi(s.x,s.y,ut),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let rt=O.getViewportCount();for(let ut=0;ut<rt;ut++){let yt=O.getViewport(ut);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),R.viewport(o),O.updateMatrices(Z,ut),n=O.getFrustum(),y(T,C,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===ts&&v(O,C),O.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(S,w,A)};function v(M,T){let C=t.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new wi(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,C,f,g,null)}function _(M,T,C,S){let w=null,A=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)w=A;else if(w=C.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=w.uuid,N=T.uuid,F=l[R];F===void 0&&(F={},l[R]=F);let U=F[N];U===void 0&&(U=w.clone(),F[N]=U,T.addEventListener("dispose",b)),w=U}if(w.visible=T.visible,w.wireframe=T.wireframe,S===ts?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=C}return w}function y(M,T,C,S,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===ts)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let N=t.update(M),F=M.material;if(Array.isArray(F)){let U=N.groups;for(let k=0,Z=U.length;k<Z;k++){let O=U[k],tt=F[O.materialIndex];if(tt&&tt.visible){let rt=_(M,tt,S,w);M.onBeforeShadow(i,M,T,C,N,rt,O),i.renderBufferDirect(C,null,N,rt,M,O),M.onAfterShadow(i,M,T,C,N,rt,O)}}}else if(F.visible){let U=_(M,F,S,w);M.onBeforeShadow(i,M,T,C,N,U,null),i.renderBufferDirect(C,null,N,U,M,null),M.onAfterShadow(i,M,T,C,N,U,null)}}let R=M.children;for(let N=0,F=R.length;N<F;N++)y(R[N],T,C,S,w)}function b(M){M.target.removeEventListener("dispose",b);for(let C in l){let S=l[C],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var Yv={[uh]:fh,[dh]:gh,[ph]:xh,[Wr]:mh,[fh]:uh,[gh]:dh,[xh]:ph,[mh]:Wr};function Zv(i,t){function e(){let G=!1,Et=new _e,kt=null,Gt=new _e(0,0,0,0);return{setMask:function(St){kt!==St&&!G&&(i.colorMask(St,St,St,St),kt=St)},setLocked:function(St){G=St},setClear:function(St,xt,Yt,fe,ze){ze===!0&&(St*=fe,xt*=fe,Yt*=fe),Et.set(St,xt,Yt,fe),Gt.equals(Et)===!1&&(i.clearColor(St,xt,Yt,fe),Gt.copy(Et))},reset:function(){G=!1,kt=null,Gt.set(-1,0,0,0)}}}function n(){let G=!1,Et=!1,kt=null,Gt=null,St=null;return{setReversed:function(xt){if(Et!==xt){let Yt=t.get("EXT_clip_control");xt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Et=xt;let fe=St;St=null,this.setClear(fe)}},getReversed:function(){return Et},setTest:function(xt){xt?W(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(xt){kt!==xt&&!G&&(i.depthMask(xt),kt=xt)},setFunc:function(xt){if(Et&&(xt=Yv[xt]),Gt!==xt){switch(xt){case uh:i.depthFunc(i.NEVER);break;case fh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case ph:i.depthFunc(i.EQUAL);break;case mh:i.depthFunc(i.GEQUAL);break;case gh:i.depthFunc(i.GREATER);break;case xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=xt}},setLocked:function(xt){G=xt},setClear:function(xt){St!==xt&&(Et&&(xt=1-xt),i.clearDepth(xt),St=xt)},reset:function(){G=!1,kt=null,Gt=null,St=null,Et=!1}}}function s(){let G=!1,Et=null,kt=null,Gt=null,St=null,xt=null,Yt=null,fe=null,ze=null;return{setTest:function(Ae){G||(Ae?W(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Ae){Et!==Ae&&!G&&(i.stencilMask(Ae),Et=Ae)},setFunc:function(Ae,hs,Ji){(kt!==Ae||Gt!==hs||St!==Ji)&&(i.stencilFunc(Ae,hs,Ji),kt=Ae,Gt=hs,St=Ji)},setOp:function(Ae,hs,Ji){(xt!==Ae||Yt!==hs||fe!==Ji)&&(i.stencilOp(Ae,hs,Ji),xt=Ae,Yt=hs,fe=Ji)},setLocked:function(Ae){G=Ae},setClear:function(Ae){ze!==Ae&&(i.clearStencil(Ae),ze=Ae)},reset:function(){G=!1,Et=null,kt=null,Gt=null,St=null,xt=null,Yt=null,fe=null,ze=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,v=null,_=null,y=null,b=null,M=null,T=new Vt(0,0,0),C=0,S=!1,w=null,A=null,R=null,N=null,F=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=Z>=2);let tt=null,rt={},ut=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),Pt=new _e().fromArray(ut),Y=new _e().fromArray(yt);function Q(G,Et,kt,Gt){let St=new Uint8Array(4),xt=i.createTexture();i.bindTexture(G,xt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<kt;Yt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(Et+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return xt}let B={};B[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Wr),mt(!1),Rt(U0),W(i.CULL_FACE),bt(Ts);function W(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function pt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function vt(G,Et){return u[G]!==Et?(i.bindFramebuffer(G,Et),u[G]=Et,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function ht(G,Et){let kt=f,Gt=!1;if(G){kt=d.get(Et),kt===void 0&&(kt=[],d.set(Et,kt));let St=G.textures;if(kt.length!==St.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Yt=St.length;xt<Yt;xt++)kt[xt]=i.COLOR_ATTACHMENT0+xt;kt.length=St.length,Gt=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(kt)}function Ot(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let lt={[rr]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};lt[Jd]=i.MIN,lt[$d]=i.MAX;let L={[Qd]:i.ZERO,[Kd]:i.ONE,[tp]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(G,Et,kt,Gt,St,xt,Yt,fe,ze,Ae){if(G===Ts){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(W(i.BLEND),g=!0),G!==Yd){if(G!==x||Ae!==S){if((p!==rr||y!==rr)&&(i.blendEquation(i.FUNC_ADD),p=rr,y=rr),Ae)switch(G){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.ONE,i.ONE);break;case F0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case B0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case F0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case B0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,_=null,b=null,M=null,T.set(0,0,0),C=0,x=G,S=Ae}return}St=St||Et,xt=xt||kt,Yt=Yt||Gt,(Et!==p||St!==y)&&(i.blendEquationSeparate(lt[Et],lt[St]),p=Et,y=St),(kt!==v||Gt!==_||xt!==b||Yt!==M)&&(i.blendFuncSeparate(L[kt],L[Gt],L[xt],L[Yt]),v=kt,_=Gt,b=xt,M=Yt),(fe.equals(T)===!1||ze!==C)&&(i.blendColor(fe.r,fe.g,fe.b,ze),T.copy(fe),C=ze),x=G,S=!1}function gt(G,Et){G.side===Se?pt(i.CULL_FACE):W(i.CULL_FACE);let kt=G.side===An;Et&&(kt=!kt),mt(kt),G.blending===Gr&&G.transparent===!1?bt(Ts):bt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Gt=G.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),K(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(G){w!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),w=G)}function Rt(G){G!==Xd?(W(i.CULL_FACE),G!==A&&(G===U0?i.cullFace(i.BACK):G===qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),A=G}function ae(G){G!==R&&(k&&i.lineWidth(G),R=G)}function K(G,Et,kt){G?(W(i.POLYGON_OFFSET_FILL),(N!==Et||F!==kt)&&(i.polygonOffset(Et,kt),N=Et,F=kt)):pt(i.POLYGON_OFFSET_FILL)}function et(G){G?W(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function It(G){G===void 0&&(G=i.TEXTURE0+U-1),tt!==G&&(i.activeTexture(G),tt=G)}function Dt(G,Et,kt){kt===void 0&&(tt===null?kt=i.TEXTURE0+U-1:kt=tt);let Gt=rt[kt];Gt===void 0&&(Gt={type:void 0,texture:void 0},rt[kt]=Gt),(Gt.type!==G||Gt.texture!==Et)&&(tt!==kt&&(i.activeTexture(kt),tt=kt),i.bindTexture(G,Et||B[G]),Gt.type=G,Gt.texture=Et)}function P(){let G=rt[tt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(G){Pt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Pt.copy(G))}function Kt(G){Y.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Y.copy(G))}function Jt(G,Et){let kt=l.get(Et);kt===void 0&&(kt=new WeakMap,l.set(Et,kt));let Gt=kt.get(G);Gt===void 0&&(Gt=i.getUniformBlockIndex(Et,G.name),kt.set(G,Gt))}function Nt(G,Et){let Gt=l.get(Et).get(G);c.get(Et)!==Gt&&(i.uniformBlockBinding(Et,Gt,G.__bindingPointIndex),c.set(Et,Gt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,rt={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,v=null,_=null,y=null,b=null,M=null,T=new Vt(0,0,0),C=0,S=!1,w=null,A=null,R=null,N=null,F=null,Pt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:pt,bindFramebuffer:vt,drawBuffers:ht,useProgram:Ot,setBlending:bt,setMaterial:gt,setFlipSided:mt,setCullFace:Rt,setLineWidth:ae,setPolygonOffset:K,setScissorTest:et,activeTexture:It,bindTexture:Dt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:Xt,texImage3D:Mt,updateUBOMapping:Jt,uniformBlockBinding:Nt,texStorage2D:At,texStorage3D:Wt,texSubImage2D:it,texSubImage3D:ft,compressedTexSubImage2D:at,compressedTexSubImage3D:Ht,scissor:_t,viewport:Kt,reset:de}}function jv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return f?new OffscreenCanvas(P,E):el("canvas")}function g(P,E,q){let it=1,ft=Dt(P);if((ft.width>q||ft.height>q)&&(it=q/Math.max(ft.width,ft.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let at=Math.floor(it*ft.width),Ht=Math.floor(it*ft.height);u===void 0&&(u=m(at,Ht));let At=E?m(at,Ht):u;return At.width=at,At.height=Ht,At.getContext("2d").drawImage(P,0,0,at,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+at+"x"+Ht+")."),At}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,E,q,it,ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=E;if(E===i.RED&&(q===i.FLOAT&&(at=i.R32F),q===i.HALF_FLOAT&&(at=i.R16F),q===i.UNSIGNED_BYTE&&(at=i.R8)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(at=i.R8UI),q===i.UNSIGNED_SHORT&&(at=i.R16UI),q===i.UNSIGNED_INT&&(at=i.R32UI),q===i.BYTE&&(at=i.R8I),q===i.SHORT&&(at=i.R16I),q===i.INT&&(at=i.R32I)),E===i.RG&&(q===i.FLOAT&&(at=i.RG32F),q===i.HALF_FLOAT&&(at=i.RG16F),q===i.UNSIGNED_BYTE&&(at=i.RG8)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(at=i.RG8UI),q===i.UNSIGNED_SHORT&&(at=i.RG16UI),q===i.UNSIGNED_INT&&(at=i.RG32UI),q===i.BYTE&&(at=i.RG8I),q===i.SHORT&&(at=i.RG16I),q===i.INT&&(at=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(at=i.RGB8UI),q===i.UNSIGNED_SHORT&&(at=i.RGB16UI),q===i.UNSIGNED_INT&&(at=i.RGB32UI),q===i.BYTE&&(at=i.RGB8I),q===i.SHORT&&(at=i.RGB16I),q===i.INT&&(at=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),q===i.UNSIGNED_INT&&(at=i.RGBA32UI),q===i.BYTE&&(at=i.RGBA8I),q===i.SHORT&&(at=i.RGBA16I),q===i.INT&&(at=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),E===i.RGBA){let Ht=ft?Ka:be.getTransfer(it);q===i.FLOAT&&(at=i.RGBA32F),q===i.HALF_FLOAT&&(at=i.RGBA16F),q===i.UNSIGNED_BYTE&&(at=Ht===Re?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(P,E){let q;return P?E===null||E===ur||E===sa?q=i.DEPTH24_STENCIL8:E===zi?q=i.DEPTH32F_STENCIL8:E===ia&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ur||E===sa?q=i.DEPTH_COMPONENT24:E===zi?q=i.DEPTH_COMPONENT32F:E===ia&&(q=i.DEPTH_COMPONENT16),q}function b(P,E){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kn&&P.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function M(P){let E=P.target;E.removeEventListener("dispose",M),C(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),w(E)}function C(P){let E=n.get(P);if(E.__webglInit===void 0)return;let q=P.source,it=d.get(q);if(it){let ft=it[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(P),Object.keys(it).length===0&&d.delete(q)}n.remove(P)}function S(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let q=P.source,it=d.get(q);delete it[E.__cacheKey],o.memory.textures--}function w(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let ft=0;ft<E.__webglFramebuffer[it].length;ft++)i.deleteFramebuffer(E.__webglFramebuffer[it][ft]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=P.textures;for(let it=0,ft=q.length;it<ft;it++){let at=n.get(q[it]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(q[it])}n.remove(P)}let A=0;function R(){A=0}function N(){let P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function F(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function U(P,E){let q=n.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function k(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){B(q,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function Z(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){B(q,P,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function O(P,E){let q=n.get(P);if(P.version>0&&q.__version!==P.version){W(q,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let tt={[Qi]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},rt={[Kn]:i.NEAREST,[vp]:i.NEAREST_MIPMAP_NEAREST,[bl]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[vh]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},ut={[Sp]:i.NEVER,[Rp]:i.ALWAYS,[wp]:i.LESS,[J0]:i.LEQUAL,[Tp]:i.EQUAL,[Cp]:i.GEQUAL,[Ap]:i.GREATER,[Ep]:i.NOTEQUAL};function yt(P,E){if(E.type===zi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===wn||E.magFilter===vh||E.magFilter===bl||E.magFilter===Ti||E.minFilter===wn||E.minFilter===vh||E.minFilter===bl||E.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,tt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,tt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,tt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kn||E.minFilter!==bl&&E.minFilter!==Ti||E.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Pt(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",M));let it=E.source,ft=d.get(it);ft===void 0&&(ft={},d.set(it,ft));let at=F(E);if(at!==P.__cacheKey){ft[at]===void 0&&(ft[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ft[at].usedTimes++;let Ht=ft[P.__cacheKey];Ht!==void 0&&(ft[P.__cacheKey].usedTimes--,Ht.usedTimes===0&&S(E)),P.__cacheKey=at,P.__webglTexture=ft[at].texture}return q}function Y(P,E,q){return Math.floor(Math.floor(P/q)/E)}function Q(P,E,q,it){let at=P.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,it,E.data);else{at.sort((Mt,_t)=>Mt.start-_t.start);let Ht=0;for(let Mt=1;Mt<at.length;Mt++){let _t=at[Ht],Kt=at[Mt],Jt=_t.start+_t.count,Nt=Y(Kt.start,E.width,4),de=Y(_t.start,E.width,4);Kt.start<=Jt+1&&Nt===de&&Y(Kt.start+Kt.count-1,E.width,4)===Nt?_t.count=Math.max(_t.count,Kt.start+Kt.count-_t.start):(++Ht,at[Ht]=Kt)}at.length=Ht+1;let At=i.getParameter(i.UNPACK_ROW_LENGTH),Wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Xt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Mt=0,_t=at.length;Mt<_t;Mt++){let Kt=at[Mt],Jt=Math.floor(Kt.start/4),Nt=Math.ceil(Kt.count/4),de=Jt%E.width,G=Math.floor(Jt/E.width),Et=Nt,kt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,de),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,de,G,Et,kt,q,it,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,At),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Xt)}}function B(P,E,q){let it=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=i.TEXTURE_3D);let ft=Pt(P,E),at=E.source;e.bindTexture(it,P.__webglTexture,i.TEXTURE0+q);let Ht=n.get(at);if(at.version!==Ht.__version||ft===!0){e.activeTexture(i.TEXTURE0+q);let At=be.getPrimaries(be.workingColorSpace),Wt=E.colorSpace===Es?null:be.getPrimaries(E.colorSpace),Xt=E.colorSpace===Es||At===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Mt=g(E.image,!1,s.maxTextureSize);Mt=It(E,Mt);let _t=r.convert(E.format,E.colorSpace),Kt=r.convert(E.type),Jt=_(E.internalFormat,_t,Kt,E.colorSpace,E.isVideoTexture);yt(it,E);let Nt,de=E.mipmaps,G=E.isVideoTexture!==!0,Et=Ht.__version===void 0||ft===!0,kt=at.dataReady,Gt=b(E,Mt);if(E.isDepthTexture)Jt=y(E.format===ra,E.type),Et&&(G?e.texStorage2D(i.TEXTURE_2D,1,Jt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Jt,Mt.width,Mt.height,0,_t,Kt,null));else if(E.isDataTexture)if(de.length>0){G&&Et&&e.texStorage2D(i.TEXTURE_2D,Gt,Jt,de[0].width,de[0].height);for(let St=0,xt=de.length;St<xt;St++)Nt=de[St],G?kt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Nt.width,Nt.height,_t,Kt,Nt.data):e.texImage2D(i.TEXTURE_2D,St,Jt,Nt.width,Nt.height,0,_t,Kt,Nt.data);E.generateMipmaps=!1}else G?(Et&&e.texStorage2D(i.TEXTURE_2D,Gt,Jt,Mt.width,Mt.height),kt&&Q(E,Mt,_t,Kt)):e.texImage2D(i.TEXTURE_2D,0,Jt,Mt.width,Mt.height,0,_t,Kt,Mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Jt,de[0].width,de[0].height,Mt.depth);for(let St=0,xt=de.length;St<xt;St++)if(Nt=de[St],E.format!==Ai)if(_t!==null)if(G){if(kt)if(E.layerUpdates.size>0){let Yt=nf(Nt.width,Nt.height,E.format,E.type);for(let fe of E.layerUpdates){let ze=Nt.data.subarray(fe*Yt/Nt.data.BYTES_PER_ELEMENT,(fe+1)*Yt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,fe,Nt.width,Nt.height,1,_t,ze)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Nt.width,Nt.height,Mt.depth,_t,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,Jt,Nt.width,Nt.height,Mt.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Nt.width,Nt.height,Mt.depth,_t,Kt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,Jt,Nt.width,Nt.height,Mt.depth,0,_t,Kt,Nt.data)}else{G&&Et&&e.texStorage2D(i.TEXTURE_2D,Gt,Jt,de[0].width,de[0].height);for(let St=0,xt=de.length;St<xt;St++)Nt=de[St],E.format!==Ai?_t!==null?G?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,Nt.width,Nt.height,_t,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,Jt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?kt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Nt.width,Nt.height,_t,Kt,Nt.data):e.texImage2D(i.TEXTURE_2D,St,Jt,Nt.width,Nt.height,0,_t,Kt,Nt.data)}else if(E.isDataArrayTexture)if(G){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Jt,Mt.width,Mt.height,Mt.depth),kt)if(E.layerUpdates.size>0){let St=nf(Mt.width,Mt.height,E.format,E.type);for(let xt of E.layerUpdates){let Yt=Mt.data.subarray(xt*St/Mt.data.BYTES_PER_ELEMENT,(xt+1)*St/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,_t,Kt,Yt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,_t,Kt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,Mt.width,Mt.height,Mt.depth,0,_t,Kt,Mt.data);else if(E.isData3DTexture)G?(Et&&e.texStorage3D(i.TEXTURE_3D,Gt,Jt,Mt.width,Mt.height,Mt.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,_t,Kt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,Mt.width,Mt.height,Mt.depth,0,_t,Kt,Mt.data);else if(E.isFramebufferTexture){if(Et)if(G)e.texStorage2D(i.TEXTURE_2D,Gt,Jt,Mt.width,Mt.height);else{let St=Mt.width,xt=Mt.height;for(let Yt=0;Yt<Gt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,Jt,St,xt,0,_t,Kt,null),St>>=1,xt>>=1}}else if(de.length>0){if(G&&Et){let St=Dt(de[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Jt,St.width,St.height)}for(let St=0,xt=de.length;St<xt;St++)Nt=de[St],G?kt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,_t,Kt,Nt):e.texImage2D(i.TEXTURE_2D,St,Jt,_t,Kt,Nt);E.generateMipmaps=!1}else if(G){if(Et){let St=Dt(Mt);e.texStorage2D(i.TEXTURE_2D,Gt,Jt,St.width,St.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Kt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Jt,_t,Kt,Mt);x(E)&&p(it),Ht.__version=at.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function W(P,E,q){if(E.image.length!==6)return;let it=Pt(P,E),ft=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let at=n.get(ft);if(ft.version!==at.__version||it===!0){e.activeTexture(i.TEXTURE0+q);let Ht=be.getPrimaries(be.workingColorSpace),At=E.colorSpace===Es?null:be.getPrimaries(E.colorSpace),Wt=E.colorSpace===Es||Ht===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Xt=E.isCompressedTexture||E.image[0].isCompressedTexture,Mt=E.image[0]&&E.image[0].isDataTexture,_t=[];for(let xt=0;xt<6;xt++)!Xt&&!Mt?_t[xt]=g(E.image[xt],!0,s.maxCubemapSize):_t[xt]=Mt?E.image[xt].image:E.image[xt],_t[xt]=It(E,_t[xt]);let Kt=_t[0],Jt=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),de=_(E.internalFormat,Jt,Nt,E.colorSpace),G=E.isVideoTexture!==!0,Et=at.__version===void 0||it===!0,kt=ft.dataReady,Gt=b(E,Kt);yt(i.TEXTURE_CUBE_MAP,E);let St;if(Xt){G&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,de,Kt.width,Kt.height);for(let xt=0;xt<6;xt++){St=_t[xt].mipmaps;for(let Yt=0;Yt<St.length;Yt++){let fe=St[Yt];E.format!==Ai?Jt!==null?G?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,0,0,fe.width,fe.height,Jt,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,0,0,fe.width,fe.height,Jt,Nt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,de,fe.width,fe.height,0,Jt,Nt,fe.data)}}}else{if(St=E.mipmaps,G&&Et){St.length>0&&Gt++;let xt=Dt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,de,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){G?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,_t[xt].width,_t[xt].height,Jt,Nt,_t[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,de,_t[xt].width,_t[xt].height,0,Jt,Nt,_t[xt].data);for(let Yt=0;Yt<St.length;Yt++){let ze=St[Yt].image[xt].image;G?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,0,0,ze.width,ze.height,Jt,Nt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,de,ze.width,ze.height,0,Jt,Nt,ze.data)}}else{G?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Jt,Nt,_t[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,de,Jt,Nt,_t[xt]);for(let Yt=0;Yt<St.length;Yt++){let fe=St[Yt];G?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,0,0,Jt,Nt,fe.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,de,Jt,Nt,fe.image[xt])}}}x(E)&&p(i.TEXTURE_CUBE_MAP),at.__version=ft.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function pt(P,E,q,it,ft,at){let Ht=r.convert(q.format,q.colorSpace),At=r.convert(q.type),Wt=_(q.internalFormat,Ht,At,q.colorSpace),Xt=n.get(E),Mt=n.get(q);if(Mt.__renderTarget=E,!Xt.__hasExternalTextures){let _t=Math.max(1,E.width>>at),Kt=Math.max(1,E.height>>at);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,at,Wt,_t,Kt,E.depth,0,Ht,At,null):e.texImage2D(ft,at,Wt,_t,Kt,0,Ht,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),K(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ft,Mt.__webglTexture,0,ae(E)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ft,Mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(P,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let it=E.depthTexture,ft=it&&it.isDepthTexture?it.type:null,at=y(E.stencilBuffer,ft),Ht=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=ae(E);K(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,at,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,at,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,at,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,P)}else{let it=E.textures;for(let ft=0;ft<it.length;ft++){let at=it[ft],Ht=r.convert(at.format,at.colorSpace),At=r.convert(at.type),Wt=_(at.internalFormat,Ht,At,at.colorSpace),Xt=ae(E);q&&K(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Wt,E.width,E.height):K(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,Wt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let ft=it.__webglTexture,at=ae(E);if(E.depthTexture.format===qo)K(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(E.depthTexture.format===ra)K(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Ot(P){let E=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",ft)};it.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=it}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let it=P.texture.mipmaps;it&&it.length>0?ht(E.__webglFramebuffer[0],P):ht(E.__webglFramebuffer,P)}else if(q){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=i.createRenderbuffer(),vt(E.__webglDepthbuffer[it],P,!1);else{let ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,at)}}else{let it=P.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),vt(E.__webglDepthbuffer,P,!1);else{let ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,E,q){let it=n.get(P);E!==void 0&&pt(it.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ot(P)}function L(P){let E=P.texture,q=n.get(P),it=n.get(E);P.addEventListener("dispose",T);let ft=P.textures,at=P.isWebGLCubeRenderTarget===!0,Ht=ft.length>1;if(Ht||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=E.version,o.memory.textures++),at){q.__webglFramebuffer=[];for(let At=0;At<6;At++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[At]=[];for(let Wt=0;Wt<E.mipmaps.length;Wt++)q.__webglFramebuffer[At][Wt]=i.createFramebuffer()}else q.__webglFramebuffer[At]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let At=0;At<E.mipmaps.length;At++)q.__webglFramebuffer[At]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let At=0,Wt=ft.length;At<Wt;At++){let Xt=n.get(ft[At]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&K(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let At=0;At<ft.length;At++){let Wt=ft[At];q.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[At]);let Xt=r.convert(Wt.format,Wt.colorSpace),Mt=r.convert(Wt.type),_t=_(Wt.internalFormat,Xt,Mt,Wt.colorSpace,P.isXRRenderTarget===!0),Kt=ae(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,_t,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,q.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),yt(i.TEXTURE_CUBE_MAP,E);for(let At=0;At<6;At++)if(E.mipmaps&&E.mipmaps.length>0)for(let Wt=0;Wt<E.mipmaps.length;Wt++)pt(q.__webglFramebuffer[At][Wt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Wt);else pt(q.__webglFramebuffer[At],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);x(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let At=0,Wt=ft.length;At<Wt;At++){let Xt=ft[At],Mt=n.get(Xt),_t=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Mt.__webglTexture),yt(_t,Xt),pt(q.__webglFramebuffer,P,Xt,i.COLOR_ATTACHMENT0+At,_t,0),x(Xt)&&p(_t)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,it.__webglTexture),yt(At,E),E.mipmaps&&E.mipmaps.length>0)for(let Wt=0;Wt<E.mipmaps.length;Wt++)pt(q.__webglFramebuffer[Wt],P,E,i.COLOR_ATTACHMENT0,At,Wt);else pt(q.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,At,0);x(E)&&p(At),e.unbindTexture()}P.depthBuffer&&Ot(P)}function bt(P){let E=P.textures;for(let q=0,it=E.length;q<it;q++){let ft=E[q];if(x(ft)){let at=v(P),Ht=n.get(ft).__webglTexture;e.bindTexture(at,Ht),p(at),e.unbindTexture()}}}let gt=[],mt=[];function Rt(P){if(P.samples>0){if(K(P)===!1){let E=P.textures,q=P.width,it=P.height,ft=i.COLOR_BUFFER_BIT,at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(P),At=E.length>1;if(At)for(let Xt=0;Xt<E.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let Wt=P.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Xt=0;Xt<E.length;Xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Xt]);let Mt=n.get(E[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,q,it,0,0,q,it,ft,i.NEAREST),c===!0&&(gt.length=0,mt.length=0,gt.push(i.COLOR_ATTACHMENT0+Xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(gt.push(at),mt.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,mt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Xt=0;Xt<E.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Xt]);let Mt=n.get(E[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ae(P){return Math.min(s.maxSamples,P.samples)}function K(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function et(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function It(P,E){let q=P.colorSpace,it=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Xr&&q!==Es&&(be.getTransfer(q)===Re?(it!==Ai||ft!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=lt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=K}function Jv(i,t){function e(n,s=Es){let r,o=be.getTransfer(s);if(n===Oi)return i.UNSIGNED_BYTE;if(n===Mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===W0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===X0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===H0)return i.BYTE;if(n===G0)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===bh)return i.INT;if(n===ur)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===q0)return i.ALPHA;if(n===Y0)return i.RGB;if(n===Ai)return i.RGBA;if(n===qo)return i.DEPTH_COMPONENT;if(n===ra)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===wh)return i.RED_INTEGER;if(n===Z0)return i.RG;if(n===Th)return i.RG_INTEGER;if(n===Ah)return i.RGBA_INTEGER;if(n===Ml||n===Sl||n===wl||n===Tl)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eh||n===Ch||n===Rh||n===Ih)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ph||n===Lh||n===Dh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ph||n===Lh)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kh||n===Uh||n===Nh||n===Fh||n===Bh||n===Oh||n===zh||n===Vh||n===Hh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zh||n===jh||n===Jh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zh)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===Qh||n===Kh||n===tu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:$v,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends vs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new gf,p={},v=e.getContextAttributes(),_=null,y=null,b=[],M=[],T=new le,C=null,S=new fn;S.viewport=new _e;let w=new fn;w.viewport=new _e;let A=[S,w],R=new ch,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=b[B];return W===void 0&&(W=new $o,b[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=b[B];return W===void 0&&(W=new $o,b[B]=W),W.getGripSpace()},this.getHand=function(B){let W=b[B];return W===void 0&&(W=new $o,b[B]=W),W.getHandSpace()};function U(B){let W=M.indexOf(B.inputSource);if(W===-1)return;let pt=b[W];pt!==void 0&&(pt.update(B.inputSource,B.frame,l||o),pt.dispatchEvent({type:B.type,data:B.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let B=0;B<b.length;B++){let W=M[B];W!==null&&(M[B]=null,b[B].disconnect(W))}N=null,F=null,x.reset();for(let B in p)delete p[B];t.setRenderTarget(_),f=null,d=null,u=null,s=null,y=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,vt=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?ra:qo,vt=v.stencil?sa:ur);let Ot={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new wi(d.textureWidth,d.textureHeight,{format:Ai,type:Oi,depthTexture:new fl(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wi(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(B){for(let W=0;W<B.removed.length;W++){let pt=B.removed[W],vt=M.indexOf(pt);vt>=0&&(M[vt]=null,b[vt].disconnect(pt))}for(let W=0;W<B.added.length;W++){let pt=B.added[W],vt=M.indexOf(pt);if(vt===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=M.length){M.push(pt),vt=Ot;break}else if(M[Ot]===null){M[Ot]=pt,vt=Ot;break}if(vt===-1)break}let ht=b[vt];ht&&ht.connect(pt)}}let O=new V,tt=new V;function rt(B,W,pt){O.setFromMatrixPosition(W.matrixWorld),tt.setFromMatrixPosition(pt.matrixWorld);let vt=O.distanceTo(tt),ht=W.projectionMatrix.elements,Ot=pt.projectionMatrix.elements,lt=ht[14]/(ht[10]-1),L=ht[14]/(ht[10]+1),bt=(ht[9]+1)/ht[5],gt=(ht[9]-1)/ht[5],mt=(ht[8]-1)/ht[0],Rt=(Ot[8]+1)/Ot[0],ae=lt*mt,K=lt*Rt,et=vt/(-mt+Rt),It=et*-mt;if(W.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(It),B.translateZ(et),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ht[10]===-1)B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Dt=lt+et,P=L+et,E=ae-It,q=K+(vt-It),it=bt*L/P*Dt,ft=gt*L/P*Dt;B.projectionMatrix.makePerspective(E,q,it,ft,Dt,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ut(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let W=B.near,pt=B.far;x.texture!==null&&(x.depthNear>0&&(W=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),R.near=w.near=S.near=W,R.far=w.far=S.far=pt,(N!==R.near||F!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,F=R.far),R.layers.mask=B.layers.mask|6,S.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let vt=B.parent,ht=R.cameras;ut(R,vt);for(let Ot=0;Ot<ht.length;Ot++)ut(ht[Ot],vt);ht.length===2?rt(R,S,w):R.projectionMatrix.copy(S.projectionMatrix),yt(B,R,vt)};function yt(B,W,pt){pt===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy(pt.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Wc*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(B){return p[B]};let Pt=null;function Y(B,W){if(h=W.getViewerPose(l||o),m=W,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let vt=!1;pt.length!==R.cameras.length&&(R.cameras.length=0,vt=!0);for(let L=0;L<pt.length;L++){let bt=pt[L],gt=null;if(f!==null)gt=f.getViewport(bt);else{let Rt=u.getViewSubImage(d,bt);gt=Rt.viewport,L===0&&(t.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(y))}let mt=A[L];mt===void 0&&(mt=new fn,mt.layers.enable(L),mt.viewport=new _e,A[L]=mt),mt.matrix.fromArray(bt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(bt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(gt.x,gt.y,gt.width,gt.height),L===0&&(R.matrix.copy(mt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),vt===!0&&R.cameras.push(mt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(pt[0]);L&&L.isValid&&L.texture&&x.init(L,s.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<pt.length;L++){let bt=pt[L].camera;if(bt){let gt=p[bt];gt||(gt=new dl,p[bt]=gt);let mt=u.getCameraImage(bt);gt.sourceTexture=mt}}}}for(let pt=0;pt<b.length;pt++){let vt=M[pt],ht=b[pt];vt!==null&&ht!==void 0&&ht.update(vt,W,l||o)}Pt&&Pt(B,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),m=null}let Q=new sm;Q.setAnimationLoop(Y),this.setAnimationLoop=function(B){Pt=B},this.dispose=function(){}}},to=new Ui,Kv=new ge;function t3(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,K0(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,v,_):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===An&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===An&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(x.envMap.value=_,to.copy(y),to.x*=-1,to.y*=-1,to.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),x.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(to)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,v,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=_*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,v){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e3(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(m(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",x));let b=_.program;n.updateUBOMapping(v,b);let M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),b=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,T=y.length;M<T;M++){let C=Array.isArray(y[M])?y[M]:[y[M]];for(let S=0,w=C.length;S<w;S++){let A=C[S];if(f(A,M,S,b)===!0){let R=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],F=0;for(let U=0;U<N.length;U++){let k=N[U],Z=g(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,R+F,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,F),F+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,y,b){let M=v.value,T=_+"_"+y;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let C=b[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return b[T]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function m(v){let _=v.uniforms,y=0,b=16;for(let T=0,C=_.length;T<C;T++){let S=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,A=S.length;w<A;w++){let R=S[w],N=Array.isArray(R.value)?R.value:[R.value];for(let F=0,U=N.length;F<U;F++){let k=N[F],Z=g(k),O=y%b,tt=O%Z.boundary,rt=O+tt;y+=tt,rt!==0&&b-rt<Z.storage&&(y+=b-rt),R.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=Z.storage}}}let M=y%b;return M>0&&(y+=b-M),v.__size=y,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function x(v){let _=v.target;_.removeEventListener("dispose",x);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ha=class{constructor(t={}){let{canvas:e=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=je;let M=0,T=0,C=null,S=-1,w=null,A=new _e,R=new _e,N=null,F=new Vt(0),U=0,k=e.width,Z=e.height,O=1,tt=null,rt=null,ut=new _e(0,0,k,Z),yt=new _e(0,0,k,Z),Pt=!1,Y=new Ko,Q=!1,B=!1,W=new ge,pt=new V,vt=new _e,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function lt(){return C===null?O:1}let L=n;function bt(I,j){return e.getContext(I,j)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",St,!1),L===null){let j="webgl2";if(L=bt(j,I),L===null)throw bt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let gt,mt,Rt,ae,K,et,It,Dt,P,E,q,it,ft,at,Ht,At,Wt,Xt,Mt,_t,Kt,Jt,Nt,de;function G(){gt=new __(L),gt.init(),Jt=new Jv(L,gt),mt=new f_(L,gt,t,Jt),Rt=new Zv(L,gt),mt.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),ae=new M_(L),K=new Uv,et=new jv(L,gt,Rt,K,mt,Jt,ae),It=new p_(y),Dt=new y_(y),P=new C2(L),Nt=new h_(L,P),E=new v_(L,P,ae,Nt),q=new w_(L,E,P,ae),Mt=new S_(L,mt,et),At=new d_(K),it=new kv(y,It,Dt,gt,mt,Nt,At),ft=new t3(y,K),at=new Fv,Ht=new Gv(gt),Xt=new c_(y,It,Dt,Rt,q,f,c),Wt=new qv(y,q,mt),de=new e3(L,ae,mt,Rt),_t=new u_(L,gt,ae),Kt=new b_(L,gt,ae),ae.programs=it.programs,y.capabilities=mt,y.extensions=gt,y.properties=K,y.renderLists=at,y.shadowMap=Wt,y.state=Rt,y.info=ae}G();let Et=new xf(y,L);this.xr=Et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=gt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=gt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(k,Z,!1))},this.getSize=function(I){return I.set(k,Z)},this.setSize=function(I,j,st=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,Z=j,e.width=Math.floor(I*O),e.height=Math.floor(j*O),st===!0&&(e.style.width=I+"px",e.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(k*O,Z*O).floor()},this.setDrawingBufferSize=function(I,j,st){k=I,Z=j,O=st,e.width=Math.floor(I*st),e.height=Math.floor(j*st),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(ut)},this.setViewport=function(I,j,st,ot){I.isVector4?ut.set(I.x,I.y,I.z,I.w):ut.set(I,j,st,ot),Rt.viewport(A.copy(ut).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(yt)},this.setScissor=function(I,j,st,ot){I.isVector4?yt.set(I.x,I.y,I.z,I.w):yt.set(I,j,st,ot),Rt.scissor(R.copy(yt).multiplyScalar(O).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(I){Rt.setScissorTest(Pt=I)},this.setOpaqueSort=function(I){tt=I},this.setTransparentSort=function(I){rt=I},this.getClearColor=function(I){return I.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,st=!0){let ot=0;if(I){let J=!1;if(C!==null){let wt=C.texture.format;J=wt===Ah||wt===Th||wt===wh}if(J){let wt=C.texture.type,Ft=wt===Oi||wt===ur||wt===ia||wt===sa||wt===Mh||wt===Sh,qt=Xt.getClearColor(),zt=Xt.getClearAlpha(),se=qt.r,re=qt.g,te=qt.b;Ft?(m[0]=se,m[1]=re,m[2]=te,m[3]=zt,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=se,g[1]=re,g[2]=te,g[3]=zt,L.clearBufferiv(L.COLOR,0,g))}else ot|=L.COLOR_BUFFER_BIT}j&&(ot|=L.DEPTH_BUFFER_BIT),st&&(ot|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Xt.dispose(),at.dispose(),Ht.dispose(),K.dispose(),It.dispose(),Dt.dispose(),q.dispose(),Nt.dispose(),de.dispose(),it.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ji),Et.removeEventListener("sessionend",ud),Nr.stop()};function kt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=ae.autoReset,j=Wt.enabled,st=Wt.autoUpdate,ot=Wt.needsUpdate,J=Wt.type;G(),ae.autoReset=I,Wt.enabled=j,Wt.autoUpdate=st,Wt.needsUpdate=ot,Wt.type=J}function St(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xt(I){let j=I.target;j.removeEventListener("dispose",xt),Yt(j)}function Yt(I){fe(I),K.remove(I)}function fe(I){let j=K.get(I).programs;j!==void 0&&(j.forEach(function(st){it.releaseProgram(st)}),I.isShaderMaterial&&it.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,st,ot,J,wt){j===null&&(j=ht);let Ft=J.isMesh&&J.matrixWorld.determinant()<0,qt=Hg(I,j,st,ot,J);Rt.setMaterial(ot,Ft);let zt=st.index,se=1;if(ot.wireframe===!0){if(zt=E.getWireframeAttribute(st),zt===void 0)return;se=2}let re=st.drawRange,te=st.attributes.position,xe=re.start*se,ke=(re.start+re.count)*se;wt!==null&&(xe=Math.max(xe,wt.start*se),ke=Math.min(ke,(wt.start+wt.count)*se)),zt!==null?(xe=Math.max(xe,0),ke=Math.min(ke,zt.count)):te!=null&&(xe=Math.max(xe,0),ke=Math.min(ke,te.count));let nn=ke-xe;if(nn<0||nn===1/0)return;Nt.setup(J,ot,qt,st,zt);let We,Be=_t;if(zt!==null&&(We=P.get(zt),Be=Kt,Be.setIndex(We)),J.isMesh)ot.wireframe===!0?(Rt.setLineWidth(ot.wireframeLinewidth*lt()),Be.setMode(L.LINES)):Be.setMode(L.TRIANGLES);else if(J.isLine){let ee=ot.linewidth;ee===void 0&&(ee=1),Rt.setLineWidth(ee*lt()),J.isLineSegments?Be.setMode(L.LINES):J.isLineLoop?Be.setMode(L.LINE_LOOP):Be.setMode(L.LINE_STRIP)}else J.isPoints?Be.setMode(L.POINTS):J.isSprite&&Be.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Be.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))Be.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ee=J._multiDrawStarts,$e=J._multiDrawCounts,Me=J._multiDrawCount,oi=zt?P.get(zt).bytesPerElement:1,Eo=K.get(ot).currentProgram.getUniforms();for(let ai=0;ai<Me;ai++)Eo.setValue(L,"_gl_DrawID",ai),Be.render(ee[ai]/oi,$e[ai])}else if(J.isInstancedMesh)Be.renderInstances(xe,nn,J.count);else if(st.isInstancedBufferGeometry){let ee=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,$e=Math.min(st.instanceCount,ee);Be.renderInstances(xe,nn,$e)}else Be.render(xe,nn)};function ze(I,j,st){I.transparent===!0&&I.side===Se&&I.forceSinglePass===!1?(I.side=An,I.needsUpdate=!0,dc(I,j,st),I.side=_s,I.needsUpdate=!0,dc(I,j,st),I.side=Se):dc(I,j,st)}this.compile=function(I,j,st=null){st===null&&(st=I),p=Ht.get(st),p.init(j),_.push(p),st.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),I!==st&&I.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ot=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let wt=J.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let qt=wt[Ft];ze(qt,st,J),ot.add(qt)}else ze(wt,st,J),ot.add(wt)}),p=_.pop(),ot},this.compileAsync=function(I,j,st=null){let ot=this.compile(I,j,st);return new Promise(J=>{function wt(){if(ot.forEach(function(Ft){K.get(Ft).currentProgram.isReady()&&ot.delete(Ft)}),ot.size===0){J(I);return}setTimeout(wt,10)}gt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ae=null;function hs(I){Ae&&Ae(I)}function Ji(){Nr.stop()}function ud(){Nr.start()}let Nr=new sm;Nr.setAnimationLoop(hs),typeof self<"u"&&Nr.setContext(self),this.setAnimationLoop=function(I){Ae=I,Et.setAnimationLoop(I),I===null?Nr.stop():Nr.start()},Et.addEventListener("sessionstart",Ji),Et.addEventListener("sessionend",ud),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(j),j=Et.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,j,C),p=Ht.get(I,_.length),p.init(j),_.push(p),W.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Y.setFromProjectionMatrix(W,Di,j.reversedDepth),B=this.localClippingEnabled,Q=At.init(this.clippingPlanes,B),x=at.get(I,v.length),x.init(),v.push(x),Et.enabled===!0&&Et.isPresenting===!0){let wt=y.xr.getDepthSensingMesh();wt!==null&&Qu(wt,j,-1/0,y.sortObjects)}Qu(I,j,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(tt,rt),Ot=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Ot&&Xt.addToRenderList(x,I),this.info.render.frame++,Q===!0&&At.beginShadows();let st=p.state.shadowsArray;Wt.render(st,I,j),Q===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=x.opaque,J=x.transmissive;if(p.setupLights(),j.isArrayCamera){let wt=j.cameras;if(J.length>0)for(let Ft=0,qt=wt.length;Ft<qt;Ft++){let zt=wt[Ft];dd(ot,J,I,zt)}Ot&&Xt.render(I);for(let Ft=0,qt=wt.length;Ft<qt;Ft++){let zt=wt[Ft];fd(x,I,zt,zt.viewport)}}else J.length>0&&dd(ot,J,I,j),Ot&&Xt.render(I),fd(x,I,j);C!==null&&T===0&&(et.updateMultisampleRenderTarget(C),et.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,j),Nt.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],Q===!0&&At.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Qu(I,j,st,ot){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)st=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Y.intersectsSprite(I)){ot&&vt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(W);let Ft=q.update(I),qt=I.material;qt.visible&&x.push(I,Ft,qt,st,vt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Y.intersectsObject(I))){let Ft=q.update(I),qt=I.material;if(ot&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),vt.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),vt.copy(Ft.boundingSphere.center)),vt.applyMatrix4(I.matrixWorld).applyMatrix4(W)),Array.isArray(qt)){let zt=Ft.groups;for(let se=0,re=zt.length;se<re;se++){let te=zt[se],xe=qt[te.materialIndex];xe&&xe.visible&&x.push(I,Ft,xe,st,vt.z,te)}}else qt.visible&&x.push(I,Ft,qt,st,vt.z,null)}}let wt=I.children;for(let Ft=0,qt=wt.length;Ft<qt;Ft++)Qu(wt[Ft],j,st,ot)}function fd(I,j,st,ot){let J=I.opaque,wt=I.transmissive,Ft=I.transparent;p.setupLightsView(st),Q===!0&&At.setGlobalState(y.clippingPlanes,st),ot&&Rt.viewport(A.copy(ot)),J.length>0&&fc(J,j,st),wt.length>0&&fc(wt,j,st),Ft.length>0&&fc(Ft,j,st),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function dd(I,j,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new wi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?fr:Oi,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let wt=p.state.transmissionRenderTarget[ot.id],Ft=ot.viewport||A;wt.setSize(Ft.z*y.transmissionResolutionScale,Ft.w*y.transmissionResolutionScale);let qt=y.getRenderTarget(),zt=y.getActiveCubeFace(),se=y.getActiveMipmapLevel();y.setRenderTarget(wt),y.getClearColor(F),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Ot&&Xt.render(st);let re=y.toneMapping;y.toneMapping=As;let te=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),Q===!0&&At.setGlobalState(y.clippingPlanes,ot),fc(I,st,ot),et.updateMultisampleRenderTarget(wt),et.updateRenderTargetMipmap(wt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let ke=0,nn=j.length;ke<nn;ke++){let We=j[ke],Be=We.object,ee=We.geometry,$e=We.material,Me=We.group;if($e.side===Se&&Be.layers.test(ot.layers)){let oi=$e.side;$e.side=An,$e.needsUpdate=!0,pd(Be,st,ot,ee,$e,Me),$e.side=oi,$e.needsUpdate=!0,xe=!0}}xe===!0&&(et.updateMultisampleRenderTarget(wt),et.updateRenderTargetMipmap(wt))}y.setRenderTarget(qt,zt,se),y.setClearColor(F,U),te!==void 0&&(ot.viewport=te),y.toneMapping=re}function fc(I,j,st){let ot=j.isScene===!0?j.overrideMaterial:null;for(let J=0,wt=I.length;J<wt;J++){let Ft=I[J],qt=Ft.object,zt=Ft.geometry,se=Ft.group,re=Ft.material;re.allowOverride===!0&&ot!==null&&(re=ot),qt.layers.test(st.layers)&&pd(qt,j,st,zt,re,se)}}function pd(I,j,st,ot,J,wt){I.onBeforeRender(y,j,st,ot,J,wt),I.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(y,j,st,ot,I,wt),J.transparent===!0&&J.side===Se&&J.forceSinglePass===!1?(J.side=An,J.needsUpdate=!0,y.renderBufferDirect(st,j,ot,J,I,wt),J.side=_s,J.needsUpdate=!0,y.renderBufferDirect(st,j,ot,J,I,wt),J.side=Se):y.renderBufferDirect(st,j,ot,J,I,wt),I.onAfterRender(y,j,st,ot,J,wt)}function dc(I,j,st){j.isScene!==!0&&(j=ht);let ot=K.get(I),J=p.state.lights,wt=p.state.shadowsArray,Ft=J.state.version,qt=it.getParameters(I,J.state,wt,j,st),zt=it.getProgramCacheKey(qt),se=ot.programs;ot.environment=I.isMeshStandardMaterial?j.environment:null,ot.fog=j.fog,ot.envMap=(I.isMeshStandardMaterial?Dt:It).get(I.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,se===void 0&&(I.addEventListener("dispose",xt),se=new Map,ot.programs=se);let re=se.get(zt);if(re!==void 0){if(ot.currentProgram===re&&ot.lightsStateVersion===Ft)return gd(I,qt),re}else qt.uniforms=it.getUniforms(I),I.onBeforeCompile(qt,y),re=it.acquireProgram(qt,zt),se.set(zt,re),ot.uniforms=qt.uniforms;let te=ot.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(te.clippingPlanes=At.uniform),gd(I,qt),ot.needsLights=Wg(I),ot.lightsStateVersion=Ft,ot.needsLights&&(te.ambientLightColor.value=J.state.ambient,te.lightProbe.value=J.state.probe,te.directionalLights.value=J.state.directional,te.directionalLightShadows.value=J.state.directionalShadow,te.spotLights.value=J.state.spot,te.spotLightShadows.value=J.state.spotShadow,te.rectAreaLights.value=J.state.rectArea,te.ltc_1.value=J.state.rectAreaLTC1,te.ltc_2.value=J.state.rectAreaLTC2,te.pointLights.value=J.state.point,te.pointLightShadows.value=J.state.pointShadow,te.hemisphereLights.value=J.state.hemi,te.directionalShadowMap.value=J.state.directionalShadowMap,te.directionalShadowMatrix.value=J.state.directionalShadowMatrix,te.spotShadowMap.value=J.state.spotShadowMap,te.spotLightMatrix.value=J.state.spotLightMatrix,te.spotLightMap.value=J.state.spotLightMap,te.pointShadowMap.value=J.state.pointShadowMap,te.pointShadowMatrix.value=J.state.pointShadowMatrix),ot.currentProgram=re,ot.uniformsList=null,re}function md(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=ca.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function gd(I,j){let st=K.get(I);st.outputColorSpace=j.outputColorSpace,st.batching=j.batching,st.batchingColor=j.batchingColor,st.instancing=j.instancing,st.instancingColor=j.instancingColor,st.instancingMorph=j.instancingMorph,st.skinning=j.skinning,st.morphTargets=j.morphTargets,st.morphNormals=j.morphNormals,st.morphColors=j.morphColors,st.morphTargetsCount=j.morphTargetsCount,st.numClippingPlanes=j.numClippingPlanes,st.numIntersection=j.numClipIntersection,st.vertexAlphas=j.vertexAlphas,st.vertexTangents=j.vertexTangents,st.toneMapping=j.toneMapping}function Hg(I,j,st,ot,J){j.isScene!==!0&&(j=ht),et.resetTextureUnits();let wt=j.fog,Ft=ot.isMeshStandardMaterial?j.environment:null,qt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xr,zt=(ot.isMeshStandardMaterial?Dt:It).get(ot.envMap||Ft),se=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,re=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),te=!!st.morphAttributes.position,xe=!!st.morphAttributes.normal,ke=!!st.morphAttributes.color,nn=As;ot.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(nn=y.toneMapping);let We=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Be=We!==void 0?We.length:0,ee=K.get(ot),$e=p.state.lights;if(Q===!0&&(B===!0||I!==w)){let Vn=I===w&&ot.id===S;At.setState(ot,I,Vn)}let Me=!1;ot.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==$e.state.version||ee.outputColorSpace!==qt||J.isBatchedMesh&&ee.batching===!1||!J.isBatchedMesh&&ee.batching===!0||J.isBatchedMesh&&ee.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ee.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ee.instancing===!1||!J.isInstancedMesh&&ee.instancing===!0||J.isSkinnedMesh&&ee.skinning===!1||!J.isSkinnedMesh&&ee.skinning===!0||J.isInstancedMesh&&ee.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ee.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ee.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ee.instancingMorph===!1&&J.morphTexture!==null||ee.envMap!==zt||ot.fog===!0&&ee.fog!==wt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==At.numPlanes||ee.numIntersection!==At.numIntersection)||ee.vertexAlphas!==se||ee.vertexTangents!==re||ee.morphTargets!==te||ee.morphNormals!==xe||ee.morphColors!==ke||ee.toneMapping!==nn||ee.morphTargetsCount!==Be)&&(Me=!0):(Me=!0,ee.__version=ot.version);let oi=ee.currentProgram;Me===!0&&(oi=dc(ot,j,J));let Eo=!1,ai=!1,Va=!1,Qe=oi.getUniforms(),bi=ee.uniforms;if(Rt.useProgram(oi.program)&&(Eo=!0,ai=!0,Va=!0),ot.id!==S&&(S=ot.id,ai=!0),Eo||w!==I){Rt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Qe.setValue(L,"projectionMatrix",I.projectionMatrix),Qe.setValue(L,"viewMatrix",I.matrixWorldInverse);let $n=Qe.map.cameraPosition;$n!==void 0&&$n.setValue(L,pt.setFromMatrixPosition(I.matrixWorld)),mt.logarithmicDepthBuffer&&Qe.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Qe.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,ai=!0,Va=!0)}if(J.isSkinnedMesh){Qe.setOptional(L,J,"bindMatrix"),Qe.setOptional(L,J,"bindMatrixInverse");let Vn=J.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Qe.setValue(L,"boneTexture",Vn.boneTexture,et))}J.isBatchedMesh&&(Qe.setOptional(L,J,"batchingTexture"),Qe.setValue(L,"batchingTexture",J._matricesTexture,et),Qe.setOptional(L,J,"batchingIdTexture"),Qe.setValue(L,"batchingIdTexture",J._indirectTexture,et),Qe.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&Qe.setValue(L,"batchingColorTexture",J._colorsTexture,et));let Mi=st.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Mt.update(J,st,oi),(ai||ee.receiveShadow!==J.receiveShadow)&&(ee.receiveShadow=J.receiveShadow,Qe.setValue(L,"receiveShadow",J.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(bi.envMap.value=zt,bi.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&j.environment!==null&&(bi.envMapIntensity.value=j.environmentIntensity),ai&&(Qe.setValue(L,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&Gg(bi,Va),wt&&ot.fog===!0&&ft.refreshFogUniforms(bi,wt),ft.refreshMaterialUniforms(bi,ot,O,Z,p.state.transmissionRenderTarget[I.id]),ca.upload(L,md(ee),bi,et)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(ca.upload(L,md(ee),bi,et),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Qe.setValue(L,"center",J.center),Qe.setValue(L,"modelViewMatrix",J.modelViewMatrix),Qe.setValue(L,"normalMatrix",J.normalMatrix),Qe.setValue(L,"modelMatrix",J.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Vn=ot.uniformsGroups;for(let $n=0,Ku=Vn.length;$n<Ku;$n++){let Fr=Vn[$n];de.update(Fr,oi),de.bind(Fr,oi)}}return oi}function Gg(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Wg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,j,st){let ot=K.get(I);ot.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),K.get(I.texture).__webglTexture=j,K.get(I.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:st,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let st=K.get(I);st.__webglFramebuffer=j,st.__useDefaultFramebuffer=j===void 0};let Xg=L.createFramebuffer();this.setRenderTarget=function(I,j=0,st=0){C=I,M=j,T=st;let ot=!0,J=null,wt=!1,Ft=!1;if(I){let zt=K.get(I);if(zt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(L.FRAMEBUFFER,null),ot=!1;else if(zt.__webglFramebuffer===void 0)et.setupRenderTarget(I);else if(zt.__hasExternalTextures)et.rebindTextures(I,K.get(I.texture).__webglTexture,K.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let te=I.depthTexture;if(zt.__boundDepthTexture!==te){if(te!==null&&K.has(te)&&(I.width!==te.image.width||I.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(I)}}let se=I.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ft=!0);let re=K.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(re[j])?J=re[j][st]:J=re[j],wt=!0):I.samples>0&&et.useMultisampledRTT(I)===!1?J=K.get(I).__webglMultisampledFramebuffer:Array.isArray(re)?J=re[st]:J=re,A.copy(I.viewport),R.copy(I.scissor),N=I.scissorTest}else A.copy(ut).multiplyScalar(O).floor(),R.copy(yt).multiplyScalar(O).floor(),N=Pt;if(st!==0&&(J=Xg),Rt.bindFramebuffer(L.FRAMEBUFFER,J)&&ot&&Rt.drawBuffers(I,J),Rt.viewport(A),Rt.scissor(R),Rt.setScissorTest(N),wt){let zt=K.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+j,zt.__webglTexture,st)}else if(Ft){let zt=j;for(let se=0;se<I.textures.length;se++){let re=K.get(I.textures[se]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+se,re.__webglTexture,st,zt)}}else if(I!==null&&st!==0){let zt=K.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zt.__webglTexture,st)}S=-1},this.readRenderTargetPixels=function(I,j,st,ot,J,wt,Ft,qt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt){Rt.bindFramebuffer(L.FRAMEBUFFER,zt);try{let se=I.textures[qt],re=se.format,te=se.type;if(!mt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-ot&&st>=0&&st<=I.height-J&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+qt),L.readPixels(j,st,ot,J,Jt.convert(re),Jt.convert(te),wt))}finally{let se=C!==null?K.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(I,j,st,ot,J,wt,Ft,qt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt)if(j>=0&&j<=I.width-ot&&st>=0&&st<=I.height-J){Rt.bindFramebuffer(L.FRAMEBUFFER,zt);let se=I.textures[qt],re=se.format,te=se.type;if(!mt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.bufferData(L.PIXEL_PACK_BUFFER,wt.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+qt),L.readPixels(j,st,ot,J,Jt.convert(re),Jt.convert(te),0);let ke=C!==null?K.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,ke);let nn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Pp(L,nn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,wt),L.deleteBuffer(xe),L.deleteSync(nn),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,st=0){let ot=Math.pow(2,-st),J=Math.floor(I.image.width*ot),wt=Math.floor(I.image.height*ot),Ft=j!==null?j.x:0,qt=j!==null?j.y:0;et.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,st,0,0,Ft,qt,J,wt),Rt.unbindTexture()};let qg=L.createFramebuffer(),Yg=L.createFramebuffer();this.copyTextureToTexture=function(I,j,st=null,ot=null,J=0,wt=null){wt===null&&(J!==0?(Yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=J,J=0):wt=0);let Ft,qt,zt,se,re,te,xe,ke,nn,We=I.isCompressedTexture?I.mipmaps[wt]:I.image;if(st!==null)Ft=st.max.x-st.min.x,qt=st.max.y-st.min.y,zt=st.isBox3?st.max.z-st.min.z:1,se=st.min.x,re=st.min.y,te=st.isBox3?st.min.z:0;else{let Mi=Math.pow(2,-J);Ft=Math.floor(We.width*Mi),qt=Math.floor(We.height*Mi),I.isDataArrayTexture?zt=We.depth:I.isData3DTexture?zt=Math.floor(We.depth*Mi):zt=1,se=0,re=0,te=0}ot!==null?(xe=ot.x,ke=ot.y,nn=ot.z):(xe=0,ke=0,nn=0);let Be=Jt.convert(j.format),ee=Jt.convert(j.type),$e;j.isData3DTexture?(et.setTexture3D(j,0),$e=L.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(et.setTexture2DArray(j,0),$e=L.TEXTURE_2D_ARRAY):(et.setTexture2D(j,0),$e=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,j.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,j.unpackAlignment);let Me=L.getParameter(L.UNPACK_ROW_LENGTH),oi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Eo=L.getParameter(L.UNPACK_SKIP_PIXELS),ai=L.getParameter(L.UNPACK_SKIP_ROWS),Va=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,We.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,We.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,se),L.pixelStorei(L.UNPACK_SKIP_ROWS,re),L.pixelStorei(L.UNPACK_SKIP_IMAGES,te);let Qe=I.isDataArrayTexture||I.isData3DTexture,bi=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let Mi=K.get(I),Vn=K.get(j),$n=K.get(Mi.__renderTarget),Ku=K.get(Vn.__renderTarget);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,$n.__webglFramebuffer),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ku.__webglFramebuffer);for(let Fr=0;Fr<zt;Fr++)Qe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,K.get(I).__webglTexture,J,te+Fr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,K.get(j).__webglTexture,wt,nn+Fr)),L.blitFramebuffer(se,re,Ft,qt,xe,ke,Ft,qt,L.DEPTH_BUFFER_BIT,L.NEAREST);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||K.has(I)){let Mi=K.get(I),Vn=K.get(j);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,qg),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yg);for(let $n=0;$n<zt;$n++)Qe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mi.__webglTexture,J,te+$n):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mi.__webglTexture,J),bi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vn.__webglTexture,wt,nn+$n):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vn.__webglTexture,wt),J!==0?L.blitFramebuffer(se,re,Ft,qt,xe,ke,Ft,qt,L.COLOR_BUFFER_BIT,L.NEAREST):bi?L.copyTexSubImage3D($e,wt,xe,ke,nn+$n,se,re,Ft,qt):L.copyTexSubImage2D($e,wt,xe,ke,se,re,Ft,qt);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bi?I.isDataTexture||I.isData3DTexture?L.texSubImage3D($e,wt,xe,ke,nn,Ft,qt,zt,Be,ee,We.data):j.isCompressedArrayTexture?L.compressedTexSubImage3D($e,wt,xe,ke,nn,Ft,qt,zt,Be,We.data):L.texSubImage3D($e,wt,xe,ke,nn,Ft,qt,zt,Be,ee,We):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,wt,xe,ke,Ft,qt,Be,ee,We.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,wt,xe,ke,We.width,We.height,Be,We.data):L.texSubImage2D(L.TEXTURE_2D,wt,xe,ke,Ft,qt,Be,ee,We);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,oi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Eo),L.pixelStorei(L.UNPACK_SKIP_ROWS,ai),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Va),wt===0&&j.generateMipmaps&&L.generateMipmap($e),Rt.unbindTexture()},this.initRenderTarget=function(I){K.get(I).__webglFramebuffer===void 0&&et.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?et.setTextureCube(I,0):I.isData3DTexture?et.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?et.setTexture2DArray(I,0):et.setTexture2D(I,0),Rt.unbindTexture()},this.resetState=function(){M=0,T=0,C=null,Rt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var dr={Attack:{name:"Accurate",move:"Thrust",bonus:3},Strength:{name:"Aggressive",bonus:3},Defense:{name:"Defensive",bonus:3}},fa={fists:{name:"Unarmed",hands:0,ticks:4,accuracy:0,power:0,reach:.99},dagger:{name:"Wooden dagger",hands:1,ticks:3,accuracy:10,power:1,reach:1.12,length:.335},shortSword:{name:"Wooden short sword",hands:1,ticks:4,accuracy:18,power:2,reach:1.21,length:.63},longSword:{name:"Wooden longsword",hands:2,ticks:6,accuracy:24,power:4,reach:1.38,length:.98}},_f={name:"Wooden shield",slot:"offhand",defense:24,about:"Strapped willow planks. Requires a one-handed weapon. +24 guard."},io=["dagger","shortSword","longSword","shield"],lu=Object.fromEntries(io.map(i=>{if(i==="shield")return[i,_f];let t=fa[i];return[i,{name:t.name,slot:"weapon",about:(t.hands===1?"One hand":"Two hands")+" \xB7 "+(t.ticks*.6).toFixed(1)+"s \xB7 +"+t.accuracy+" accuracy \xB7 +"+t.power+" power."}]})),ui=i=>fa[i.equipment.weapon?.id??"fists"];function cm(i,t,e){let n=e?lu[e]?.slot??(e==="torch"?"offhand":null):null;if(e&&(!n||i.equipment[n]?.id!==e))return"That isn\u2019t equipped.";let s=e?null:i.bag[t],r=n??(s?.id==="torch"?"offhand":lu[s?.id]?.slot);if(!r)return"You can\u2019t equip that.";if(s?.id==="shield"&&ui(i).hands!==1)return"Equip a one-handed weapon first.";if(s&&r==="offhand"&&ui(i).hands===2)return"The longsword takes both hands.";let o={...i.equipment,[r]:s},a=i.bag.slice();s&&(a[t]=null);let c=[i.equipment[r]],l=fa[o.weapon?.id??"fists"].hands;o.offhand&&(l===2||!l&&o.offhand.id==="shield")&&(c.push(o.offhand),o.offhand=null);for(let h of c){if(!h)continue;let u=s&&!a[t]?t:a.indexOf(null);if(u<0)return"Make room in your bag first.";a[u]=h}i.equipment=o,i.bag=a}var ns=28,Ne={...lu,pork:{name:"Boar cut",about:"A thick cut of wild pork. Roast it at the quayside grill."},chop:{name:"Roast chop",food:6,about:"Crackling on one side. Charcoal on the other."},tusk:{name:"Boar tusk",about:"Ione buys these for the carver who makes her hairpins."},coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},torch:{name:"Pitch torch",slot:"offhand",about:"Pine heartwood bound in pitch-soaked linen. Equip it to light the way."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},sn={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},pr={chop:{level:1,cost:{pork:1},ticks:5,xp:15},grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},pa={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{tusk:9,pork:3,fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{chop:7,grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},cu=["Fishing","Cooking",...Object.keys(dr),"Vitality"],Wn=i=>9+mr(i.xp.Vitality),um=i=>32*(i-1)*(i-1),mr=i=>1+Math.floor(Math.sqrt(i/32)),fi=(i,t)=>i.bag.reduce((e,n)=>e+(n?.id===t?n.qty:0),0),n3=i=>i.bag.filter(Boolean).length,da=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function i3(){let i=Array(ns).fill(null);return i[0]={id:"line",qty:1},i[1]={id:"torch",qty:1},{equipment:{weapon:null,offhand:null},hp:10,style:"Attack",vitalityRemainder:0,issued:!1,bag:i,xp:Object.fromEntries(cu.map(t=>[t,0])),fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var s3=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function fm(i){let t=i3();if(!i||!Array.isArray(i.bag)||i.bag.length!==ns)return t;let e=r=>Object.hasOwn(Ne,r?.id)&&da(r.qty)&&(Ne[r.id].stack||r.qty===1);t.bag=i.bag.map(r=>e(r)?{id:r.id,qty:r.qty}:null);for(let r of["fed","pending","casts","tick"])da(i[r])&&(t[r]=i[r]);for(let r of["credit","paid","shrine"])t[r]=i[r]===!0;for(let r of cu)da(i.xp?.[r])&&(t.xp[r]=i.xp[r]);s3.includes(i.breakfast)&&(t.breakfast=i.breakfast),Array.isArray(i.ground)&&(t.ground=i.ground.filter(r=>e(r)&&Array.isArray(r.point)&&r.point.length===2&&r.point.every(Number.isFinite)).slice(0,ns)),t.issued=i.issued===!0,Object.hasOwn(dr,i.style)&&(t.style=i.style),t.hp=da(i.hp)?Math.min(i.hp,Wn(t)):Wn(t),t.vitalityRemainder=da(i.vitalityRemainder)?i.vitalityRemainder%3:0;let n=i.equipment?.weapon;e(n)&&Ne[n.id].slot==="weapon"&&(t.equipment.weapon={id:n.id,qty:1});let s=i.equipment?.offhand;if(e(s)&&Ne[s.id].slot==="offhand"&&ui(t).hands!==2&&(s.id!=="shield"||ui(t).hands===1)&&(t.equipment.offhand={id:s.id,qty:1}),!i.equipment&&!fi(t,"torch")&&!t.ground.some(r=>r.id==="torch")){let r=t.bag.indexOf(null),o={id:"torch",qty:1};r<0?t.equipment.offhand=o:t.bag[r]=o}return t}function Cs(i,t={},e={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(t)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let c=Math.min(o,n[a].qty);o-=c,(n[a].qty-=c)||(n[a]=null)}if(o)return"You need "+r+" "+Ne[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(e)){let o=r;if(!o)continue;let a=Ne[s].stack,c=a&&n.find(l=>l?.id===s);if(c){c.qty+=o;continue}for(;o>0;){let l=n.indexOf(null);if(l<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[l]={id:s,qty:h},o-=h}}i.bag=n}function Rs(i,t=0){t&&!i.paid&&(i.pending+=t,i.paid=!0),i.pending&&!Cs(i,{},{coin:i.pending})&&(i.pending=0)}function vf(i,t,e,n){let s=pa[t],r=(n?s?.buys:s?.stock)?.[e];return Number.isFinite(r)?n&&t==="fish"&&e==="fish"&&i.credit?r+1:r:null}var hm=Object.keys(sn),Rl=i=>hm[Math.floor(i/50)%hm.length];function Il(i,t){return sn[t].gear.filter(e=>fi(i,e)).at(-1)}function so(i,t,e){let n=Object.hasOwn(sn,t)?sn[t]:null,s=n||(Object.hasOwn(pr,e)?pr[e]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(mr(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!Il(i,t))return"Get a "+Ne[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(fi(i,o)<a)return"Missing "+Ne[o].name.toLowerCase()+".";if(n&&n3(i)===ns)return"Bag full. Sell your catch at the fish stall."}function dm(i,t,e){if(!sn[t])return pr[e].ticks;let n=Il(i,t);return sn[t].ticks-(n==="net"?2:n==="rod"?1:0)}function Cl(i,t,e){let n=mr(i.xp[t]);i.xp[t]+=e;let s=mr(i.xp[t]);return{skill:t,xp:e,level:s,up:n<s}}function gr(i,t){let{type:e,id:n,shop:s,index:r}=t,o=Number.isInteger(r)?i.bag[r]:null;switch(e){case"buy":case"sell":{let a=e==="sell",c=t.qty??1,l=vf(i,s,n,a);if(l===null||!da(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(c>1||fi(i,n)))return{error:"You already have that tool."};let h={[n]:c},u={coin:l*c},d=Cs(i,a?h:u,a?u:h);return d?{error:d}:(Rs(i),{text:(a?"Sold ":"Bought ")+c+" \xD7 "+Ne[n].name+" \xB7 "+(a?"+":"\u2212")+c*l+" obols"})}case"kit":return i.issued?{error:"You already have the practice set."}:Cs(i,{},Object.fromEntries(io.map(c=>[c,1])))?{error:"Free four bag slots for the practice set."}:(i.issued=!0,{});case"stance":return Object.hasOwn(dr,n)?(i.style=n,{}):{error:"Unknown attack style."};case"equip":case"unequip":{if(e==="unequip"&&!n)return{error:"That isn\u2019t equipped."};if(e==="equip"&&!o)return{error:"Choose an item."};let a=cm(i,r,e==="unequip"?n:null);return a?{error:a}:(Rs(i),{})}case"move":return!o||!Number.isInteger(t.to)||t.to<0||t.to>=ns?{error:"Choose another slot."}:([i.bag[r],i.bag[t.to]]=[i.bag[t.to],o],{});case"drop":return!o||!Array.isArray(t.point)||t.point.length!==2||!t.point.every(Number.isFinite)||i.ground.length>=ns?{error:"Pick something up first."}:(i.ground.push({...o,point:t.point.slice()}),i.bag[r]=null,Rs(i),{text:"Dropped "+Ne[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let c=Cs(i,{},{[a.id]:a.qty});return c?{error:c}:(i.ground.splice(r,1),{text:"Picked up "+Ne[a.id].name+"."})}case"eat":{let a=Ne[o?.id]?.food;if(!a)return{error:"That isn\u2019t a meal."};i.bag[r]=null;let c=Math.min(Wn(i)-i.hp,a);return i.hp+=c,i.fed+=a,Rs(i),c?{text:"You recover "+c+" health."}:{text:"+25% Fishing XP for the next "+i.fed+" catches."}}case"catch":{let a=sn[n];if(!Object.hasOwn(sn,n))return{error:"Choose a fishing spot."};let c=so(i,n);if(c)return{error:c};let l=Rl(i.tick)===n,h=l&&(i.casts+1)%7===0,u=Cs(i,a.cost,{[a.catch]:1});if(u)return{error:u};i.casts++;let d=l&&!Cs(i,{},{[h?"pearl":a.catch]:1}),f=a.xp+(l?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{caught:a.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...Cl(i,"Fishing",f)}}case"cook":{let a=pr[n];if(!Object.hasOwn(pr,n))return{error:"Choose a recipe."};let c=so(i,null,n)||Cs(i,a.cost,{[n]:1});return c?{error:c}:{cooked:n,...Cl(i,"Cooking",a.xp)}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[t.choice];if(typeof c!="string")return{error:"That errand has changed."};if(t.choice==="feed"&&!t.stall){let l=Cs(i,{fish:1});if(l)return{error:l}}if(i.breakfast=c,["jar","hired","regulars"].includes(c)){i.credit=!0;let l=!!Cs(i,{},{grilled:1});return l&&(i.pending+=4),Rs(i),{text:"Thaleia now pays 3 obols per sardine. "+(l?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var xm=[-2,26],pm={boar:{name:"Wild boar",level:3,hp:9,guard:8,attack:7,max:2,ticks:5,size:1,loot:[["pork",1],["tusk",.26]],examine:"It has dug up the boundary stone. Nobody has volunteered to put it back."},tusker:{name:"Old Tusk",level:7,hp:19,guard:13,attack:12,max:3,ticks:5,size:1.24,loot:[["pork",1],["tusk",1]],charge:5,examine:"The orchard wall has a gap exactly his width."}},r3=[["boar",.7,25.8],["boar",3.45,29.1],["boar",-2.6,32.6],["boar",.9,36.8],["tusker",7.6,35.6]],ma=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),mm=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]);function hu(i){let t=ui(i),e=s=>mr(i.xp[s])+8+(s===i.style?dr[s].bonus:0),n=i.equipment.offhand?.id==="shield"?_f.defense:0;return{attack:e("Attack")*(64+t.accuracy),guard:e("Defense")*(64+n),max:1+t.power+Math.floor((e("Strength")-9)/3),ticks:t.ticks,reach:t.reach}}function o3(i,t){return i>t?1-(t+2)/(2*(i+1)):i/(2*(t+1))}function gm(i,t,e,n){return i()<o3(t,e)?1+Math.floor(i()*n):0}function a3(i,t,e){if(!e)return[];let n=Wn(i),s=e*4+i.vitalityRemainder;i.vitalityRemainder=s%3;let r=[Cl(i,t,4*e),Cl(i,"Vitality",Math.floor(s/3))];return i.hp+=Wn(i)-n,r}function ym(i,t,e=Math.random){let n=r3.map(([_,y,b],M)=>({id:"game-"+M,type:_,spec:pm[_],home:[y,b],point:[y,b],yaw:M*1.8,hp:pm[_].hp,next:0,dead:0,steps:0,rest:3+M*2,goal:null})),s=null,r=!1,o=null,a=null,c=0,l=0,h=0,u=0,d=(_,y,b)=>ma(_,y.point)<=b+.21+(y.spec.size-1)*.5&&t.clear(_,y.point);function f(){s&&(s.rest=l+5),s=null,r=!1,o=a=null}function m(){r=!1,o=null}function g(_,y){let b=n.find(M=>M.id===_);return!b||b.dead||!d(y,b,1.44)?!1:(s!==b&&(f(),s=b,b.goal=null,b.steps=0,b.next=Math.max(b.next,l+3)),r=!0,!0)}function x(_,y,b){let M=ma(_.point,y);if(M<.001)return;let T=Math.min(1,b/M),C=_.point.map((S,w)=>S+(y[w]-S)*T);if(!t.clear(_.point,C)){_.goal=null;return}_.yaw=mm(_.point,C),_.point=C}function p(_,y,b){if(_.dead){if(l<_.dead)return;_.dead=0,_.point=_.home.slice(),_.hp=_.spec.hp,_.rest=l+4}if(!(b===_.id||l<_.rest)){if(_.hp<_.spec.hp&&_.hp++,!_.goal){let M=(y*7+l)*2.39996,T=1.34+.51*Math.sin(M*4),C=[_.home[0]+Math.sin(M)*T,_.home[1]+Math.cos(M)*T];_.goal=t.clear(_.point,C)?C:_.home.slice()}x(_,_.goal,.33),(!_.goal||ma(_.point,_.goal)<.01)&&(_.goal=null,_.rest=l+5+(l+y)%8)}}function v(_,y,b){if(_<=l)return[];l=_;let M=[];if(n.forEach((A,R)=>{A!==s&&p(A,R,b)}),!s)return l>=u&&i.hp<Wn(i)&&(i.hp++,u=l+9,M.push({type:"heal"})),M;let T=s,C=T.spec;u=l+12;let S=ma(y,T.point);if(S>5||ma(y,T.home)>6||!t.clear(y,T.point))return f(),[{type:"escape"}];let w=(A,R={})=>M.push({type:A,id:T.id,...R});if(T.yaw=mm(T.point,a?.aim??y),o&&l>=o.at){if(d(y,T,o.reach)){let A=Math.min(T.hp,gm(e,o.attack,C.guard*64,o.max));if(T.hp-=A,w("strike",{damage:A,gains:a3(i,o.style,A)}),!T.hp){T.dead=l+24;let R=[];for(let[N,F]of C.loot)e()<F&&R.push(N);return w("slain",{drops:R}),f(),M}}o=null}if(a&&l>=a.at){let A=a.aim,R=A?ma(y,A)<.89:d(y,T,1.42),N=R?A?C.charge:gm(e,C.attack*64,hu(i).guard,C.max):0;if(i.hp=Math.max(0,i.hp-N),w("hurt",{damage:N,avoided:!R}),a=null,!i.hp)return i.hp=Wn(i),T.hp=C.hp,f(),w("defeat"),M}if(!a&&!d(y,T,r?ui(i).reach:1.28))return!r&&S>3.2?(f(),w("escape"),M):(x(T,y,Math.min(.72,Math.max(0,S-1.07))),M);if(r&&!o&&l>=c&&d(y,T,ui(i).reach)){let A=hu(i);o={...A,style:i.style,at:l+1},c=l+A.ticks,w("swing",{weapon:i.equipment.weapon?.id,style:i.style})}if(!a&&l>=T.next&&d(y,T,1.42)){let A=C.charge&&++T.steps%3===2;a={at:l+(A?3:1),aim:A?y.slice():null},T.next=l+C.ticks+(A?2:0),w(A?"charge":"lunge",{aim:a.aim})}return M}return{herd:n,engage:g,interrupt:m,step:v,leave:f,get active(){return s},get attacking(){return r},get canEat(){return l>=h},eat(){h=l+3,s&&(c=Math.max(l,c)+2)}}}var Pl={value:0};function is(i,t,e=1){let n=typeof t=="function"?t:s=>Math.max(0,t-s.y)*e;return i.traverse(s=>{s.isMesh&&(s.userData.wind=n)}),i}function _m(i){i.uniforms.harborTime=Pl,i.vertexShader=`attribute float freeEdge;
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
}`)}var vm=new ta({depthPacking:eu,side:Se});vm.onBeforeCompile=_m;var uu;function bm(i,t){if(!uu){let e=i.material;uu=e.clone(),uu.onBeforeCompile=(n,s)=>{e.onBeforeCompile(n,s),_m(n)}}i.geometry.setAttribute("freeEdge",new Je(t,1)),i.material=uu,i.customDepthMaterial=vm}var dt=Math.PI,Lt=dt*2,D=Math.sin,X=Math.cos,Tt=(...i)=>new V(...i),Qt=(i,t,e)=>Math.max(t,Math.min(i,e));function Ie(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function z(i,t=0,e=0,n=0,s=0){let r=new xs;return r.position.set(t,e,n),r.rotation.y=s,i?.add(r),r}var Mm=new ei({vertexColors:!0,roughness:.91,side:Se}),l3=new or().toNonIndexed(),c3=new lr(1,0),h3=new lr(1,1);function vn(i,t,e,n=0,s=0,r=0){let o=new me(t,e);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function Mf(i,t,e,n,s,r,o=1,a=1,c=1){let l=vn(i,e,Mm,n,s,r);return l.scale.set(o,a,c),l.userData.pigment=new Vt(t),l}var H=(i,t,e,n,s,r,o,a)=>Mf(i,t,l3,e,n,s,r,o,a),$=(i,t,e,n,s,r,o=r,a=r,c=!1)=>Mf(i,t,c?h3:c3,e,n,s,r,o,a);function Zt(i,t,e){let n=new ve;return n.setAttribute("position",new ne(e.flat(),3)),n.computeVertexNormals(),Mf(i,t,n,0,0,0)}function Ke(i,t,e,n=10,s=dt/n){let r=[],o=e.map(([a,c,l=c,h=0,u=0,d=0])=>Array.from({length:n},(f,m)=>{let g=m*Lt/n+s+d;return[h+c*D(g),a,u+l*X(g)]}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a];for(let h=0;h<n;h++){let u=(h+1)%n;r.push(c[h],c[u],l[h],l[h],c[u],l[u]),a===1&&h&&u&&r.push(c[0],c[u],c[h]),a===o.length-1&&h&&u&&r.push(l[0],l[h],l[u])}}return Zt(i,t,r)}function nt(i,t,e,n,s,r,o,a=r,c=12){let l=Ke(i,t,[[-o/2,r],[o/2,a]],c);return l.position.set(e,n,s),l}function ct(i,t,e,n,s,r=s,o=7){let a=Tt(...e),c=Tt(...n),l=a.clone().lerp(c,.5),h=nt(i,t,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return h.quaternion.setFromUnitVectors(Tt(0,1,0),c.sub(a).normalize()),h}function we(i,t,e,n,s=n,r=7){for(let o=1;o<e.length;o++)ct(i,t,e[o-1],e[o],n+(s-n)*(o-1)/(e.length-1),n+(s-n)*o/(e.length-1),r)}function Bt(i){let t=0,e=[];i.traverse(d=>{d.isMesh&&(e.push(d),t+=d.geometry.attributes.position.count)});let n=e.some(d=>d.userData.wind||d.geometry.attributes.freeEdge)?new Float32Array(t):null,s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*3),a=Tt(),c=new ge,l=new he;i.updateWorldMatrix(!0,!0);let h=i.matrixWorld.clone().invert(),u=0;for(let d of e){c.multiplyMatrices(h,d.matrixWorld),l.getNormalMatrix(c);let{position:f,normal:m,color:g}=d.geometry.attributes,x=d.userData.pigment;for(let p=0;p<f.count;p++)a.fromBufferAttribute(f,p).applyMatrix4(c),a.toArray(s,u),n&&(n[u/3]=d.userData.wind?.(a)??d.geometry.attributes.freeEdge?.getX(p)??0),a.fromBufferAttribute(m,p).applyNormalMatrix(l).toArray(r,u),g?a.fromBufferAttribute(g,p).toArray(o,u):x.toArray(o,u),u+=3}if(i.clear(),t){let d=new ve;for(let[m,g]of Object.entries({position:s,normal:r,color:o}))d.setAttribute(m,new Je(g,3));let f=vn(i,d,Mm);n&&bm(f,n)}return i}var bf;function ss(i,t,e,n,s,r=s){if(!bf){let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(40,18,24,.56)"),l.addColorStop(.55,"rgba(51,26,21,.22)"),l.addColorStop(1,"rgba(61,42,40,0)"),c.fillStyle=l,c.fillRect(0,0,64,64),bf=new Te({map:new Tn(a),transparent:!0,depthWrite:!1})}let o=vn(i,new ln(s,r),bf,t,e,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-dt/2,o}function fu(i){i.traverse(t=>t.geometry?.dispose()),i.removeFromParent()}var u3="#be7136",Sm="#fdc779",du="#63351e",f3="#934622",Ll="#d79342";function Sf(i,t){if(t==="shield"){nt(i,du,0,0,0,.023,.244);for(let h of[-1,1])H(i,du,0,h*.11,.057,.042,.028,.118);let l=z(i,0,0,.104);l.rotation.x=dt/2,Ke(l,"#643720",[[0,.29],[.028,.311],[.055,.307],[.061,.277]],24),nt(l,Ll,0,.053,0,.305,.016,.302,24),nt(l,"#6c3218",0,.061,0,.275,.01,.274,24);for(let h=-4;h<=4;h++){let u=.06*h,d=(f,m)=>[f,.068,m*Math.sqrt(.272**2-f*f)];for(let f=-2;f<2;f++){let m=u+f*.0146,g=m+.0146,x=d(m,-1),p=d(m,1),v=d(g,1),_=d(g,-1);Zt(l,h%2?"#b97438":"#ca8843",[x,p,v,v,_,x])}}for(let h=0;h<12;h++){let u=Lt*h/12;$(l,Sm,.288*D(u),.065,.288*X(u),.012);let d=(f,m)=>[m*D(u+f),.07,m*X(u+f)];Zt(l,h%2?"#91492b":"#f0bd63",[d(-.19,.083),d(.19,.083),d(0,h%2?.17:.225)])}Ke(l,Ll,[[.067,.107],[.078,.112],[.087,.092],[.118,.061],[.13,.024]],14);return}let e=fa[t],n=e.hands===2,s=n?-.314:-.128,r=.11,o=n?.151:.105;ct(i,du,[0,s,0],[0,r,0],.026);for(let l=s+.014;l<r-.008;l+=.031)nt(i,f3,0,l,0,.028,.025,.027,9).rotation.z=.1;nt(i,u3,0,s,0,.041,.042,.038,9),nt(i,Ll,0,s+.02,0,.042,.014,.043,9),H(i,du,0,r,0,o*2,.043,.053);for(let l of[-1,1])H(i,Ll,l*o,r+.007,0,.028,.057,.059).rotation.z=l*.24,nt(i,Ll,0,r,.029*l,.022,.008,.022,8).rotation.x=dt/2;let a=e.length,c=[[.126,.038],[.169,.046],[.127+.73*a,t==="dagger"?.054:.036],[.127+a,.003]];for(let l=1;l<c.length;l++){let[h,u]=c[l-1],[d,f]=c[l];for(let m of[-1,1])for(let g of[-1,1]){let x=[0,h,.021*g],p=[m*u,h,0],v=[m*f,d,0],_=[0,d,(l===3?.003:.021)*g];Zt(i,m*g>0?"#e7a95e":"#bf723a",[x,p,v,v,_,x]),ct(i,Sm,p,v,.0035,.0035,4)}}for(let l of[-1,1])ct(i,"#935022",[0,.184,.021*l],[0,.123+a*.673,.021*l],.004,.001)}function wm(i,t){let e=z(i);Sf(e,t),e.rotation.x=dt/2,t==="shield"?e.rotation.x=-dt/2:e.position.z=-fa[t].length*.44}var Dl={brass:["#fff8b2","#ffd560","#d48723","#874021"],bronze:["#ffe299","#dc9148","#a35426","#5c2920"],ash:["#ffd795","#be7941","#8c4325","#482018"],iron:["#fffbea","#c2dfe1","#7293a2","#354056"],flax:["#ffffd8","#f8db94","#cd9551","#85532b"],pine:["#c8f09a","#80bd69","#43835c","#1f4544"],plum:["#ffe0f6","#db91cd","#99558e","#55345e"],sea:["#88e8ed","#4595bb","#23537b","#152e4c"],jade:["#a5eee1","#4fb7ac","#286770","#193445"],reef:["#ffde87","#ff8d51","#cc4841","#752438"],rose:["#ffc6a4","#ed806d","#c14756","#642745"],wine:["#ffab87","#d6533f","#9f2d2c","#541b28"],roast:["#fff0a0","#ffb444","#c86626","#763429"]};function pu(i){return i>=50?3:i>=10?2:i>1?1:0}var qe={west:-5.5,east:46.5,north:-22,south:20},En={west:-5.5,east:110.5,north:-68,south:68},Vi=[14.5,-13.5],mu=[14.5,0],Hi=[21,12.5],Tm=[16.6,8.64],Is=(i=0,t=0)=>[Vi[0]+i,Vi[1]+t],Gi=(i=0,t=0)=>[Hi[0]+i,Hi[1]+t],gu=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],Am=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],xu=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],yu=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],kl=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],Ve={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},Ul=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],wf={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},xa=[...[49,51.3,53.6,55.9].map(i=>[i,15,13]),...[43,45.3,47.6].map(i=>[i,21,7])],Nl=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],Fl=(i,t)=>i>=qe.west&&i<=qe.east&&t>=qe.north&&t<=qe.south,ga=i=>i<=0?0:i>=1?1:i*i*(3-2*i),xr=(i,t)=>Math.abs(i-Ve.x-.45*Math.sin(t*.36)-.32*Math.cos(t*.68)),Tf=(i,t)=>Math.abs(i-Ve.x)<=4.55&&Ve.crossings.some(e=>Math.abs(t-e)<=1.85);function Fe(i,t){let e=Math.max(0,i-46.5,-22-t,t-20),n=xr(i,t),s=ga((e-4)/21)*ga((n-4)/16),r=.79+.64*Math.sin(.095*i+.04*t)+.58*Math.cos(.146*t-.031*i)+.16*Math.cos(.32*i)*Math.sin(.28*t),o=ga(Math.max((i-106)/11,(Math.abs(t)-62)/12));return r*s+o*(6+1.9*Math.sin(.43*i+.2*t))-1.62*ga((3.38-n)/1.3)-.53*ga((-i-3.7)/2.31)*ga((e-1)/9)}var Dn=(i,t)=>Tf(i,t)?0:Fe(i,t);function Em(i){let t=[],e=[],n=[];for(let a=0;a<i;a++){let c=t.length/3;for(let l=0;l<=9;l++)for(let h=0;h<8;h++){let u=h*Lt/8,d=l/9;if(t.push(X(u),d,D(u)),e.push(a*2.4,a?1:0,a?.64+.22*D(a*4.3):1),l<9){let f=c+l*8+h,m=c+l*8+(h+1)%8;n.push(f,f+8,m,m,f+8,m+8)}}}let o=new ve;return o.setAttribute("position",new ne(t,3)),o.setAttribute("part",new ne(e,3)),o.setIndex(n),o.boundingSphere=new ki(Tt(0,.57,0),1.75),o}var d3=Em(8),p3=Em(1);function m3(i,t){return new _n({uniforms:{clock:i,seed:{value:t}},transparent:!0,side:Se,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
   }`})}function g3(i,t,e){let n=new ve,s=[];for(let a=0;a<16;a++)s.push(D(a*8.37)*.26,a/16,X(a*3.82)*.27);n.setAttribute("position",new ne(s,3));let r=new _n({uniforms:{clock:t,seed:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,seed; varying float life;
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
   }`}),o=new ar(n,r);o.renderOrder=3,i.add(o)}function x3(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[n,s]of[[0,1],[.11,.62],[.32,.21],[.62,.048],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new Tn(i)}function Af(i){let t=z(i);nt(t,"#76452b",0,.103,0,.032,.71,.05,9);for(let e=0;e<6;e++)nt(t,e%2?"#4e3024":"#a56837",0,-.153+e*.049,0,.043,.044,.043,9);for(let e of[-.227,.176,.379])nt(t,"#e89945",0,e,0,.053,.032,.054,10);nt(t,"#44261c",0,.452,0,.054,.156,.102,10);for(let e=0;e<5;e++)nt(t,e%2?"#66351d":"#bd652a",0,.415+e*.032,0,.077+e*.006,.029,.085+e*.006,9);return Bt(t)}function Cm(i){let t={value:0},e={value:0},n=[],s=x3(),r=Array.from({length:6},()=>{let b=new na("#ffab5a",0,7,1.7);return i.add(b),b});function o(b,M,T,C,S,w=!1){let A=new cl(new Qo({map:s,color:"#ff982c",transparent:!0,blending:_l,depthWrite:!1}));A.scale.setScalar(S),A.position.y=M,A.raycast=()=>{},A.renderOrder=2,b.add(A);let R={parent:b,power:T,range:C,onlyNight:w,glow:A,position:Tt(),seed:n.length*3.427};return n.push(R),R}function a(b,M,T,C,S,w=!1){let A=z(b);A.scale.set(T,M,T);let R=o(b,M*.37,C,S,Math.max(T*3,M*2.64)),N=new me(w?p3:d3,m3(t,R.seed));return N.renderOrder=1,A.add(N),w||g3(A,t,R.seed),R}let c=new Te({color:"#976034"}),l=new Vt("#b97630"),h=new Vt("#ffde79"),u=new Te({color:"#ffbd53",transparent:!0,opacity:0,depthWrite:!1}),d=new ln(.99,1.168);function f(b){let M=new me(d,u);b.localToWorld(M.position.set(0,0,.037)),b.getWorldQuaternion(M.quaternion),i.add(M)}function m(b,M,T,C=0){let S=z(i,b,M,T,C);H(S,"#462f26",0,.1,0,.17,.59,.128),ct(S,"#524032",[0,.39,0],[0,.39,.51],.036),ct(S,"#4b3931",[0,.13,.02],[0,.39,.39],.029),ct(S,"#b98c4a",[0,.39,.43],[0,.237,.43],.022);for(let A of[-1,1]){nt(S,"#83502c",0,A*.18,.43,.177,.062,.167,8);for(let R of[-1,1])H(S,"#543323",A*.087,0,.43+R*.087,.028,.352,.028)}nt(S,"#ac6932",0,.227,.43,.189,.087,.037,8),Bt(S);let w=z(S,0,0,.43);w.add(new me(new pl(.12,.12,.32,8),c)),o(w,0,6.4,6.2,2.13,!0)}let g=Af(i),x=a(z(g,0,.55,0),.52,.271,4.9,6.1),p=new na("#ffad57",0,6.1,1.29);i.add(p);let v=Tt(0,1,0),_=Tt(),y=0;return{night:e,flame:a,lantern:m,windowAt:f,torch:g,setNight(b){y=Number(b)},update(b,M,T,C,S){t.value=b,e.value+=Qt(y-e.value,-M*.97,M*.97);let w=e.value;c.color.copy(l).lerp(h,w),u.opacity=w*.91,g.visible=S,S&&(_.set(.35+.034*D(3*b),1,.29).normalize().applyQuaternion(C.root.getWorldQuaternion(g.quaternion)),g.position.copy(C.carryTorch(b,_)),g.quaternion.setFromUnitVectors(v,_)),p.intensity=0;let A=[];for(let N of n){let{glow:F,seed:U,onlyNight:k,power:Z,range:O}=N;if(N===x&&!S)continue;F.getWorldPosition(N.position);let tt=.95+.061*D(b*8+U)+.043*D(b*13.73-U)+.033*D(b*2.17),rt=T.distanceTo(N.position);F.material.opacity=tt*(k?w*.51:.18+.22*w),N.strength=tt*Z*(k?w:.49+.51*w),N===x?(p.position.copy(N.position).addScaledVector(_,.21),p.intensity=N.strength):rt<O+16&&N.strength>0&&(N.weight=N.strength/(4+rt*rt),A.push(N))}A.sort((N,F)=>F.weight-N.weight);let R=A[r.length]?.weight??0;for(let[N,F]of r.entries()){let U=A[N];if(!U){F.intensity=0;continue}F.position.copy(U.position),F.distance=U.range,F.intensity=U.strength*Qt(3*(1-R/U.weight),0,1)}}}}var{brass:Ps,bronze:Rm,ash:yr,iron:ya,flax:Xn,jade:Im,sea:y3,pine:Ef,reef:Cf,plum:Lm,rose:Bl,wine:bu,roast:vu}=Dl,Mu="#352029";function _3(i,t){let e=[[[0,0,1]],[[-.065,-.027,1],[.058,.048,1]],[[-.093,-.05,3],[.09,.05,2],[-.052,.09,1]],[[-.098,-.06,6],[.094,-.04,3],[-.02,.093,2]]][t];for(let[n,s,r]of e){let o=z(i,n,0,s),a=t?.095:.133;for(let l=0;l<r;l++)nt(o,Ps[2],0,.012+l*.027,0,a,.023,a,14),nt(o,Ps[1],0,.023+l*.027,0,a,.006,a*.97,14);let c=.027*r;nt(o,Ps[2],0,c,0,a*.77,.007,a*.77,14),$(o,Ps[0],-.012,c+.006,0,a*.41,.009,a*.175);for(let l of[-1,1])ct(o,Ps[0],[.012,c+.005,0],[.049,c+.005,l*.026],.006,.011,5)}}function v3(i){let t=(e,n)=>[n*X(e),.245-.77*n,n*D(e)];for(let e=0;e<14;e++){let n=e*Lt/14;for(let s of[.275,.214,.145,.084]){let r=t(n,s);for(let o of[-1,1])ct(i,Xn[1],r,t(n+o*.266,s-.066),.008,.008,5);ct(i,Im[2],r,t(n+Lt/14,s),.013,.013,5)}e%2===0&&$(i,ya[2],...t(n,.278),.047,.036,.047,!0),Zt(i,Im[e%3?2:1],[t(n,.278),t(n+Lt/14,.278),[0,.207,0]])}nt(i,bu[1],0,.225,0,.059,.063,.046),we(i,Xn[1],[[0,.24,0],[.081,.3,0],[.134,.269,0],[.101,.206,0],[0,.244,0]],.016)}function b3(i){let t=z(i,-.079,.077,-.035,-.23);H(t,yr[1],0,0,0,.156,.063,.39);for(let n of[-1,1]){H(t,yr[2],0,0,n*.192,.197,.089,.044);for(let s of[-1,1])H(t,yr[1],s*.074,0,n*.218,.048,.071,.069)}for(let n=-3;n<=3;n++)ct(t,n%2?Xn[0]:Xn[1],[0,0,n*.04-.02],[0,0,n*.04+.018],.097,.099,10).scale.z=.71;we(i,Xn[1],[[-.04,.14,.01],[.067,.063,-.092],[.131,.022,-.147],[.194,.019,-.112],[.173,.019,.02]],.008);let e=[[.174,.024,-.036],[.179,.024,.126],[.137,.024,.168],[.078,.024,.158],[.066,.024,.101],[.084,.024,.066]];we(i,ya[1],e,.016,.011),ct(i,ya[0],e.at(-1),[.11,.023,.094],.018,.002)}function M3(i){let t=z(i,0,.041,-.024);ct(t,Ps[1],[-.456,0,0],[.468,0,0],.034,.012),ct(t,yr[2],[-.457,0,0],[-.246,0,0],.044,.039);for(let e=0;e<7;e++){let n=-.434+e*.143,s=e<2?.047:.039-e*.003;ct(t,e<2?Ps[1]:yr[3],[n,0,0],[n+.033,0,0],s,s)}we(t,Xn[0],[[.468,0,0],[.37,-.016,.097],[.177,-.019,.131],[.043,0,.121]],.006),$(t,bu[1],0,.007,.118,.092,.046,.043,!0),ct(t,Xn[0],[0,.007,.118],[.038,.007,.118],.048,.044,9)}function Dm(i){for(let t=-1;t<=1;t++){let e=z(i,-.169,.021,0,t*.56);ct(e,Ef[2],[0,.01,0],[.385,.033,0],.015,.008);for(let n=1;n<=5;n++){let s=n%2?1:-1,r=z(e,.08+.045*n,.04+.006*n,s*.035,s*-.87);$(r,Ef[n%2?1:0],0,0,0,.066,.019,.041)}for(let n=0;n<4;n++)$(e,Lm[1+n%2],.35+n*.019,.057+n%2*.023,.012*D(n*2),.033)}ct(i,Xn[1],[-.16,.036,0],[-.125,.036,0],.038,.041)}function S3(i){nt(i,Rm[1],0,.099,0,.129,.194,.18,14),nt(i,yr[3],0,.112,0,.167,.06,.178,14),nt(i,Xn[1],0,.117,0,.176,.021,.18,14),nt(i,Rm[2],0,.202,0,.187,.042,.197,14),nt(i,Mu,0,.223,0,.163,.007,.163,14);for(let t of[-1,1]){let e=z(i,0,0,0,t*1.47),n=[[.025,.237,.018],[.057,.285,-.026],[.128,.296,-.038],[.185,.251,.004],[.216,.158,.013],[.199,.121,.075],[.161,.134,.107]];we(e,Bl[1],n,.037,.021,7);for(let s of n)$(e,Cf[2],...s,.03)}}function _u(i,t,e){let n=e?vu:t?Cf:y3,s=z(i,0,.079,0);s.scale.z=t?1.19:1;let r=[[-.214,.026,.024],[-.138,.064,.047],[-.013,.098,.074],[.113,.099,.078],[.195,.071,.06],[.269,.015,.022]];function o([a,c,l],h){return[a,l*D(h*Lt/12),c*X(h*Lt/12)]}for(let a=0;a<12;a++)for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c],u=a<2?e?Xn[1]:ya[0]:a===2?e?vu[1]:t?Cf[1]:ya[1]:a<5?n[1]:n[2];Zt(s,u,[o(l,a),o(l,a+1),o(h,a),o(h,a),o(l,a+1),o(h,a+1)])}for(let a of[-1,1])Zt(s,n[1],[[-.18,.003,0],[-.302,.009,a*.088],[-.277,.016,0]]),ct(s,n[2],[-.2,0,0],[-.302,.009,a*.088],.018,.007);if(Zt(s,n[2],[[-.094,0,-.061],[-.114,.011,-.148],[.045,0,-.08]]),$(s,Xn[0],.168,.054,-.018,.036,.017,.036,!0),$(s,Mu,.174,.069,-.018,.019,.008,.021,!0),e){for(let a=-1;a<=1;a++)we(s,yr[3],[[a*.063-.024,.052,-.066],[a*.063,.078,0],[a*.063+.029,.056,.065]],.012,.008);if(t){let a=z(s,.056,.045,.075,-.58);a.scale.setScalar(.49),Dm(a)}}else for(let a of t?[-.031,.011]:[0])we(s,t?Ps[1]:ya[0],[[-.182,.035,a*.55],[-.081,.068,a],[.03,.078,a],[.117,.077,a]],.008)}function w3(i){for(let t=0;t<8;t++){let e=z(i,0,.032,0,t*Lt/8),n=[[0,.054,0],[.121,.022,.014],[.169,.013,.053],[.243,.007,.037],[.249,.001,-.032],[.204,.004,-.044]];we(e,Bl[2],n,.049,.013);for(let s of n.slice(1,4))$(e,Bl[0],s[0],s[1]+.025,s[2],.016)}$(i,Bl[1],0,.129,-.028,.141,.157,.136,!0);for(let t of[-1,1])$(i,Ps[1],t*.078,.125,.085,.044,.043,.034,!0),$(i,Mu,t*.078,.129,.114,.032,.015,.013)}function T3(i){ct(i,Xn[1],[-.367,.067,0],[.357,.067,0],.017,.009);for(let t=-1;t<=1;t++){let e=t*.16;$(i,bu[1],e,.077,0,.087,.079,.117,!0),$(i,vu[1],e,.131,-.012,.067,.029,.093);for(let n of[-.06,.004,.06])$(i,Bl[0],e,.154,n,.024,.01,.023);t<1&&H(i,Ef[1],e+.078,.069,0,.023,.111,.134)}}function Pm(i,t){if($(i,Xn[1],0,.057,0,.235,.064,.18,!0),$(i,t?vu[1]:bu[1],0,.084,0,.209,.06,.154,!0),nt(i,Xn[0],.098,.136,0,.04,.019),t)for(let e of[-1,0,1])ct(i,yr[3],[e*.054-.09,.131,-.07],[e*.054,.14,.089],.009)}var A3={...Object.fromEntries(io.map(i=>[i,t=>wm(t,i)])),pork:i=>Pm(i,!1),chop:i=>Pm(i,!0),tusk:i=>we(i,Xn[0],[[-.158,.066,0],[-.03,.058,.047],[.09,.056,.027],[.179,.08,-.066]],.074,.009,9),coin:_3,rod:M3,line:b3,net:v3,bait:S3,thyme:Dm,fish:i=>_u(i,!1,!1),mullet:i=>_u(i,!0,!1),grilled:i=>_u(i,!1,!0),roast:i=>_u(i,!0,!0),octopus:w3,skewer:T3,pearl(i){$(i,Lm[2],0,.097,0,.129,.098,.127,!0),$(i,"#ffb6bd",0,.139,0,.133,.13,.133,!0),$(i,"#fff5e3",.028,.241,.038,.052,.027,.047,!0)},torch(i){let t=Af(i);t.position.set(-.155,.069,0),t.rotation.z=-dt/2+.063,$(i,Mu,.39,.108,0,.025,.104,.109)}};function ro(i,t,e=0){let n=z(i);return A3[t](n,e),Bt(n)}function Ol(i,t,e){let n=t,s=-1;for(let r of[.66,1.09,1.52,1.93])for(let o=0;o<18;o++){let a=.41+o*2.39996,c=[t[0]+r*X(a),t[1]+r*D(a)];if(!i.clear(t,c))continue;let l=Math.min(...e.map(({point:[h,u]})=>Math.hypot(h-c[0],u-c[1])));if(l>.61)return c;l>s&&(n=c,s=l)}return n}function km(i,t){let e=new Map,n=new Zr(1,10,7),s=new Te({visible:!1});function r(a,c){let l=a+":"+c;if(!e.has(l)){let h=ro(null,a,c),u=h.children[0];u.geometry.computeBoundingBox();let d=u.geometry.boundingBox,f=d.getSize(Tt()),m=d.getCenter(Tt());u.position.y=-d.min.y;let g=Math.max(.39,f.x),x=Math.max(.38,f.z);ss(h,m.x,.001,m.z,g*1.42,x*1.48);let p=new me(n,s);p.position.set(m.x,.083,m.z),p.scale.set(g*.59,Math.max(.143,f.y*.64),x*.59),h.add(p),e.set(l,h)}return e.get(l)}let o=Array.from({length:ns},(a,c)=>{let l=z(i);return l.visible=!1,t("drop"+c,l,{verb:"Take",index:c,reach:.64,kind:"pickup"},["pickup"])});return a=>o.forEach((c,l)=>{let h=a.ground[l],u=c.root;if(u.visible=!!h,!h){u.clear(),c.model=null;return}let d=r(h.id,h.id==="coin"?pu(h.qty):0);c.model!==d&&(u.clear(),u.add(d.clone()),c.model=d),c.name=Ne[h.id].name+(h.qty>1?" \xD7 "+h.qty:""),c.examine=Ne[h.id].about,c.point=h.point.slice();let[f,m]=c.point,g=Tt(Dn(f-.18,m)-Dn(f+.18,m),.36,Dn(f,m-.18)-Dn(f,m+.18)).normalize();u.position.set(f,Dn(f,m)+.016,m),u.quaternion.setFromUnitVectors(Tt(0,1,0),g),u.rotateY(.48+.43*D(9*f+5*m))})}function Um(i,t,e){let n=z(i),s=z(n,0,.39),r=z(s),o=z(r,0,.151,.299);n.scale.setScalar(t.size);let a=t.charge?"#523933":["#885038","#81503b","#754834","#a06340"][e%4],c="#40282a",l="#23191b",h=t.charge?"#895d4a":"#ae714d",u="#fff0c5",d=z(r),f=z(o),m=(v,_,y)=>{Ke(v,_,y,12).rotation.x=dt/2};m(d,a,[[-.555,.1,.128,0,-.035],[-.458,.244,.233,0,-.06],[-.24,.303,.284,0,-.072],[.01,.31,.316,0,-.095],[.223,.324,.336,0,-.143],[.39,.235,.26,0,-.157],[.47,.152,.157,0,-.14]]),$(d,"#59352a",0,-.046,-.036,.288,.178,.444,!0);for(let v=0;v<11;v++){let _=.39-.074*v,y=.49-.165*(.5-.5*X(v*.35));for(let b=-1;b<=1;b++){let M=b*.078,T=y-Math.abs(b)*.022,C=[M-.072,T-.074,_],S=[M+.072,T-.074,_],w=[M,T+.086+.019*D(3*v+b),_-.138],A=[M,T-.062,_+.127];Zt(d,v%3===0?"#52302a":c,[C,S,w,S,A,w,A,C,w])}}for(let v of[-1,1])if($(d,a,.204*v,.005,-.32,.128,.218,.206,!0),$(d,a,.221*v,.051,.216,.13,.247,.195,!0),t.charge)for(let _=0;_<3;_++){let y=v*(.11+.038*_);ct(f,"#c98263",[y,.237-.015*_,.249-.019*_],[y+v*.047,.115,.306-.019*_],.009,.006,4)}Bt(d),m(f,a,[[-.047,.21,.22,0,-.075],[.144,.269,.27,0,-.074],[.281,.221,.215,0,-.021],[.422,.156,.131,0,.047],[.564,.127,.102,0,.055]]),$(f,"#56312a",0,-.143,.368,.153,.077,.19,!0),$(f,"#c47760",0,-.051,.559,.154,.102,.055,!0);for(let v of[-1,1]){$(f,l,v*.064,-.048,.606,.029,.043,.013,!0);let _=[v*.082,.186,.15],y=[v*.231,.12,.159],b=[v*.314,.371,.052],M=[v*.155,.202,-.023];Zt(f,c,[_,y,b,y,M,b,M,_,b]),Zt(f,"#c87b64",[[v*.144,.196,.159],[v*.226,.161,.166],[v*.282,.322,.089]]),$(f,c,v*.164,.088,.307,.067,.054,.039,!0),$(f,"#e39d51",v*.171,.083,.337,.037,.032,.02,!0),$(f,l,v*.168,.083,.351,.021,.024,.013,!0),$(f,u,v*.164,.094,.361,.007),ct(f,c,[v*.094,.106,.36],[v*.226,.171,.241],.033,.052,6),$(f,h,v*.162,-.047,.248,.096,.106,.118);let T=t.charge?.26:.135;we(f,u,[[v*.119,-.15,.398],[v*.176,-.114,.457],[v*.214,-.055,.475],[v*.224,-.02+T*.32,.454],[v*.2,-.02+T,.412]],.046,.004,9)}Bt(f);let g=[];for(let v of[-1,1])for(let _ of[-1,1]){let y=z(r,v*.186,-.014,_*.304);Ke(y,a,[[-.28,.044,.054,0,-.018*_],[-.183,.072,.08,0,-.046*_],[-.05,.1,.112],[.097,.088,.094]],8),nt(y,c,0,-.29,0,.059,.102,.054,8);for(let b of[-1,1])$(y,l,b*.027,-.342,.025,.037,.04,.076);Bt(y),g.push({leg:y,sign:v*_})}let x=z(r,0,.094,-.504);we(x,c,[[0,0,0],[0,.004,-.124],[.052,-.103,-.151],[.007,-.206,-.132]],.025,.014),$(x,c,.01,-.196,-.144,.038,.068,.041),Bt(x),ss(n,0,.019,0,1.38,1.91);let p=0;return{root:n,pose(v,_,y,b,M,T,C){p+=_*8;let S=v+e*1.74;r.position.set(.021*D(p)*y,.01*D(3*S)+.032*y*Math.abs(D(p))-.055*M,.24*b-.134*M-.075*T),r.rotation.x=.092*M-.133*b+.09*T,o.rotation.set(.28+.058*D(S*3)+.37*M-.45*b-.25*T+.22*Math.max(0,D(S*1.46))*(1-y),.11*D(1.9*S)*(1-M),.052*D(2.12*S));for(let{leg:w,sign:A}of g)w.rotation.x=.52*A*y*D(p)+.21*M*A,w.position.y=-.014+.066*y*Math.max(0,X(p)*A)+.041*M*Math.max(0,D(v*17)*A);x.rotation.y=.5*D(S*4),s.rotation.z=-1.49*C,s.position.y=.39-.119*C}}}function kn(i,t,e){let n=Qt((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Su(i,t,e,n,s){let{a:r,joint:o,fore:a,width:c}=i,l=Tt().crossVectors(e,n).normalize(),h=t.clone().addScaledVector(n,r*(s+.006)).addScaledVector(l,.105*c+s*.33),u=o.parent.worldToLocal(h.clone()).sub(o.position),d=.318*o.scale.y,f=.279,m=Qt(u.length(),.09,d+f-1e-4),g=(d*d-f*f+m*m)/(2*m),x=u.normalize(),p=Tt(r*.82,-.96,-.48);p.addScaledVector(x,-p.dot(x)).normalize();let v=x.clone().multiplyScalar(g).addScaledVector(p,Math.sqrt(Math.max(0,d*d-g*g))),_=Tt(0,-1,0);return o.quaternion.setFromUnitVectors(_,v.normalize()),a.quaternion.identity(),a.quaternion.setFromUnitVectors(i.wrist.position.clone().normalize(),a.worldToLocal(h).normalize()),i.grip(e,s,n)}function Nm(i){let t=Object.fromEntries(io.map(e=>{let n=z(i);return Sf(n,e),Bt(n),n.visible=!1,[e,n]}));return(e,n,s,r)=>{let{arms:o,torso:a,head:c,pelvis:l,fit:h}=e.rig,u=n.equipment.weapon?.id,d=n.equipment.offhand?.id==="shield";for(let[tt,rt]of Object.entries(t))rt.visible=!r.busy&&(tt===u||tt==="shield"&&d);if(r.busy||!u&&!r.guard)return;let f=ui(n).hands===2,m=u==="dagger",g=m||r.style==="Attack"&&!f,x=kn(0,.35,r.swing)*(1-kn(.36,.6,r.swing)),p=kn(.35,.6,r.swing)*(1-kn(.64,f?1.34:.98,r.swing)),v=kn(0,.09,r.hurt)*(1-kn(.11,.37,r.hurt)),_=r.guard,y=1-_,b=.017*D(3.9*s)+.021*r.moving*D(s*11),M=_*(-.14-.29*x+.52*p+.21*v);a.rotation.y+=M,a.rotation.x+=_*(.07-.097*x+.225*p-.123*v),c.rotation.y-=M*.84,c.rotation.x+=.38*_,l.position.y-=.043*_+.039*p;let T=e.root,C=tt=>tt.transformDirection(T.matrixWorld);T.updateWorldMatrix(!0,!1);let S=(tt,rt,ut)=>T.localToWorld(Tt(tt,rt,ut).multiplyScalar(h.height)),A=-(f?.108:h.shoulder+.07)-(f?0:.071)*y-.074*x+(g?.091:.19)*p,R=(f?1.24:1.14)+b-y*(f?.1:.298)+(g?.037:.304)*x-(m?.217:f?.075:.122)*p,N=(f?.468:.421)-y*(f?.03:.176)-.13*x+(f?.032:.185)*p,F=(f?.86:.61)+y*(f?-.27:-1.29)+(g?.27:.94)*x-(m?1.2:f?1.32:1.14)*p,U=(f?.13:.223)-.51*y-.48*x+(g?-.103:.34)*p,k=C(Tt(D(U)*X(F),D(F),X(U)*X(F))),Z=C(Tt(X(U),0,-D(U))),O=Su(o[0],S(A,R,N),k,Z,u?.027:.006);if(u){let tt=t[u];tt.position.copy(O),tt.quaternion.setFromRotationMatrix(tt.matrix.makeBasis(Z,k,Tt().crossVectors(Z,k)))}if(f){let tt=O.clone().addScaledVector(k,-.187);Su(o[1],tt,k,Z,.027)}else if(d){let tt=v+(n.style==="Defense"?.38:0)*_,rt=.82*y+.41*_-.37*tt,ut=C(Tt(0,1,0)),yt=C(Tt(X(rt),0,-D(rt))),Pt=S(h.shoulder+.141-.18*tt,1.145-.154*y+b+.064*tt,.41-.195*y+.036*tt),Y=t.shield;Y.position.copy(Su(o[1],Pt,ut,yt,.023)),Y.quaternion.setFromRotationMatrix(Y.matrix.makeBasis(yt,ut,Tt().crossVectors(yt,ut)))}else _&&n.equipment.offhand?.id!=="torch"&&Su(o[1],S(h.shoulder+.06,1.15,.37),C(Tt(0,1,0)),C(Tt(1,0,0)),.006)}}var zl=(i,t)=>i>=-5.27&&i<=En.east-.42&&t>=En.north+.42&&t<=En.south-.42||i>=-9.76&&i<=-5&&Math.abs(t+3.6)<=.91,Rf=(i,t)=>i>=-30&&i<=-8.17&&t>=-.03&&t<=17;function Un(i,t){return Math.atan2(Math.sin(t-i),Math.cos(t-i))}function Fm(i){let{x:t,bank:e,crossings:n,halfWidth:s}=Ve;i=i.slice();let r=En.north;for(let A of[...n,En.south+s]){let R=A-s;i.push([t,(r+R)/2,e,(R-r)/2]),r=A+s}let o=new Map,a=A=>Math.floor(A/4),c=(A,R)=>A+256*R;for(let A of i){let[R,N,F,U=F]=A;for(let k=a(N-U-.55);k<=a(N+U+.55);k++)for(let Z=a(R-F-.55);Z<=a(R+F+.55);Z++){let O=c(Z,k);o.has(O)||o.set(O,[]),o.get(O).push(A)}}let l=[],h=(A,R)=>o.get(c(a(A),a(R)))??l,u=.25,d=-11,f=En.north-1,m=Math.ceil((En.east-d)/u)+2,g=Math.ceil((En.south-f)/u)+2,x=(A,R)=>Math.round((A-d)/u)+m*Math.round((R-f)/u),p=A=>[A%m*u+d,Math.floor(A/m)*u+f],v=(A,R)=>zl(A,R)&&!h(A,R).some(([N,F,U,k])=>k===void 0?(A-N)**2+(R-F)**2<U*U:Math.abs(N-A)<U&&Math.abs(F-R)<k),_=([A,R],[N,F])=>{if(!zl(A,R)||!zl(N,F))return!1;let U=N-A,k=F-R,Z=U*U+k*k;if(!Z)return v(A,R);if(A<-5.27!=N<-5.27&&Math.abs(R+k*(-5.27-A)/U+3.6)>.91)return!1;for(let[O,tt,rt,ut]of Z<=.3?h(A,R):i){if(O+rt<Math.min(A,N)||O-rt>Math.max(A,N)||tt+(ut??rt)<Math.min(R,F)||tt-(ut??rt)>Math.max(R,F))continue;let yt=O-A,Pt=tt-R;if(ut===void 0){let Y=Math.min(1,Math.max(0,(yt*U+Pt*k)/Z));if((yt-U*Y)**2+(Pt-k*Y)**2<rt*rt-1e-10)return!1}else{if(!U&&Math.abs(yt)>=rt||!k&&Math.abs(Pt)>=ut)continue;let Y=U?(yt-Math.sign(U)*rt)/U:-1/0,Q=k?(Pt-Math.sign(k)*ut)/k:-1/0,B=U?(yt+Math.sign(U)*rt)/U:1/0,W=k?(Pt+Math.sign(k)*ut)/k:1/0;if(Math.max(0,Y,Q)<Math.min(1,B,W)-1e-10)return!1}}return!0},y=new Int8Array(g*m),b=A=>A<0||A>=y.length?!1:(y[A]||(y[A]=v(...p(A))?1:-1),y[A]===1);function M(A){if(v(...A))return A;let R=Math.max(-9.76,Math.min(En.east,A[0])),N=Math.max(En.north,Math.min(En.south,A[1])),F=x(R,N),U=1/0,k=null;function Z(O,tt){if(F%m+O<0||F%m+O>=m)return;let rt=F+O+tt*m;if(!b(rt))return;let ut=p(rt),yt=Math.hypot(ut[0]-R,ut[1]-N);yt<U&&(U=yt,k=ut)}for(let O=0;O<Math.max(g,m)&&O*u<=U+u;O++){for(let tt=-O;tt<=O;tt++)Z(tt,O),Z(tt,-O);for(let tt=1-O;tt<O;tt++)Z(O,tt),Z(-O,tt)}return k}let T=[1,-1,m,-m,m+1,m-1,-m-1,-m+1],C=new Uint8Array(y.length),S=new Uint8Array(y.length);function w(A,R){if(R=M(R),!R||!v(...A))return[];if(_(A,R))return[R];let N=Q=>Math.hypot(Q[0]-R[0],Q[1]-R[1]),F=Q=>{if((Q[0]-Ve.x)*(R[0]-Ve.x)>=0)return N(Q);let B=1/0;for(let W of Ve.crossings){let pt=vt=>Math.hypot(vt[0]-Ve.x,Math.max(0,Math.abs(vt[1]-W)-Ve.halfWidth));B=Math.min(B,pt(Q)+pt(R))}return B},U=x(...A),k=new Map,Z=[];function O(Q){k.set(Q.h,Q);let B=Z.length;for(;B;){let W=B-1>>1;if(Z[W].score<=Q.score)break;Z[B]=Z[W],B=W}Z[B]=Q}function tt(){let Q=Z[0],B=Z.pop();if(Z.length){let W=0;for(;W*2+1<Z.length;){let pt=W*2+1;if(pt+1<Z.length&&Z[pt+1].score<Z[pt].score&&pt++,Z[pt].score>=B.score)break;Z[W]=Z[pt],W=pt}Z[W]=B}return Q}O({h:U,cost:0,score:0,p:A});let rt=U,ut=N(A);for(;Z.length;){let Q=tt(),{h:B,p:W}=Q;if(k.get(B)!==Q)continue;let pt=N(W);if(pt<ut&&(ut=pt,rt=B),pt<u*.75&&_(W,R)){rt=B;break}for(let vt=0;vt<8;vt++){let ht=B+T[vt],Ot=1<<vt;if(!b(ht))continue;let lt=p(ht),L=Q.cost+(B===U?Math.hypot(lt[0]-W[0],lt[1]-W[1]):u*(vt<4?1:Math.SQRT2));if(!((k.get(ht)?.cost??1/0)<=L+1e-7)){if(B===U){if(!_(W,lt))continue}else if(S[B]&Ot||(S[B]|=Ot,_(W,lt)&&(C[B]|=Ot)),!(C[B]&Ot))continue;O({h:ht,from:B,p:lt,cost:L,score:L+1.16*F(lt)})}}}let yt=[];for(let Q=rt;Q!==U;Q=k.get(Q).from)yt.unshift(k.get(Q).p);_(k.get(rt).p,R)&&yt.push(R);let Pt=[],Y=A;for(;yt.length;){let Q=yt.length-1;for(;Q>0&&!_(Y,yt[Q]);)Q--;Pt.push(Y=yt[Q]),yt.splice(0,Q+1)}return Pt}return{free:v,route:w,clear:_,nearest:M}}var Ls=600,wu=1.64,Tu=3.92,lo=[-9.32,-3.075],_a=18,If=21,oo=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),ao=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),Om=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e];function E3(i,t,e,n,s){let r=[],o=0,a=i;for(let d of t){let f=oo(a,d);f<1e-7||(r.push({a,b:d,from:o,d:f}),o+=f,a=d)}if(!r.length)return null;e=Math.min(e,Math.sqrt(2*_a*o));let c=Math.min(n,Math.sqrt((2*o+e*e/If)/(1/If+1/_a))),l=Math.abs(c-e)/If,h=Math.max(0,(o-(e+c)*l/2-c*c/(2*_a))/c),u=l+h+c/_a;return{steps:r,length:o,speed:e,peak:c,start:s,ramp:l,cruise:h,duration:u}}function Bm(i,t){let e=i.find(n=>t<n.from+n.d);return e?Om(e.a,e.b,(t-e.from)/e.d):i.at(-1).b}function C3(i,t){let{steps:e,length:n,start:s,duration:r,peak:o,ramp:a,cruise:c}=i,l=(t-s)/1e3,h,u;if(l>=r)return{point:e.at(-1).b,speed:0,d:n,heading:ao(e.at(-1).a,e.at(-1).b)};l<a?(h=i.speed+(o-i.speed)*l/a,u=(h+i.speed)*l/2):l<a+c?(h=o,u=(o+i.speed)*a/2+o*(l-a)):(h=_a*(r-l),u=n-h*h/(2*_a));let d=Bm(e,u);return{point:d,speed:h,d:u,heading:ao(d,Bm(e,u+.11*h+.02))}}function R3(i,t,e){let{point:n,reach:s=.94,landing:r}=e;if(r){let h=i.route(t,r);return oo(h.at(-1)??t,r)<.19?h:null}let o=ao(n,t),a=[];oo(t,n)<=s+.18&&oo(t,n)>s-.24&&a.push(t);for(let h=0;h<20;h++){let u=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[n[0]+s*Math.sin(u),n[1]+s*Math.cos(u)];i.free(...d)&&a.push(d)}let c=a.filter(h=>e.solid||i.clear(h,Om(n,h,.56))),l=c.find(h=>i.clear(t,h));if(l)return[l];for(let h of c){let u=i.route(t,h);if(oo(u.at(-1)??t,h)<=.12)return u}return null}function zm(i,t,e=[0,.29]){let n={at:0,point:e,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(d,f){if(!d.route)return{...d,at:f};let{point:m,speed:g,d:x,heading:p}=C3(d.route,f),v=d.action?.point,_=v?Un(p,ao(m,v)):0,y=Math.max(0,1-(d.route.length-x)/.23);return{...d,at:f,point:m,speed:g,metres:d.route.base+x,route:g===0&&f>d.route.start?null:d.route,heading:p+_*y}}function c(d,f,m,g=d.running){let x=d.speed;f.length&&(x*=Math.max(0,Math.cos(Un(d.heading,ao(d.point,f[0])))));let p=E3(d.point,f,x,g?Tu:wu,d.at);return p&&(p.base=d.metres),{...d,action:m,running:g,route:p,speed:p?x:0,focus:m?.id??null,heading:p?ao(d.point,f[0]):m?ao(d.point,m.point):d.heading}}function l(d,f,m){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let g=d.route.steps.filter(x=>x.from+x.d>d.metres-d.route.base+1e-7).map(x=>x.b);return c(d,g,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:c(d,i.route(d.point,f.point),null);case"act":{let g=t.get(f.id);if(!g?.verbs.includes(f.verb))return null;let x={id:f.id,verb:f.verb,point:m},p=R3(i,d.point,{...g,point:m});return p&&c(d,p,x)}case"stop":return c(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?t.get(d.id)?.point.slice():void 0,m=l(o,d,f);return m?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),o=m,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=n.at+Ls;){let m=n.at+Ls;for(let g of s)n=a(n,g.at),n=l(n,g.input,g.observed)??n;if(s=[],n=a(n,m),!n.route&&n.action){let g=n.action,x=t.get(g.id);x&&oo(x.point,g.point)<.15&&oo(n.point,x.landing??x.point)<=(x.landing?.2:(x.reach??.94)+.2)?f.push({...g,tick:m/Ls}):(n.focus=null,f.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),f}return{send:h,advance:u,respawn(d){s=[],n={...c(n,[],null),point:d.slice()},o=a(n,r)},get view(){return o},get snapshot(){return n}}}function Vm(){let i=document.createElement("div");i.className="world vitality",i.innerHTML="<div><i></i></div><b hidden></b>",i.hidden=!0,document.body.append(i);let t=i.querySelector("i"),e=i.querySelector("b"),n=-10;return{hit(s,r){n=s,e.textContent=String(r),e.classList.toggle("glance",r===0)},show(s,r,o,a,c,l,h){let u=s-n;if(i.hidden=!h&&u>1,i.hidden)return;let d=o.clone();if(d.y+=a,d.project(r),Math.abs(d.z)>1){i.hidden=!0;return}i.style.left=(d.x+1)*50+"%",i.style.top=(1-d.y)*50+"%",t.style.width=c*100/l+"%",e.hidden=u>=.94,e.hidden||(e.style.transform="translate(-50%,"+(32-22*u)+"px) scale("+(1+.28*Math.exp(-12*u))+")",e.style.opacity=String(1-kn(.58,.94,u)))}}}var Ds;function I3(){if(window.AudioContext)try{Ds??(Ds=new AudioContext),Ds.state==="suspended"&&Ds.resume()}catch{}}function Au(i){if(Ds?.state!=="running")return;let t=Ds.currentTime,e={miss:[[610,140,.024,.13]],block:[[395,280,.09,.17],[806,610,.05,.12]],hit:[[175,50,.16,.2],[451,178,.058,.095]],grunt:[[127,58,.067,.33],[86,47,.07,.32]]};for(let[n,s,r,o]of e[i]){let a=Ds.createOscillator(),c=Ds.createGain();a.type=i==="grunt"?"sawtooth":"triangle",a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(s,t+o),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+.009),c.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(c).connect(Ds.destination),a.start(t),a.stop(t+o+.01)}}function Hm(i,t,e,n){let s=e.life,r=ym(s,t.nav),o=Nm(i),a=Vm(),c=new Map;for(let[_,y]of r.herd.entries()){let b=Um(i,y.spec,_),M=b.root,T={id:y.id,kind:"beast",root:M,point:y.point,name:y.spec.name+" (Lv "+y.spec.level+")",height:y.spec.size,examine:y.spec.examine,reach:1.14+(y.spec.size-1)*.5,verb:"Attack",verbs:["attack"]};M.userData.targetId=y.id,M.position.set(y.point[0],Dn(...y.point),y.point[1]),M.rotation.y=y.yaw,c.set(y.id,{...b,target:T,m:y,bar:Vm(),hit:-10,bite:-10,killed:-10,rage:-10}),t.targets.set(y.id,T)}t.beasts=r.herd;let l=new me(new Fi(.82,.9,40),new Te({color:16743478,side:Se,transparent:!0,depthWrite:!1}));i.add(l),l.rotation.x=-dt/2,l.visible=!1;let h=-10,u=-10,d=s.style,f=0,m,g,x=-10;function p(_,y,b,M,T,C){let S=n.view,w=n.snapshot,A=r.step(w.at/Ls,w.point,S.focus),R=!1,N=!1;for(let U of A){let k=c.get(U.id);switch(U.type){case"swing":h=_,d=U.style,m=U.weapon;break;case"charge":x=_,g=U.id,k.rage=_,k.bite=_+1.2,l.position.set(U.aim[0],Dn(...U.aim)+.038,U.aim[1]),Au("grunt");break;case"lunge":k.bite=_;break;case"strike":Au(U.damage?"hit":"miss"),k.bar.hit(_,U.damage),U.damage&&(k.hit=_,R=!0);for(let Z of U.gains)Z.up&&T(Z.skill+" is now level "+Z.level+".");break;case"hurt":if(U.avoided)break;a.hit(_,U.damage),u=_,R=!0,Au(U.damage?"hit":s.equipment.offhand?.id==="shield"?"block":"miss");break;case"heal":R=!0;break;case"slain":k.killed=_,Au("grunt");for(let Z of U.drops){if(s.ground.length>=ns){T("Too many items on the ground. Pick some up first.");break}s.ground.push({id:Z,qty:1,point:Ol(t.nav,k.m.point,s.ground)})}N=!0,R=!0,n.send({type:"release"});break;case"defeat":n.respawn([0,.29]),M.stop(),M.close(),T("The dockhands carried you home. You kept your belongings."),h=u=-10,f=0,R=!0;break}}N&&t.sites.sync(s),R&&(e.save(),M.combatRefresh(N));let F=r.active;(!F||F.id!==g)&&(x=-10),f+=((r.attacking?1:0)-f)*(1-Math.exp(-15*y)),l.visible=!!F&&_-x<1.8,l.visible&&(l.material.opacity=.64+.29*D(16*_));for(let U of c.values()){let{m:k,root:Z,target:O}=U;if(O.point=k.point,O.verbs=k.dead?[]:["attack"],Z.visible=!k.dead||_-U.killed<1.36,!Z.visible)continue;let[tt,rt]=k.point,ut=Tt(tt,Dn(tt,rt),rt),yt=ut.distanceTo(Z.position),Pt=Math.min(yt,y*(k===F?1.89:.55));yt>2.3?Z.position.copy(ut):yt>0&&Z.position.lerp(ut,Pt/yt),Z.rotation.y+=Un(Z.rotation.y,k.yaw)*(1-Math.exp(-9*y));let Y=_-U.bite,Q=_-U.rage,B=_-U.hit,W=k.dead?kn(0,.48,_-U.killed):0;k.dead&&(Z.position.y-=kn(.83,1.36,_-U.killed)),U.pose(_,Pt,Math.min(1,yt*7),kn(.29,.59,Y)*(1-kn(.61,.96,Y)),kn(0,.24,Q)*(1-kn(1.47,1.8,Q)),kn(0,.08,B)*(1-kn(.1,.32,B)),W)}o(b,s,_,{busy:C,guard:f,moving:Math.min(1,S.speed),style:d,swing:m===s.equipment.weapon?.id?_-h:10,hurt:_-u})}function v(_,y,b,M){a.show(_,y,b,M.height+.17,s.hp,Wn(s),!!r.active);for(let{root:T,bar:C,m:S}of c.values())C.show(_,y,T.position,S.spec.size+.18,S.hp,S.spec.hp,S===r.active)}return{fight:r,unlock:I3,update:p,project:v}}function Gm(i,t,e){let n=i.querySelector("#history"),s=i.querySelector("#fold"),r=Array.from(i.querySelectorAll("#channels button:not(#fold)")),o="All",a,c=!1,l=()=>{c=!n.clientHeight,c||(n.scrollTop=n.scrollHeight)};new ResizeObserver(()=>{c&&l()}).observe(n);function h(f){i.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||l()}function u(f){o=f;for(let m of r)m.setAttribute("aria-pressed",m.textContent===o);for(let m of n.children)m.hidden=o!=="All"&&m.dataset.channel!==o;h(!1)}for(let f of r)f.onclick=()=>{e(),u(f.textContent)};s.onclick=()=>{e(),h(!i.classList.contains("folded"))};function d(f,m,g="Game",x){let p=n.scrollHeight-n.scrollTop-n.clientHeight<8;if(x&&a?.key===x.key&&a.channel===g)a.total+=x.quantity,a.row.textContent=x.summary(a.total);else{let v=document.createElement("div");if(v.dataset.channel=g,v.hidden=o!=="All"&&o!==g,m){let _=document.createElement("b");_.textContent=m+" \xB7 ",v.append(_)}v.append(f),n.append(v),n.children.length>100&&n.firstElementChild.remove(),a=x?{key:x.key,channel:g,row:v,total:x.quantity}:null}p&&l()}for(let f of t)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:l}}var Xm="The First Thing You Hear",va=[3,7,14,12],Lf=[5,8,10,1];function qm(i=0){return{stage:"offer",layout:i,bells:Lf[i],pulls:0}}function Ym(i){return qm((i.layout+1)%Lf.length)}var bn={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},Zm={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function Wl(i){return bn[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:Zm[i.stage]}function jm(i){let t=i?.layout,e=qm(Number.isInteger(t)&&Lf[t]?t:0);return!i||![...Object.keys(Zm),...Object.keys(bn)].includes(i.stage)||(e.stage=i.stage,e.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(e.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||e.pulls>0)&&(e.bells=i.bells)):e.stage!=="offer"&&e.stage!=="bells"&&(e.bells=0),bn[e.stage]&&i.visited===!0&&(e.visited=!0)),e}function Jm(i){let t;for(let e=1;e<=15;e++){let n=i,s=[];va.forEach((r,o)=>{e&1<<o&&(n^=r,s.push(o))}),!n&&(!t||s.length<t.length)&&(t=s)}return t}var P3={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function Df({balance:i,pledge:t}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":t!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function $m(i,t,e){if(t==="witness"&&(!e||Df(e)))return i;if(i.stage==="bells"&&Number.isInteger(t)&&va[t]){let s=i.bells^va[t];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(bn[i.stage]&&t==="finish"&&!i.visited)return{...i,visited:!0};let n=P3[i.stage]?.[t];return typeof n!="string"?i:{...i,stage:n}}var ba=(i,t,e)=>({who:i,text:t,mood:e}),ue=(i,t)=>ba("Bion",i,t),pi=(i,t)=>ba("Nikos",i,t),Vl=(i,t)=>ba("Damaris",i,t),di=(i,t)=>ba("you",i,t),tn=(i,t)=>({who:t,text:i,silent:!0}),qn=(i,t,e)=>({label:i,to:t,mood:e}),Yn=(i,t,e)=>({label:i,to:t,event:e,silent:!0}),Ee=(i,...t)=>({lines:i,choices:t}),ks=Yn("Walk away.","walk"),Gl=Yn("Leave."),Pf=qn("What do you need the money for?","hand"),Wm=qn("Could Nikos buy your half?","short"),Hl=Yn("Back to the harbor.",null,"finish"),L3=Yn("Leave without signing.","lost","decline"),D3={offer:Ee([ue("How loud can you shout?","wary")],qn("HOW MUCH?","loud","shout"),qn("What do you need shouted?","job"),Yn("Pull your sleeve free.","walk")),loud:Ee([tn("A dockhand drops a crate. Bion gives him a little wave.","Bion"),ue("Lovely. That\u2019s about right.","smile"),ue("Five obols. Keep it down for a bit.","quiet")],qn("What\u2019s the job?","job"),ks),walk:Ee([tn("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),ue("How loud can you shout?"),ba("Ione","You know damn well how loud I can shout, Bion.","dry")],Gl),job:Ee([ue("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),ue("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),ue("Five obols if you do it.")],qn("Why\u2019s he got his fingers in his ears?","hermes"),qn("Sell what?","boat"),ks),hermes:Ee([ue("You whisper a question to Hermes, stop up your ears and walk out of the market."),ue("First thing you hear outside, that\u2019s his answer."),di("And you want it to be me."),ue("Well, he\u2019d know my voice.","dry")],qn("What\u2019s he thinking of selling?","terms"),ks),terms:Ee([ue("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),di("What will he do for work?"),ue("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],Pf,ks),boat:Ee([ue("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),ue("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),ue("So he\u2019s gone to ask Hermes."),di("And if I shout, he\u2019ll take that for an answer?"),ue("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],Pf,qn("Why don\u2019t you shout it?","voice"),ks),voice:Ee([ue("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],Pf,ks),hand:Ee([tn("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),ue("Dropped a jar of oil yesterday. That\u2019s the third.","down"),ue("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],Wm,qn("Does he know about your hand?","oil"),ks),oil:Ee([ue("He knows about the oil."),di("What did you tell him?"),ue("That I\u2019d been drinking.","down"),di("And that\u2019s better?"),ue("I can tell him I\u2019ve stopped drinking.","quiet")],Wm,ks),short:Ee([ue("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),ue("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),di("Where\u2019s my five coming from, then?"),tn("Bion counts five obols into his palm.","Bion"),ue("There goes the wine for opening night.","dry"),tn("Four faint notes carry across the water from the town.","Bion"),ue("Oh, hell. Last time those went off he took it to mean he should join the navy."),ue("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),ue("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],Yn("Take the job. Quiet the bells.",null,"accept"),ks),waiting:Ee([ue("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),ue("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],Gl),question:Ee([pi("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],Gl),answer:Ee([tn("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...qn("Sell it!","sold","shout"),event:"sell"},{...qn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},Yn("Keep quiet and listen.","figs","listen")),sold:Ee([tn("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),pi("All right, then.","down"),tn("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),ue("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],Yn("Let the evening pass.")),public:Ee([pi("Five? I\u2019ve been buying your bloody drinks all week.","dry"),ue("Can we do this somewhere else?","wary"),pi("No, I think we\u2019ve got a pretty good crowd.","dry"),tn("Bion walks off. Nikos watches him go.","Nikos")],{...qn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...qn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:Ee([pi("His hand?"),di("He\u2019s losing his grip. He wants to take over the wine bar."),tn("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),pi("Oh, shit. I made him pay for that jar.","down")],Yn("Let him catch up with Bion.")),alone:Ee([tn("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],Yn("Let the evening pass.")),figs:Ee([ba("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),tn("The boy takes the figs. Nikos watches him run off.","Nikos"),pi("Did you hear that?"),di("I did."),pi("Come with me to the wine bar. I want the landlady to hear that word for word.")],Yn("Meet him at the wine bar.",null,"follow"),Yn("Repeat the words and go.","lost","decline")),lease:Ee([tn("Nikos sets twenty obols on the counter.","Nikos"),pi("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),Vl("I\u2019ve already told him. Thirty up front.","dry"),pi("I asked Hermes. Go on, tell her what he said.")],qn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:Ee([Vl("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),pi("Look, if I don\u2019t pay by spring, you can have my skiff."),tn("She runs her thumb down the little stack of coins.","Damaris"),Vl("The little one tied up at the pier?"),pi("That\u2019s the one."),Vl("All right. I\u2019ll give your friend here two obols to witness it.")],{...Yn("Check the wax tablet.","seal","witness"),challenge:"lease"},L3),seal:Ee([tn("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),Vl("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],Yn("Let the evening pass.")),lost:Ee([tn("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],Yn("Let the evening pass.")),sale:Ee([tn("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),di("Is Nikos coming?"),ue("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),tn("Bion stirs the pot.","Bion"),ue("Have you eaten?")],Hl),grain:Ee([tn("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),ue("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),di("And the boat?"),ue("Still ours."),tn("He hands you the tablet.","Bion"),ue("Next time somebody asks about my hand, send them to me.","quiet")],Hl),hands:Ee([ue("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),di("Did you tell Nikos?"),ue("Showed him. He tried to straighten the fingers for me."),tn("He looks towards the pier.","Bion"),ue("He was always a bit thick about what he could mend.","smile")],Hl),signed:Ee([tn("Bion is behind the counter, pouring with his left hand.","Bion"),di("I thought you couldn\u2019t afford wine."),ue("I had five obols left over, didn\u2019t I?","smile"),tn("He gives you the first cup.","Bion")],Hl),baths:Ee([ue("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),di("What will you do?"),ue("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],Hl)};function Qm(i,t){return t==="afterBion"?Ee([ue(bn[i.stage].bion)],Gl):t==="afterNikos"?Ee([pi(bn[i.stage].nikos)],Gl):D3[t]}function Km(i,t){if(bn[i.stage]&&t==="Nikos")return"afterNikos";if(i.visited&&t==="Bion")return"afterBion";if(t==="Bion"){if(i.stage==="offer"||bn[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(t==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!bn[i.stage])return"question"}if(t==="Damaris"&&i.stage==="lease")return"lease"}var t1="obol.port.player.v2";function e1(i){let t=!0;function e(c){try{return JSON.parse(i.getItem(c))}catch{return t=!1,null}}let n=e(t1),s=n?.oracle??e("obol.port.oracle.v1"),r=jm(s),o=fm(n?.life);n||Rs(o,bn[r.stage]?.fee),o.issued||gr(o,{type:"kit"});let a={oracle:r,life:o,look:n?.look??e("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(c=>typeof c=="string").slice(-34):[],get saved(){return t},save(){try{i.setItem(t1,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),t=!0}catch{t=!1}return t}};return a}function n1(i){let t=null,e=0;function n({spot:c,dish:l,once:h=!1},u=e){let d=so(i,c,l);return d?{error:d}:(t={spot:c,dish:l,once:h,tool:c&&Il(i,c),start:u,ticks:dm(i,c,l)},{})}function s(){t=null}function r(){if(t)return t.spot&&Il(i,t.spot)!==t.tool?"Fishing gear changed. Cast again.":so(i,t.spot,t.dish)}function o(c){let l=[];for(;e<c;){if(e++,i.tick++,!t||e<t.start+t.ticks)continue;let{spot:h,dish:u,once:d}=t,f=r(),m=f?{error:f}:gr(i,h?{type:"catch",id:h}:{type:"cook",id:u}),g=m.error||r();d||g?s():t.start=e,l.push({...m,finished:!t,reason:h?g:null})}return l}function a(c){return t?Math.max(0,Math.min(1,(c-t.start)/t.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return t}}}var _r={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},i1=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],s1=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],r1=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],o1=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],mi={form:["Masculine","Feminine"],build:i1.map(i=>i.name),face:s1.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:r1.map(i=>i.name),shoes:o1.map(i=>i.name)},vr={...Object.fromEntries(Object.keys({...mi,..._r}).map(i=>[i,0])),build:1,skin:1};function a1(i={}){let t={...vr};for(let[s,r]of Object.entries({...mi,..._r}))Number.isInteger(i[s])&&r[i[s]]&&(t[s]=i[s]);let e=Object.fromEntries(Object.entries(_r).map(([s,r])=>[s,r[t[s]]])),n={...i1[t.build]};return t.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:t,colors:e,fit:n,features:s1[t.face],clothing:r1[t.outfit],footwear:o1[t.shoes].part}}function l1(i,{pick:t,choose:e,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let c=new Map,l=!1,h,u=null;function d(){s(null),u=null}i.onwheel=g=>{g.preventDefault(),d(),a();let x=g.deltaY*(g.deltaMode===1?20:g.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,x))*.0016))},i.oncontextmenu=g=>g.preventDefault(),i.onpointerdown=g=>{d(),a(),clearTimeout(h);let{pointerId:x,clientX:p,clientY:v}=g;i.setPointerCapture(x),c.set(x,{x:p,y:v}),l=c.size>1||g.button===1,!l&&g.pointerType!=="mouse"&&(h=setTimeout(()=>{l=!0,n(t(p,v,!0),p,v)},440))};function f(){let[g,x]=c.values();return Math.hypot(g.x-x.x,g.y-x.y)}i.onpointermove=g=>{let{clientX:x,clientY:p}=g,v=c.get(g.pointerId);if(!v){g.pointerType==="mouse"&&(u={x,y:p},s(t(x,p),x,p));return}let _=x-v.x,y=p-v.y;if(!l&&Math.hypot(_,y)<(g.pointerType==="mouse"?5:9))return;l=!0,clearTimeout(h);let b=c.size===2?f():0;v.x=x,v.y=p,c.size===1?(i.style.cursor="grabbing",r(_,y)):b&&f()&&o(b/f())},i.onpointerleave=d,i.onpointercancel=i.onlostpointercapture=g=>{c.delete(g.pointerId)&&(clearTimeout(h),l=!0,i.style.cursor="")},i.onpointerup=g=>{if(clearTimeout(h),!c.delete(g.pointerId)||(i.style.cursor="",l))return;let x=g.clientX,p=g.clientY,v=t(x,p,g.pointerType!=="mouse");g.button===2?n(v,x,p):g.button===0&&e(v[0])};let m=0;return function(x){u&&x-m>.09&&(s(t(u.x,u.y),u.x,u.y),m=x)}}function c1(i,{title:t,hint:e,primary:n,actions:s,menu:r,tip:o,confirmTouch:a}){i.setAttribute("aria-label",e),i.setAttribute("aria-haspopup","true");let c=!1,l,h,u=!1,d=()=>clearTimeout(l),f=m=>{if(d(),c)return;c=!0;let g=i.getBoundingClientRect();r(s(),m.clientX||g.left+g.width/2,m.clientY||g.top+g.height/2,t)};i.onpointerdown=m=>{d(),c=!1,u=m.pointerType!=="mouse",h=m,u&&(l=setTimeout(()=>{i.isConnected&&f(m)},440))},i.onpointerup=i.onpointercancel=d,i.onpointermove=m=>{m.pointerType==="mouse"&&!m.buttons&&o(e,m.clientX,m.clientY),h&&Math.hypot(h.clientX-m.clientX,h.clientY-m.clientY)>9&&d()},i.onpointerleave=()=>{d(),o(null)},i.oncontextmenu=m=>{m.preventDefault(),f(m)},i.onclick=m=>{m.detail||(c=!1),!c&&(o(null),n&&!(a&&u)?n():f(m))}}var jt="#24161b",Pe="#582822",Le="#fff7ce",f1=i=>Dl[i]||i==="pearl"?"url(#@"+i+")":i,$t=(i,t,e=jt,n=2.5)=>'<path d="'+i+'" fill="'+f1(t)+'" stroke="'+e+'" stroke-width="'+n+'"/>',mn=(i,t)=>$t(i,t,"none"),Ct=(i,t,e=1.7)=>$t(i,"none",t,e),co=(i,t,e,n,s,r="none",o=2)=>'<ellipse cx="'+i+'" cy="'+t+'" rx="'+e+'" ry="'+n+'" fill="'+f1(s)+'" stroke="'+r+'" stroke-width="'+o+'"/>',ce=(i,t,e,n,s,r)=>co(i,t,e,e,n,s,r),He=(i,t)=>'<g transform="'+i+'">'+t+"</g>",wa=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),Sa=(i,t,e)=>He("translate("+i+" "+t+") scale("+e+")",mn("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z",Le));function k3(i){let t=wa([0,2,4,6][i],n=>He("translate(0 "+n*-5+")",$t("M5 43V49C6 58 41 58 41 49V43Z","bronze")+Ct("M10 48v3m4-2v3m5-2v3m6-2v2","#ffcd59",2)+co(23,43,18,6,"brass",Pe,1.6)+Ct("M9 43Q17 36 36 41",Le))),e=ce(0,1,20,"bronze",jt,2.6)+ce(-1,-1,19,"brass",Pe,1.4)+ce(-1,-1,14.8,"bronze","#ffe585",1.6)+ce(-2,-2,13.6,"brass","#9a501b",1.4)+$t("M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z","#ffec91","#a6561e",1.7)+ce(-7,-3,1.15,"#864318")+Ct("M-11 7Q-4 10 3 8","#b46524",1.8)+Ct("M-18 -4Q-15 -16 -5 -18",Le,2.1)+Sa(-13,-13,5);return t+He(i?"translate(41 37) rotate(-18) scale(.91)":"translate(32 32) rotate(-16) scale(1.31)",e)}var d1=$t("M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z","#e7431d")+mn("M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z","#ff9722")+mn("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z","#ffdf44")+mn("M19 40 24 33 27 41 24 44Z",Le)+ce(37,9,2,"#ffb33b")+ce(7,19,1.5,"#fff387"),U3=He("rotate(40 32 32)",$t("M27 19 38 19 36 62 32 66 27 63Z","ash")+Ct("M30 37 30 61","#eda354",2)+wa(4,i=>He("translate(0 "+4*i+")",$t("M26 40 38 37 38 41 26 44Z",i%2?"bronze":"ash",jt,1.35)))+$t("M25 56 38 53 38 58 26 61Z","brass",Pe,1.6)+$t("M20 15 44 15 40 30 36 35 27 35 23 31Z","ash")+He("translate(18 -9) scale(.61 .7)",d1)+$t("M20 17Q30 21 44 17L43 23Q32 26 21 23Z","bronze",jt,2)+$t("M23 26Q31 29 41 26L40 31 24 31Z","brass",jt,2)+Ct("M25 20 32 21M27 28 32 29",Le)),N3=Ct("M19 33C33 10 55 12 54 36",jt,5)+Ct("M19 33C33 10 55 12 54 36","#ffdd90",2.4)+He("translate(26 26) rotate(37)",$t("M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z","ash")+Ct("M-12 -20V-16L-9 -14 M-12 20V15L-6 10","#ffcb75",2.4)+wa(6,i=>He("translate(0 "+(i*4.4-11)+")",$t("M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z","flax","#834621",1.3)+Ct("M-11 -3 -3 -2",Le,1.4)))+Ct("M-7 12 5 -12","#9c622e",4)+Ct("M-7 11 5 -12","#ffe4a4",2.3))+$t("M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z","iron",jt,2.2)+Ct("M54 41Q56 56 43 57","#eefaf7",1.9)+ce(54,35,4.5,"brass",jt,2)+ce(54,35,1.8,jt),F3=Ct("M54 8 49 42",jt,4)+Ct("M54 8 49 42","#ffe3a3",1.9)+$t("M5 54Q19 17 53 5L56 8Q26 24 13 60Z","brass")+Ct("M20 32Q34 14 53 7",Le,1.8)+Ct("M23 27 28 31M35 16 38 20M45 10 47 13",Pe,3.4)+$t("M4 54 15 36 23 41 13 61 5 59Z","ash")+Ct("M7 50 15 54M13 39 21 44M11 44 16 47","#ffcb60",2.6)+He("rotate(10 49 44)",Ct("M49 29V59",jt,5)+Ct("M49 29V59","#edbc59",2)+co(49,44,7,11,"wine",jt,2.5)+mn("M42 43Q43 33 49 33Q55 33 56 43Z","flax")+Ct("M43 45H55",Le,2)+ce(46,39,2,"white")),B3=$t("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z","jade")+mn("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z","#1d515f")+Ct("M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56","#ffdb8c",2.2)+Ct("M7 42Q30 60 57 45",jt,7)+Ct("M7 42Q30 60 57 45","#de933e",3.6)+[[8,44],[19,51],[33,54],[47,53],[56,47]].map(([i,t])=>ce(i,t,4.8,"iron",jt,2)+ce(i-1,t-1.5,1.6,Le)).join("")+Ct("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18",jt,6)+Ct("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18","#ffd27a",3)+$t("M26 13 39 12 40 19 26 21Z","wine",jt,2)+Ct("M28 15 36 14","#ff9163"),h1=He("rotate(36 32 32)",Ct("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25",jt,5)+Ct("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25","#baa64d",2.9)+[[30,42,-60],[34,46,54],[36,35,18],[23,35,-42],[27,29,-4],[41,33,56],[18,30,-76],[32,23,-41],[33,19,40],[45,25,-4]].map(([i,t,e])=>He("translate("+i+" "+t+") rotate("+e+")",$t("M0 1Q-11 -8 0 -19Q11 -10 0 1Z","pine","#1b3527",1.9)+Ct("M-1 -5 0 -15","#c9eb8c",1.7))).join("")+[[31,6],[15,18],[44,15]].map(([i,t])=>He("translate("+i+" "+t+")",ce(0,0,4,"plum",jt,1.3)+ce(-3,5,4,"plum",jt,1.3)+ce(3,4,3,"#f7aada",jt,1.1)+ce(-1,2,1.7,Le))).join("")+$t("M24 47 39 44 38 51 26 54Z","bronze",Pe,1.9)+Ct("M26 49 35 47",Le,1.8));function kf(i){return Ct(i,jt,10)+Ct(i,"#b83c3e",7)+He("translate(-.65 -1)",Ct(i,"#ff895e",5))+'<g stroke-dasharray="1 4">'+Ct(i,"#a64031",6)+"</g>"+He("translate(-1 -2)",Ct(i,"#ffc787",1.6))}var O3=$t("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z","bronze")+mn("M13 32Q21 56 44 53L40 56Q9 62 10 33Z","#873025")+Ct("M10 40Q28 47 53 40","#663224",6)+Ct("M10 40Q28 47 53 40","#ffe598",2.3)+co(31,26,24,10,"bronze",jt,2.5)+co(31,24,22,8,jt,"#ffbf6f",2)+kf("M13 24C18 4 38 8 40 23")+kf("M24 24C39 8 58 21 51 36Q48 41 44 37")+kf("M8 46C-1 18 22 14 28 26");function Xl(i,t){let e=t?"bronze":i?"reef":"sea",n=t?"roast":i?"reef":"iron";return He("translate(32 32) rotate(-39)",$t(i?"M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8":"M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",e,jt,2.2)+$t("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z",e,jt,2.4)+Ct("M-31 -6 -23 0 -31 6",i?"#ffca62":"#b2dbe1",1.5)+$t(i?"M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z":"M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",n)+mn(i?"M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z":"M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",t?"#a54524":i?"#c23c30":"sea")+mn(i?"M-18 3Q13 10 30 2Q14 20 -18 3":"M-14 3Q13 6 29 3Q13 14 -14 3",t?"#ffd676":"#ffefd0")+(t?Ct("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6","#72301f",3.3)+Ct("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4","#ffe692",1.5):i?Ct("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1","#ffdf63",2.1)+Ct("M30 5q-2 10 -12 11M31 5q0 9 -6 12","#f5aa52",1.9):Ct("M-16 -2Q0 -9 14 -7","#79ecff",2.8)+Ct("M-12 0 10 -3","#fffde8",2.1)+wa(5,s=>ce(-10+s*5,1.9,1.1,"#578189")))+$t("M13 -8Q9 0 16 8L20 7Q13 2 15 -7",t?"#ffc76d":Le,i||t?Pe:"#294556",1.3)+$t("M11 1 -1 9 3 3Z",e,i||t?Pe:"#284763",1.5)+ce(23,-2,5.3,t?"#ffc15a":Le,jt,1.4)+ce(23.5,-2,3.4,"#17202c")+ce(22,-3.2,1.3,"white")+Ct("M29 2 33 1",jt,1.6)+Ct("M-5 "+(i?"-10Q6 -15 16 -13":"-8Q5 -12 14 -9"),Le,1.6))}var z3=["M24 30C3 22 1 40 12 37","M40 31C59 23 62 41 52 37","M26 33C-3 42 14 60 19 49","M39 33C65 46 49 55 46 48","M30 33C17 55 30 62 31 53","M34 33C35 53 48 60 51 56"].map((i,t)=>Ct(i,jt,10)+Ct(i,t<2?"#b84056":"#e16464",6.4)+He("translate(-.5 -1.3)",Ct(i,"#ffad81",2))).join("")+$t("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z","rose")+mn("M18 25Q15 9 32 7Q19 16 22 26Z","#ffa473")+Ct("M21 16Q25 9 32 10","#ffdfb6",3)+[23,39].map(i=>ce(i,29,5.3,"brass","#662438",2)+co(i,29,3.6,1.9,jt)+ce(i-1,28,1,Le)).join("")+[[28,14],[33,13],[19,21],[43,19],[16,42],[12,46],[41,46],[26,50],[53,44]].map(([i,t])=>ce(i,t,1.6,"#ffc399")).join(""),V3=ce(31,34,22,"pearl",jt,3)+Ct("M12 36Q11 21 25 16","#fff6da",2.6)+mn("M17 44Q30 58 48 42Q34 62 17 44","#ffc49b")+co(24,25,6,5,"white")+ce(18,34,2,Le)+Sa(48,12,10)+Sa(56,22,4),H3=He("translate(32 32) rotate(42)",$t("M-3 36V-28L0 -38 3 -28 3 36Z","flax")+wa(3,i=>He("translate(0 "+(i*17-19)+") rotate("+(i%2?-9:6)+")",$t("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z","wine")+mn("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z","roast")+Ct("M-10 -4 -5 -5 2 -4",Le,1.8)+Ct("M-7 5 -5 8M1 4 3 8M8 2 10 5","#72232a",2.3)+ce(-9,0,2,"#ffbea1",Pe,1)+ce(-3,0,1.7,"#ffc994",Pe,.9)+(i<2?mn("M-6 9 -13 5 0 7 13 3 9 10Z","pine"):"")))),p1=[0,1,2,3].map(k3);function Ma(i,t=!1){let e=i==="dagger",n=i==="longSword",s=e?35:n?43:40,r=e?13:2;return He("rotate(43 32 32)",$t("M28 "+s+"h8v"+(58-s)+"h-8Z","ash")+Ct("M29 "+(s+5)+"l6 -2 m-6 7 6 -2 m-6 7 6 -2","#ffcd7d",1.6)+ce(32,58,4.1,"brass",jt,2)+$t("M26 "+s+" L"+(e?23:26)+" "+(r+12)+" 32 "+r+" "+(e?41:38)+" "+(r+12)+" 38 "+s+"Z",t?"iron":"ash")+mn("M27 "+(s-1)+"L"+(e?25:27)+" "+(r+12)+" 32 "+(r+3)+" 31 "+(s-1)+"Z",t?Le:"#ffe4a5")+Ct("M34 "+(r+15)+"l1 "+(s-r-18),t?"#526880":"#71301a",1.35)+He("translate(32 "+s+")",$t(n?"M-16 4l2-8 14 2 14-2 2 8L0 2Z":"M-12 2v-6l12 2 12-2v6Z","bronze")+ce(0,0,3.6,n?"wine":"jade",jt,1.5)))}var m1=ce(32,32,26,"bronze",jt,3)+ce(32,32,21,"ash",Pe,2)+Ct("M22 14v36 M32 11v42 M42 14v36",Pe,1.5)+Ct("M24 15v34 M44 16v32","#f6b96b",1.3)+wa(8,i=>He("rotate("+i*45+" 32 32)",ce(32,8,1.45,Le,Pe,.8)))+ce(32,32,11,"bronze",jt,2)+ce(32,32,7,"brass",Pe,1.3)+Sa(29,28,3),G3=$t("M32 56C22 48 4 34 5 21Q6 8 18 8Q27 8 32 17Q37 7 46 8Q60 10 59 23Q58 36 32 56Z","wine",jt,3)+mn("M10 23Q13 10 21 13L16 17L13 26Z","#ffcd9c")+Sa(15,18,4);function u1(i){return $t("M11 14Q23 5 41 15Q67 26 51 46Q45 57 30 52L10 44Q1 38 11 14Z","flax")+$t("M13 18Q27 10 45 23Q56 33 44 44Q41 49 29 44L12 37Q8 33 13 18Z",i?"roast":"wine",Pe,1.7)+(i?Ct("M17 31L25 19M24 37L34 21M33 40L42 25",Pe,3):Ct("M12 26Q24 21 28 36T48 38","#ffb8a1",2))+ce(42,32,5,"flax",Pe,1.6)}var W3={dagger:Ma("dagger"),shortSword:Ma("shortSword"),longSword:Ma("longSword"),shield:m1,pork:u1(!1),chop:u1(!0),tusk:$t("M13 6L34 13Q32 44 56 49Q36 61 19 43Q6 31 13 6Z","flax",jt,3)+mn("M16 16Q13 39 38 48Q22 38 23 18Z",Le)+Ct("M12 15L32 22",Pe,2),coin:p1[2],torch:U3,line:N3,rod:F3,net:B3,bait:O3,thyme:h1,fish:Xl(!1,!1),mullet:Xl(!0,!1),octopus:z3,pearl:V3,grilled:Xl(!1,!0),roast:Xl(!0,!0)+He("translate(25 30) scale(.51)",h1),skewer:H3},g1=Object.fromEntries(Object.entries(Dl).map(([i,t])=>[i,'<linearGradient id="@'+i+'" x1=".18" y1="0" x2=".61" y2="1">'+t.map((e,n)=>'<stop offset="'+[0,.31,.72,1][n]+'" stop-color="'+e+'"/>').join("")+"</linearGradient>"]));g1.pearl='<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';var X3=Ct("M19 24V13Q19 5 32 5T45 13V24",jt,10)+Ct("M19 24V13Q19 5 32 5T45 13V24","#ce7e3f",5)+Ct("M22 8Q27 4 39 7",Le,2)+$t("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z","ash",jt,3)+$t("M11 25H51L50 53Q36 58 13 54Z","bronze",Pe,2)+Ct("M16 41V51L44 50","#f9ae5a",2)+$t("M6 18Q25 11 55 17L52 35Q30 46 7 34Z","bronze",jt,3)+Ct("M11 20Q25 16 49 19","#ffe299",2.4)+$t("M26 15H37L36 47 31 52 26 47Z","ash",Pe,2)+$t("M21 29H41V42H21Z","brass",jt,2.6)+Ct("M27 35H35",Pe,4)+ce(13,29,2.2,Le)+ce(46,29,2.2,Le),q3=$t("M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z","bronze",jt,3)+$t("M18 6Q32 20 46 6L44 18 32 26 20 18Z",jt,Pe,2)+$t("M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z","brass")+mn("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z","#924423")+Ct("M12 25 18 19 25 23M37 22 45 19 48 22",Le,2.7)+Ct("M16 37 32 42 48 37M16 45 32 50 48 45",Pe,5)+Ct("M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52","#ffcf72",2.8),Y3=$t("M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z","ash",jt,3)+$t("M7 46Q31 51 57 47L56 54 48 58 7 56Z","bronze")+Ct("M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",Pe,7)+Ct("M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48","#eca052",4)+ce(21,36,4,"brass",Pe,1.8)+Ct("M9 50Q31 55 54 51","#ffda89",2),Z3=$t("M13 6H53Q60 7 59 20H9Q5 8 13 6Z","ash",jt,3)+$t("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z","flax",jt,3)+$t("M6 44H37Q35 53 42 57H10Q3 57 6 44Z","bronze",jt,2.6)+Ct("M21 16H40M22 23H41M23 30H33","#9b4d2b",3)+$t("M40 40 35 61 45 57 53 61 52 42Z","wine")+ce(46,41,11,"wine",jt,2.3)+ce(46,41,7,"#98282b","#ff9b46",2.4)+Sa(46,41,5),j3=$t("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z","flax",jt,3)+mn("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z","jade")+Ct("M23 7 24 52M40 13 42 57","#66492d",2.6)+Ct("M8 35 16 26 27 29 38 36 48 30","#fff9ce",2.2)+Ct("M14 21 22 24 33 18 46 33","#833d27",2.5)+Ct("M39 28 53 42M39 42 53 28","#8a2422",7)+Ct("M39 27 53 41M39 41 53 27","#f56037",3),J3=["wine","jade","brass"].map((i,t)=>He("translate("+(6+t*18)+" 0)",$t("M0 54V"+(33-t*13)+"h14V54Z",i,jt,2.8)+Ct("M3 50V"+(36-t*13)+"h8",Le,1.9))).join("")+$t("M4 53H60L56 59H6Z","bronze",jt,2),$3=ce(32,32,27,"brass",jt,3)+ce(32,32,22,"jade",Pe,2.5)+Ct("M23 24C23 11 42 11 42 23C42 31 31 30 31 37",jt,10)+Ct("M23 23C23 10 42 10 42 22C42 30 31 29 31 36",Le,6)+ce(31,46,4.6,Le,jt,1.9),Q3=He("translate(-1 9) scale(1 .83)",Xl(!1,!1))+Ct("M6 50Q11 45 18 50T30 50T42 50T55 50",jt,7)+Ct("M6 49Q11 44 18 49T30 49T42 49T55 49","#70ded7",4),K3=He("translate(5 1) scale(1.12 1.11)",d1)+Ct("M10 46 54 56M54 46 10 56",jt,10)+Ct("M10 46 54 56M54 46 10 56","#c17939",5)+ce(10,55,4,"brass",Pe,1.6)+ce(54,55,4,"brass",Pe,1.6),tb={...W3,Attack:Ma("shortSword",!0),Strength:$t("M6 34L14 23L24 28L28 36Q35 26 46 33L41 21L31 21L30 11L43 6L51 10L59 39Q52 56 29 56L9 48Z","bronze",jt,3)+Ct("M27 36Q30 46 43 40M42 21L49 18M34 11L37 16",Pe,2)+mn("M29 37Q39 29 44 36L37 35Z",Le),Defense:m1,Vitality:G3,combat:He("translate(64 0) scale(-1 1)",Ma("shortSword",!0))+Ma("longSword",!0),hunt:$t("M5 33L13 32L22 22L18 11L32 17L42 15L55 23L59 39L43 48L19 46L7 41Z","ash",jt,3)+$t("M4 32L16 30L18 41L6 43Z","rose")+ce(24,28,3,Le,jt,1.6)+$t("M20 40L14 36L13 28Q8 42 20 46Z","flax",jt,1.6)+Ct("M35 20L46 27M39 18L50 25",Pe,2),bag:X3,gear:q3,sandals:Y3,journalOpen:Z3,places:j3,skills:J3,info:$3,Fishing:Q3,Cooking:K3},eb=0;function Eu(i,t){let e=i==="coin"&&t!=null?p1[pu(t)]:tb[i];if(typeof e!="string")throw Error("Missing icon "+i);let n=new Set(Array.from(e.matchAll(/#@(\w+)/g),r=>r[1]));return('<svg aria-hidden="true" viewBox="0 0 64 64"><defs>'+Array.from(n,r=>g1[r]).join("")+'</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">'+e+"</g></svg>").replaceAll("@","obol"+ ++eb+"-")}var ni=i=>document.getElementById(i);function Ye(i,t,e,n){let s=document.createElement(t);return s.className=e,n&&(s.textContent=n),i.append(s),s}function Cu(i,t,e,n=""){let s=Ye(i,"button",n,t);return s.onclick=e,s}function Ei(i,t,e){let n=Ye(i,"span","mini");n.innerHTML=Eu(t,e)}function x1({fight:i,account:t,world:e,player:n,travel:s,choose:r,say:o,away:a,clear:c,journal:l,menu:h,tip:u}){let d=t.life,f=ni("ledger"),m=ni("pages"),g=ni("exchange"),x=ni("stock"),p=ni("receipt"),v=n1(d),_=null,y=null,b=null,M=Array.from(ni("tabs").children),T={info:ni("help"),journalOpen:ni("journal"),gear:ni("equipment")},C=window.matchMedia("(max-width: 720px), (max-height: 500px)"),S=[];for(let K of d.ground){let et=e.nav.nearest(K.point)??[0,.29];K.point=S.some(({point:[It,Dt]})=>Math.hypot(It-et[0],Dt-et[1])<.14)?Ol(e.nav,et,S):et,S.push(K)}e.sites.sync(d);function w(){return y?(c(),g.hidden=!0,y=null,_==="bag"&&mt(),u(null),!0):!1}function A(K){c(),C.matches&&K!=="bag"&&w(),_=K,b=null,f.hidden=!_,f.dataset.tab=K||"";for(let et of M)et.setAttribute("aria-expanded",et.id===_);for(let[et,It]of Object.entries(T))It.hidden=et!==_;m.hidden=!!T[_],f.scrollTop=0,mt()}function R(){return _?b!==null?(b=null,mt(),!0):(A(null),!0):!1}for(let K of M)K.innerHTML=Eu(K.id),K.title=K.getAttribute("aria-label"),K.setAttribute("aria-controls","ledger"),K.onclick=()=>A(_===K.id?null:K.id);function N(K){y=K,A("bag"),g.hidden=!1,p.textContent="",x.scrollTop=0,gt()}ni("putAway").onclick=w;function F(K){if(K.type==="eat"&&!i.canEat){o("Finish chewing first.");return}let et=gr(d,K);if(K.type==="eat"&&!et.error&&i.eat(),!et.error){let Dt=v.invalid();Dt&&(U(),o(Dt)),t.save(),e.sites.sync(d)}let It=!!K.shop;return et.error&&It?p.textContent=et.error:(p.textContent="",(et.error||et.text)&&o(et.error||et.text,null,It?"Trade":"Game")),ae(),et}function U(){return v.job?(v.cancel(),_==="skills"&&mt(),!0):!1}function k(K,et,It=!1){let{error:Dt}=v.start({spot:K,dish:et,once:It},s.snapshot.at/Ls);if(Dt){et?p.textContent=Dt:o(Dt);return}w(),_==="skills"&&mt()}function Z({id:K,verb:et}){et==="fish"&&k(K),et==="trade"&&N(K),et==="cook"&&N("hearth"),et==="pickup"&&F({type:"pickup",index:e.targets.get(K).index})}function O(K){if(K.error)o(K.error);else{t.save();let et=K.caught||K.cooked,It=K.quantity??1,Dt=Ne[et],P=Dt.name.toLowerCase(),E=K.caught?"catch":"cook",q=it=>{let ft=/^[aeiou]/.test(P)?"an":"a",at=it===1?ft+" "+P:it+" "+(Dt.plural||P+"s");return"You "+E+" "+at+"."};o(q(It),null,"Game",{key:et,quantity:It,summary:q}),K.pearl&&o("You find a rose pearl."),K.up&&o(K.skill+" is now level "+K.level+"."),K.reason&&o(K.reason)}mt()}function tt(K){for(let et of v.advance(s.snapshot.at/Ls))O(et);e.sites.update(K,d,n(),v.job,v.progress(s.view.at/Ls))}function rt(K,et){if(a()){o("Return to the dock first.");return}r({id:K,verb:et}),C.matches&&A(null)}function ut(K,et,It,Dt,P,E=!1){c1(K,{title:et,hint:It,actions:Dt,primary:P,confirmTouch:E,menu:h,tip:u})}function yt(K,et){C.matches&&A(null),o(K,et)}function Pt(K){let et=Ne[K];return{label:"Examine",run:()=>{let It=et.about+(et.food?" Heals "+et.food+". +25% Fishing XP for "+et.food+" catches.":"");y?p.textContent=It:yt(It,et.name)}}}function Y(K){return Object.entries(sn).filter(([,et])=>!K||et.gear.includes(K)).map(([et,It])=>({label:"Fish",name:It.name,run:()=>rt(et,"fish")}))}function Q(){let K=Ye(m,"div","pack");function et(It,Dt){b=null,F({type:"move",index:It,to:Dt})}d.bag.forEach((It,Dt)=>{let P=Ye(K,"button","slot");if(P.setAttribute("aria-pressed",b===Dt),P.ondragover=_t=>_t.preventDefault(),P.ondrop=_t=>{_t.preventDefault();let Kt=_t.dataTransfer.getData("application/x-obol");Kt!==""&&d.bag[+Kt]&&et(+Kt,Dt)},It&&(Ei(P,It.id,It.qty),It.qty>1&&Ye(P,"b","",It.qty)),b!==null){P.onclick=()=>et(b,Dt),P.setAttribute("aria-label","Move to slot "+(Dt+1));return}if(!It){P.setAttribute("aria-label","Empty slot "+(Dt+1));return}let{id:E,qty:q}=It,it=Ne[E];P.draggable=!0,P.ondragstart=_t=>{u(null),_t.dataTransfer.setData("application/x-obol",String(Dt))};let ft=_t=>()=>{d.bag[Dt]?.id===E&&F({type:_t,index:Dt,point:_t==="drop"?Ol(e.nav,s.view.point,d.ground):void 0})},at=pa[y],Ht=at?.buys[E]!=null,At=!a()&&it.food,Wt=!a()&&Object.values(pr).some(_t=>Object.hasOwn(_t.cost,E))&&E!=="thyme",Xt=()=>{let _t=[];return at?[...Ht?lt(E,!0):[],Pt(E)]:(it.slot&&_t.push({label:"Equip",run:ft("equip")}),a()||(At&&_t.push({label:"Eat",run:ft("eat")}),_t.push(...Y(E)),Wt&&_t.push({label:"Go to grill",run:()=>rt("hearth","cook")})),_t.push({label:"Move",run:()=>{b=Dt,mt()}}),a()||_t.push({label:"Drop",run:ft("drop")}),_t.push(Pt(E)),_t)},Mt=it.name+(q>1?" \xD7 "+q:"");if(at){let _t=Mt+" \xB7 "+(Ht?lt(E,!0)[0].name:"Not traded here");ut(P,Mt,_t,Xt,()=>{let Kt=P.getBoundingClientRect();u(_t,Kt.left,Kt.top)})}else{let _t=it.slot||At||Wt?Xt()[0]:null;ut(P,Mt,_t?_t.label+" \xB7 "+Mt:Mt,Xt,_t?.run)}})}function B(){let K=ni("worn");K.replaceChildren();let et=t.look||vr;for(let[Dt,P]of[["outfit","gear"],["shoes","sandals"]]){let E=Ye(K,"div","trip");Ei(E,P),Ye(E,"span","label",mi[Dt][et[Dt]??vr[Dt]])}let It=Ye(K,"div","tools");for(let Dt of Object.values(d.equipment)){if(!Dt)continue;let{id:P}=Dt,E=Ne[P].name,q=Ye(It,"button","slot");Ei(q,P);let it=()=>F({type:"unequip",id:P});ut(q,E,"Remove \xB7 "+E,()=>[{label:"Remove",run:it},Pt(P)],it)}for(let Dt of["line","rod","net"]){if(!fi(d,Dt))continue;let P=Ye(It,"button","slot");Ei(P,Dt);let E=Ne[Dt].name;ut(P,E,E,()=>[...a()?[]:Y(Dt),Pt(Dt)])}}function W(){a()||(r({verb:"walk",point:xm}),C.matches&&A(null))}function pt(){let K=Cu(m,"",W,"trip trail");K.disabled=a(),Ei(K,"hunt"),Ye(K,"span","label","Boar pasture")}function vt(){let K=ui(d),et=hu(d),It=Ye(m,"div","armName");Ei(It,d.equipment.weapon?.id??"Strength"),Ye(It,"h2","",K.name);let Dt=(et.ticks*.6).toFixed(1)+"s \xB7 Max hit "+et.max+" \xB7 Guard "+et.guard;ut(It,K.name,Dt,()=>[{label:"Check stats",run:()=>yt(Dt,K.name)}]);let P=Ye(m,"div","pulse");Ei(P,"Vitality"),Ye(P,"span","",d.hp+" / "+Wn(d)).style.setProperty("--health",d.hp*100/Wn(d)+"%");let q=Ye(m,"div","stances");for(let[it,ft]of Object.entries(dr)){let at=it===d.style,Ht=Cu(q,"",()=>F({type:"stance",id:it}),"stance");Ht.setAttribute("aria-pressed",at),Ei(Ht,it),Ye(Ht,"span","",ft.name);let At="Trains "+it+" and Vitality \xB7 +"+ft.bonus+" "+it;ut(Ht,ft.name,ft.name+" \xB7 "+At,()=>[{label:"Select",name:ft.name,run:()=>F({type:"stance",id:it})},{label:"Check style",run:()=>yt(At,ft.name)}],()=>F({type:"stance",id:it}))}d.issued?pt():Cu(m,"Claim practice set",()=>F({type:"kit"}),"goldButton")}function ht(){let K=Ye(m,"div","levels");for(let et of cu){let It=d.xp[et],Dt=mr(It),P=Ye(K,"button","level");Ei(P,et),Ye(P,"span","",String(Dt));let E=et+" \xB7 "+Dt,q=E+" \xB7 "+It+" / "+um(Dt+1)+" XP";ut(P,E,q,()=>{let it=[];return a()||(v.job&&(v.job.spot?"Fishing":"Cooking")===et&&it.push({label:Rt(),run:U}),et==="Fishing"&&it.push(...Y()),et==="Cooking"&&it.push({label:"Go to grill",run:()=>rt("hearth","cook")})),it.push({label:"Check XP",run:()=>yt(q+(et==="Fishing"&&d.fed?" \xB7 +25% for "+d.fed+" catches":""))}),it})}}function Ot(){function K(et,It,Dt,P){let E=Cu(m,"",()=>rt(et,It),"trip");E.disabled=a(),E.dataset.place=et,Ei(E,P),Ye(E,"span","label",Dt)}pt(),d.shrine&&K("arch","inspect","Bell arch","places"),K("hearth","cook","Quayside grill","grilled");for(let[et,It]of Object.entries(sn))K(et,"fish",It.name,It.catch);for(let[et,It]of Object.entries(pa))K(et,"trade",It.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[et]);d.ground.forEach((et,It)=>K("drop"+It,"pickup",Ne[et.id].name+" \xD7 "+et.qty,et.id))}function lt(K,et){let It=y,Dt=vf(d,It,K,et),P=et?fi(d,K):Ne[K].stack?5:1;return(P>1?[1,P]:[1]).map(E=>{let q=E*Dt;return{label:(et?"Sell ":"Buy ")+(et&&E>1?"all":E),name:q?q+" obol"+(q===1?"":"s"):"Free",run:()=>{It===y&&F({type:et?"sell":"buy",shop:It,id:K,qty:E})}}})}function L(){let K=pa[y],et=Ye(x,"div","wares");for(let It of Object.keys(K.stock)){let Dt=Ye(et,"button","slot");Ei(Dt,It);let P=Ne[It].name,E=lt(It,!1)[0],q="Buy "+P+" \xB7 "+E.name;ut(Dt,P,q,()=>[...lt(It,!1),Pt(It)],E.run,!0)}}function bt(){let K=Ye(x,"div","wares");for(let[et,It]of Object.entries(pr)){let Dt=Ne[et].name,P=so(d,null,et),E=Ye(K,"button","slot");P&&E.classList.add("unavailable"),Ei(E,et);let q=()=>k(null,et,!0),it="Cook "+Dt+(P?" \xB7 "+P:"");ut(E,Dt,it,()=>[{label:"Cook one",run:q},{label:"Cook all",run:()=>k(null,et)},{label:"Recipe",run:()=>{p.textContent="Level "+It.level+" \xB7 "+Object.keys(It.cost).map(ft=>Ne[ft].name).join(" + ")}},Pt(et)],q,!0)}}function gt(){if(!y)return;let K=x.scrollTop;x.replaceChildren(),ni("ledgerTitle").textContent=y==="hearth"?"Quayside grill":pa[y].name,ni("pocket").hidden=y==="hearth",ni("pocket").innerHTML=Eu("coin",fi(d,"coin"))+fi(d,"coin"),y==="hearth"?bt():L(),x.scrollTop=K}function mt(){if(!_)return;u(null);let K=f.scrollTop;b!==null&&!d.bag[b]&&(b=null),m.replaceChildren(),_==="bag"&&Q(),_==="gear"&&B(),_==="combat"&&vt(),_==="skills"&&ht(),_==="places"&&Ot(),_==="journalOpen"&&l(a()),f.scrollTop=K}function Rt(){return v.job?v.job.spot?"Stop fishing":"Stop cooking":null}function ae(){mt(),gt()}return A(C.matches?null:"bag"),{update:tt,stop:U,arrive:Z,close:w,collapse:R,refresh:ae,combatRefresh(K){if((_==="skills"||K&&_==="places")&&mt(),_==="combat"){let et=m.querySelector(".pulse>span:last-child");et.textContent=d.hp+" / "+Wn(d),et.style.setProperty("--health",d.hp*100/Wn(d)+"%")}},get fishing(){return!!v.job?.spot},get working(){return Rt()}}}var Nn="#68412b",Us="#e4ac51",br="#ffe3b7",Ru="#275f62",nb="#ad4932";var rn=Ie(422),gi=i=>i[Math.floor(rn()*i.length)];function Pu(i){let t=new Map;return{leaf(e,n,s,r,o,a,c,l){t.has(l)||t.set(l,[]);let h=[e,n,s],u=[e+o*X(r),n+c,s+o*D(r)],d=[e+.45*o*X(r),n+c*.48+a*.48,s+.45*o*D(r)];for(let f of[-1,1]){let m=[d[0]-f*a*D(r),d[1]-a*.65,d[2]+f*a*X(r)];t.get(l).push(h,d,m,d,u,m)}},finish(){for(let[e,n]of t)Zt(i,e,n)}}}function Iu(i,t,e,n,s=1){let r=Pu(i);for(let o=0;o<15;o++){let a=o*2.4,c=(.16+rn()*.46)*s,l=(.17+rn()*.44)*s,h=t+l*D(a),u=n+l*X(a);ct(i,"#585c20",[t,e-.1*s,n],[h,e+c,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+rn()*.7;r.leaf(t+f*(h-t),e+f*c,n+f*(u-n),a+d*2.4,.24*s,.072*s,s*(rn()-.34)*.29,gi(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+a,m=gi(["#b62c54","#e34667","#ef6984","#c93979"]);for(let g=0;g<3;g++)r.leaf(h+D(f)*s*.1,e+c,u+X(f)*s*.1,g*2.094+f,.117*s,.062*s,.1*s,m)}}r.finish()}function Lu(i,t,e,n,s=.65){let r=z(i,t,0,e);r.scale.setScalar(n);let o=Pu(r),a="#715038";Ke(r,a,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let c=0;c<7;c++){let l=c*2.4,h=D(l),u=X(l),d=1+rn()*.49;we(r,c%2?a:"#886043",[[s*h,.01,s*u],[.19*h,.24,.18*u],[.24+.129*h,1.1,.075+.14*u],[.11*h,1.57,.09*u]],.09,.046,5);let f=[d*h,2.3+rn()*.71,d*u];we(r,a,[[0,1.58,.04],[h*.52,1.87,u*.54],[h*1.03,2.02+rn()*.14,u*.96],f],.145,.055,6);for(let m=0;m<4;m++){let g=l+1.75*m,x=m?.48:0,p=f[0]+x*D(g),v=f[2]+x*X(g),_=f[1]+rn()*.45;$(r,gi(["#576636","#66743b","#788443"]),p,_,v,.64,.43,.58).rotation.set(g,.4*m,l*.17),$(r,gi(["#8b984d","#98a454","#b0af65"]),p-.1,_+.275,v,.59,.347,.56).rotation.y=g;for(let b=0;b<35;b++){let M=b*2.4+g,T=rn()*1.9-1,C=Math.sqrt(1-T*T),S=p+.42*C*X(M),w=_+.11+T*.4,A=v+.42*C*D(M);o.leaf(S,w,A,M,.21+rn()*.22,.076,(T-.16)*.32,T>0?gi(["#a2ad64","#b7bb71","#859452"]):gi(["#68773c","#819047","#485d37"]))}}}for(let c=0;c<4;c++){let l=.61*X(c*1.57),h=3.22+rn()*.33,u=.61*D(c*1.57);$(r,"#91a053",l,h,u,.8,.56,.71);for(let d=0;d<62;d++){let f=d*2.4,m=Math.sqrt(rn());o.leaf(l+.63*m*X(f),h+.44*Math.sqrt(1-m*m),u+.55*m*D(f),f,.27,.091,.18-.21*m,gi(["#869447","#aec16b","#abb763"]))}}o.finish()}function Du(i,t){Ke(i,"#5a3928",[[-.18,.17],[.04,.15],[.32,.106],[1.33,.068]],9);let e=Pu(i);for(let r=0;r<6;r++){let o=r*Lt/6;ct(i,r%2?"#644129":Nn,[.21*X(o),.01,.21*D(o)],[.064*X(o),.47,.064*D(o)],.048,.027)}let n=r=>.48*Math.sqrt(Math.min(1,r*6+.04))*(1-.971*r*r),s=r=>.52+(t-.52)*r;Ke(i,"#324d32",Array.from({length:13},(r,o)=>[s(o/12),.85*n(o/12)]),9);for(let r=0;r<23;r++){let o=r*2.4,a=.48+.083*X(5*o),c=X(o),l=D(o),h=["#4e6635","#566e38","#395632"][r%3],u=z(i,0,a,0,dt/2-o);Ke(u,h,[[0,.036,.046,0,.078],[.205,.093,.106,0,.229],[.432,.105,.1,0,.342],[.66+.09*c,.009,.012,0,.47]],5),e.leaf(.19*c,a+.142,.19*l,o,.32,.116,.51+.08*l,h)}for(let r=0;r<10;r++)for(let o=0;o<18;o++){let a=o*2.4+r,c=(r+.38+.32*X(a*4))/10,l=n(c),h=X(a),u=D(a),d=s(c),f=gi(r<3?["#425d32","#4d683a","#354e31"]:["#698348","#536e3a","#405b32"]),m=(t-.52)*Math.min(.154+.03*D(a*3),(1-c)*(.64+.23*D(a*5)));if(o%3===0){let g=l*.78,x=.39*l,p=z(i,g*h,d,g*u,dt/2-a);Ke(p,f,[[0,.042],[m*.38,x,x,0,0,l*.11],[m,.02,.025,0,0,l*.11]],5)}e.leaf(l*.78*h,d,l*.78*u,a,l*(.32+.16*D(a*8)),.29*l,m*.79,f)}e.finish()}function y1(i,t,e,n,s,r){let o=gi([Ru,"#406866","#82412c","#4b6c75"]);for(let c=0;c<4;c++){let l=c%2?n:t,h=z(i,0,0,0,c*dt/2),u=z(h,0,0,(c%2?t:n)/2),d=Math.max(1,Math.floor(l/2.8));for(let f=0;f<d;f++){let m=c?(f+.5)*l/d-l/2:t*.225;if(!c&&(f||s%4===0||t<4.7))continue;let g=z(u,m,e>4.8?3.55:2.32,.015);(s+f*2+c)%3!==1&&r.windowAt(g),H(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){H(g,br,x*.555,0,.024,.098,1.3,.159),H(g,Nn,x*.22,0,.049,.051,1.21,.05);let p=z(g,x*.59,0,.123,x*(-.19-rn()*.49));for(let v=0;v<4;v++)H(p,o,x*(.063+v*.115),0,0,.108,1.15,.07);for(let v of[-1,1])H(p,Nn,x*.244,.388*v,.04,.475,.065,.056)}H(g,"#c9a57c",0,.635,.08,1.32,.11,.27),H(g,br,0,-.63,.091,1.36,.131,.36),(s+f+c)%3===0&&(H(g,nb,0,-.444,.195,.93,.278,.25),Iu(g,0,-.315,.202,.52))}if(c%2===0){for(let f=-t/2+.2;f<t/2;f+=.58)H(u,Nn,f,e-.195,.145,.128,.175,.41);H(u,Nn,0,e-.088,.095,t+.23,.113,.258)}for(let f=0;f<l*1.9;f++){let m=(rn()-.5)*(l-.5),g=.38+rn()*.53;H(u,gi(["#a75037","#bb6744","#be7551"]),m,g,.025,.09+rn()*.27,.043+rn()*.117,.005+f*42e-5)}}let a=z(i,-Math.min(.195*t,t/2-1.36),0,n/2);for(let c of[-1,1]){for(let l of[.83,2.46]){H(a,"#493932",.602*c,l,.171,.544,.069,.03);for(let h of[.43,.79])$(a,Us,h*c,l,.193,.034)}nt(a,"#4e3120",c*.196,1.552,.162,.128,.028,.128,12).rotation.x=dt/2;for(let l=0;l<9;l++){let h=u=>[c*.196+.082*D(u*Lt/9),1.47+.101*X(u*Lt/9),.241];ct(a,Us,h(l),h(l+1),.016,.016,4)}}if(H(a,o,0,3.08,.36,2.12,.113,.042),H(a,Us,0,3.08,.397,.173,.173,.04).rotation.z=dt/4,s%3===1){let c=z(i,t*.41,0,n*.5+.27);we(c,Nn,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,e-.36,0],[-2.35,e-.42,0]],.056,.018,5);for(let l=0;l<7;l++)Iu(c,-.41*l,e-.75-.42*D(l*.8),0,.61)}}function _1(i,t){let e=z(i);for(let n=-5;n<=5;n++){let s=n*.311,r=n%2?t:"#ffe3b8",o=[],a=(l,h)=>[s+l*.1555,2.74-Math.abs(h)*.082-.084*D(Math.abs(h)*dt/5),h*.2],c=(l,h,u,d)=>o.push(l,h,u,l,u,d);for(let l=-5;l<5;l++)c(a(-1,l),a(1,l),a(1,l+1),a(-1,l+1));for(let l=0;l<6;l++){let h=d=>[s+.1555*(d/3-1),2.123-.109*D(d*dt/6),1.016],u=d=>[s+.1555*(d/3-1),2.33,1];c(u(l),u(l+1),h(l+1),h(l)),ct(e,"#efb767",h(l),h(l+1),.009,.009,4)}Zt(e,r,o)}is(e,2.33,1.25),ct(i,Nn,[-1.68,2.672,0],[1.68,2.672,0],.046);for(let n of[-1,1]){let s=n*1.43;H(i,Nn,s,2.218,0,.089,.088,1.92),nt(i,Nn,s,2.45,0,.044,.444),H(i,Nn,0,2.216,.658*n,3.14,.094,.09),ct(i,Nn,[-1.688,2.279,n*.94],[1.688,2.279,n*.94],.04);for(let r of[-1,1]){let o=r*.658;nt(i,Nn,s,1.1,o,.053,2.2),ct(i,Nn,[s,1.845,o],[n*1.058,2.198,o],.038),we(i,Nn,[[s,2.652,0],[s,2.356,r*.6],[s,2.278,r*.936]],.035);for(let a=0;a<3;a++)nt(i,"#d6a367",s,2.085+a*.032,o,.062,.028,.062,9);$(i,Us,s,2.218,o+r*.046,.027)}}}function Mr(i,t,e,n=1){let s=z(i,t,0,e);s.scale.setScalar(n);let r=(a,c,l)=>[c*D(a),l,c*X(a)];for(let a=0;a<14;a++){let c=a*Lt/14,l=c+.438,h=(u,d,f,m)=>[r(c,u,d),r(l,u,d),r(l,f,m),r(l,f,m),r(c,f,m),r(c,u,d)];Zt(s,gi(["#97572c","#b37239","#c8884e"]),[...h(.365,0,.43,.52),...h(.43,.52,.365,1.04)])}nt(s,Nn,0,.52,0,.354,1.024,.354,14),nt(s,"#562f1e",0,1.026,0,.348,.02,.348,14);let o=a=>Math.sqrt(Math.max(0,.335**2-a*a));for(let a=-3;a<=3;a++){let c=[];for(let l=0;l<5;l++){let h=a*.095-.045+l*.018,u=h+.018,d=[-o(h),1.043,h],f=[o(h),1.043,h],m=[-o(u),1.043,u],g=[o(u),1.043,u];c.push(d,m,f,m,g,f)}Zt(s,["#be8046","#b57b44","#ac6b37"][(a+3)%3],c)}nt(s,"#764329",.06,1.05,0,.046,.018,.044,10),nt(s,"#c28b51",.06,1.061,0,.034,.008,.034,9);for(let a=0;a<7;a++){let c=z(s,0,0,0,(a+.25)*Lt/7);for(let l of[.31,.77])H(c,"#a07c55",0,l,.414,.037,.034,.018)}for(let a of[.093,.31,.77,.967])nt(s,"#484345",0,a,0,.384+.124*Math.min(a,1.04-a),.065,void 0,14);for(let a=0;a<14;a++){let c=a*Lt/14,l=c+.438,h=r(c,.365,1.04),u=r(l,.365,1.04),d=r(c,.337,1.047),f=r(l,.337,1.047);Zt(s,"#d89855",[h,u,d,d,u,f])}}function Ns(i,t,e,n,s){let r=z(i,t,e,n,(t+e+n)*3.7);b1(r,c=>{let l=c*Lt,h=s*(.458+.206*c+.038*D(2*l)+.026*X(3*l)+2.43*Math.max(0,c-2.88)**2);return[D(l)*h*1.036,.002*D(l*3),X(l)*h*.94]},3.19,148,.092*s)}function v1(i){b1(i,e=>[D(e*Lt)*.17,.043*e,X(e*Lt)*.17],3.68,111,.021),we(i,"#b8834b",[[0,0,.17],[.039,.02,.185],[.083,.13,.16],[.089,.17,.135]],.018)}function b1(i,t,e,n,s){let r=[[],[],[]],o;for(let a=0;a<=n;a++){let c=e*a/n,[l,h,u]=t(c),d=t(c-.001),f=t(c+.001),m=Math.atan2(d[2]-f[2],f[0]-d[0]),g=Array.from({length:9},(x,p)=>{let v=p*Lt/9+a*.34,_=s*(p%3===0?.78:1.05);return[l+_*X(v)*D(m),h+_*D(v),u+_*X(v)*X(m)]});for(let x=0;x<9;x++){let p=(x+1)%9;o&&r[x%3].push(o[x],g[x],g[p],o[x],g[p],o[p]),(a===0||a===n)&&r[0].push([l,h,u],g[x],g[p])}o=g}r.forEach((a,c)=>Zt(i,["#b57f45","#e4b879","#cf9859"][c],a))}function Sr(i,t,e,n=3.31){let s=z(i,t,0,e);for(let[r,o,a,c]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,br],[.393,.315,.12,Ru],[n-.31,.299,.144,Ru],[n-.18,.371,.096,br],[n-.067,.424,.127,"#d2a46c"]])H(s,c,0,r,0,o*2,a,o*2);nt(s,"#d7bc93",0,n/2,0,.273,n-.544,.231,14);for(let r=0;r<12;r++){let o=r*Lt/12;ct(s,br,[.264*D(o),.45,.264*X(o)],[.233*D(o),n-.39,.233*X(o)],.037,.031,5)}for(let r of[.49,n-.456])nt(s,Us,0,r,0,.313,.043)}function M1(i,t){let e=z(i,0,0,0,-t*.36);nt(e,"#ad8d65",0,.15,0,.265,.3,.205,8),nt(e,Nn,0,1.745,0,.052,3.46,.044,8),$(e,Us,0,3.527,0,.093,.158,.093),ct(e,Us,[-.077*t,3.29,0],[1.08*t,3.29,0],.039);let n=z(e),s=(r,o)=>[t*(.119+.111*r),3.29-o,(.014+.029*Math.min(o*3,1))*X(r*dt/2)+.045*o];for(let r=0;r<8;r++){let o=h=>1.61-Math.abs(4-h)*.082,a=h=>[0,.065,.096,.245,.395,.52,.64,.76,.88,1,1.17,o(h)-.092,o(h)-.058,o(h)],c=a(r),l=a(r+1);for(let h=1;h<c.length;h++){let u=s(r,c[h-1]),d=s(r+1,l[h-1]),f=s(r,c[h]),m=s(r+1,l[h]),g=r%2?"#235985":"#21547f",x=(_,y)=>Math.abs(_-4)+Math.abs(y-7)<=2||Math.abs(_-4)>2.7&&Math.abs(y-7)<.7,p=(_,y)=>h===2||h===12||x(_,y)?"#efbe61":g,v=r<4==h<=7;Zt(n,p(r+.33,h-(v?.67:.33)),v?[u,d,f]:[u,m,f]),Zt(n,p(r+.67,h-(v?.33:.67)),v?[f,d,m]:[u,d,m])}ct(n,Us,s(r,o(r)),s(r+1,o(r+1)),.013,.013,5),r%2===0&&ct(e,"#154269",s(r,0),s(r+1,0),.048,.048,8)}is(n,3.29,.82)}function S1(i,t,e){let n=Pu(i);for(let s=0;s<110;s++){let r=rn()*Lt,o=Math.sqrt(rn()),a=t*o*D(r),c=e*o*X(r);if(s%3===0)$(i,gi(["#b29b77","#ccb994","#bda983"]),a,.032,c,.096,.082,.15);else for(let l=0;l<8;l++)n.leaf(a,0,c,l*2.4,.087+rn()*.18,.046,.128+rn()*.25,gi(["#9da043","#997f2c","#c6b448","#758031"]))}n.finish()}function w1(i){for(let t of[-3.33,-1.995,-.663,.663,1.995,3.33])Sr(i,t,0,4.07);H(i,Ru,0,4.19,0,7.97,.239,.88);for(let t=-11;t<=11;t++)H(i,br,.34*t,4.19,.464,.089,.248,.12);H(i,br,0,4.426,0,8.24,.23,.99);for(let t of[-1,1]){Zt(i,"#b6593c",[[-4,4.53,.39*t],[4,4.53,.39*t],[0,5.76,.39*t]]);for(let e of[-1,1])ct(i,br,[0,5.78,t*.425],[4.14*e,4.487,t*.425],.138,.133,8)}for(let t=-2;t<=2;t++)$(i,Us,t*.85,4.882,.404,.214,t===0?.286:.163,.065,!0)}var Ta=class i extends me{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new fn;let n=this,s=e.color!==void 0?new Vt(e.color):new Vt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Qn,u=new V,d=new V,f=new V,m=new ge,g=new V(0,0,-1),x=new _e,p=new V,v=new V,_=new _e,y=new ge,b=this.camera,M=new wi(r,o,{samples:l,type:fr}),T=new _n({name:c.name!==void 0?c.name:"unspecified",uniforms:nu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(C,S,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(w.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),v.subVectors(d,g),v.reflect(u).negate(),v.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(u),b.lookAt(v),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=b.projectionMatrix;_.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],_.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],_.z=-1,_.w=(1+R.elements[10])/R.elements[14],x.multiplyScalar(2/x.dot(_)),R.elements[2]=x.x,R.elements[6]=x.y,R.elements[10]=x.z+1-a,R.elements[14]=x.w,n.visible=!1;let N=C.getRenderTarget(),F=C.xr.enabled,U=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(M),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,b),C.xr.enabled=F,C.shadowMap.autoUpdate=U,C.setRenderTarget(N);let k=w.viewport;k!==void 0&&C.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};Ta.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var ho=-.68;function jl(i,t,e){return ho+.056*D(1.45*i+.66*t-e*1.6)+.034*D(2.5*t-.75*i-e*1.95)+.016*X(4.1*i+2.9*t+e*2.3)}var Uf=13.5,Nf=-4.35,A1={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},reflection:{value:1},night:{value:0},stream:{value:0},wake:{value:new _e}},vertexShader:`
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
    float i=floor((p.y+${-Nf})/${Uf}+.5);
    vec2 rock=vec2(75.+1.34*sin(i*4.+.3),i*${Uf}-${-Nf});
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
 }`};function ib(){let i=new ln(2,2,168,168),t=i.attributes.position,e=n=>24*n+52*n**7;for(let n=0;n<t.count;n++)t.setXY(n,Math.min(11.42,e(t.getX(n))),1.7*e(t.getY(n)));return i}function E1(i){let t=i.onBeforeRender;i.onBeforeRender=function(...e){this.material.uniforms.reflection.value>0&&t.apply(this,e)}}function C1(i,t){let e=z(i);for(let s=-4;s<=4;s++){let r=75+1.34*D(s*4+.3),o=s*Uf+Nf,a=.44+.105*X(s*3.72),c=z(e,r,-.53,o,s*2.17);$(c,"#665e53",0,-.119,0,a*1.13,a*.91,a*.94,!0),$(c,"#998770",-.032,.016,.014,a*.89,a*.79,a*.73).rotation.z=.21;for(let l=1;l<=3;l++){let h=l*2.38;$(c,l%2?"#635a4d":"#807061",X(h)*a*1.31,-.026,D(h)*a*1.31,a*.48,a*.39,a*.33)}}Bt(e);let n=new Ta(new ln(10,152,23,336),{textureWidth:576,textureHeight:336,shader:A1,clipBias:.001,multisample:0});return E1(n),n.material.uniforms.stream.value=1,n.material.uniforms.night=t,n.rotation.x=-dt/2,n.position.set(75,-.53,0),i.add(n),n}function R1(i,t){let e=new Ta(ib(),{textureWidth:640,textureHeight:384,shader:A1,clipBias:.001,multisample:0});return E1(e),e.material.uniforms.night=t,e.rotation.x=-dt/2,e.position.set(-16,ho,0),e.raycast=()=>{},e.geometry.computeBoundingSphere(),i.add(e),(n,s,r,o)=>{e.material.uniforms.reflection.value=Qt((41-o.x)/11,0,1);let{clock:a,wake:c}=e.material.uniforms;a.value=n;let l=s.rotation.y;c.value.set(s.position.x,s.position.z,D(l)*r,X(l)*r)}}var rs="#744128",Ea="#c88243",ql="#874420",Aa="#e8ae5b",T1="#22435a",Zl="#aa3524",Yl="#ffedbd";function Ca(i,t,e,n,s=1,r=!1){let o=z(i,t,ho,e,n),a=z(o);o.scale.setScalar(s);let c=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let l=1;l<c.length;l++){let[h,u,d]=c[l-1],[f,m,g]=c[l];for(let x of[-1,1]){let p=[0,-.393,h*.84],v=[0,-.393,f*.84];for(let[b,M,T]of[[.68,.41,rs],[.87,.63,ql],[.94,.73,Ea],[.97,.8,T1],[1,.93,Zl],[1,1,Aa]]){let C=[u*b*x,-.393+(d+.393)*M,h*(.84+.16*M)],S=[m*b*x,-.393+(g+.393)*M,f*(.84+.16*M)];Zt(a,T,[p,v,C,C,v,S]),p=C,v=S}ct(a,Ea,p,v,.048);let _=[u*.94*x,.22,h*.954],y=[m*.94*x,.22,f*.954];Zt(a,rs,[p,v,y,y,_,p]),Zt(a,"#be804c",[_,y,[0,.22,f*.954],[0,.22,h*.954],_,[0,.22,f*.954]]),ct(a,rs,[0,.223,h*.954],_,.009)}}for(let l of[-1,1])H(a,Ea,0,.344,l*1.19,1.24,.086,.32),$(a,Yl,l*.325,.285,1.855,.056,.089,.133,!0),$(a,T1,l*.357,.287,1.864,.047,.068,.071);we(a,ql,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),Ns(a,0,.242,-.735,.213);for(let l of[-1,1]){for(let h of[-1.19,1.19])nt(a,Aa,l*.49,.391,h,.032,.017,.032,7),ct(a,rs,[l*.508,.241,h],[l*.554,.324,h],.036);for(let[h,u,d]of c.slice(2,-2))$(a,Aa,l*(u+.01),d-.078,h*.98,.023)}if(r){for(let u=0;u<4;u++)nt(a,Ea,0,.48+.041*u,0,.11,.031);for(let u=0;u<=9;u++){let d=f=>[(u/9-.5)*(2.9-f*.062),3.4-f*.269,.408*D(f*dt/8)+.05*f+.011];ct(a,rs,d(0),[d(0)[0],3.486,0],.019);for(let f=0;f<8;f++)ct(a,"#d59c61",d(f),d(f+1),.009,.009,4)}nt(a,ql,0,2,0,.083,3.8,.047),nt(a,Aa,0,3.85,0,.104,.114),ct(a,ql,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let u=0;u<9;u++)for(let d=0;d<8;d++){let f=(m,g)=>[(m/9-.5)*(2.9-g*.062),3.4-g*.269,.408*D(g*dt/8)+.05*g];Zt(a,[Zl,Yl,Yl][u%3],[f(u,d),f(u+1,d),f(u,d+1),f(u,d+1),f(u+1,d),f(u+1,d+1)])}for(let u of[-1,1])u<0&&ct(a,rs,[0,3.74,0],[0,.651,u*2.11],.014),ct(a,rs,[1.45*u,3.42,0],[.64*u,.41,-.98],.014),ct(a,rs,[1.203*u,1.248,.4],[.56*u,.41,1.24],.014);let l=z(a),h=(u,d)=>[0,3.61+d*(1-u),-.89*u];for(let u=0;u<10;u++){let d=u/10,f=(u+1)/10;Zt(l,u===1?Yl:Zl,[h(d,.1),h(f,.1),h(d,-.13),h(d,-.13),h(f,.1),h(f,-.13)])}is(l,u=>u.z*1.6)}else for(let l of[-1,1])ct(a,rs,[.48*l,.39,-1.55],[.49*l,.394,.87],.024),H(a,Aa,.49*l,.395,1.09,.122,.045,.58);return Bt(a),o}function I1(i,t){let{x:e,z:n}=i.position,s=i.rotation.y,r=(o,a)=>jl(e+o*X(s)+a*D(s),n-o*D(s)+a*X(s),t);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function P1(i){let t=z(i,0,.22,1.06),e=z(t);nt(e,rs,0,1.42,0,.052,2.84,.031),nt(e,Aa,0,2.84,0,.065,.094);for(let a=0;a<3;a++)nt(e,Ea,0,.2+a*.054,0,.066,.035);Bt(e);let n=z(t,0,0,.029);ct(n,ql,[-1.13,1.49,0],[.872,3.266,0],.032);for(let a=0;a<10;a++){let c=(l,h)=>{let u=l/10;return[-1.023+u*1.831,1.591+1.596*u*h,.232*D(h*dt)*D(dt*u*.76)]};for(let l=0;l<6;l++){let h=l/6,u=(l+1)/6;Zt(n,a%3?Yl:Zl,[c(a,h),c(a+1,h),c(a+1,u),c(a+1,u),c(a,u),c(a,h)])}}ct(n,Ea,[-1.03,1.588,0],[.818,1.588,0],.023);let s=z(n),r=(a,c)=>[.803+.559*a,3.122+(1-a)*c,.036*a];for(let a=0;a<8;a++){let c=a/8,l=(a+1)/8;Zt(s,Zl,[r(c,.091),r(l,.091),r(c,-.082),r(c,-.082),r(l,.091),r(l,-.082)])}is(s,a=>Math.max(0,a.x-.803)*1.9),Bt(n);let o=0;return(a,c,l)=>{o=Qt(o+(l?c:-c)*1.8,0,1),t.visible=o>0,t.scale.y=Math.max(.001,o*o*(3-2*o)),n.rotation.y=.423+.081*D(a*2)}}function L1(i,t,e){let n=new yl,s=new Qn(Tt(0,1,0),0),r=[...i.targets.values()].filter(h=>["pickup","beast"].includes(h.kind)),o=[...i.talk,...r],a=[...i.targets.values()].map(h=>h.root);a.push(t);function c(h,u){n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e);let d=n.intersectObjects(a,!0);for(let f of d){let m=f.object;if(!m.visible||m.material.transparent&&!m.userData.targetId)continue;for(;m&&m!==t&&!m.userData.targetId;)m=m.parent;if(!m)continue;if(m===t)return{id:"self"};let g=i.targets.get(m.userData.targetId);if(g.root.visible&&(g.kind!=="beast"||g.verbs.length))return g}}function l(h,u,d){if(n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e),!d){let m=n.intersectObjects(i.ground,!1)[0]?.point;if(m)return[m.x,m.z]}s.constant=d?-ho:0;let f=n.ray.intersectPlane(s,Tt());return f?[f.x,f.z]:null}return(h,u,d,f)=>{let m=l(h,u,f);if(!m)return[];if(f)return[{verb:"sail",label:"Sail here",point:m},{verb:"board",label:"Return to dock"}];let g=c(h,u);if(!g||g.kind==="mosaic"){let y=d?23:10;for(let b of o){if(!b.root.visible)continue;let M=Tt(b.point[0],b.root.position.y+(b.kind==="pickup"?.08:b.height*.53),b.point[1]).project(e),T=(M.x+1)*innerWidth/2,C=(1-M.y)*innerHeight/2,S=Math.hypot(T-h,C-u);S<y&&M.z<1&&c(T,C)===b&&(y=S,g=b)}}let x={verb:"walk",label:"Walk here",point:m};if(!g)return m[0]<-5.6&&!zl(...m)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let p=(y,b)=>({verb:y,label:b,id:g.id,name:g.name}),v=g.verbs.map(y=>p(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??g.verb));if(g.kind==="pickup")for(let y of r)y.kind==="pickup"&&y!==g&&y.root.visible&&y.root.position.distanceTo(g.root.position)<.36&&v.push({verb:"pickup",label:"Take",id:y.id,name:y.name});g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let _=p("examine","Examine");return!v.length&&g.kind!=="mosaic"?v.push(_,x):v.push(x,_),v}}function sb(i,t,e,n,s){let r=Math.cos(e),o=Math.sin(e);return[n[0]+(i*r+t*o)/s,n[1]+(t*r-i*o)/s]}function Ff(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,c=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=c,i.strokeStyle=a,i.stroke())}}}function D1(i,t){let e=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=Ff(e),o,a,c,l=rb(t),h=document.createElement("canvas");h.width=h.height=i.width;let u=h.getContext("2d");u.translate(n,n),Ff(u).circle(0,0,n,"#15292b");for(let m=0;m<72;m++)u.rotate(Math.PI/36),u.fillStyle=m%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,m%3?6:11);function d(m,g,x,p,v,_){if(o=[m.x,m.z],a=g,c=v?6:8.4,e.save(),e.translate(n,n),e.rotate(g),e.drawImage(h,-n,-n),e.save(),s(0,0,182,"#569e9a","#eac17d",4),e.clip(),e.scale(c,c),e.translate(-m.x,-m.z),e.drawImage(l,-16,-80,144,160),e.save(),e.translate(t.boat.position.x,t.boat.position.z),e.rotate(-t.boat.rotation.y),e.beginPath(),e.ellipse(0,0,.72,1.94,0,0,Math.PI*2),e.fillStyle="#8a5031",e.fill(),e.strokeStyle="#ffe7a2",e.lineWidth=.16,e.stroke(),e.restore(),!v)for(let[y,b]of Object.entries(sn)){e.save(),e.translate(...b.point),e.rotate(-g-.42);let M=y===Rl(_)?"#ffe180":"#f2ffef";e.fillStyle=M,e.strokeStyle="#16474a",e.lineWidth=.14,e.beginPath(),e.moveTo(-.56,-.32),e.lineTo(-.56,.32),e.lineTo(-.25,.1),e.quadraticCurveTo(.15,.48,.61,0),e.quadraticCurveTo(.15,-.48,-.25,-.1),e.closePath(),e.stroke(),e.fill(),e.restore()}for(let y of t.beasts??[])y.dead||s(...y.point,4.8/c,"#ee6d49","#531a12",2.3/c);for(let y of t.talk)s(...y.point,4.6/c,"#ffdc52","#492d1f",2.8/c);p.length&&(e.setLineDash([5/c,6/c]),r([o,...p],"#a03223",3.6/c),e.setLineDash([]),s(...p.at(-1),7/c,"#ba3924","#fff6cd",3/c)),e.restore(),e.save(),e.translate(0,-169),e.rotate(-g),s(0,0,21,"#8e3927","#efd294",2.5),e.fillStyle="#fff3c0",e.font="26px Cinzel",e.textAlign="center",e.fillText("N",0,9),e.restore(),e.rotate(-x),e.beginPath(),e.moveTo(0,18),e.lineTo(-12,-11),e.lineTo(0,-6),e.lineTo(12,-11),e.closePath(),e.lineWidth=4,e.strokeStyle="#162629",e.stroke(),e.fillStyle="#fffbe0",e.fill(),e.restore()}function f(m){let g=i.getBoundingClientRect(),x=(m.clientX-g.left)/g.width*i.width-n,p=(m.clientY-g.top)/g.height*i.height-n;return Math.hypot(x,p)>182?null:sb(x,p,a,o,c)}return{draw:d,pick:f}}function rb(i){let t=document.createElement("canvas");t.width=1440,t.height=1600;let e=t.getContext("2d"),{circle:n,line:s}=Ff(e);e.scale(10,10),e.translate(16,80),e.fillStyle="#98a361",e.fillRect(En.west,-80,134,160),e.fillStyle="#747849",e.fillRect(En.east,-80,18,160),e.fillRect(En.west,-80,116,12),e.fillRect(En.west,68,116,12),e.lineJoin=e.lineCap="round";for(let[f,m]of Ul.entries())s(m,"#e5c58b",f<4?2.87:1.98);for(let[f,m,g,x]of Nl)e.fillStyle="#d9a33c",e.fillRect(f-g/2,m-x/2,g,x);for(let[f,m,g]of xa)s([[f,m-g/2],[f,m+g/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,m)=>[Ve.x+.45*Math.sin((m-80)*.36)+.32*Math.cos((m-80)*.68),m-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of Ve.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,m,g,x]of i.landmarks??[])n(f,m,g,x,"#65482d",.1);let{west:o,east:a,north:c,south:l}=qe,h=a-o,u=l-c;e.lineJoin="round";for(let f=1;f<5;f++)s([[o-f*.43,-80],[o-f*.43,80]],"#a3d9b788",.093);e.fillStyle="#edd1a1",e.fillRect(o,c,h,u),e.strokeStyle="#734f3a",e.lineWidth=.15,e.strokeRect(o,c,h,u);for(let f=0;f<13;f++)e.fillStyle=f%2?"#bc8755":"#ce9962",e.fillRect(-10+f*.35,-4.72,.35,2.24);e.strokeRect(-10,-4.72,4.55,2.24);let d=[[o,c],[a,c],[a,l],[o,l]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,m]of kl){let g=f===a;e.fillStyle="#e8c790",e.fillRect(f-(g?.59:1.97),m-(g?1.97:.59),g?1.18:3.94,g?3.94:1.18);for(let x of[-1,1])n(f+(g?0:x*2.14),m+(g?x*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of gu)s(f,"#fff0c4",2.09);n(41,8.5,4,"#d79956","#926640",.26);for(let f of i.targets.values()){let[m,g]=f.point;if(e.save(),e.translate(m,g),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let x=f.w-.17,p=f.d-.17;if(e.fillStyle="#ad5436",e.fillRect(-x,-p,x*2,p*2),e.strokeStyle="#753f2e",e.lineWidth=.13,e.strokeRect(-x,-p,x*2,p*2),e.fillStyle="#da8450",e.fillRect(-x+.08,-p+.08,x*2-.16,p-.08),f.kind==="house")s([[-x,-p],[0,0],[x,-p]],"#e8a062",.09);else for(let v=-x+.19;v<x;v+=.5)e.fillStyle="#ffe7b5",e.fillRect(v,-p,.22,p*2)}if(f.kind==="temple"){e.fillStyle="#cda876",e.fillRect(-4,-.68,8,1.36);for(let x=0;x<6;x++)n(x*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&n(0,0,.62,"#596d3a"),f.kind==="banner"&&n(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let x of[-1,1])n(x*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(e.fillStyle="#397367",e.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(e.fillStyle="#ab784f",e.fillRect(-.42,-.42,.84,.84)),e.restore()}return t}function ob(i,t){let e=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=t==="shout"?.29:.143+Math.min(2,s.length/5)*.056;e.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=e.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=D(Math.PI*(s-r.at)/r.length);return[o*r.size*(t==="quiet"?.44:t==="shout"?1.36:1),r.round?o:0]}}var Wi=i=>Qt(i,0,1);function ab(i){let t=i.getObjectByName("Portrait"),e=t.children[0],n=e.geometry=e.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=t.userData.lips,a=[],c=[],l=new ve,h=new ne(new Float32Array(o.length*6),3);l.setAttribute("position",h);for(let d=0;d<o.length-1;d++){let f=d*2;a.push(f,f+1,f+2,f+2,f+1,f+3)}l.setIndex(a);let u=new me(l,new Te({color:"#471e1c",side:Se}));u.frustumCulled=!1,i.add(u);for(let d=0;d<s.count;d++){let f=s.getX(d),m=s.getY(d),g=s.getZ(d),x=m/r,p=Math.abs(f)/r,v=g/r,_=Wi((-x-86)/25)*Wi((v+12)/98),y=Wi((61-p)/31)*Wi((v-138)/11)*Wi((36-Math.abs(x+98))/15),b=Wi((v-119)/9)*Wi((x-17)/11)*Wi((70-x)/15)*Wi((p-15)/12);(_||y||b)&&c.push({i:d,x:f,y:m,z:g,jaw:_,lip:y,brow:b})}return{dispose(){n.dispose(),l.dispose(),u.material.dispose()},set(d,f,m,g){for(let x of c){let p=d*(x.jaw*14+x.lip*4);s.setXYZ(x.i,x.x*(1-x.lip*f*.24),x.y+r*(x.brow*(g*(x.x<0?1:.52)+6*Wi((78-Math.abs(x.x)/r)/46))+m*x.lip*(Math.abs(x.x)/r)*.22-p),x.z+r*(x.lip*f*5-x.jaw*d*1.5))}s.needsUpdate=!0,o.forEach(([x,p,v],_)=>{let y=D(Math.PI*_/(o.length-1)),b=x*(1-f*.26*y),M=p+r*(2+m*Math.abs(x)/r*.2);h.setXYZ(_*2,b,M,v+r*(4+f*6)),h.setXYZ(_*2+1,b,M-r*(d*22+3)*y,v+r*(5+f*6))}),h.needsUpdate=!0}}}function k1(i){let t=new Ms,e=new ws(-1,1,1,-1,.01,10),n=new Bi("#fff3d6",2.56);n.position.set(-3,4,5);let s=new Bi("#ffcd7f",3);s.position.set(2,1,-3),t.add(n,s,new Ss("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,c,l,h,u,d,f,m,g,x;function p(){c?.dispose(),a?.removeFromParent(),l=c=a=u=null}function v(y,b,M){if(o||(o=new ha({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),u!==y){p(),u=y,a=y.root.clone(),t.add(a),a.position.set(0,0,0),a.rotation.set(0,b.who==="you"?-.245:.245,0),l=a.getObjectByName("Head"),l&&(c=ab(l),h=l.getObjectByName("Lids"),x=l.userData.unit);let T=l?l.getWorldPosition(Tt()):Tt(0,.28,0),C=l?303*l.userData.unit*l.getWorldScale(Tt()).y:.302;Object.assign(e,{left:-C,right:C,top:C,bottom:-C}),e.position.set(T.x,T.y+.068,3),e.lookAt(T.x,T.y-(l?.075*C:0),0),e.updateProjectionMatrix()}g=b.mood,d=ob(b.silent?"":b.text,g),f=M,m=-1/0,_(M)}function _(y){if(!a||y-m<1/40||r.matches&&m>=f)return;m=y;let b=r.matches?0:y-f,[M,T]=d(b);if(l){let C=Math.max(0,1-Math.abs(y%3.77-.92)/.105);h.scale.y=x*(1-(r.matches?0:.968*C));let S=D(Wi(b*1.38)*Math.PI),w=g==="wary"||g==="smile";l.rotation.set(-.04+.025*D(b*3)+M*.047+(g==="down"?.23:g==="quiet"?.107:g==="shout"?-.16:0),.04*D(1.9*b)+(w?-.46*S:0),-.036+(g==="dry"?.13:0)),c.set(M,T,g==="smile"?1:g==="down"?-.45:0,(g==="dry"?-7:2)+S*(w?13:6))}else a.rotation.z=.055*D(b*2);o.render(t,e)}return{begin:v,update:_,release:p}}var lb={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function ku(i){let[t,e]=lb[i.breakfast];return{id:t,label:e,verb:t==="bowl"?"feed":"talk"}}var U1=(i,t)=>({who:i,text:t}),Xi=i=>U1("you",i),Jl=(i,t)=>({who:i,text:t,silent:!0}),hn=(i,t)=>({label:i,run:t,silent:!0});function N1({account:i,sequence:t,choose:e,say:n,leave:s,save:r,world:o}){let a=i.life,c=hn("Leave.",s),l=(d,f=!1)=>{let m=gr(a,{type:"breakfast",choice:d,stall:f});o.sites.sync(a),r(),s(),n(m.error??m.text??ku(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let m=hn("Ask about something else.",f),g=x=>U1(d,x);if(d==="Nikos"&&a.breakfast==="new")return t([g("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[hn("Why can\u2019t you do it?",()=>t([Xi("Why can\u2019t you do it?"),g("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),g("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[hn("Take the coin.",()=>l("take")),c])),hn("Take the coin to Thaleia.",()=>l("take")),m,c]),!0;if(d==="Myrto"&&a.breakfast==="errand")return t([g("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[hn("Somebody\u2019s paid for tomorrow.",()=>t([Xi("Somebody\u2019s paid for tomorrow."),g("Friday, then."),Xi("Is everybody doing this?"),g("Oh, I hope so."),g("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),Xi("Did it work?"),g("He gave me a stool. An hour in, I\u2019d be asleep."),Jl(d,"She wipes the wet coin on her skirt."),g("He\u2019d wake me up to pay me.")],[hn("I\u2019ll tell her about the stool. Keep your coin.",()=>l("hear"))])),m,c]),!0;if(d==="Thaleia"){let x=hn("Trade at the stall.",()=>e({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let v=[hn("Put it in the jar.",()=>t([g("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[hn("I\u2019ll feed him.",()=>l("pool"))])),hn("Would you like me to give it back?",()=>t([g("Please. Tell him the stall\u2019s doing all right."),Xi("Is it?"),g("It will be if I can get them to buy their own bloody dinners.")],[hn("Take the coin back.",()=>l("return"))])),hn("Let me think.",s)];return a.breakfast==="story"&&v.unshift(hn("Myrto told me about her first job.",()=>t([Xi("Your father used to pay Myrto in fish. Could you do that for somebody?"),g("Pay them to do what?"),Xi("Keep the gulls off tomorrow."),Jl(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),g("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),g("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[hn("I\u2019ll feed him.",()=>l("hire"))]))),t([g("Can I get you something?")],[hn("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>t([Xi("Somebody\u2019s paid for the cat\u2019s breakfast."),g("Was it Nikos?"),Xi("I\u2019d rather keep that to myself."),Jl(d,"She lifts the lid of a jar. There are eleven coins inside."),g("That\u2019s just this week.")],v)),x,m,c]),!0}let p={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(p)return t([g(p)],[x,m,c]),!0}return d==="Nikos"&&a.breakfast==="refund"?(t([Xi("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),g("Well. In that case, I\u2019ll have a mullet."),Jl(d,"He holds out the coin again."),Xi("You can do that bit yourself.")],[hn("Leave him to it.",()=>l("return"))]),!0):!1}function u(){let d=[];fi(a,"fish")&&d.push(hn("Give him one of your sardines.",()=>l("feed"))),d.push(hn("Use the fish Thaleia set aside.",()=>l("feed",!0)),hn("Catch a fresh one at the inner pier.",()=>e({verb:"fish",id:"shallows"})),c),t([Jl("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var oe=i=>document.getElementById(i),uo=(i,t,e)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=t,e.append(n),n},$l=["I","II","III","IV"],wr;function F1(i,t=!1){if(window.AudioContext)try{wr??(wr=new AudioContext),wr.state==="suspended"&&wr.resume();for(let e=0;e<4;e++){if(!(i&1<<e))continue;let n=wr.currentTime+.058*e;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=wr.createOscillator(),c=wr.createGain();a.frequency.value=[392,493.88,587.33,783.99][e]*s,a.connect(c).connect(wr.destination);let l=c.gain;l.setValueAtTime(1e-4,n),l.exponentialRampToValueAtTime(t?r*.32:r,n+.007),l.exponentialRampToValueAtTime(1e-4,n+(t?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var cb={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function B1({account:i,world:t,view:e,anchor:n,camera:s,choose:r,say:o,player:a,clock:c,release:l,closeJournal:h,clear:u}){let d=k1(oe("portrait")),f=oe("conversation"),m=oe("ritual"),g=t.ritual,x=lt=>t.targets.get(lt),p=i.oracle,v=i.recent,_=0,y=null,b=0,M=!1,T,C,S;function w(){i.oracle=p,i.recent=v,i.save()}let A=N1({sequence:rt,choose:r,say:o,leave:Z,save:w,world:t,account:i});function R(lt){v.push(lt),v=v.slice(-34)}function N(lt,L){let bt=$m(p,lt,L);if(bt===p)return!1;p=bt;let gt=bn[p.stage];return gt&&lt!=="finish"&&(_=i.life.paid?0:gt.fee,Rs(i.life,_),R(gt.text+(_?" +"+_+" obols.":""))),w(),!0}function F(){let[,lt]=Wl(p);oe("beacon").title=lt,oe("beacon").setAttribute("aria-label",lt),oe("beacon").hidden=!!p.visited,g.arrange(p,i.life.shrine),M=!1}F();function U(){if(p.visited)return k();let[lt]=Wl(p);r({verb:lt==="arch"?"inspect":"talk",id:lt})}oe("beacon").onclick=U;function k(lt=!1){let L=bn[p.stage];oe("recap").textContent=L?.text??cb[p.stage],oe("purse").textContent="Purse \xB7 "+fi(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let bt=ku(i.life),gt=!i.life.shrine&&bt.id==="Nikos"&&["offer","bells"].includes(p.stage);oe("errand").textContent=gt?"Find Nikos at the shrine of Hermes":bt.label,oe("errand").disabled=lt||gt||!bt.id||!f.hidden,oe("errand").onclick=()=>{h(),r(bt)};let mt=!f.hidden||!!p.visited;oe("follow").hidden=!mt&&p.stage==="bells"&&!i.life.shrine,oe("follow").disabled=lt&&!mt,oe("follow").textContent=mt?"Return":Wl(p)[1],oe("follow").onclick=()=>{h(),mt||U()},oe("replay").hidden=!p.visited||!f.hidden,oe("replay").textContent="Replay quest",oe("replay").onclick=()=>{oe("replay").textContent="Replay? Fees are paid once.",oe("replay").onclick=()=>{h(),p=Ym(p),v=[],w(),F()}}}function Z(){if(f.hidden&&!y)return;d.release(),x("Kore").root.visible=!0,x("counter").root.visible=!0,T=null,C=null,oe("tablet").open&&oe("tablet").close(),f.hidden=m.hidden=!0,y=null,document.body.classList.remove("inScene"),w();let lt=bn[p.stage];M&&lt&&!p.visited&&o("The next day \xB7 "+(_?"+"+_+" obols \xB7 ":"")+"Find Bion to see how things turned out.",Xm),F(),l()}oe("leave").onclick=oe("breakOff").onclick=Z;function O(lt){u(),T=lt,e.framePair(n.position,lt.root.position),f.hidden=!1,k()}function tt(lt,L){let bt=lt.who==="you"?a():x(lt.who),gt=lt.who==="you"?"You":bt.name;C=lt,oe("speaker").textContent=lt.silent?"Portus Debitum":gt,oe("role").textContent=lt.silent?"":bt.role??"",oe("line").textContent=lt.text,f.classList.toggle("aside",!!lt.silent),f.classList.toggle("player",lt.who==="you");let mt=oe("replies");mt.replaceChildren();for(let Rt of L){let ae=uo(Rt.label,()=>{C===lt&&ae.isConnected&&Rt.run()},mt);Rt.silent&&(ae.className="action"),Rt.next&&(ae.className="next")}f.scrollTop=0,R((lt.silent?"":gt+" \xB7 ")+lt.text),o(lt.text,lt.silent?null:gt,"Local"),d.begin(bt,lt,c())}f.querySelector(".speech").onclick=()=>f.querySelector(".next")?.click();function rt(lt,L,bt=0){bt+1<lt.length?tt(lt[bt],[{label:"Continue",next:!0,run:()=>rt(lt,L,bt+1)}]):tt(lt[bt],L)}function ut(lt){let L=oe("tablet"),bt=oe("sign"),gt={},mt="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",Rt=oe("waxHint");Rt.textContent=mt,bt.disabled=!0;for(let[ae,K,et]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let It=oe(ae);It.replaceChildren();for(let[Dt,P]of et){let E=uo(P,()=>{gt[K]=Dt;for(let q of It.children)q.setAttribute("aria-pressed",E===q);bt.disabled=!(gt.balance&&gt.pledge),Rt.textContent=mt},It);E.setAttribute("aria-pressed",!1)}}oe("putBack").onclick=()=>L.close(),bt.onclick=()=>{let ae=Df(gt);if(ae){Rt.textContent=ae;return}N(lt.event,gt)&&(L.close(),R("\u203A Sealed for 10 obols against the skiff."),yt(lt.to))},L.showModal()}function yt(lt,L){let bt=Qm(p,lt),gt=bt.choices.map(mt=>({...mt,run(){if(mt.challenge==="lease")return ut(mt);if(mt.event&&!N(mt.event)||(mt.silent&&R("\u203A "+mt.label),!mt.to))return Z();mt.to==="loud"&&(x("Bion").greet=c()+1.75,x("Doros").glance=c()+2.1),yt(mt.to,mt.silent?null:{who:"you",text:mt.label,mood:mt.mood})}}));rt(L?[L,...bt.lines]:bt.lines,gt)}function Pt(lt){O(lt);let L=Km(p,lt.id);!["lease","public","figs"].includes(L)&&A.speak(lt.id,()=>Y(lt,L))||Y(lt,L)}function Y(lt,L){if(L){M=!bn[p.stage],yt(L);return}let bt=new Set;function gt(){let mt=[],Rt={Thaleia:"fish",Ione:"fruit"}[lt.id];return Rt&&mt.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:Rt,verb:"trade"})}),lt.replies.forEach(([ae,K],et)=>{bt.has(et)||mt.push({label:ae,run(){bt.add(et),rt([{who:"you",text:ae},{who:lt.id,text:lt.id==="cat"&&et===0&&t.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":K,silent:lt.id==="cat"}],gt())}})}),mt.push({label:lt.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:Z}),mt}tt({who:lt.id,text:lt.opening,silent:lt.id==="cat"},gt())}let Q=$l.map((lt,L)=>uo(lt,()=>{if(y!=="cords"||!N(L))return;let bt=p.bells&va[L];F1(bt||va[L],!bt),B()},oe("cords")));m.addEventListener("click",lt=>{if(y!=="cords"||p.stage!=="bells"||lt.target!==m)return;let L=Q.map(gt=>gt.getBoundingClientRect()),bt=L[1].x-L[0].x;L.forEach(({x:gt,y:mt,width:Rt},ae)=>{Math.abs(lt.clientX-gt-Rt/2)<bt*.49&&lt.clientY>=mt-bt&&lt.clientY<mt+65&&Q[ae].click()})});function B(){let lt=p.stage==="ready",L=$l.filter((gt,mt)=>p.bells&1<<mt);oe("chapter").textContent=lt?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-L.length)+" of 4 quiet",oe("task").textContent=lt?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",Q.forEach((gt,mt)=>{let Rt=!!(p.bells&1<<mt);gt.textContent=$l[mt],gt.classList.toggle("tied",!Rt),gt.dataset.state=Rt?"Rings":"Tied",gt.setAttribute("aria-label","Pull cord "+$l[mt]+", "+gt.dataset.state),gt.hidden=lt});let bt=oe("ritualActions");bt.replaceChildren(),lt?uo("Wave to Bion",()=>{if(y="walk",b=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return vt();oe("chapter").textContent="The first thing you hear",oe("task").textContent="Nikos whispers to Hermes and covers his ears.",bt.replaceChildren(),uo("Skip scene",vt,bt)},bt):(uo("Hear loose bells",()=>F1(p.bells),bt),uo("Hint",()=>{let gt=Jm(p.bells);oe("task").textContent="Try cord "+$l[gt[0]]+" first. "+(gt.length===1?"That\u2019s the last one.":"You\u2019ll need "+(gt.length-1)+" more pull"+(gt.length===2?"":"s")+" after that.")},bt))}function W(){if(p.stage==="lease")Pt(x("Damaris"));else if(["signed","sale"].includes(p.stage))Pt(x("Bion"));else return!1;return!0}function pt(){return["bells","ready"].includes(p.stage)?(u(),y="cords",document.body.classList.add("inScene"),m.hidden=!1,B(),!0):!1}function vt(){y==="walk"&&(g.procession(4.5,.03),y="answer",M=!0,m.hidden=!0,O(x("Nikos")),yt("answer"))}function ht(lt,L,bt){if(!bt&&!i.life.shrine&&Math.hypot(n.position.x-Vi[0],n.position.z-Vi[1])<5.7&&(i.life.shrine=!0,w(),g.arrange(p,!0),oe("journal").hidden||k()),S=bt||!f.hidden||!!y||!oe("help").hidden,g.animate(lt,L,p.bells),d.update(lt),x("Doros").glance>lt&&T?.id==="Bion"&&(x("Doros").root.rotation.y=-1.72),!y){if(T&&Math.hypot(T.point[0]-Hi[0],T.point[1]-Hi[1])<2.2&&["Damaris","Nikos","Bion"].includes(T.id)){x("Kore").root.visible=!1;let et=innerHeight<=500&&innerWidth>innerHeight;return{center:[Hi[0]+(et?1.06:.05),1.18,Hi[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:et?0:Math.min(innerHeight*.19,f.offsetHeight*.46)}}return}x("counter").root.visible=!1;let gt=lt-b,mt=s.aspect;if(y==="cords")return x("Doros").root.visible=!1,{center:[Vi[0],2.42,Vi[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/mt),shift:Math.min(innerHeight*.175,oe("prompt").offsetHeight*.6)};y==="walk"?(g.procession(gt,L),gt<1&&a().animate(lt,L,0,!1,!0),gt>=2&&!oe("task").textContent.startsWith("A boy")&&(oe("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),gt>=4.56&&vt()):g.procession(Math.max(4.56,gt),L);let Rt=innerHeight<=500&&innerWidth>innerHeight,ae=y==="walk"?Math.min(innerHeight*.16,85):Rt?0:Math.min(innerHeight*.2,f.offsetHeight*.47),K=y==="walk"?Qt(gt/4.5,0,1):1;return{center:[Vi[0]+(Rt&&y==="answer"?-.4:1.16),1.25,Vi[1]-.4+1.53*K],yaw:-.12+.24*K,pitch:.26,range:Math.max(7.9-1.25*K,7.61/mt),shift:ae}}function Ot(){let lt=(bt,gt)=>(gt.project(s),bt.style.left=(gt.x+1)*50+"%",bt.style.top=(1-gt.y)*50+"%",gt),L=oe("beacon");if(y==="cords"&&g.bells.forEach(({pendulum:bt},gt)=>{let mt=bt.getWorldPosition(Tt());mt.y-=.88,lt(Q[gt],mt)}),L.hidden=!!(S||p.visited||p.stage==="bells"&&!i.life.shrine),!L.hidden){let bt=x(Wl(p)[0]),gt=lt(L,Tt(bt.point[0],bt.height?bt.height+.42:3.56,bt.point[1]));L.hidden=gt.z>1||Math.abs(gt.x)>.93||Math.abs(gt.y)>.9}}return{speak:Pt,showJournal:k,bowl(){ku(i.life).id==="bowl"?(O(x("cat")),A.bowl()):(l(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:Z,update:ht,project:Ot,atArch:pt,atCounter:W,get locked(){return!!y}}}function hb(i,t,e){let n=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function O1(i,t){let e=Tt(0,.74,.29),n={yaw:.32,pitch:.759,zoom:1.033},s={...n},r={...n},o=[...t.targets.values()].filter(m=>m.kind==="house"),a=document.getElementById("conversation"),c=document.querySelector("#north svg"),l=0,h=0,u=0,d=0;function f(m,g,x,p){for(let A in r){let R=A==="yaw"?Un(r[A],s[A]):s[A]-r[A];r[A]+=Math.abs(R)<1e-5?R:R*(1-Math.exp(-(A==="zoom"?15:22)*m))}a.hidden&&(l=0),h+=(l-h)*(1-Math.exp(-6*m)),Math.abs(h-l)<1e-5&&(h=l);let v=r.yaw+h,{pitch:_,zoom:y}=r,b=g.clone();b.y+=.83,e.lerp(b,1-Math.exp(-14*m));let M=(x?16.8:15.28)*y*Qt(1/Math.sqrt(i.aspect),1,1.34);if(p&&(e.set(...p.center),v=p.yaw,_=p.pitch,M=p.range),i.position.copy(e).addScaledVector(Tt(D(v)*X(_),D(_),X(v)*X(_)),M),!p){let A=i.position;A.y=Math.max(A.y,Fe(A.x,A.z)+.48);for(let{bounds:R}of o){let N=Math.max(0,R.min.x-A.x,A.x-R.max.x,R.min.z-A.z,A.z-R.max.z),F=Qt(1-N/2,0,1);A.y+=Math.max(0,R.max.y+.44-A.y)*F*F*(3-2*F)}}i.lookAt(e);let T=innerHeight<=500&&innerWidth>innerHeight,C=p?0:T&&!a.hidden?-Math.min(innerWidth*.22,a.offsetWidth*.52):0,S=p?p.shift:!T&&!a.hidden&&innerWidth<=940?Math.min(innerHeight*.155,a.offsetHeight*.46):0,w=1-Math.exp(-9*m);u+=(C-u)*w,d+=(S-d)*w,Math.abs(u)+Math.abs(d)>.05?i.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),c.style.transform="rotate("+v+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(m,g){l=hb(s.yaw,m,g)},reset(){l=0,Object.assign(s,n)},zoomBy(m){s.zoom=Qt(s.zoom*m,.37,1.62)},drag(m,g){s.yaw+=h,r.yaw+=h,l=h=0,s.yaw-=m*.007,s.pitch=Qt(s.pitch+g*.005,.23,1.34)}}}function ub(i,t,e){let n=Qt((i-t)/(e-t),0,1);return n*n*(3-2*n)}function z1(i,t,e){let n=(M,T)=>ub(t,M,T),s=(M,T,C,S)=>n(M,T)*(1-n(C,S)),r=s(0,.102,.105,.196),o=s(.096,.214,.235,.385),a=Qt((t-.17)/.192,0,1),c=s(.596,.631,.636,.67)+.45*s(.51,.532,.54,.56),l=s(.627,.702,.718,.829),h=n(.713,.966),u=s(.782,.909,.921,1),d=n(.175,.356)*(1-h),f=1-n(0,.14)+n(.903,1),m=.029*D(e*3.44),g=i==="net",x=i==="rod",p=D(dt*h),v=.105+.164*o+.076*d-.084*r-.155*l-.09*u+m*.42,_=(g?.52:.245)*(r-o*.84)+.23*l-.21*p,y=x?[.54+.37*r+.47*o+.23*d+.2*l,.77+.84*r-.33*o+.57*l+.28*u,.22,.13]:[.29-.54*r+.91*o+.48*d-.32*l+.52*p,1.04+.15*r-.72*o-.47*d+.96*l+.62*u,.32+.35*o-.49*r,.16+(g?.57:.27)*r],b=x?[.36+.34*d+.21*o-.32*l,.96-.45*d+.82*l+.41*p,-.56,.085]:[.32+.33*r+.48*o+.44*l-.19*p,.95-.4*o+.52*p+.16*u,-.34-.21*l,.15];return{right:y,left:b,lean:v,turn:_,breath:m,out:d,ready:f,windup:r,cast:o,bite:c,strike:l,lift:u,flight:a,haul:h,pull:p,pitch:.71+.96*r-.52*o-.35*d-.14*c+.48*l+.17*u+m}}function V1({arms:i,torso:t,head:e},n){t.rotation.set(n.lean,n.turn,-.046-.094*n.windup+.057*n.strike),e.rotation.set(.32-n.lean*.63+.1*n.lift-.16*n.windup,-n.turn*.81,.034);for(let s of i){let[r,o,a,c]=s.a<0?n.right:n.left;s.joint.rotation.set(-r+n.breath,a,c*s.a),s.fore.rotation.set(-o,a*.38,-s.a*.046)}}var Ce=(i,t=1)=>new Vt(i).multiplyScalar(t),fo=(i,t,e)=>new Vt(i).lerp(new Vt(t),e),Fn="#773e20",qi="#472519",Mn="#d69236",Fs="#ffd577";var Bf=new Map;function fb(i,t){if(!Bf.has(t)){let s=Ie(4831),r=new Uint8Array(16384*4);for(let c=0;c<16384;c++){let h=255-(t?14*((c+(c>>7))%2)+7*((c>>7)%3):0)-s()*(t?56:39);r.set([h,h,h,255],4*c)}let o=new Ki(r,128,128);o.wrapS=o.wrapT=Qi,o.generateMipmaps=!0,o.minFilter=Ti,o.magFilter=wn,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),Bf.set(t,a)}i.material=Bf.get(t);let e=i.geometry.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=t?2.77:4.53;n[2*s]=r*(e.getX(s)+e.getZ(s)*.74),n[2*s+1]=r*(e.getY(s)-e.getZ(s)*.33)}i.geometry.setAttribute("uv",new ne(n,2))}function ii(i,t,e){let n=z(i);return n.name=t,e(n),Bt(n),fb(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(t)),n}function po(i,t,e,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],c=Ce(t),l=e[0].length,h=(...g)=>{for(let x of g){r.push(x),o.push([x[0],x[1],x[2]]);let p=x[3]??1;a.push(c.r*p,c.g*p,c.b*p)}};for(let g=1;g<e.length;g++){let x=e[g-1],p=e[g];for(let v=0;v<(n?l:l-1);v++){let _=(v+1)%l;(g+v)%2?(h(x[v],x[_],p[v]),h(x[_],p[_],p[v])):(h(x[v],x[_],p[_]),h(x[v],p[_],p[v])),s&&v>0&&_&&(g===1&&h(x[0],x[_],x[v]),g===e.length-1&&h(p[0],p[v],p[_]))}}let u=Zt(i,t,o),d=u.geometry.attributes.normal,f=new Map,m=Tt();for(let g=0;g<r.length;g++){let x=r[g];f.has(x)||f.set(x,Tt()),f.get(x).add(m.fromBufferAttribute(d,g))}for(let g of f.values())g.normalize();for(let g=0;g<r.length;g++){let x=f.get(r[g]);m.fromBufferAttribute(d,g),m.dot(x)>.46&&m.lerp(x,n?.265:.155).normalize(),d.setXYZ(g,m.x,m.y,m.z)}return u.geometry.setAttribute("color",new ne(a,3)),u}function De(i,t,e,n=12,s=null,r=!0){return po(i,t,e.map(([o,a,c=a,l=0,h=0,u=1],d)=>Array.from({length:n},(f,m)=>{let g=Lt*m/n,x=[l+a*D(g),o,h+c*X(g),u];return s?s(x,g,d,m):x})),{cap:r})}function Ze(i,t,e,n=7,s=[0,0,1]){let r=Tt(...s),o=e.map(c=>Tt(c[0],c[1],c[2])),a=e.map(([c,l,h,u,d=u,f=1],m)=>{let g=o[Math.min(m+1,o.length-1)].clone().sub(o[Math.max(m-1,0)]).normalize();Math.abs(g.dot(r))>.998&&(r=Math.abs(g.x)<.8?Tt(1,0,0):Tt(0,1,0));let x=g.clone().cross(r).normalize();return r=x.clone().cross(g).normalize(),Array.from({length:n},(p,v)=>{let _=Lt*(v+.5)/n;return[...o[m].clone().addScaledVector(x,u*D(_)).addScaledVector(r,d*X(_)).toArray(),f*(.94+.06*X(_))]})});return po(i,t,a)}function Bs(i,t,e){return po(i,t,e,{closed:!1})}var mo=i=>Qt(i,0,1);function H1(i,{look:t,colors:e,features:n,fit:s},r){let o=z(i),{form:a,build:c,beard:l}=t,{skin:h,hair:u}=e,d=s.head*.001;o.scale.set(d*[.934,1,1.098][c],d,d),r.scale.copy(o.scale);let f=n.jaw*(a?.814:1)*[.999,1.075,1.139][c],m=fo(h,"#a63122",a?.56:.225),g=fo(h,"#b13517",.19),x=(a?-155:-183)+(1-n.jaw)*24,p=n.smile,_=[[x,81*f,148,129,99,23,.66],[x+14,96*f,160,145,107,13,.82],[-119,109*f,154,141,98,-21,.94],[-99,113*f,155,139,96,-55,1],[-72,120*f**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([S,w,A,R,N,F,U],k)=>{let Z=k<3&&!a?l===3?.62:.89:1,tt=[[0,k===4?S+3:S,A,1],[w*.287,S,A-3,.99],[w*.6,k===5?S+5:S,R,.965],[w*.845,k===5?S+8:S,N,.96],[w,k<5?S+(5-k)*4:S,N*.61,.9],[w*.994,S+Math.max(0,5-k)*5,F*.21,.81],[w*.8,S,F*.725,.84],[w*.473,S,F*.953,.9],[0,S,F,.87]];return[...tt,...tt.slice(1,-1).reverse().map(([rt,ut,yt,Pt])=>[-rt,ut,yt,Pt])].map(([rt,ut,yt,Pt])=>[rt,ut,yt,U*Pt*Z])});po(o,h,_);let y=fo(u,"#170f12",.68),b=Ce(y,.47);for(let S of[-1,1]){let w=z(o,153*S,-18,29,.41*S);$(w,g,S*6,0,0,38,47,26,!0),$(w,Ce(g,.51),S*13,3,22,17,27,7,!0),Ze(w,h,[[4*S,-10,24,5],[S*17,6,24,6],[S*6,15,22,4],[S,10,22,1]],5),a&&($(w,Mn,11*S,-39,13,10),$(w,Fs,11*S,-53,13,7,15,7));let A=z(r,S*64,0,128,S*.393),R=S===1?7*p:-4,N=a?1.105:1,F=(yt,Pt,Y)=>[yt*S,Pt*N,Y],U=F(42,2,1),k=F(-38,-3,1),Z=[k,F(-14,11+R*.34,9),F(9,13+R*.43,11),F(26,10,6),U],O=[k,F(-14,-12,9),F(10,-12,10),F(27,-5,6),U];Bs(A,"#ffebc9",[O,Z]);let tt=z(A,9-4*S,1,12);$(tt,"#361c12",0,0,0,13,13,4,!0),$(tt,"#150f12",0,1,2,8.4,11,3,!0),$(tt,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Ze(A,b,Z.map(([yt,Pt,Y],Q)=>[yt,Pt,Y+3,[1,3,4,4,a?3:1][Q]]),5),Ze(A,Ce(g,.581),O.map(([yt,Pt,Y],Q)=>[yt,Pt-1,Y+1,Q&&Q<4?1.6:.3]),4),Bs(A,Ce(h,.755),[Z,Z.map(([yt,Pt,Y],Q)=>[yt,Pt+[4,11,11,10,3][Q],Y+1])]);let rt=(a?.74:1)*n.brow,ut=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+R,14,15],[27,39+R,10,10],[55,19,-9,1]];Ze(z(o,S*64,0,128,S*.393),y,ut.map(([yt,Pt,Y,Q])=>[yt*S,Pt+(S===1?1:-2),Y+5,Q*rt,Q*1.17]),6)}db(o,h,n.nose*(a?.77:1));for(let S of[-1,1]){let w=z(o,S*64,0,128,S*.393);Ze(w,Ce(h,.65),[[-21*S,-18,5,.7],[4*S,-23,10,1.8],[27*S,-18,7,1.3],[40*S,-11,3,.25]],5)}let M=-94+21*p,T=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+p*4,155],[63,M-3,147],[79,M+7,140]],C=T.map(([S,w,A],R)=>[S,w-[0,5,8,6,2,0][R],A-[0,1,0,0,1,0][R]]);if(i.userData.lips=T.map(([S,w,A])=>[S*o.scale.x,w*d,A*d]),Bs(o,m,[C,T]),Ze(o,Ce(m,.256),T.map(([S,w,A],R)=>[S,w,A+1,[1.5,3.45,3.6,3.5,3.15,.55][R]]),6),Ze(o,Ce(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),Ze(o,Ce(g,.64),[[52,M+11,148,.3],[72,M+12,144,2],[89,M,132,.3]],5),l===1||l===2)pb(o,u,f,l);else if(!a||l===3){let S=Ie(371),w=[];for(let A=0;A<(l===3?1060:795);A++){let R=Math.floor(S()*4),N=Math.floor(S()*4),F=S(),U=S(),k=S()<.5?-1:1,Z=(yt,Pt)=>yt[N][Pt]*(1-F)+yt[N+1][Pt]*F,O=yt=>Z(_[R],yt)*(1-U)+Z(_[R+1],yt)*U,tt=O(0)*k,rt=O(1),ut=O(2)+1.41;rt>-112+Math.max(0,Math.abs(tt)-66)*.63||rt<x+2||Math.abs(tt)<31&&rt>-119||w.push([tt-1.95,rt-2,ut],[tt+2,rt-1.9,ut],[tt+S()*2-1,rt+3.4,ut])}Zt(o,Ce(h,l===3?.22:.38),w)}}function db(i,t,e){let n=[[-66.9,13,153,.64],[-65,16,161+22*e,.72],[-62,24,158+38*e,.78],[-57,27,155+45*e,.99],[-51,25,155+48*e,1.025],[-43,22,155+45*e,1.01],[-17,18,151+29*e,.99],[7,15,151+15*e,.93],[28,19,155,.91],[41,17,142,.86]],s=fo(t,"#b73e26",.27);De(i,s,n.map(([r,o,a,c])=>[r,o,(a-108)*.5,0,(a+108)*.5,c]),12,([r,o,a,c],l,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*l)**2,c]);for(let r of[-1,1])$(i,Ce(s,.88),r*19,-56,155,11,8,12,!0)}function pb(i,t,e,n){let s=n===2,r=z(i);r.scale.x=s?e:.46,r.position.z=s?0:4,De(r,t,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Ze(i,t,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&Ze(i,t,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*e,-117,81,40],[o*74*e,-151,123,34],[o*31,-171,147,15]])}function G1(i,{look:t,colors:e,fit:n}){let{style:s,build:r}=t;if(s===4)return;let o=z(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let c=e.hair,l=Ie(237),h=(p,v=c,_=[0,0,1])=>Ze(o,v,p,7,_),u=fo(c,"#d8aa87",.036);De(o,Ce(c,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,m=s===3,g=s===5;for(let p of[-1,1])h([[p*115,123,87,29],[p*137,64,73,30],[p*132,20,82,23],[p*128,-28,90,8]],Ce(c,.73));let x=g?25:16;for(let p=0;p<x;p++){let v=(p+.11)*Lt/x,_=X(v),y=D(v),b=_*78+34+13*D(p*3.3),M=(C,S,w,A,R=A)=>[D(v+w)*C,S,X(v+w)*C-8,A,R],T=Ce(p%4?c:u,.97+.46*l());if(f||g){let C=g&&_<.54,S=[M(84,159,.16,29),M(142,106,.04,30),M(146,b,0,20)];if(C){for(let w=1;w<6;w++)S.push(M(167+8*D(w*2),b-w*(39+p%3*5),-.05+.05*D(w*1.6),w===5?8:17));p%3===0&&$(o,Mn,...S[6].slice(0,3),18,10,17)}h(S,T,[y,0,_])}else if(d)h([M(16,156+D(5*v)*7,.18,31),M(111,132+X(v*3)*11,.09,39),M(144,b+17,0,30),M(125,b-34,-.04,6)],T,[y,0,_]);else if(_<.65){let C=m?-169:-63,S=38+l()*21;h([M(99,138,-.14,45),M(142,119,.03,S),M(175,b+60,.088,S*.94),M(m?172:166,b+22,-.036,S*.76),M(m?154:153,b+C+(m?0:19*D(p*4.9)),-.192,24),M(m?181:171,b+C-19,-.33,5)],T,[y,0,_])}}if(f){$(o,c,0,165,-128,101,92,96,!0);for(let p=0;p<7;p++){let v=p*Lt/7;h([[28*D(v),133,-96+35*X(v),30],[74*D(v),157,-121+72*X(v),37],[57*D(v+.5),224,-147+62*X(v+.5),33],[0,237,-139,15]],Ce(c,1+.28*(p%2)))}De(o,Mn,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||m){let p=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[v,_]of p.entries())h(_,Ce(v===1||v===5?u:c,v===6?.78:1.26));if(m||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Ce(c,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],c),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Ce(c,1.32))),m)for(let v of[-1,1])h([[v*148,57,47,26],[v*158,-12,91,31],[v*145,-95,109,23],[v*158,-152,73,14],[v*181,-164,67,3]],u)}}function mb(i,t,e,n,s,r){let o=s+.019*r,a=n.x+t*o,c=n.y;De(i,e,[[c-.025,.016*r,.058*r,a],[c+.014,.022*r,.078*r,a],[c+.056,.034*r,.069*r,a*.78],[-.012,.045*r,.052*r,0],[.018,.039*r,.039*r,0]],10);for(let l=0;l<4;l++){let h=(.056-.037*l)*r,u=(l===3?.016:.019)*r,d=[.47,0,-.57,-1.24,-1.88,-2.54,-3.05,-3.28+l*.09];Ze(i,e,d.map((f,m)=>{let g=m===7?.67:m===0?1.23:1;return[n.x+t*o*X(f),c+o*D(f),h-.004*m/7,u*g,u*g,m>5?.83:1]}),8)}Ze(i,Ce(e,1.025),[[.006*t,-.024,.026*r,.03*r,.034*r],[n.x*.72,c+o+.012,.046*r,.03*r,.031*r],[n.x-t*.56*o,c+o,.062*r,.026*r,.026*r],[n.x-t*(o+.016),c+.61*o,.058*r,.023*r,.023*r],[n.x-t*(o+.029),c+.005,.032*r,.021*r,.021*r],[n.x-t*(o+.027),c-.006,.021*r,.014*r,.015*r]],8)}function W1(i,t,e,n,s){let r=.83+.19*s.arm,o=new Map,a;function c(){a&&(a.visible=!1),a=null,t.visible=!0}function l(h,u,d){c();let f=Tt(-e*(u+.006),-.105*r-u*.33,0);if(!o.has(u)){let _=ii(i,"Grip",y=>mb(y,e,n,f,u,r));_.matrixAutoUpdate=!1,o.set(u,_)}a=o.get(u),a.visible=!0,t.visible=!1,i.rotation.set(0,0,0),i.updateWorldMatrix(!0,!1);let m=Tt().setFromMatrixPosition(i.matrixWorld),g=h.clone().normalize(),x=d?.clone()??Tt(1,0,0).transformDirection(i.matrixWorld);Math.abs(x.dot(g))>.98&&x.copy(Tt(0,1,0).transformDirection(i.matrixWorld));let p=Tt().crossVectors(g,x).normalize();x.crossVectors(p,g);let v=new ge().makeBasis(x,p,g).setPosition(m);return a.matrix.copy(i.matrixWorld).invert().multiply(v),a.matrixWorldNeedsUpdate=!0,f.applyMatrix4(v)}return{grip:l,relax:c,width:r}}var Os=.416,Tr=.412,zs=.098;function gb(i,t,e){De(i,e,[[-.092,.042,.061,-.003*t,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;Ze(i,e,[[.019*t,-.069,s,o*1.36,o,.89],[.021*t,-.11,s,o*1.12,o],[-.003*t,.024-r,s,o,o],[-.034*t,-r,s+.004,o*.88,o*.86,.82],[-.044*t,-r,s+.005,.008,.009,.61]],6)}Ze(i,e,[[-.015*t,-.032,.02,.025,.029],[-.029*t,-.057,.057,.028,.026],[-.061*t,-.093,.07,.022,.02],[-.076*t,-.112,.048,.016,.014]],7)}function xb(i,t,e,n,s){De(i,t,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-e*.038,.003,1],[.053,.062,.072,-e*.069,0,.82]],11,([r,o,a,c],l,h,u)=>[r,o+.016*D(l)*e+(u%3===1?.012:0),a,c*(u%4===1?.89:1)]),De(i,s?n:Ce(t,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,c],l,h,u)=>[r,o+.016*D(l)*e+(u%3===1?.012:0),a,c])}function X1(i,t,{fit:e,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,c=z(i,t*e.shoulder,.524,-.002);c.scale.y=.973+.066*e.arm,ii(c,"Upper arm",m=>{De(m,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*t,-.004],[-.277,.058,.065,-.007*t,.007],[-.198,.076,.082,.003*t,.014,1.06],[-.15,.083,.092,.006*t,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([g,x,p,v],_,y)=>[g,x+(y>1&&y<5?.025*D(_+y*.9):0),p,v*(1+.07*D(_*3+y*.8))]),xb(m,o,t,a,s.top==="bordered")}).scale.set(e.arm,1,e.arm);let h=z(c,0,-.318,0);ii(h,"Forearm",m=>{if($(m,r,0,0,0,.058,.047,.058,!0),De(m,r,[[-.298,.039,.041],[-.263,.042,.042,.004*t,.002],[-.221,.047,.051,.015*t,.003],[-.119,.065,.074,.022*t,.006],[-.076,.076,.078,.017*t,.005,1.06],[-.041,.069,.071,.01*t,.004],[-.014,.061,.06,.005*t,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){De(m,Fn,[[-.275,.05,.053],[-.162,.066,.07,.014*t,.008]],12);for(let g of[0,1,2])$(m,Mn,.071*t-g*.008*t,-.18-g*.038,.012,.008)}}).scale.set(e.arm,1,e.arm);let d=z(h,0,-.279,.002),f=ii(d,"Hand",m=>gb(m,t,r));return f.scale.set(e.arm*1.22,1.35*Math.pow(e.arm,.22),e.arm*1.18),{joint:c,fore:h,wrist:d,a:t,...W1(d,f,t,r,e)}}function yb(i,t,e){let n=t?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let o=t?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=t?0:e*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),c=t?(r+.39)*-.065:-.012*o;De(i,Fn,[[r-.012,s,s*1.06,a,c,.62],[r-.008,s+.002,s*1.07,a,c,.93],[r+.012,s+.003,s*1.09,a,c,1.06],[r+.015,s+.002,s*1.07,a,c,.71]],12)}if(!t){Ze(i,qi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[e*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,c=(a-.5)*2.7*s,l=.061+a*(t?.033:.03)+.003*s;r.push([D(c)*l,-.375+a*.161,X(c)*l-.009*a,.012,.008])}Ze(i,t?qi:Fn,r,6)}}function _b(i,t,e,n){let s=z(i);if(De(s,qi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),De(s,n?Fn:t,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)$(s,Fn,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;$(s,t,e*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;Ze(s,n?qi:Fn,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Ze(s,Fn,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),$(s,Mn,0,.002,.113,.008,.008,.009)}function q1(i,t,{fit:e,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=z(i,t*e.hips*.53,0,0);ii(a,"Thigh",f=>{De(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-t*.011,.012],[-.337,.074,.081,-t*.006,.008,1.079],[-.264,.095,.105,.013*t,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(e.leg,1,e.leg);let l=z(a,0,-Os,0);ii(l,"Calf",f=>{De(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*t],[-.206,.068,.074,.017*t,-.012],[-.148,.078,.089,.02*t,-.021],[-.096,.072,.077,.015*t,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([m,g,x,p],v,_)=>[m,g+(_>2&&_<7?.014*D(v*2+_*.59):0),x,p*(1+.067*X(v*3+_*.4))]),De(f,r,[[-.055,.025,.019,-t*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&De(f,Fn,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&yb(f,o,t)}).scale.set(e.leg,1,e.leg);let u=z(l,0,-Tr,0);return ii(u,"Footwear",f=>_b(f,r,t,o)).scale.set(e.leg*.83+.115,1,Math.sqrt(e.leg)),{hip:a,knee:l,foot:u,a:t}}var Of=new Map;function zf(i,t,e){let n=[i,t,e].join("/");if(Of.has(n))return Of.get(n);let s=64,r=384,o=Ie(842),a=[i,t].map(u=>new Vt(u).getRGB({},je)),c=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,m=(u-309)/48,g=Math.abs(f-.5)+Math.abs(m-.5),x=0;m>=0&&m<1?e==="diamonds"?x=g<.38?1:0:e==="borderedDiamonds"?x=m<.14||m>.86||g<.36?1:0:x=m>.82||f<.13||f<.77&&m<.18||f>.64&&f<.77&&m<.64||f>.28&&f<.7&&m>.45&&m<.64||f>.28&&f<.41&&m>.29&&m<.61?1:0:e==="band"&&(m<-.22&&m>-.43||m>1.17&&m<1.26)&&(x=1);let{r:p,g:v,b:_}=a[x],y=e==="borderedDiamonds"?255:255-o()*34-(u+d)%2*14;c.set([p*y,v*y,_*y,255],4*(u*s+d))}let l=new Ki(c,s,r);l.colorSpace=je,l.wrapS=Qi,l.generateMipmaps=!0,l.magFilter=wn,l.minFilter=Ti,l.needsUpdate=!0;let h=new ei({map:l,vertexColors:!0,roughness:.98,flatShading:e==="key"||e==="band",side:Se});return Of.set(n,h),h}function Z1(i,t,e,n,s,r,o){let a=[],c=[],l=[],h=[];n.forEach((g,x)=>{for(let p=0;p<=e;p++){let[v,_,y,b]=o(p/e,g);if(a.push(v,_,y),c.push(b,b,b),l.push(p/e*r,g),x&&p){let M=x*(e+1)+p;h.push(M-e-2,M-1,M,M-e-2,M,M-e-1)}}});let u=new ve;u.setIndex(h);let d=new ne(a,3);d.setUsage(Al),u.setAttribute("position",d),u.setAttribute("color",new ne(c,3)),u.setAttribute("uv",new ne(l,2));let f=vn(i,u,s);f.name=t;let m=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:m,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var Uu=i=>i*i*(3-2*i),Y1=i=>Math.sign(i)*Math.abs(i)**.79;function j1(i,{fit:t,colors:e,clothing:n}){let{hips:s,depth:r,waist:o,leg:a}=t,c=n.top==="bordered",l=c?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=e,f=c?"band":"key",m=[];function g(v){let _=v?zf("#834326","#c08148","diamonds"):zf(u,d,f),y=Z1(i,v?"Apron":"Tunic hem",v?13:38,h,_,v?6:22,(b,M)=>{let T=v?(b-.5)*1.71:b*Lt,C=.052*D(9*T+2.31*M)+.028*X(6*T-M)+.024*D(15*T-M*3),S=1+C*(.62+.38*M),w=Uu(mo((M-.09)*1.83)),A=o*1.035+(s*.53+a*.111+.016-o*1.035)*w+.013*M,R=r*(.946+.352*M),N=S*(v?1.086:1);return[Y1(D(T))*A*N,.08-(l+.08)*M+.009*D(3*T+1)*M,Y1(X(T))*R*N,.53+.48*M+C*3.71]});m.push(y)}g(!1),n.top==="apron"&&g(!0);let x=NaN,p=NaN;return(v,_)=>{if(!(Math.abs(v-x)+Math.abs(_-p)<25e-5)){x=v,p=_;for(let y of m){let{rest:b,pos:M}=y;for(let T=0;T<b.length;T+=3){let C=b[T],S=b[T+1],w=b[T+2],A=w<0?-1:1,R=Math.max(0,A*v),N=Math.max(0,A*_),F=Math.max(R*Uu(mo(.84-C/(s*1.27))),N*Uu(mo(.84+C/(s*1.27)))),U=mo((.056-S)/(.056+l)),k=D(F),Z=mo(Math.abs(w)/r),O=k*U;M.array[T]=C*(1+.05*O),M.array[T+1]=S+O*Z*(.63*Math.abs(w)+.343*l*k),M.array[T+2]=w+A*(O*(.079+l*.73)+.089*Math.max(0,a-1)*k*Uu(mo((.069-S)/.057)))*Math.min(1,Math.abs(w)/(.54*r))}y.refresh()}}}}function J1(i,{fit:t,colors:e}){let{shoulder:n,depth:s}=t,r=Array.from({length:16},(c,l)=>l/15),o=zf(e.scarf,e.cloth,"borderedDiamonds"),a=Z1(i,"Mantle",36,r,o,16,(c,l)=>{let h=c*2-1,u=X(h*14+.48*D(l*3+h))+.34*D(24*h+l),d=1-Math.exp(-l*19),f=n*(.66+.18*d+.17*l)+.092*l;return[h*f,.639-l*(.834-.072*h*h)+.009*u*l,-s*(1.056+.234*d-.179*h*h)-.052*l-.019*u*d,.8+.16*u+.086*l]});return(c,l,h,u)=>{let{pos:d,rest:f}=a;for(let m=0;m<r.length;m++){let g=r[m],x=g*g,p=.085+.23*l+.21*h+.048*D(2.6*c-4*g)+.061*l*X(u*2-4*g);for(let v=0;v<=36;v++){let _=(m*37+v)*3,y=D(c*3+v*.34-g*4);d.array[_]=f[_]+x*(.031*D(c*1.77-g*4)+l*.056*D(u-3*g)),d.array[_+1]=f[_+1]+x*(p*p*.56+.012*y),d.array[_+2]=f[_+2]-x*(p+.039*y)}}a.refresh()}}function vb(i,{fit:t}){let{waist:e,depth:n}=t;De(i,qi,[[.066,e*1.108,n*1.031,0,0,.7],[.078,e*1.124,n*1.05],[.125,e*1.114,n*1.041],[.134,e*1.095,n*1.041,0,0,1.3]],18);let s=z(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])H(s,Mn,0,r*.029,0,.092,.011,.012),H(s,Mn,r*.042,0,0,.012,.059,.012),H(s,r>0?Fs:Fn,r*.071,0,-.009,.01,.062,.019);H(s,Fs,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;$(i,Mn,D(o)*e*1.124,.106,X(o)*n*1.055,.0058)}}function bb(i,{fit:t,look:e}){let{waist:n,shoulder:s,depth:r}=t,o=n+.054,a=r*.741;for(let l of[-1,1]){let h=e.form&&l>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...l>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];Bs(i,Fn,u.map(([d,f,m],g)=>[-1,-.84,.84,1].map((x,p)=>[d+x*(g>5?.009:.021)*t.arm**.32,f+x*(g>5?.021:.014)*t.arm**.32,(m+(p===1||p===2?.017:.014)-(l<0?.019:0))*l,[.41,.94,.76,.35][p]])))}let c=z(i,o,-.007,a,1.196);c.rotation.z=.19,c.scale.set(.744*t.arm**.37,1.072,.75*t.arm**.44);for(let l=-4;l<=4;l++)H(c,Ce(Fn,1.71),l*.021,.011,.077-.017*Math.abs(l/4)**1.7,.009,.003,.004);for(let l of[-.024,.024])H(c,Mn,l,.119,.034,.005,.055,.008);for(let l of[.092,.147])H(c,Fs,0,l,.034,.051,.006,.008);H(c,Fn,0,.12,.027,.043,.062,.014),c.rotation.x=-.066,De(c,qi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),De(c,Fn,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),H(c,qi,0,-.019,.076,.041,.11,.014),H(c,Mn,0,-.026,.084,.038,.031,.009),H(c,Fs,0,-.023,.088,.025,.014,.006);for(let l of[-1,1])$(c,Mn,l*.089,.017,.058,.006)}function Mb(i,{colors:t,fit:e,look:n,clothing:s}){let{cloth:r,skin:o}=t,{arm:a,waist:c,shoulder:l,depth:h,neck:u}=e;if(De(i,r,[[.081,c*.98,h*.964,0,0,.64],[.125,c*1.072,h*1.032,0,0,.66],[.158,c*1.18,h*1.11,0,0,1.045],[.198,c*1.092,h*1.074],[.248,c*1.039,h*1.035],[.341,l*.918,h*1.099,0,.01],[.424,l,h*1.126,0,n.form?.028:.008],[.512,l*1.036,h],[.572,l*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*e.head,.09*e.head,0,-.006,.8]],18,([d,f,m,g],x,p,v)=>{let _=[0,0,1,.882,.81,.54,.36,.23,.3,0][p],y=D(7*x+p*1.12)*.084+D(5*x-p*.42)*.066;return[d*(1+_*y),f+_*(D(x*3+p)*.026+X(x*5)*.016),m*(1+_*y),g*(1+_*y*2.82)*(p===7?.7:p===6?.86:1)]}),De(i,o,[[.537,.102,.098,0,0,.71],[.608,.106*e.head,.092*e.head,0,-.006,.86],[.65+u,.085*e.head,.085*e.head,-.014,.013,.56],[.705+u,.08*e.head,.085*e.head,-.014,.014,.51]],12,([d,f,m,g],x,p)=>[d,f,m,g*(.91+.14*X(4*x+p*.65))]),s.top==="apron"){let d=[[.086,c*.854,h*1.047],[.154,c*.921,h*1.117],[.251,c*.866,h*1.183],[.435,l*.55,h*1.157],[.473,l*.49,h*1.136]];Bs(i,Fn,d.map(([f,m,g])=>[-1,-.54,0,.54,1].map(x=>[x*m,f,g*(1-.285*x*x)+(f<.2?.006:n.form?.042:.014)])));for(let f of[-1,1])Ze(i,qi,[[f*l*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[f*l*.52,.515,h*.935,.021,.008],[f*l*.55,.573,h*.71,.021,.008],[f*l*.56,.604,0,.021,.009],[f*l*.55,.573,-h*.75,.021,.009],[f*l*.52,.51,-h*.93,.021,.009],[f*l*.503,.404,-h*1.026,.021,.009],[f*c*.651,.251,-h*.91,.021,.009],[f*c*.722,.108,-h*.847,.021,.009]]),$(i,Mn,f*l*.375,.447,h*.977+(n.form?.048:.029),.009)}}function Sb(i,{fit:t,colors:e,clothing:n}){let{shoulder:s,depth:r}=t,{scarf:o}=e;De(i,Ce(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*t.head,.094*t.head,0,-.002,.81]],20,([u,d,f,m],g,x)=>[u,d-.021*X(g)+.009*D(3*g+x*.5),f,m]);let a=n.neck==="sash"?.62:1,c=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,m],g)=>Array.from({length:24},(x,p)=>{let v=p*Lt/24,_=D(v),y=X(v),b=Math.max(0,y),M=Math.max(0,-y),T=D(5*v+g*.31)*.029+.032*X(3*v+g*.5),C=u*(1+T),w=.642+.041*_**6+.046*M+.014*D(3*v+.25)+.009*X(6*v)+f*_*b*1.43-d*a*(.376+.82*b**3),A=u?s*C*1.067:t.head*.078,R=u?r*C*(1.364+.063*b):t.head*.079;return[_*A,w,y*R,m*(.938+T*2)]}));if(po(i,o,[...c,c[0]],{cap:!1}),n.neck==="shawl")for(let u of[-1,1])Bs(i,Ce(o,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,m)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*X(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][m]])));let l=z(i,s*.754,.563,r*1.082+.037,.747);$(i,Ce(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=Qt(s/.29,.78,1.17);l.scale.set(h,h,h*.72),l.rotation.x=-.245,$(l,qi,0,0,0,.054,.057,.024,!0),$(l,Mn,0,0,.008,.049,.052,.025,!0),$(l,Fs,-.004,.004,.018,.039,.041,.022,!0),$(l,Mn,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)$(l,Fs,.024*D(u*Lt/10),.024*X(u*Lt/10),.037,.003)}function $1(i,t){let{clothing:e,colors:n,fit:s}=t;if(ii(i,e.top,o=>{Mb(o,t),vb(o,t),e.bag&&bb(o,t),e.neck&&Sb(o,t)}),e.neck==="mantle")return J1(i,t);if(!e.neck)return()=>{};let r=z(i,s.shoulder*.55,.617,-s.depth*.99);return ii(r,"Scarf ends",o=>{for(let a of[1,-1]){let c=[0,.22,.63,.87,1].map(l=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*l)*h-.057*l+a*.017*l,-l*(a===1?.224:.183)-.022*h*l,-.008-.082*l+.019*X(h*6+l)+a*.012,u%2?.81:1]));Bs(o,Ce(n.scarf,a>0?.71:1.04),c)}}),(o,a,c,l,h)=>{r.rotation.x=.068+.159*a+.241*c+.044*D(o*3.2+l)*(.45+.55*a),r.rotation.z=.044*h*a}}var Nu=1.483,Fu=2.686,Q1=10,un=(i,t,e)=>i+(t-i)*e,Bu=i=>i*i*(3-2*i),Ql=i=>Qt(i,0,1),Ou=(i,t,e)=>Bu(Ql((i-t)/(e-t)));function wb(i,t,e){let n=un(.586*Nu,.305*Fu,t),s=n/e,r=un(.341,.309,t),o=un(.75,.637,t),a=un(-.199,-.079,t),c=.551/e-.096*t*(1-t),l=8*t,h,u,d;if(i<s){let f=i/s,m=Ql((i-c)/(s-c));h=a*(1-Ou(f,0,.182))+o*Bu(m)-l*(s-c)*m*m*(1-m);let g=h>0?.218:-.084;d=zs*X(h)+g*D(h),u=r-i*e+g*(1-X(h))+zs*D(h)}else{let f=(i-s)/(1-s),m=r-n+.218*(1-X(o))+zs*D(o),g=r-.084*(1-X(a))+zs*D(a),x=e*(1-s);u=un(m,g,Bu(f))-x*f*(f-1)*(2*f-1);let p=(f*(1-f))**2,v=4.15*(2*f-1)+.38,_=23*f**14;u-=t*p*(v+_);let y=zs*X(o)+.218*D(o),b=zs*X(a)-.084*D(a);d=un(y,b,Bu(f))+un(.041,.237,t)*D(dt*f)**2*(1.33-.97*f)+t*.078*D(dt*Ql((f-.625)/.375))**2,h=o+un(.044,.59,t)*D(dt*Ql(f*1.81))**2,h=un(h,a,Ou(f,.21,.884));let M=l*(1-s)*f*(1-f)**8;h+=M,d+=M*(.218*X(o)-zs*D(o)),u+=M*y}return{z:u,y:d,roll:h}}function Tb(i,t){let e=Qt(Math.hypot(i,t),.08,Os+Tr-1e-5),n=Math.acos(Qt((e*e+Os*Os-Tr*Tr)/(2*e*Os),-1,1)),s=Math.acos(Qt((e*e-Os*Os-Tr*Tr)/(2*Os*Tr),-1,1)),r=-Math.atan2(t,i)-n;return{hip:r,knee:s,ankle:-r-s}}function K1({pelvis:i,torso:t,head:e,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:c},l){let h=n.scale.y,{phase:u=.18,blend:d=0,run:f=0,raise:m=0}=l;return function(x,p,v=0,_=!1,y=!1){let b=(x+.28*D(x*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*Ou(b,1.72,1.8)*(1-Ou(b,1.81,1.939)));let{look:M=0,turn:T=0,manner:C=0}=l,S=p>0?v/p:0,w=1-Math.exp(-p*(S>.01?14:11));d+=(Ql(S/.84)-d)*w;let A=un(Nu,Fu,f);f+=(Number(_)-f)*(1-Math.exp(-Q1*p)),m+=(Number(y)-m)*(1-Math.exp(-p*8));let R=un(Nu,Fu,f),N=_?Fu:Nu,F=(v+S*Math.log(R/A)/Q1)/N,U=Math.abs(T)*(1-d);u=(u+F/c.height+U*p*1.24)%1;let k=d,Z=f*k,O=1-k,tt=u*Lt,rt=D(x*2.2),ut=D(tt-.162),yt=X(tt-.21),Pt=un(.078,.113,f)*yt*k,Y=un(.029,.014,f)*ut*k+O*(.011+.004*D(x*1.17)),Q=un(.918+.0028*rt,un(.875-.025*X(2*tt-.37),.855-.027*X(2*tt-1.41),f),k);for(let B of o){let{a:W}=B,pt=(u+(W===1?.5:0))%1,vt=wb(pt,f,R),ht=un(.032*W,vt.z,k)+D(Pt)*B.hip.position.x,Ot=un(zs,vt.y,k)+.081*U*Math.max(0,W*ut),lt=-Y+W*(O*(.045+c.arm*.058)-k*.014),L=Q-Ot,bt=Tb(Math.hypot(L,lt),ht),{hip:gt,knee:mt,foot:Rt}=B;gt.rotation.order="ZXY",gt.rotation.set(bt.hip,0,Math.atan2(lt,L)),mt.rotation.x=bt.knee,Rt.rotation.set(bt.ankle+vt.roll*k,W*(.069+.355*O)-Pt,-gt.rotation.z)}if(i.position.set(Y,Q,0),i.rotation.y=Pt,t.rotation.set(.015+.061*k+.146*Z+.008*rt*O,-Pt*2.06-.041*O+.017*D(x*1.04),-.022*ut*k-.012*O),e.rotation.set(-.036-.131*O-.061*k-.109*Z+.016*X(x*1.94)*O,Pt*.945+.076*O*D(x*.8)-.094*O,.201*O+.017*ut*k),l.manner!==void 0){let B=D(x*1.27+C*3)*O;t.rotation.x+=.026*C*k,t.rotation.y+=.25*M-.032*ut*k,t.rotation.z-=.103*T*k+.027*B,e.rotation.y+=.77*M+.117*D(x*1.35+C)*k+.13*B,e.rotation.x+=.029*D(2*tt+.7)*k+.047*B,e.rotation.z+=.049*T-.12*O+.025*C}s(x,k,Z,tt,ut);for(let{a:B,joint:W,fore:pt,wrist:vt}of r){let ht=B*X(tt-.3),Ot=.38*k+.264*Z,lt=c.arm>1.3?.39:c.arm<.75?.263:.307;W.rotation.set(.162+.023*k+.316*Z-ht*Ot,B*(-.092-.13*Z),B*(lt+.02*O*rt-.026*ht*k)),pt.rotation.set(-.324-.206*k-.801*Z-.149*ht*k+.026*rt*O,0,-B*(.04+.116*O)),vt.rotation.set(.037+.055*k*ht,B*.318,-B*(.057+.018*rt)),l.manner!==void 0&&(W.rotation.x-=k*(.048*C*ht+.046*B*D(tt-.43)),W.rotation.z+=B*(.043*ut*k+.036*C),pt.rotation.x+=k*(.105*C+.114*B*D(tt-.67)),vt.rotation.z+=.12*ut*k),B===-1&&m>.001&&(W.rotation.z=un(W.rotation.z,-1.1,m),W.rotation.x=un(W.rotation.x,-.42,m),pt.rotation.z=un(pt.rotation.z,-1.42+.21*D(x*9),m))}Object.assign(l,{phase:u,blend:d,run:f,raise:m}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Vs(i,t={},{ground:e=!0,motion:n={}}={}){let s=a1(t),{fit:r}=s,o=z(i),a=z(o),c=z(a),l=z(c);a.scale.setScalar(r.height),l.scale.y=r.torso;let h=z(l,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=z(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001,ii(h,"Portrait",p=>{H1(p,s,u),G1(p,s)}),Bt(u);let d=$1(l,s),f=j1(c,s),m=[-1,1].map(p=>X1(l,p,s)),g=[-1,1].map(p=>q1(c,p,s));e&&ss(o,0,.018,0,1.032,.559);let x=K1({pelvis:c,torso:l,head:h,eyes:u,arms:m,legs:g,drape:f,tail:d,fit:r},n);return x(0,0),{root:o,motion:n,rig:{arms:m,torso:l,head:h,pelvis:c,fit:r},animate(...p){for(let v of m)v.relax();x(...p)},angle(p){V1({arms:m,torso:l,head:h},p)},grip(p,v,_){return m[p==="left"?1:0].grip(v,_)},carryTorch(p,v=Tt(0,1,0)){let{joint:_,fore:y}=m[1];return _.rotation.set(-.37+.025*Math.sin(p*3.12),-.23,.44),y.rotation.set(-1.72+.032*Math.cos(p*2.71),.07,.05),m[1].grip(v,.043)},reachForward(p){for(let{a:v,joint:_,fore:y,wrist:b}of m)_.rotation.x=-.5*p,_.rotation.z=v*(.12-.36*p),y.rotation.x=-.32-.87*p,b.rotation.z=v*1.3*p},coverEars(p){for(let{a:v,joint:_,fore:y,wrist:b}of m){let M=Tt(0,-1,0),T=_.quaternion.clone(),C=T.clone().setFromUnitVectors(M,Tt(.165*v,-.022,.27).normalize()),S=T.clone().setFromUnitVectors(M,Tt(-.174*v,.174,-.173).normalize()),w=T.clone().setFromUnitVectors(M,Tt(-.29*v,.87,-.36).normalize());_.quaternion.slerp(C,p),y.quaternion.slerp(C.invert().multiply(S),p),b.quaternion.slerp(S.invert().multiply(w),p)}},height:r.height*(.92+l.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:l,pelvis:c,rightHand:m[0].wrist,leftHand:m[1].wrist,rightFoot:g[0].foot,leftFoot:g[1].foot}}}function tg(){let i=new Ms,t=new ws(-1,1,1,-1,.1,25),e=document.createElement("canvas");e.width=e.height=768;let n=e.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new Tn(e),i.background.colorSpace=je;let r=new Bi("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new Bi("#ffd39e",2.41);o.position.set(-3,4,-4),i.add(r,o,new Ss("#f8f5ff","#f1b891",1.61));let a=new me(new ln(16,16),new gl({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let c=1,l=new me(new Fi(.439,.467,64),new Te({color:11032366,side:Se}));l.rotation.x=-Math.PI/2,l.scale.y=1.36,i.add(l);let h=1.29;function u(f){let m=t.left+f/innerWidth*(t.right-t.left),g=1+Math.round(m/h);if(g>=0&&g<=2)return g}function d(f,m,g,x,p){l.visible=p!==void 0,l.visible&&l.position.set((p-1)*h,.009,0);let v=innerWidth,_=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),b=y.width>v*.74?v:y.left,M=document.getElementById("preview").getBoundingClientRect().top;c+=(1-Math.exp(-18*x))*(g-c);let T=Math.min(M/(m+.263),b/(l.visible?4.05:1.84))/c,C=Qt(1-c,0,.74)*m*.522,S=m*.5+C;t.left=-.5*b/T,t.right=t.left+v/T,t.top=M*.5/T,t.bottom=t.top-_/T,t.position.set(0,S+.478,6),t.lookAt(Tt(0,S,0)),t.updateProjectionMatrix(),f.render(i,t)}return{scene:i,render:d,spacing:h,pickBuild:u}}function Ab(i){let t=z(i);$(t,"#efefdb",0,0,0,.09,.085,.256),$(t,"#fff7da",0,.072,.18,.068),ct(t,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),Zt(t,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),Bt(t);let e=[-1,1].map(n=>{let s=z(t);return Zt(s,"#e9e4ce",[[0,0,.141],[n*.35,.095,.06],[0,0,-.107],[n*.35,.095,.06],[n*.32,.057,-.123],[0,0,-.107]]),Zt(s,"#37464a",[[n*.35,.095,.06],[n*.65,.036,-.237],[n*.32,.057,-.123]]),Bt(s),s});return(n,s,r,o,a,c)=>{t.position.set(s,r,o),t.rotation.set(0,a,c,"YXZ");let l=.54*D(n*8.83)*Math.max(0,D(n*1.48))**2;e[0].rotation.z=-l,e[1].rotation.z=l}}function Eb(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"#fff"),s.addColorStop(1,"#fff0"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new ve,o=[[41,3,-11.92],[44.12,1.38,-5.76],[95,Fe(95,35.81)+.46,35.81],[3,Fe(3,-50)+10.22,-50]],a=new Je(new Float32Array(o.length*12*3),3);r.setAttribute("position",a);let c=new Je(new Float32Array(a.count),1);r.setAttribute("density",c);let l=new qr({color:"#e5dfd1",map:new Tn(e),transparent:!0,size:1.69,depthWrite:!1});l.onBeforeCompile=u=>{u.vertexShader=`attribute float density; varying float fade;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),u.fragmentShader=`varying float fade;
`+u.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let h=new ar(r,l);return h.frustumCulled=!1,i.add(h),u=>{l.opacity=1-t.value*.73;for(let[d,[f,m,g]]of o.entries())for(let x=0;x<12;x++){let p=(x/12+u*.257)%1;a.setXYZ(d*12+x,f+p*p*2.89+.22*D(x+u*2)*p,m+p*3.19,g+.54*p+.19*X(x+u*1.43)*p),c.setX(d*12+x,.29*D(p*3.14)*(1-p))}a.needsUpdate=c.needsUpdate=!0}}function eg(i,t){let e=Eb(i,t),n=Array.from({length:9},()=>Ab(i)),s=Ie(445),r=new ve,o=[];for(let h=0;h<210;h++)o.push(s()*25,s()*4,s()*25);r.setAttribute("position",new ne(o,3));let a=new ar(r,new qr({color:"#ffeb97",onBeforeCompile(h){h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));`)},size:.038,transparent:!0,opacity:.68,depthWrite:!1}));i.add(a);let c=new _n({uniforms:{night:t},side:An,depthWrite:!1,vertexShader:`varying vec3 direction;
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
     }`}),l=vn(i,new Zr(66,32,16),c);return l.castShadow=l.receiveShadow=!1,l.renderOrder=100,l.frustumCulled=!1,(h,u)=>{Pl.value=h,l.position.copy(u),e(h),a.material.opacity=.68+.28*t.value,a.material.size=.052+.036*t.value;let d=r.attributes.position;for(let f=0;f<d.count;f++){let m=f*3,g=(_,y)=>_-25*Math.round((_-y)/25),x=g(o[m]+.64*h+.27*D(h+f),u.x),p=g(o[m+2]+.17*h+.23*X(f*.48+h),u.z),v=Fe(x,p)+o[m+1]+D(f+h)*.24;d.setXYZ(f,x,x>46||Math.abs(p)>22?v:-4,p)}d.needsUpdate=!0,a.frustumCulled=!1;for(let f=0;f<n.length;f++){let m=h*(.22+.014*f)+f*1.8,g=-6+X(m)*(9+f%3),x=(f<4?0:f<7?-39:39)+D(m)*13;n[f](h+4*f,g,4.51+t.value*18+.61*(f%4)+1.26*X(m*2),x,Math.atan2(-D(m)*(9+f%3),X(m)*13),.24+.09*D(m*3))}}}var Kl={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}},os=([i,t],[e,n])=>Math.hypot(e-i,n-t),Ra=([i,t],[e,n],s)=>[i+s*(e-i),t+s*(n-t)];function ng(i,t){let e=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],o=t[s],a=t[s+1],c=os(r,o),l=os(o,a),h=Math.min(.78,.41*c,.41*l);if(h<.05){e.push(o);continue}let u=Ra(o,r,h/c),d=Ra(o,a,h/l),f=[u];for(let m=1;m<=6;m++){let g=m/6;f.push(Ra(Ra(u,o,g),Ra(o,d,g),g))}f.every((m,g)=>i.clear(g?f[g-1]:e.at(-1),m))&&i.clear(d,a)?e.push(...f):e.push(o)}e.push(t.at(-1));let n=[0];for(let s=1;s<e.length;s++)n.push(n[s-1]+os(e[s-1],e[s]));return{length:n.at(-1),at(s){for(let r=1;r<e.length;r++)if(n[r]>s)return Ra(e[r-1],e[r],(s-n[r-1])/(n[r]-n[r-1]));return e.at(-1)}}}function Cb(i,t,e,n){let s=os(t,e);if(s<.86||s>2.32||os(n,e)<1.3)return;let r=(e[0]-t[0])/s,o=(e[1]-t[1])/s,c=(n[0]-t[0])*o-(n[1]-t[1])*r<0?-1:1;for(let l of[c,-c]){let h=g=>[e[0]+r*g+l*o*1.04,e[1]+o*g-l*r*1.04],u=h(-.54),d=h(.62);if(!i.clear(t,u)||!i.clear(u,d)||!i.clear(d,n))continue;let f=ng(i,[t.slice(),u,d,n]),m=!0;for(let g=0;g<=f.length;g+=.071)if(os(f.at(g),e)<.88){m=!1;break}if(m)return f}}function ig(i,{stops:t,speed:e}){let n=t.map(([l,h],u)=>{let[d,f]=t[(u+1)%t.length];return ng(i,[[l,h],...i.route([l,h],[d,f])])}),s=0,r=0,o=t[0][2],a=0,c=null;return(l,h,u,d)=>{let f=l.point,m=l.root.rotation.y;if(d)return a=0,[0,m];let g=c??n[s],x=[u.x,u.z],p=os(x,f);!c&&o<=0&&p<2.32&&os(x,g.at(r+p))<.82&&(c=Cb(i,f,x,g.at(g.length)),c&&(g=c,r=0));let _=(C=>{let[S,w]=g.at(r+C);return Math.atan2(S-f[0],w-f[1])})(.42);if(o>0)return o-=h,[0,o<.235?_:t[s][3]];let y=g.length-r,b=Un(m,_);a=Math.min(e,a+h*2.83,Math.sqrt(4.2*y));let M=Math.min(y,a*h*Math.max(0,Math.cos(b))),T=g.at(r+M);return os(x,T)<.805&&os(x,T)<p?(a=0,[0,Math.atan2(u.x-f[0],u.z-f[1])]):(r+=M,f[0]=T[0],f[1]=T[1],y-M<1e-6&&(c=null,r=a=0,s=(s+1)%t.length,o=t[s][2]),[M,_])}}var sg="#32303a",zu="#9e422d",go="#f0d19b";function rg(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s);let r=new Tn(n);return r.colorSpace=je,r.anisotropy=4,new ei({map:r,transparent:!0,roughness:1,depthWrite:!1})}function Rb(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,1),i.fillStyle=sg,i.strokeStyle=sg,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=go,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function og(i,t,e,n,s){let r=rg(1024,256,o=>{o.fillStyle=zu,o.fillRect(0,208,1024,46),o.fillStyle=go;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)Rb(o,64+a*146,123,a<4?1:-1)});vn(i,new ln(s,s/4),r,t,e,n).castShadow=!1}function ag(i,t,e){let n=rg(768,768,r=>{r.translate(384,384);let o=(c,l)=>{r.fillStyle=l,r.beginPath(),r.arc(0,0,c,0,Lt),r.fill()};o(382,zu),o(373,go),o(364,zu),o(293,go),o(281,zu),o(274,go),r.fillStyle=go;for(let c=0;c<28;c++)r.rotate(Lt/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let c=0;c<2;c++)r.rotate(dt),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=go,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=Ie(53);for(let c=0;c<768;c+=8)for(let l=0;l<768;l+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(c,l,8,8),r.fillStyle="#9e83665c",r.fillRect(c,l,1,8),r.fillRect(c,l,8,1)}),s=vn(i,new Yr(1.88,72),n,t,.011,e);return s.rotation.x=-dt/2,s.castShadow=!1,s}function tc(i){let t=Ie(),e=new Uint8Array(256*256);for(let s=0;s<e.length;s++)e[s]=t()*255;let n=new Ki(e,256,256,oa);n.magFilter=wn,n.minFilter=V0,n.generateMipmaps=!0,n.wrapS=n.wrapT=Qi,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.uniforms.weather=Pl,s.vertexShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet;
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
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}var lg=Ul.flatMap((i,t)=>i.slice(1).map(([e,n],s)=>{let[r,o]=i[s],a=e-r,c=n-o;return{x:r,z:o,a,b:c,len:a*a+c*c,r:t<4?1.47:1}}));function _o(i,t){let e=20;for(let n of lg){let s=i-n.x,r=t-n.z;if(Math.abs(s)>Math.abs(n.a)+e+2||Math.abs(r)>Math.abs(n.b)+e+2)continue;let o=Qt((s*n.a+r*n.b)/n.len,0,1);e=Math.min(e,Math.hypot(s-o*n.a,r-o*n.b)-n.r)}return e}var ec=(i,t,e)=>Object.values(wf).some(([n,s,r])=>Math.hypot(n-i,s-t)<r+e),xo=-10,yo=-80,Ia=136,Pa=160;function Ib(i){let t=document.createElement("canvas"),e=16;t.width=Ia*e,t.height=Pa*e;let n=t.getContext("2d",{willReadFrequently:!0}),s=Ie(3929);n.scale(e,e),n.translate(-xo,-yo);function r(c,l,h,u){let d=n.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),n.fillStyle=d,n.fillRect(c-h,l-h,2*h,2*h)}n.fillStyle="#afaa5d",n.fillRect(xo,yo,Ia,Pa);for(let c=0;c<5200;c++){let l=xo+Ia*s(),h=yo+Pa*s(),u=s()+.16*X(l*.31)+.19*D(h*.24+l*.32),d=l<3?"#d6b175":l>87&&h>-17&&h<25?"#b9a07b":h<-36&&l>25&&l<71?"#76844c":Math.abs(l-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(l,h,.7+4*s(),d)}for(let[c,l,h]of Object.values(wf))r(c,l,h+1.3,"#c5a265");for(let[c,l,h,u]of Nl){n.fillStyle="#bc8f48",n.fillRect(c-h/2,l-u/2,h,u),n.fillStyle="#977039";for(let d=0;d<h;d+=.32)n.fillRect(c-h/2+d,l-u/2,.064,u)}for(let[c,l,h]of xa)n.fillStyle="#a57b44",n.fillRect(c-.48,l-h/2,.96,h),n.fillStyle="#98713d",n.fillRect(c-.22,l-h/2,.44,h);n.lineCap=n.lineJoin="round";for(let[c,l]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of Ul.entries()){n.strokeStyle=l,n.lineWidth=(h<4?2.94:2)+c,n.beginPath(),n.moveTo(...u);for(let f of d)n.lineTo(...f);n.stroke()}for(let{x:c,z:l,a:h,b:u,r:d,len:f}of lg){n.save(),n.translate(c,l),n.rotate(Math.atan2(u,h));for(let m=0;m<Math.sqrt(f)*29;m++){let g=s()*Math.sqrt(f),x=(s()-.5)*2*d;n.fillStyle=m%3?"#8a5e363b":"#f8dfb78d",n.fillRect(g,x,.046+s()**3*.283,.045+s()*.05)}n.restore()}for(let c=0;c<52500;c++){let l=xo+Ia*s(),h=yo+Pa*s();n.fillStyle=c%3?"#77522c27":"#ffedb74a",n.beginPath(),n.ellipse(l,h,.042+.137*s(),.03+.07*s(),s()*Lt,0,Lt),n.fill()}for(let[c,l,h,u]of i){n.save(),n.translate(c,l),n.scale(h,u);let d=n.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),n.fillStyle=d,n.fillRect(-1.56,-1.56,3.12,3.12),n.restore()}let o=new Tn(t);o.colorSpace=je,o.anisotropy=4;let a=new ei({map:o,roughness:1});return tc(a),a}function Pb(i,t){let e=Ib(t),n=[];for(let s=xo;s<xo+Ia;s+=16)for(let r=yo;r<yo+Pa;r+=16){let o=[],a=[],c=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,m=r+u*.5,g=Fe(f,m);if(f<qe.west&&(g-=Math.min(2,(qe.west-f)*(m>=qe.north&&m<=qe.south?3.2:1.5))),Tf(f,m)&&(g=Math.min(-.061,g)),o.push(f,g,m),a.push((f-xo)/Ia,1-(m-yo)/Pa),!d||!u||Fl(f-.25,m-.25))continue;let x=u*33+d;c.push(x-34,x-1,x-33,x-1,x,x-33)}if(!c.length)continue;let l=new ve;l.setAttribute("position",new ne(o,3)),l.setAttribute("uv",new ne(a,2)),l.setIndex(c),l.computeVertexNormals();let h=vn(i,l,e);h.castShadow=!1,n.push(h)}return n}function Lb(i,t){let e=Ie(107),n=new Map,s=new ei({vertexColors:!0,side:Se,roughness:.98});s.onBeforeCompile=a=>{a.uniforms.breeze=t,a.vertexShader=`uniform float breeze; attribute float tip;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(a=>new Vt(a));function o(a,c,l,h,u,d=!1){let f=Math.floor(a/12)+32*Math.floor(c/12);n.has(f)||n.set(f,{p:[],c:[],t:[]});let{p:m,c:g,t:x}=n.get(f);function p(v,_,y,b,M,T){m.push(v,_,y),g.push(b.r*M,b.g*M,b.b*M),x.push(T)}for(let v=0;v<u;v++){let _=e()*Lt,y=l*e()*.86,b=l*(.53+e()*.67),M=.033+b*.079,T=a+y*X(_),C=c+y*D(_),S=Fe(T,C)-.021;if(Math.abs(T-Ve.x)<4.93&&Ve.crossings.some(U=>Math.abs(C-U)<2.31))continue;let w=M*X(_),A=M*D(_),R=r[h],N=T+.36*b*D(_),F=C-.36*b*X(_);if(p(T-w,S,C-A,R,.44,0),p(T+w,S,C+A,R,.55,0),p(N,S+b,F,R,1.29,b),d&&v%3===0){let U=r[d];for(let k of[-1,1])p(N,S+b-.02,F,U,.7,b),p(N+k*w*1.13,S+b+.045,F+k*A*1.13,U,1.2,b),p(N-A,S+b+.042,F+w,U,1,b)}}}for(let a=0;a<24700;a++){let c=-4+117*e(),l=-69+138*e();if(c<47&&l>-22.52&&l<20.54||xr(c,l)<3.1||_o(c,l)<-.12||ec(c,l,-.57))continue;let h=Math.abs(c-Ve.x)<6,u=h||l<-36&&c>29,d=D(c*.63+l*.14)+D(l*.77-c*.39),f=(.14+.23*e())*(h?1.68:1),m=u?9+a%2:d<0?a%3:2+a%4;if(o(c,l,f,m,6+Math.floor(e()*5),a%7===0?6+a%3:!1),a%15===0&&_o(c,l)>1)for(let g=0;g<6;g++){let x=Lt*e(),p=e()*.86;o(c+p*D(x),l+p*X(x),f*1.19,m,7,a%2?6:7)}}for(let[a,c,l,h]of Nl)for(let u=0;u<l*h*21;u++)o(a+(e()-.5)*l,c+(e()-.5)*h,.73+e()*.29,u%3?11:12,5);for(let{p:a,c,t:l}of n.values()){let h=new ve;h.setAttribute("position",new ne(a,3)),h.setAttribute("color",new ne(c,3)),h.setAttribute("tip",new ne(l,1)),h.computeVertexNormals();let u=vn(i,h,s);u.castShadow=!1}}function cg(i,t,e){let n={value:0},s=Pb(i,t);Lb(i,n);let r=C1(i,e);s.push(r);for(let o of Ve.crossings){let a=vn(i,new ln(9.12,3.7),new Te({visible:!1}),Ve.x,0,o);a.rotation.x=-Math.PI/2,a.castShadow=!1,s.push(a)}return{ground:s,update(o,a){n.value=o,r.material.uniforms.reflection.value=Math.min(1,Math.max(0,(a.x-41)/10)),r.material.uniforms.clock.value=o}}}function hg(i,t){let e=Ie(82);function n(a,c){let l=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,m=.15+e()*.51,g=m*D(f),x=m*X(f),p=.75-.72*m+e()*.14;$(a,d%2?"#637536":"#7a893c",g,p-.123,x,.39,.247,.364).rotation.y=f;for(let v=0;v<10;v++){let _=v*2.4+f,y=.38*e(),b=g+y*X(_),M=x+y*D(_),T=p+.074-y*.46,C=v%3?l:h,S=.12*D(_),w=.12*X(_);if(C.push([b,T-.08,M],[b+S,T+.129,M+w],[b-w,T+.08,M+S]),c&&v===0)for(let A=0;A<3;A++){let R=A*Lt/3;u.push([b,T+.079,M],[b+.142*D(R),T+.176,M+.142*X(R)],[b+.11*D(R+1.51),T+.163,M+.11*X(R+1.51)])}}}Zt(a,"#929e46",l),Zt(a,"#b4bb5f",h),c&&Zt(a,"#ffd79c",u)}let s=Array.from({length:4},(a,c)=>{let l=z(null);if(c<2)n(l,c===1);else if(c===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+e()*.51;$(l,h%3?"#aa8e6d":"#d2b590",D(u)*d,.024,X(u)*d,.068+e()*.14,.05+e()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+e()*.38,f=d*X(u),m=d*D(u),g=.59+e()*.48;Zt(l,h%2?"#839338":"#b1ae47",[[f-.049,-.08,m],[f+.062,-.08,m],[f*1.52,g,m*1.37]]),h%4===0&&(ct(l,"#8d8342",[f,0,m],[f,g,m],.021,.013,4),$(l,"#8b522b",f,g,m,.048,.123,.048))}return Bt(l).children[0]}),r=new Map,o=(a,c,l,h)=>{let u=a+4*(Math.floor(c/23)+16*Math.floor(l/23));r.has(u)||r.set(u,{i:a,items:[]});let d=new ge().makeRotationY(Lt*e()).scale(new V(h,h,h));r.get(u).items.push(d.setPosition(c,Fe(c,l),l))};for(let a=0;a<2500;a++){let c=-4+112*e(),l=e()*132-66;Fl(c,l)||xr(c,l)<4||_o(c,l)<-.32||o(2,c,l,.39+e()*.64)}for(let[a,c,l]of[...t])if(!(l>2.3||e()>.67))for(let h=0;h<3;h++){let u=e()*Lt,d=.67+e()*1.04,f=a+d*D(u),m=c+d*X(u);if(_o(f,m)<.68||ec(f,m,.69)||xr(f,m)<3.4||Fl(f,m))continue;let g=.39+e()*.62;o(h%2,f,m,g),t.push([f,m,g,g])}for(let a=0;a<300;a++){let c=e()*132-66,l=e()<.5?-1:1;if(Ve.crossings.some(u=>Math.abs(c-u)<2.84))continue;let h=75+.45*D(c*.36)+.32*X(c*.68)+l*(3.15+e()*.85);o(3,h,c,.53+e()*.74)}for(let{i:a,items:c}of r.values()){let l=s[a],h=new ul(l.geometry,l.material,c.length);c.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=a!==2,i.add(h)}}function ug(i,t,{pot:e,crate:n}){let s=Ie(779);i(94,-40,r=>{let o=Fe(94,-40);for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++){let l=94+a*.832,h=-40+c*.832;if(Math.hypot(a,c)>5.7||s()<.17)continue;let u=H(r,a%4&&c%4?"#c6ae88":"#b79070",l-94,Fe(l,h)-o-.061,h+40,.79,.156,.789);u.rotation.z=Fe(l+.5,h)-Fe(l-.5,h),u.rotation.x=Fe(l,h-.5)-Fe(l,h+.5),u.rotation.y=s()*.041}});for(let[r,o]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])i(r,o,a=>{for(let c=0;c<5;c++)H(a,c%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*c,.16)}),t.push([r+.31,o+.33,.93]);for(let[r,o]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])i(r,o,a=>{nt(a,"#b69575",0,.11,0,.395,.5,.325,8),nt(a,"#ecd1a1",0,.734,0,.253,.96,.209,8),nt(a,"#52746a",0,1.18,0,.23,.13,.241,8),$(a,"#cb9242",0,1.32,0,.173,.167,.173);for(let c=0;c<4;c++)H(a,"#735232",0,.77-c*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-o)),t.push([r,o,.562]);for(let[r,o,a]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])i(r,o,l=>{let h=Fe(r,o);for(let u=0;u<=a;u++){let d=u*1.74,f=Fe(r+d,o)-h;if(H(l,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let m of[.33,.69])ct(l,"#ad7440",[d-1.74,Fe(r+d-1.74,o)-h+m,.037],[d,f+m,.031],.059,.05,5)}}),t.push([r+a*1.74/2,o,a*1.74/2+.28,.338]);for(let[r,o]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])i(r,o,a=>{n(a,0,0,0),e(a,.63,0,.46,.281),e(a,.15,0,.693,.204)}),t.push([r+.26,o+.24,1,1])}var en="#75452d",Zn="#ad7040",Ci="#e8b976",Ar="#987e63",sc="#ffe4b7",si="#e8c397",Da="#b34c31",Db="#43633b",ic="#305a6b",La="#eba641";function kb(i,t){let e="#754e39";Ke(i,e,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let n=0;n<9;n++){let s=n*2.399,r=1.55*(1-n/12),o=3.03+n*.189,a=r*X(s),c=r*D(s);ct(i,e,[0,o-.94,0],[a,o+.05,c],.106,.052,5),n<6&&ct(i,e,[0,.21,0],[.72*X(s),-.06,.72*D(s)],.14,.049,5);for(let l=0;l<4;l++){let h=a+.46*D(s+l*1.57),u=c+.46*X(s+l*1.57);$(i,l%2?"#335339":"#4b6939",h,o,u,.94,.61,.79).rotation.y=s,$(i,t()<.42?"#657d3d":"#788949",h,o+.31,u,.79,.48,.77).rotation.y=s}}}function Ub(i,t,e){for(let n of[-t/2,0,t/2])H(i,en,n,.53,0,.106,1.68,.131),H(i,Zn,n,1.19,0,.118,.106,.774);for(let n of[.81,1.22])H(i,Zn,0,n,0,t,.059,.058);for(let n=0;n<t;n++){let s=z(i,-t/2+n+.5,0,0);we(s,en,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let o=r*2.39,a=.44*D(o),c=.35*X(o),l=1.23+e()*.21-.18*Math.abs(X(o));$(s,["#628131","#809536","#49682b","#99ab42"][r%4],a,l,c,.278,.097,.29).rotation.set(.44*X(o),o,.27*D(o))}for(let r of[-1,1])for(let o=0;o<8;o++)$(s,o%2?"#613969":"#50305c",r*.23+.095*D(o*2.4),.971-o*.045,r*.295+.091*X(o*2.4),.081-o*.0035)}}function Nb(i,t){for(let e of[-1,1]){for(let n=0;n<6;n++)H(i,n%3?t:"#f7cc8d",e*.91,.991,(n-2.5)*.568,2.78,.054,.573).rotation.z=-e*.843;for(let n=-3;n<=3;n++)ct(i,n%3?t:Ci,[0,2.064,n*.568],[e*1.879,-.021,n*.568],.026,.037,5);for(let n of[-1,1]){let s=z(i,2.079*n,.044,e*2);nt(s,en,0,0,0,.047,.38,.046,6),nt(s,Ci,0,.097,0,.063,.092,.061,6)}H(i,en,0,.923,e*1.78,.082,2.44,.105);for(let n of[-1,1])ct(i,Ci,[0,2.09,e*1.72],[2.25*n,-.12,e*2.02],.027)}H(i,en,0,2.09,0,.083,.105,4.07),Zt(i,t,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),H(i,"#775c45",0,.035,0,3.82,.217,3.58),Mr(i,-.68,1.69,.8)}var nc=6.12;function fg(i,t){let e=t?6.84:8.67,n=t?2.1:2.67;Ke(i,"#eed1a2",[[-.83,n],[.25,n],[e,n*.71]],14);for(let r=0;r<6;r++){let o=n*(1-r*.057)+.036;nt(i,r%2?si:t?ic:Da,0,e*r/5,0,o,r===5?.21:.145,o,14)}for(let r=0;r<7;r++){let o=z(i,0,0,0,r*Lt/7+dt/14);H(o,"#644538",0,e-.93,n*.73,.33,.76,.24),H(o,si,0,e-1.31,n*.73,.44,.119,.33)}for(let r=0;r<14;r++){let o=z(i,0,0,0,r*Lt/14+dt/14);for(let a=0;a<6;a++){let c=(r*23+a*17)%29/29*(e-1.5)+.29;H(o,a%3?"#d8ad7b":"#d1a374",.67*D(r*12+a*7),c,n*(1-.29*c/e)*.975,.274,.112,.028)}r%2===0&&(H(o,t?ic:Da,0,e-.86,n*.738,.04,.72,.16),H(o,sc,0,e-.521,n*.738,.62,.095,.38))}let s=z(i,0,0,0,t?-dt/14:dt/14);for(let r of[-1,1]){for(let o=0;o<4;o++)H(s,o%2?"#995434":"#a66937",r*(o+.5)*.158,1.056,n*1.014,.15,2.09,.031);for(let o of[.53,1.78])H(s,"#503936",r*.313,o,n*1.026,.586,.079,.049);$(s,La,r*.132,1.09,n*1.04,.066)}H(s,en,0,1.04,n*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)H(s,si,r*.732,1.09,n*.958,.173,2.35,.255);if(H(s,Zn,0,2.27,n*.952,1.89,.186,.33),t){for(let[r,o,a,c]of[[.27,2.17,.31,Ar],[2.49,1.976,.087,si],[4.39,1.81,.124,Zn],[6.52,1.62,.29,en],[6.81,1.79,.21,Zn]])nt(i,c,0,r,0,o,a,o,14);for(let r=0;r<14;r++){let o=z(i,0,0,0,r*Lt/14+dt/14);if(H(o,Zn,0,6.53,1.61,.123,.59,.33),r%3===0){let a=z(o,0,3.66,1.769);a.rotation.x=-.09,H(a,"#44352c",0,0,0,.534,.938,.084);for(let c of[-1,1])H(a,sc,c*.309,0,0,.101,1.117,.13),H(a,en,c*.105,0,.065,.051,.958,.071),H(a,si,0,c*.49,.078,.79,.112,.26)}for(let a=0;a<3;a++)H(o,r%3?Ar:"#99795c",(a-1)*.298,.55,2.027,.288,.189,.097)}for(let r=0;r<6;r++){let o=2.027-r*.311;nt(i,r%2?"#b85134":"#c95e3a",0,7.093+r*.245,0,o,.286,o-.342,28);for(let a=0;a<28;a++){let c=z(i,0,0,0,a*Lt/28);ct(c,"#e58959",[0,6.958+r*.245,o],[0,7.192+r*.245,o-.29],.032,.026,5)}}$(i,La,0,8.56,0,.137,.23,.137),ct(i,en,[0,nc,1.26],[0,nc,2.61],.196,.16,10);for(let r of[1.72,2.17])ct(i,La,[0,nc,r],[0,nc,r+.09],.218,.218,12);for(let r=0;r<6;r++)H(s,r%2?Zn:en,0,1.39+r*.121,2.192,.164,.094,.056);for(let r=0;r<3;r++)H(s,si,0,.067+r*.116,2.212,1.94-r*.138,.128,.74-r*.189)}else{nt(i,si,0,8.81,0,2.37,.26,2.37,14),nt(i,ic,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let o=r*dt/4;Sr(z(i,0,9.15,0),1.71*X(o),1.71*D(o),2.91)}nt(i,Da,0,12.74,0,2.49,1.42,.23,12),nt(i,La,0,13.53,0,.23,.47,.055,8),nt(i,"#48382e",0,9.51,0,.47,.72,1.04)}}function Fb(i,t){for(let e=-11;e<=11;e++){let n=z(i,e*.4,0,0);H(n,t?e%3?si:"#f6dbb0":e%3?Zn:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])t?H(n,e%3?Ar:si,0,.12,s*1.88,.39,.29,.32):nt(n,"#594539",0,.003,s*1.6,.026,.015,.026,5)}if(t)for(let e of[-1,1]){for(let n=0;n<4;n++)H(i,n%2?Ar:si,e*3.58,-.212-n*.388,0,1.33,.374,3.94);for(let n=-9;n<=9;n++){let s=n*dt/19,r=z(i,3.05*D(s),-.917+.651*X(s),1.693*e);H(r,n%3?si:"#d4aa7f",0,0,0,.49*X(s)+.043,.478,.38).rotation.z=-.22*D(s)}}else for(let e=-11;e<=11;e++){let n=z(i,.4*e,.002,0);for(let s=0;s<3;s++){let r=D(e*16+s*2.17)*.142,o=D(e*12+s)*1.23;H(n,s===1?"#865332":"#bf804c",r,0,o,.013,.005,.39+.19*X(e*s)).rotation.y=.025*D(s+e)}}for(let e of[-1,1]){H(i,t?Ar:en,0,-.282,e*1.47,9.11,.237,.284);for(let n=-2;n<=2;n++){let s=z(i,n*2.16,0,e*1.87);if(t)H(s,si,0,.41,0,.391,.861,.412),H(s,sc,0,.891,0,.467,.131,.463);else{nt(s,en,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)nt(s,Ci,0,.661+r*.053,0,.15,.046,.148,8);nt(s,Ci,0,.897,0,.112,.023,.111,8),nt(s,en,0,.91,0,.058,.008,.055,8),nt(s,"#583724",0,-.361,0,.139,.181,.143,8),n<2&&ct(s,en,[0,-.753,0],[1.074,-.158,0],.075,.071,6),n>-2&&ct(s,en,[0,-.753,0],[-1.074,-.158,0],.075,.071,6),n<2&&we(s,Ci,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}if(t)for(let n=-4;n<=4;n++)H(i,n%3?si:"#f6d5ae",n*.961,.614,e*1.88,.946,.199,.27),Math.abs(n)%2===1&&H(i,Ar,n*.961,.761,e*1.88,.096,.092,.235)}}function dg(i,t,e,{pot:n,crate:s,lights:r}){let o=Ie(227),a=[],c=[],l=[];function h(y,b,M,T=0){let C=z(i,y,Fe(y,b),b,T);return M(C),Bt(C),C}function u(y,b,M,T,C,S,w="#c49665",A=0,R){let N=h(y,b,M,A);return t.push([y,b,T,R]),a.push([y,b,T*.84,w]),l.push([y,b,T,R??T]),e("site-"+y+"-"+b,N,{name:C,examine:S,kind:"site"},[]),N}for(let[y,b]of Ve.crossings.entries()){let M=z(i,Ve.x,0,b);Fb(M,!y);let T=-4.32;nt(M,en,T,1.63,-1.87,.095,1.65,.087,8);for(let C of[1.01,1.93,2.32])nt(M,La,T,C,-1.87,.108,.06,.108,8);r.lantern(Ve.x+T,1.985,b-1.79),Bt(M);for(let C of[-1,1])t.push([75,b+C*1.894,4.78,.344])}let d=u(3,-50,y=>fg(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");r.flame(z(d,0,9.846,0),1.712,1.38,24,11),u(13,-27.8,y=>{H(y,en,0,.41,0,8.4,.29,.15);for(let b=-4;b<=4;b++){let M=z(y,b,0,0),T=1.61-.061*b*b;H(M,Zn,0,.17,0,.263,.405,2.98);for(let C of[-1,1])we(M,en,[[0,.48,0],[0,.71,C*T*.66],[0,1.19,C*T],[0,2,C*T*1.12]],.104,.079),ct(M,Zn,[0,0,C*1.67],[0,1.12,C*T],.096)}for(let b of[-1,1])for(let M=0;M<4;M++){let T=Array.from({length:9},(C,S)=>[S-4,.865+M*.196,b*(1.61-.061*(S-4)**2)*(.83+M*.097)]);we(y,M%2?Zn:"#cc9055",T,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,b,M]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])u(y,b,T=>{for(let C=0;C<6;C++){let S=C<3?0:C<5?1:2,w=(C-[1,3.5,5][S])*.47,A=S*.398+.21;ct(T,en,[w,A,-1.84],[w,A,1.84],.233,.224,9);for(let R of[-1,1])ct(T,Ci,[w,A,1.837*R],[w,A,1.86*R],.19,.19,9),ct(T,Zn,[w,A,1.86*R],[w,A,1.87*R],.09,.088,9)}},M>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",M,M>1?1.3:2.26);let f=u(39,47,y=>fg(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",dt),m=dt+3*dt/14;r.lantern(39+1.931*D(m),f.position.y+2.07,47+1.931*X(m),m);let g=z(f,0,nc,2.51);g.name="Mill sails";for(let y=0;y<8;y++){let b=z(g);b.rotation.z=y*dt/4,ct(b,en,[0,.025,0],[0,3.36,0],.071,.039,7);for(let T of[.58,2.97,3.14])ct(b,Ci,[0,T,0],[0,T+.046,0],.067,.064,8);let M=(T,C)=>[T*C*1.013,.69+2.46*C-T*C*.105,.022-.135*T+.17*C*D(dt*T)];for(let T=0;T<8;T++)for(let C=0;C<5;C++){let S=C/5,w=T/8,A=M(S,w),R=M(S+.2,w),N=M(S+.2,w+.125),F=M(S,w+.125);Zt(b,T===7?y%2?Da:ic:C%2?"#f1cb8c":sc,[A,R,N,N,F,A])}ct(b,Ci,M(0,0),M(1,1),.022),ct(b,Ci,M(1,1),[2.31,2.31,0],.019),ct(b,Ci,[0,3.32,0],[2.35,2.35,0],.015)}ct(g,Zn,[0,0,-.13],[0,0,.146],.35,.279,12),ct(g,La,[0,0,.15],[0,0,.193],.259,.23,12),$(g,en,0,0,.197,.129,.129,.081),Bt(g),c.push(y=>g.rotation.z=-.394*y+.103*D(y*.7));for(let[y,b,M]of xa)u(y,b,T=>Ub(T,M,o),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",dt/2,M/2+.36);for(let[y,b]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])u(y,b,M=>Lu(M,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",o()*Lt);for(let[y,b]of[[53,48.8],[60,42],[16,45.8]])u(y,b,M=>{for(let T of[-1,1])Mr(M,0,T*.47);Mr(M,.93,0),Ns(M,0,1.069,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,b,M]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])u(y,b,T=>Nb(T,M?Da:ic),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",M?"#b85a38":"#365d69",M?1.27:-1.98,2.41);h(95,35.81,y=>{for(let b=0;b<12;b++)$(y,Ar,.74*D(b*.524),.053,.74*X(b*.524),.236,.217,.23);nt(y,"#493029",0,.055,0,.694,.123,.66,14);for(let b=0;b<7;b++){let M=z(y,0,.157+.026*b,0,b*2.41);ct(M,b%2?"#41281f":"#693826",[0,0,-.591],[0,0,.571],.107,.092,8);for(let T of[-1,1])ct(M,"#ae643a",[0,0,T*.554],[0,0,T*.599],.082,.081,8),ct(M,"#744128",[0,0,T*.598],[0,0,T*.603],.05,.046,8)}}),t.push([95,35.81,1.11]),r.flame(z(i,95,Fe(95,35.81)+.223,35.81),1.21,1.04,11.9,7.82);for(let[y,b,M]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])u(y,b,T=>{H(T,Ar,0,-.117,0,1.27,.4,1.27),Sr(T,0,0,M);for(let C=0;C<12;C++){let S=2.4*C;$(T,C%3?Db:"#859143",.31*X(S),.09+.097*C,.31*D(S),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");h(88,-40.5,y=>{H(y,si,0,4.89,0,.98,.554,4.22),H(y,sc,0,5.24,0,1.16,.164,4.48);for(let b=-9;b<=9;b++)H(y,Da,-.5,4.92,b*.2,.036,.144,.142).rotation.x=dt/4});for(let[y,b]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])u(y,b,M=>{for(let T=0;T<5;T++){let C=T*2.4,S=$(M,T%2?"#726153":"#998374",.67*X(C),.226,.75*D(C),.896,.655+.155*T,.84);S.rotation.y=C;for(let w=1;w<4;w++)$(M,w%2?"#c46b3a":"#69917d",1.18*X(C),.41+.14*w,1.22*D(C),.236,.211,.273).rotation.y=C}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");h(101,21,y=>{for(let b of[-1,1])H(y,en,b*1.41,1.66,0,.28,3.62,.31),ct(y,Zn,[b*1.41,1.92,0],[b*.55,3.03,0],.11);H(y,Zn,0,3.21,0,3.82,.31,.316),nt(y,en,0,2.59,0,.27,.27).rotation.z=dt/2,ct(y,Ci,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),t.push([101,21,1.86,.784]),ug(h,t,{pot:n,crate:s});let x=["#ac916e","#b49f83","#93816e","#d4b68d"],p=Array.from({length:5},(y,b)=>{let M=z(null);return b<3?kb(M,o):Du(M,4.48+o()),Bt(M),M}),v=[];for(let[y,b,M,T,C]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let S=0;S<C;S++){let w=y+M*(2*o()-1),A=b+T*(2*o()-1);if(w<-.3||w>108||Math.abs(A)>63||xr(w,A)<4.9||_o(w,A)<1.49||ec(w,A,1.51)||t.some(([k,Z,O,tt=O])=>Math.abs(w-k)<O+1.04&&Math.abs(A-Z)<tt+1.04)||v.some(([k,Z])=>Math.hypot(k-w,Z-A)<2.91))continue;v.push([w,A]),l.push([w,A,1.63,1.63]);let R=A<-29||w>80,N=R?S%3:3+S%2,F=.79+o()*.47,U=p[N].clone();i.add(U),U.position.set(w,Fe(w,A),A),U.rotation.y=o()*Lt,U.scale.setScalar(F),t.push([w,A,.61*F]),a.push([w,A,R?1.17:.67,R?"#43633b":"#4d7134"])}function _(y,b,M,T,C){h(y,b,S=>{for(let w=0;w<5;w++){let A=w*2.4,R=w?.64:0,N=$(S,x[Math.floor(o()*4)],M*R*X(A),-.34,M*R*D(A),M*(w?.73:1.09),w?T*(.4+o()*.36):T,M*.85);N.rotation.y=A,N.rotation.z=.11*o()}}),C&&(l.push([y,b,M*1.78,M*1.78]),t.push([y,b,M*1.26+.19]),a.push([y,b,M*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let b=-4;b<=115;b+=2.6+o()*2.32)Math.abs(b-75)>3.6&&_(b,(y?1:-1)*(68+1.33*o()),2.54+o(),2+5*o(),!0);for(let y=-65;y<66;y+=3.36)_(111+o(),y,2.39+o(),3+6*o(),!0);for(let[y,b,M,T]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])_(y,b,M,T,!0);for(let y=-65;y<66;y+=5)h(75,y,b=>{for(let M=0;M<20;M++){let T=o()*5,C=M%2?1:-1;if(Ve.crossings.some(A=>Math.abs(A-y-T)<2.17))continue;let S=75+C*(2.87+o()*.54)+.45*D((y+T)*.36)+.32*X((y+T)*.68),w=.14+o()*.316;$(b,x[M%4],S-75,Fe(S,y+T)-Fe(75,y),T,w,w*.9,w*.83)}}),!(y>=-25&&y<21)&&h(-6,y,b=>{for(let M=0;M<13;M++)$(b,x[M%4],-.36-o()*1.37,-.53-Fe(-6,y),o()*5,.4+o()*.53,.44+o()*.42,.66)});return hg(i,l),{landmarks:a,shade:l,update(y){for(let b of c)b(y)}}}var Yi="#f2d8ac",Er="#d0a372",ka="#b38761",Vu="#b04c33",xi="#764126",Ua="#e8ad49",Vf="#286062",yi="#433b37",rc=Ie(301);function Hf(i,t){nt(i,"#745334",0,.082,0,t-.034,.164,t-.034,12);for(let n=0;n<12;n++){let s=n*Lt/12-dt/12+.008,r=s+dt/6-.016,o=(l,h,u)=>[h*D(l),u,h*X(l)],a=(l,h,u,d,f)=>Zt(i,l,[h,u,d,h,d,f]),c=[[t-.078,0],[t+.069,0],[t+.069,.052],[t+.081,.066],[t+.081,.09],[t+.069,.099],[t+.069,.217],[t+.052,.235],[t-.078,.235]];for(let l=1;l<c.length;l++){let h=l===4?Er:n%3?Yi:"#ddb786",u=c[l-1],d=c[l];a(h,o(s,...u),o(r,...u),o(r,...d),o(s,...d));for(let f of[s,r])a(h,o(f,...u),o(f,...d),o(f,t-.078,d[1]),o(f,t-.078,u[1]))}a(Er,o(s,t-.078,0),o(s,t-.078,.235),o(r,t-.078,.235),o(r,t-.078,0))}let e=z(i,0,.157,0);e.scale.setScalar(t*.94),S1(e,.61,.61)}function pg(i,t,{crate:e,pot:n,lights:s}){function r(a,c,l,h=0){let u=z(i,a,0,c,h);return l(u),Bt(u),u}function o(a,c,l,h=!1){let u=Math.ceil((c-a)/1.14),d=(c-a)/u,[f,m]=h?[l,(a+c)/2]:[(a+c)/2,l];t.push([f,m,...h?[.52,(c-a)/2]:[(c-a)/2,.52]]),r(f,m,g=>{let x=h?2.27:1.74;H(g,ka,0,x/2,0,d*u,x,.46);for(let p=0;p<u;p++){let v=z(g,(p-(u-1)/2)*d,0,0);for(let _=0;_<4;_++)H(v,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(rc()*4)],0,x*(_+.5)/4,0,d-.017,x/4-.019,.51+.04*rc());H(v,Yi,0,x+.088,0,d-.012,.172,.68),p%2&&H(v,Er,0,x+.396,0,.67,.46,.54)}},h?dt/2:0)}for(let a of[qe.north,qe.south]){let c=qe.west;for(let[l]of kl.filter(h=>h[1]===a))o(c,l-1.93,a),c=l+1.93;o(c,qe.east,a)}o(qe.north,-.96,qe.east,!0),o(3.92,qe.south,qe.east,!0);for(let[a,c]of kl){let l=a===qe.east,h=l?2.95:2.14,u=l?5.04:3.03,d=l?1.54:.83;if(l)for(let f of[-1,1])s.lantern(a+d/2,2.47,c+f*h,dt/2);else s.lantern(a-h,2.03,c+Math.sign(c)*d/2,c<0?dt:0);r(a,c,f=>{for(let m of[-1,1]){let g=z(f,m*h,0,0);t.push([a+(l?0:m*h),c+(l?m*h:0),d/2+.29,d/2+.29]);for(let x=0;x<9;x++)H(g,x%3?Er:Yi,0,(x+.5)*u/9,0,d,u/9-.011,d);for(let x of[.24,u-.44,u])H(g,Yi,0,x,0,d+.22,.2,d+.22);for(let x of[-1,1])H(g,l?Vu:Vf,0,u*.64,x*(d*.5+.03),d*.59,u*.48,.055),H(g,Ua,0,u*.7,x*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(l)for(let x of[-1,1])for(let p of[-1,1])H(g,Er,x*.59,u+.35,p*.59,.45,.58,.45);else nt(g,Ua,0,u+.21,0,.19,.29,.084,7)}if(l){H(f,ka,0,3.84,0,4.47,.56,1.04),H(f,Yi,0,4.18,0,4.55,.17,1.29);for(let m=-6;m<7;m++){let g=m*.216;H(f,m%2?"#e9c59a":Yi,D(g)*2.22,1.71+X(g)*2.22,0,.471,.42,1.18).rotation.z=-g}for(let m of[-1,1])$(f,Ua,0,3.89,m*.63,.29,.3,.07,!0)}},l?dt/2:0)}for(let[a,c,l,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,dt/2],[30.11,-11.79,5.73,dt/2]])r(a,c,u=>{let d=f=>3.86-.48*(1-(2*f/l)**2);for(let f=0;f<12;f++){let m=(f/12-.5)*l,g=m+l/12;ct(u,xi,[m,d(m),0],[g,d(g),0],.019,.019,4)}for(let f=0;f<4;f++){let m=(f-1.5)*.9,g=z(u),x=.57+.19*(f%3),p=[Vf,Yi,Vu,Yi][f];for(let v=0;v<7;v++){let _=(y,b)=>[m+(y-3.5)*.104,d(m+(y-3.5)*.104)-x*b+.03*b*D(y*.71),b*(.071+.045*X(y*2.03))];for(let[y,b,M]of[[0,.22,p],[.22,.43,p],[.43,.61,p],[.61,.79,p],[.79,.85,Ua],[.85,1,p]])Zt(g,M,[_(v,y),_(v,b),_(v+1,b),_(v,y),_(v+1,b),_(v+1,y)])}is(g,v=>Math.max(0,d(v.x)-v.y));for(let v of[-1,1])H(u,xi,m+v*.24,d(m+v*.24),.024,.042,.19,.057)}},h);r(41.24,4.37,a=>{for(let c of[-1,1])H(a,ka,c*.74,.244,0,.31,.49,.47);H(a,Yi,0,.511,0,2.37,.141,.62)}),t.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,a=>{for(let c of[-.47,.47])H(a,xi,c,.54,.63,.09,.128,3.17);for(let c=0;c<7;c++)H(a,c%2?"#aa6135":"#995c34",0,.64,(c-3)*.227,1.36,.11,.219);for(let c of[-1,1]){ct(a,xi,[.76*c,.536,0],[.9*c,.536,0],.092);for(let l=0;l<3;l++)H(a,xi,c*.67,.76+l*.144,0,.079,.118,1.67);for(let l=0;l<12;l++){let h=z(a,c*.81,.549,0);h.rotation.x=l*Lt/12,H(h,yi,0,.516,0,.095,.073,.29),H(h,xi,0,.46,0,.11,.086,.261),l%2&&H(h,xi,0,.216,0,.07,.446,.066)}n(a,0,.71,c*.35,.33)}}),t.push([34.35,-3.18,1.14,1.91]),r(41,8.5,a=>{for(let c=-2;c<=2;c++)Sr(a,3.89,c*1.45,3.17),t.push([44.89,8.5+c*1.45,.66]);H(a,Vu,3.89,3.29,0,.87,.24,7),H(a,Yi,3.89,3.5,0,1.12,.19,7.29);for(let c of[-1,1]){let l=z(a,c*1.48,0,3.57);t.push([41+c*1.48,12.07,1.24,.56]);for(let h of[-1,1])H(l,xi,h*.81,.68,0,.145,1.39,.15);H(l,xi,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=z(l,h*.42,.89,-.14);u.rotation.x=dt/2,nt(u,Ua,0,0,0,.424,.124,.415,16),nt(u,c===1?Vf:Vu,0,-.08,0,.364,.069,.37,16),$(u,Ua,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,a=>{Ke(a,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[c,l]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])nt(a,Er,0,c,0,l,.14,l,16);nt(a,yi,0,3.018,0,.418,.036,.422,16),H(a,yi,0,.58,1.54,.938,1.07,.11);for(let c=-3;c<=3;c++){let l=c*.442;H(a,Yi,.61*D(l),.83+.61*X(l),1.53,.258,.244,.28).rotation.z=-l}for(let c=0;c<4;c++)n(a,-2.08-c*.19,0,c*.89,.35+.092*rc());for(let c=0;c<3;c++)Mr(a,2.1,1.21*c,.84)}),t.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.flame(z(i,41,.08,-10.21),.91,.63,5.8,5),r(44.3,-5.67,a=>{H(a,ka,0,.43,0,1.79,.86,2.3),H(a,yi,0,.922,0,1.86,.132,2.39);for(let c=0;c<33;c++)$(a,c%4?yi:"#ed5523",rc()-.53,1.04,rc()*1.52-.78,.141);for(let c=0;c<7;c++){for(let l=-2;l<=2;l++)H(a,(c+l)%3?"#944731":"#b46442",.77,.981+c*.187,l*.472,.273,.176,.456);for(let l of[-1,1])for(let h=0;h<3-c*.5;h++)H(a,c%2?"#8a4533":"#c1734a",.412-h*.423,.99+c*.184,l*1.071,.408,.169,.221)}for(let c=0;c<6;c++)H(a,"#c29261",.761,2.238,(c-2.5)*.425,.38,.138,.416);ct(a,yi,[.93,1.12,0],[.39,1.12,0],.142,.092,10);for(let c of[-1,1])for(let l=0;l<4;l++)H(a,l%2?Er:ka,-.901,.132+l*.208,c*.54,.061,.184,1.061);nt(a,xi,-1.68,.426,.8,.389,.852,.354,9),H(a,yi,-1.68,.961,.8,.47,.21,.49),H(a,yi,-1.68,1.11,.8,.52,.15,.88),ct(a,yi,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),nt(a,yi,-1.56,.341,-.92,.324,.68,.427,12);for(let c of[.123,.574,.672])nt(a,"#85766a",-1.56,c,-.92,.354+c*.14,.043,.359+c*.14,12);nt(a,"#377374",-1.56,.695,-.92,.391,.016,.399,12);for(let c of[-1,1])ct(a,yi,[-1.42,.708,-.89],[-1.68,.988,-.93+c*.09],.021)}),t.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.flame(z(i,44.09,1.071,-5.67),1.07,.786,8.6,6.4);for(let a of[-1,1])s.flame(z(i,44.06,1.073,-5.67+a*.517),.55,.472,0,0);r(-4,-29,a=>{nt(a,ka,0,.23,0,.985,.46,.9,10),nt(a,xi,0,2.29,0,.23,4.24,.18,8),H(a,xi,-1.1,4,0,5.6,.24,.23),ct(a,xi,[0,1.66,0],[-3.27,4,0],.132);for(let c of[.48,1.72,3.82,4.16])nt(a,yi,0,c,0,.256,.1);ct(a,yi,[-3.63,4,0],[-3.63,1.96,0],.032);for(let c=-1;c<=1;c++)ct(a,Er,[-3.63,1.96,0],[-3.63,1.21,c*.66],.026);for(let c=0;c<2;c++)e(a,-3.63,.35,c*.89-.44);for(let c of[-1,1])Ns(a,.28,.032,c*1.26,.32)}),t.push([-4,-29,1.21])}function mg(i){let{west:t,east:e,north:n,south:s}=qe,r=e-t,o=s-n,a=52,c=document.createElement("canvas");c.width=r*a,c.height=o*a;let l=c.getContext("2d",{willReadFrequently:!0}),h=Ie(774),u=p=>p[Math.floor(h()*p.length)];l.scale(a,a),l.translate(-t,-n),l.fillStyle="#b79570",l.fillRect(t,n,r,o);for(let p=0;p<56;p++){let v=n+p*.75;for(let _=t-h();_<e;){let y=.65+Math.floor(h()*5)*.18,b=.038+h()*.086,M=_+y-.01,T=v+.74,C=new Path2D;C.moveTo(_+b,v+.009),C.lineTo(M-.052,v+.006),C.lineTo(M,v+b*.42),C.lineTo(M-.007,T-.054),C.lineTo(M-.071,T),C.lineTo(_+.049,T-.002),C.lineTo(_+.008,T-b),C.lineTo(_+.004,v+b),C.closePath(),l.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),l.fill(C),l.save(),l.clip(C),l.fillStyle="#fff4d496",l.fillRect(_,v,y,.023),l.fillStyle="#6f43242b",l.fillRect(_,T-.018,y,.04),l.fillStyle="#fff9e723",l.fillRect(_,v,.033,.75);for(let S=0;S<9;S++)l.fillStyle=S%3?"#8d623414":"#f9ebc742",l.fillRect(_+h()*y,v+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(l.beginPath(),l.moveTo(_,v+.39),l.lineTo(_+.21,v+.3),l.lineTo(_+.24,v+.17),l.lineTo(_+.45,v),l.strokeStyle="#86613e89",l.lineWidth=.012,l.stroke()),l.restore(),_+=y}}let d=(p,v,_,y)=>{let b=l.createRadialGradient(p,v,0,p,v,_);b.addColorStop(0,y),b.addColorStop(1,y.slice(0,7)+"00"),l.fillStyle=b,l.fillRect(p-_,v-_,2*_,2*_)};for(let p=0;p<370;p++)d(t+r*h(),n+o*h(),.55+h()*2,p%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=c.width,f.height=c.height,f.getContext("2d").drawImage(c,0,0);let m=l.createPattern(f,"no-repeat");m.setTransform(l.getTransform().inverse()),l.lineJoin="round",l.lineCap="butt",l.beginPath();for(let[p,...v]of gu){l.moveTo(...p);for(let _ of v)l.lineTo(..._)}for(let[p,v]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,m],[1.98,"#fff3cf4d"]])l.lineWidth=p,l.strokeStyle=v,l.stroke();for(let[p,v,_]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){l.beginPath(),l.arc(p,v,_,0,Lt),l.fillStyle=m,l.fill(),l.fillStyle="#f5ddad77",l.fill();for(let[y,b]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])l.lineWidth=y,l.strokeStyle=b,l.stroke();l.setLineDash([.022,.114]),l.lineWidth=.276,l.strokeStyle="#efddbea8",l.stroke(),l.setLineDash([])}for(let[p,v]of[...xu,...yu]){d(p,v,1.42,"#78422198");for(let _=0;_<38;_++){let y=Lt*h(),b=.7+.52*h();l.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),l.beginPath(),l.ellipse(p+b*X(y),v+b*D(y),.062,.019,y*2,0,Lt),l.fill()}}l.beginPath(),l.arc(41,8.5,4.04,0,Lt),l.fillStyle="#d9aa71",l.fill(),l.lineWidth=.19,l.strokeStyle="#9b6542",l.stroke();for(let p=0;p<1450;p++){let v=Lt*h(),_=3.9*Math.sqrt(h());l.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),l.fillRect(41+X(v)*_,8.5+D(v)*_,.032+h()*.143,.027)}for(let p of[2.97,1.176])l.beginPath(),l.arc(41,8.5,p,0,Lt),l.lineWidth=.063,l.strokeStyle="#fae1a1",l.stroke();let g=new Tn(c);g.colorSpace=je,g.anisotropy=4;let x=vn(i,new ln(r,o),new ei({map:g,roughness:.99}),(t+e)/2,0,(n+s)/2);return x.rotation.x=-Math.PI/2,x.castShadow=!1,x}var Cr=Tt(0,1,0),Gu="#f2d49b",oc="#794126",Hu="#edaf53";function gg(i){let e=new Je(new Float32Array(180),3),n=new ve,s=[];for(let u=0;u<56;u++){let d=u%4===3?u-3:u+1;s.push(u,d,d+4,u,d+4,u+4)}n.setIndex(s),n.setAttribute("position",e.setUsage(Al));let r=new me(n,new Te({color:Gu,side:Se}));i.add(r),r.frustumCulled=!1;let o=Tt(),a=Tt(),c=Tt(),l=Tt(),h=Tt();return(u,d,f,m)=>{let g=a.subVectors(d,u);Math.hypot(g.x,g.z)<1e-4?a.set(1,0,0):a.set(g.z,0,-g.x).normalize();for(let x=0;x<=14;x++){let p=x/14;l.lerpVectors(u,d,p).y-=f*4*p*(1-p),o.subVectors(d,u).y-=f*4*(1-2*p),c.crossVectors(a,o).normalize();for(let v=0;v<4;v++)h.copy(l).addScaledVector(v%2?a:c,v<2?m:-m),e.setXYZ(x*4+v,h.x,h.y,h.z)}e.needsUpdate=!0}}function Bb(i){let t=z(i);nt(t,oc,0,0,0,.026,.31,.026);for(let s of[-.144,-.108,.109,.142])nt(t,Hu,0,s,0,.028,.014);Bt(t);let e=t,n=[];for(let s=0;s<6;s++){e=z(e,0,s?.229:.145,0);let r=.021-.0025*s;nt(e,s%2?"#ce8744":"#d1974a",0,.114,0,r,.234,r-.0025,8),nt(e,"#70381e",0,.216,0,r+.002,.031,r+.002,8),nt(e,Hu,0,.213,0,r+.0025,.009,r+.0025,8),Bt(e),n.push(e)}return(s,r,o)=>(t.position.copy(s),t.rotation.set(dt/2-o.pitch,r,0,"YXZ"),n.forEach((a,c)=>{a.rotation.x=(c+1)*(.005+.024*o.bite+.023*o.strike-.016*o.cast)}),e.localToWorld(Tt(0,.23,0)))}function Ob(i){let t=z(i);nt(t,oc,0,.043,0,.023,.314,.023);for(let e of[.097,.189])nt(t,oc,0,e,0,.079,.017,.078,11);for(let e=0;e<6;e++)nt(t,e%2?Gu:"#d1995c",0,.11+.013*e,0,.061,.014,.061,14);return nt(t,Hu,0,.202,0,.021,.014),Bt(t)}function zb(i){let t=z(i);return nt(t,oc,0,.018,0,.011,.247),$(t,"#bf402b",0,0,0,.054,.091,.054,!0),nt(t,"#fff4d2",0,.016,0,.055,.039),nt(t,Hu,0,.122,0,.015,.032),Bt(t)}function Vb(i){let t=z(i),e=z(i),n=16,s=7,r=(l,h)=>{let u=h/s,d=(l+.5*(h%2))*Lt/n,f=.06+.94*u;return[f*D(d),-u,f*X(d)]};for(let l=0;l<n;l++){for(let d=0;d<s;d++){let f=r(l,d);for(let m of[l,l+(d%2?1:-1)])ct(t,Gu,f,r(m,d+1),.006,.006,4)}let h=r(l,s),u=r(l+1,s);ct(t,"#c18a49",h,u,.018,.018,5),ct(t,oc,r(l,0),r(l+1,0),.017,.017,5),l%4===0&&ct(t,"#f4c273",[0,.13,0],h,.012,.012,5),$(e,"#564835",h[0],0,h[2],.052,.036,.052,!0)}Bt(t),Bt(e);let o=t.children[0],a=o.geometry,c=a.attributes.position.clone();for(let l=0;l<c.count;l++){let h=Qt(-c.getY(l),0,1),u=.06+.94*h,f=(.06+.27*h+.79*D(h*dt*.88)**1.4)/u;c.setXYZ(l,c.getX(l)*f,c.getY(l),c.getZ(l)*f)}return a.morphAttributes.position=[c],o.updateMorphTargets(),(l,h)=>{let u=h.flight*h.flight*(3-2*h.flight)*(1-h.haul),d=.133+.539*u*(1-.53*h.strike-.44*h.pull),f=.454-.257*u+.159*h.strike;t.position.copy(l),t.scale.set(d,f,d),e.position.copy(l),e.position.y-=f;let m=1-Qt(h.flight*2,0,1)*(1-Qt(h.haul*2.7,0,1));o.morphTargetInfluences[0]=m;let g=d*(1-.475*m);return e.scale.set(g,.2+g,g),{bridle:l.clone().addScaledVector(Cr,.13*f),depth:f}}}function Hb(i){let t=new Te({color:15007733,transparent:!0,depthWrite:!1,side:Se}),e=new me(new Fi(.93,1,38),t);e.rotation.x=-dt/2,i.add(e);let n=z(i);for(let s=0;s<12;s++)$(n,"#c2f4ed",D(s*2.4),.42+.41*D(s*4),X(s*2.4),.052,.119,.052);return Bt(n),(s,r,o)=>{let a=Qt((r-.355)*7,0,1);if(e.visible=n.visible=a>0&&a<1,!e.visible)return;let c=(o?.49:.04)+.51*a;e.position.copy(s).y+=.034,e.scale.setScalar(c),t.opacity=.78*(1-a),n.position.copy(s),n.scale.set(c,4*a*(1-a)*(o?.39:.22),c)}}function Gb(i){let t=z(i),e=new Map,n;return(s,r,o,a,c,l)=>{if(t.visible=r>.7&&r<1,!t.visible)return;let h=l>0;if(!e.has(s)){let d=ro(t,s);d.position.y=-.079,e.set(s,d)}n&&(n.visible=!1),n=e.get(s),n.visible=!0,n.position.x=h?0:-.269,t.position.copy(a);let u=D(21*o);h?(t.position.y-=l*(s==="octopus"?.69:.56),t.rotation.set(.07*u,c+.27*D(o*8),s==="octopus"?0:dt/2,"YXZ")):(t.position.y-=.106,t.rotation.set(.28*u,c+.43*D(o*10),dt/2+.18*u,"YXZ")),t.scale.setScalar((h?.47:.69)*Qt((r-.7)*45,0,1)*Qt((1-r)*34,0,1))}}function xg(i){let t=z(i),e=z(t),n=z(t),s=Ob(t),r=zb(t),o=Bb(e),a=Vb(n),c=gg(t),l=gg(t),h=Hb(t),u=z(t);nt(u,Gu,0,0,0,1,1,1,6),Bt(u);let d=Gb(t);return t.name="Fishing tackle",(f,m,g,x)=>{if(t.visible=!!m?.spot,!t.visible)return;let p=n.visible=m.tool==="net",v=e.visible=m.tool==="rod";s.visible=!v,r.visible=!p;let _=z1(m.tool,x,g);f.angle(_);let[y,b]=sn[m.spot].point,M=f.root.getWorldPosition(Tt()),T=Math.atan2(y-M.x,b-M.z),C=Tt(D(T),0,X(T)),S=v?C.clone().multiplyScalar(X(_.pitch)).addScaledVector(Cr,D(_.pitch)):Cr,w=f.grip("right",S,v?.026:p?.013:.008),A=f.grip("left",Cr,v?.009:.023);s.position.copy(A),u.position.copy(v?A:w);let R=p?.012:.007;u.scale.set(R,.185,R);let N=A.clone().addScaledVector(Cr,v?-.091:.146),F=v?w.clone().addScaledVector(S,.166):w.clone().addScaledVector(Cr,.09);c(N,F,.056+.105*_.ready,v?.006:.009);let U=v?o(w,T,_):w.clone().addScaledVector(Cr,-.083),k=Tt(y,0,b).addScaledVector(C,v?.62:p?.113:.03);k.x+=.055*D(g*1.23),k.z+=.059*X(g),k.y=jl(k.x,k.z,g),h(k,x,p);let Z=v?N.clone():U.clone();Z.addScaledVector(C,.103).y-=p?.084:.154;let O=k.clone();O.y+=p?.178-.145*_.strike:.036-.165*_.bite;let tt=_.flight,rt=Z.clone().lerp(O,tt);rt.y+=4*tt*(1-tt)*(v?.97:p?.615:.57),rt.lerp(Z,_.haul),rt.y+=_.pull*(p?.462:.36);let ut=p?a(rt,_):null,yt=ut?.bridle??rt.clone().addScaledVector(Cr,.14);d(sn[m.spot].catch,x,g,rt,T,ut?.depth??0),r.position.copy(rt);let Pt=.018+.14*D(tt*dt)+(v?.093:.014)*_.ready;l(U,yt,Pt,p?.013:.006)}}function Gf(i,t){let e=z(i);$(e,t,0,0,0,.061,.086,.183,!0),$(e,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])$(e,"#253541",n*.048,.02,.09,.012),$(e,t,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return Bt(e)}function Wb(i,t){let e=[];for(let[r,o]of Object.entries(sn)){let[a,c]=o.point,l=z(i,a,0,c);t(r,l,{name:o.name,verb:"Fish",landing:o.landing,examine:Ne[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new Te({color:12515565}),u=[0,1].map(()=>{let m=new me(new ml(.68,.016,5,48),h);return m.rotation.x=-dt/2,l.add(m),m}),d=new me(new Yr(.72,26),new Te({visible:!1}));d.rotation.x=-dt/2,l.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(m=>Gf(l,m));e.push((m,g)=>{l.position.y=jl(a,c,m)+.055,h.color.set(g===r?16771236:11725795),u.forEach((x,p)=>{let v=(.46*m+.5*p)%1;x.scale.setScalar(.42+v*.78),x.position.y=.046*(1-v)}),f.forEach((x,p)=>{let v=m*1.9+p*2.08;x.position.set(.42*D(v),.26*Math.max(0,D(v*1.5))-.059,-.39*X(v)),x.rotation.set(-.65*X(v*1.5),dt/2-v,0,"YXZ")})})}let n=z(i);$(n,"#fff4d8",0,0,0,.084,.089,.21,!0),$(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),ct(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Bt(n);let s=[-1,1].map(r=>{let o=z(n);return ct(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ct(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Bt(o)});return(r,o)=>{let a=Rl(o),[c,l]=sn[a].point;e.forEach(f=>f(r,a));let[h,u]=sn[a].landing,d=Math.hypot(c-h,l-u);n.position.set(c+.88*(c-h)/d+.64*D(r*1.7),1.79+.16*D(r*2.5),l+.88*(l-u)/d+.64*X(r*1.7)),n.rotation.y=dt/2+r*1.7,s.forEach((f,m)=>f.rotation.z=(m?1:-1)*(.3+.56*D(8*r)))}}function Xb(i,t,e,n){let o=z(i,-2.94,0,-1.07);nt(o,"#87634f",0,.19,0,.395,.38,.47,14);for(let a=0;a<12;a++){let c=a*Lt/12;H(o,a%2?"#b48663":"#c29879",D(c)*.421,.201,X(c)*.421,.207,.254,.073).rotation.y=c}nt(o,"#543b32",0,.104,0,.463,.038,.463,12),nt(o,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let c=Lt*a/16;H(o,["#c87e54","#aa5534","#dc9263"][a%3],D(c)*.443,.409,X(c)*.443,.167,.125,.109).rotation.y=c,$(o,a%2?"#b44220":"#f18d22",D(c)*.246,.411,X(c)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)H(o,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])H(o,"#58433b",0,.506,a*.307,.786,.035,.031);Bt(o),ss(o,0,.017,0,1.7),n.flame(z(o,0,.397,0),.453,.502,2.73,4),t("hearth",o,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),e.push([-2.94,-1.07,.53])}function qb(i,t){let e=z(i,-1.83,0,3.44);nt(e,"#b84f31",0,.081,0,.128,.142,.23),nt(e,"#ffd487",0,.16,0,.235,.033),nt(e,"#77351d",0,.18,0,.198,.01),Bt(e);let n=Gf(e,"#70a7b2");n.position.y=.218,n.rotation.y=.88,t("bowl",e,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=z(i,-3.21,0,3.97);for(let o=0;o<3;o++)ct(s,"#7d4a2c",[D(o*2.1)*.213,0,X(o*2.1)*.213],[D(o*2.1)*.149,.427,X(o*2.1)*.149],.037);nt(s,"#b7773d",0,.441,0,.274,.074),Bt(s);let r=z(i,-2.62,0,2.917);$(r,"#b76132",0,.17,0,.187,.199,.187,!0),nt(r,"#f4bb76",0,.337,0,.111,.049,.136),nt(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)nt(r,"#ffce54",D(4*o)*.053,.381+o*.004,X(4*o)*.071,.033,.011);return Bt(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function Yb(i){let t=Tt(0,1,0);function e(c,l,h){let u=h.clone().sub(l);c.position.copy(l),c.scale.y=u.length(),c.quaternion.setFromUnitVectors(t,u.normalize())}let n=xg(i),s=z(i);nt(s,"#794122",0,.5,0,.014,1),Bt(s);let r=Gf(i,"#ee9859"),o=ro(i,"chop"),a=z(i);ct(a,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let c=-1;c<=1;c++)$(a,"#d45c3d",0,0,.114*c,.073,.059,.054,!0),nt(a,"#f7a163",0,.036,.114*c,.054,.027,.061,9);return Bt(a),(c,l,h,u)=>{if(n(c,l,h,u),s.visible=!!l?.dish,a.visible=l?.dish==="skewer",o.visible=l?.dish==="chop",r.visible=s.visible&&!a.visible&&!o.visible,!s.visible)return;let d=Math.max(0,1-6*Math.min(1-u,u))**2;c.reachForward(.66+.24*d+.032*D(h*4));let f=Tt(-2.94,.667+d*.164,-1.07),m=c.sockets.rightHand.getWorldPosition(Tt());e(s,m,f);let g=o.visible?o:a.visible?a:r;g.position.copy(f),g.rotation.set(h*2,dt/2,.14)}}function yg(i,t,e,n,s){let r=Wb(i,t),o=Yb(i);Xb(i,t,n,s);let a=qb(i,t),c=km(i,t);for(let u of["fruit","fish"])e.get(u).verbs.unshift("trade");e.get("counter").verbs.push("trade");let l=e.get("cat"),h=l.examine;return{fed:!1,sync(u){a(u),c(u),this.fed=["jar","hired"].includes(u.breakfast),l.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,m,g){r(u,d.tick),o(f,m,u,g)}}}var Zi="#efd6ad",Cn="#cf9852",Wu="#b33421",_i="#ffd071",vi="#713e2c",Rr="#256461",[Na,bo]=Vi,vo=i=>i*i*(3-2*i);function Zb(i,t,e){let n=z(i,Na,0,bo);for(let r of[-1.8,1.8]){t.push([r+Na,bo,.59]);for(let[o,a,c,l]of[[.12,.82,.24,Cn],[.31,.69,.15,Zi],[.48,.56,.2,Rr],[2.72,.55,.13,Rr],[2.84,.68,.13,Zi],[2.94,.79,.09,Cn]])H(n,l,r,o,0,a,c,a);nt(n,Zi,r,1.6,0,.286,2.17,.238,12);for(let o=0;o<12;o++){let a=o*dt/6;ct(n,"#ffeac6",[r+.267*X(a),.57,.267*D(a)],[r+.226*X(a),2.66,.226*D(a)],.03,.024)}for(let o of[.59,.66,2.56,2.65])nt(n,Cn,r,o,0,o<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let o=r===0,a=(f,m,g)=>{let x=(r+f*.5)*.156,p=1.99+m*(o?.315:.2105);return[p*D(x),1.78+p*X(x),g*(o?.34:.27)]},c=f=>[a(-1,-1,f),a(1,-1,f),a(1,1,f),a(-1,1,f)],l=c(1),h=c(-1),u=[],d=(f,m,g,x)=>u.push(f,m,g,f,g,x);d(...l),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!o&&(f===1&&r<6||f===3&&r>-6))continue;let m=(f+1)%4;d(l[m],l[f],h[f],h[m])}Zt(n,o?Cn:r%2?"#e5be91":Zi,u)}H(n,vi,0,3.04,0,4,.116,.27),H(n,Rr,0,3.14,0,4.12,.098,.33),H(n,_i,0,3.16,.17,4.1,.025,.022),$(n,Rr,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let o=0;o<3;o++)$(n,_i,r*(.19+o*.069),3.77+o*.063,.39,.129,.037,.026).rotation.z=r*.38;H(n,_i,0,3.78,.417,.145,.145,.026).rotation.z=dt/4;for(let r=-5;r<=5;r++){if(!r)continue;let o=r*.156;H(n,Cn,1.996*D(o),1.78+1.996*X(o),.275,.061,.061,.024).rotation.z=dt/4-o}Bt(n);let s=[];for(let r=0;r<4;r++){let o=(r-1.5)*.685,a=z(n,o,3.04,.09);nt(a,vi,0,-.163,0,.019,.33),$(a,_i,0,-.28,0,.066),Ke(a,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])nt(a,_i,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);nt(a,vi,0,-.665,0,.182,.02),$(a,Cn,0,-.703,0,.056),Bt(a);let c=z(a);nt(c,Wu,0,-.871,0,.018,.335),nt(c,Wu,0,-1.05,0,.057,.142,.028),$(c,_i,0,-.97,0,.049),Bt(c);let l=z(n,o,2.52,.09);for(let h of[-.03,.033])nt(l,Rr,0,h,0,.17,.066);H(l,_i,0,0,.175,.076,.076,.02).rotation.z=dt/4,Bt(l),s.push({pendulum:a,wrap:l,cord:c})}return e("arch",n,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:Is(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new ti().setFromObject(n)}),s}function jb(i,t,e,n){let s=z(i,Na-.32,0,bo-2.42);t.push([...Is(-.32,-2.42),.87,.6]);for(let[r,o,a,c]of[[.1,1.5,.2,Cn],[.58,1.19,.78,Rr],[1,1.38,.11,Cn],[1.1,1.48,.12,Zi]])H(s,c,0,r,0,o,a,.61);H(s,_i,0,.58,.32,.26,.26,.02).rotation.z=dt/4,nt(s,Zi,0,1.35,0,.21,.375,.26),$(s,Zi,0,1.64,0,.221,.261,.209,!0),$(s,Cn,0,1.815,0,.36,.095,.28,!0),$(s,_i,0,1.91,0,.19,.12,.18),$(s,Cn,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){$(s,Zi,.203*r,1.622,0,.041,.066,.045);for(let o=0;o<3;o++)$(s,_i,r*(.29+o*.044),1.92+.064*o,0,.038,.133,.058).rotation.z=-r*.76;$(s,Cn,r*.077,1.694,.194,.07,.015,.015);for(let o=0;o<4;o++)$(s,"#d2a371",r*(.04+o*.05),1.762-o*o*.014,.164-o*.021,.051,.064,.061);for(let o=0;o<4;o++)H(s,Cn,r*(.265+o*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)nt(s,_i,.33*X(r*1.83),1.165,.14+.086*D(r),.044,.014);for(let r of[-1,1])$(s,Zi,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,$(s,vi,r*.077,1.65,.19,.024,.018,.016),$(s,Wu,r*.52,1.22,.09,.163,.086,.147);Bt(s);for(let r of[-1,1])n.flame(z(s,r*.52,1.29,.09),.226,.155,1.14,2.92,!0);e("hermes",s,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:Is(-1.49,-1.92)})}function Jb(i,t,e){let n=z(i,Hi[0],0,Hi[1],dt);t.push([...Hi,1.63,.54]),H(n,vi,0,.51,0,2.62,1,.52);for(let r=-6;r<=6;r++)H(n,r%2?"#9f5935":"#b16a37",r*.2,.51,.26,.185,.97,.046);H(n,Cn,0,1.04,0,2.82,.099,.644);for(let r of[-1.24,1.24]){nt(n,vi,r,1.22,0,.061,2.44),H(n,vi,r,2.578,-.294,.085,.092,1.81).rotation.x=.254,ct(n,vi,[r,1.94,0],[r,2.72,-.96],.042),ct(n,vi,[r,1.99,0],[r*.69,2.39,0],.038),$(n,_i,r,2.365,.056,.039);for(let o of[.16,.84,2.27])nt(n,Cn,r,o,0,.081,.08)}H(n,vi,0,2.402,0,2.89,.102,.1);for(let r of[-1.14,.53])H(n,vi,0,2.57-(r+.294)*.26,r,2.96,.066,.074);let s=z(n);for(let r=-6;r<=6;r++){let o=r%2?Rr:Zi;H(n,o,r*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254;let a=(c,l)=>[(r+c/6-.5)*.234,2.479-l*(.257+.087*D(c*dt/6)),.62+.022*l];for(let c=0;c<6;c++)for(let[l,h,u]of[[0,.91,o],[.91,.958,Cn],[.958,1,o]]){let d=a(c,l),f=a(c+1,l),m=a(c,h),g=a(c+1,h);Zt(s,u,[d,f,m,m,f,g])}}is(s,2.479,1.2);for(let r of[-.978,-.636,.574,.958]){let o=z(n,r,1.1,.04);Ke(o,r<0?Wu:Rr,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),nt(o,_i,0,.31,0,.076,.032),nt(o,Zi,0,.165,0,.136,.027),nt(o,"#592324",0,.327,0,.057,.01);for(let a of[-1,1])ct(o,Cn,[a*.069,.298,0],[a*.135,.178,0],.016)}for(let r=0;r<14;r++)$(n,r%2?"#683858":"#953752",-.284+.113*X(r*4),1.141+.057*D(r),.098+.095*D(r*3),.055);Bt(n),e("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:Gi(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function _g(i,t,e,n,s){let r=Zb(i,t,e);jb(i,t,e,s),Jb(i,t,e);let o=Vs(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});o.root.scale.setScalar(.61),o.sockets.head.scale.setScalar(1.29),o.root.position.set(Na+3.01,0,bo+1.78),o.root.rotation.y=-1.54;let a=z(i,Na+2.51,.85,bo+1.77);nt(a,Cn,0,0,0,.113,.161,.25);for(let g=0;g<12;g++)$(a,"#90334d",.148*X(g*2),.099+g*.005,.15*D(g*2),.073);Bt(a);let c=z(a);for(let g of[-.107,.107])for(let x of[-1,1])ct(c,vi,[g,-.85,x*.17],[g,-.055,-x*.119],.031);nt(c,vi,0,-.036,0,.226,.063),Bt(c);let l=z(a);for(let g of[-.036,.047])$(l,"#743557",g,0,0,.055,.069,.055,!0);Bt(l);let h=g=>n.get(g);function u(g,x,p,v){let _=h(g);_.x=x,_.z=p,_.yaw=v,_.point=[x,p],_.root.position.set(x,0,p),_.root.rotation.y=v}function d(g,x=!1){let p=["sale","signed"].includes(g.stage),v=g.stage==="lease",_=bn[g.stage];h("arch").verb=["ready","bells"].includes(g.stage)?"Tend":"Check",h("Bion").role=_?.role??"Quay porter",h("Bion").landing=p?Gi(-.77,-.94):null,h("Damaris").landing=_?null:Gi(.08,-.92),u("Damaris",..._?[-2.43,-3.99,-1.27]:[...Gi(.04,.81),dt]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...p?[...Gi(-.75,.75),dt]:_?[-3.68,-3.94,1.25]:g.stage!=="offer"&&x?[...Is(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",...v?[...Gi(1.28,-.95),-2]:_?[-5.013,-4.719,.9]:["public","figs"].includes(g.stage)?[...Is(-.21,1.18),1.2]:[...Is(-.15,-1.39),dt]);let y=["public","figs"].includes(g.stage);u("Ione",...y?[...Is(2.17,1.78),1.57]:[15.46,7.11,-2.479]),a.visible=o.root.visible=y,h("counter").examine=p?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=_?"Former landlady":"Landlady",h("counter").verb=v?"Witness lease at":p?"Visit":"Inspect",h("counter").landing=p?Gi(-.77,-.94):Gi(.08,-.92)}function f(g,x){let p=h("Nikos"),v=p.root.position;p.directed=!0,h("Doros").root.visible=!1;let _=Qt((g-1.15)/2.44,0,1),y=Qt((g-.28)/.83,0,1),b=bo-1.39+2.57*vo(_);p.root.rotation.y=dt*(1-vo(y))+1.2*vo(Qt((g-3.49)/.83,0,1)),p.animate(g,x,Math.abs(b-v.z)),v.z=b,p.point[1]=b,p.coverEars(vo(Qt(g/.8,0,1))*(1-vo(Qt((g-3.5)/.62,0,1))));let M=h("Ione");M.root.visible=a.visible=o.root.visible=!0,M.root.position.set(Na+2.17,0,bo+1.78),M.point=Is(2.17,1.78),M.root.rotation.y=1.57,o.animate(g,x,0);let T=vo(Qt((g-1.6)/.85,0,1)),C=vo(Qt((g-3.1)/1.15,0,1));o.reachForward(1-T*.74+C*.42),M.reachForward(.15+C*.72),l.position.set(.26*(1-T)+.09*C,.17+.094*C-.154*(1-T),.072),M.sockets.head.rotation.x=.25,o.sockets.head.rotation.x=-.19}function m(g,x,p){r.forEach(({pendulum:v,wrap:_,cord:y},b)=>{let M=!!(p&1<<b);_.visible=!M,v.rotation.z=M?.19*D(g*4.7+b*2):0,y.visible=M})}return{arrange:d,procession:f,animate:m,bells:r}}var Wf={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},Xf={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var Mo="#ebc899",$b="#b73d29",Xu="#ca603b",Hs="#fff0c6",Gs="#70402b",Ws="#bd7b44",qu="#975731",bg="#45281f",Zf="#2e3b40",Fa="#e4a039";var Bn=Ie(16);function Ir(i){return i[Math.floor(Bn()*i.length)]}function qf(i,t,e,n,s){let r=z(i,t,e,n,Bn()*Lt);r.scale.setScalar(s),Ke(r,Ir([Xu,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,c]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])nt(r,Zf,0,o,0,a,c,a,13);for(let o=0;o<13;o++){let a=z(r,0,1.4,0,o*Lt/13);H(a,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=dt/4}nt(r,bg,0,2.391,0,.48,.01);for(let o of[-1,1])we(r,Xu,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function Yf(i,t,e,n,s=.86){let r=z(i,t,e,n,(Bn()-.5)*.32);H(r,Gs,0,s/2,0,s,s,s);for(let o=0;o<5;o++)H(r,Ws,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=z(r,0,s/2,0,o*dt/2);for(let c=0;c<5;c++)H(a,c%2?qu:"#a56a37",(c-2)*s/5,0,.505*s,s*.19,s,.023);for(let c of[-1,1])H(a,Ws,c*.448*s,0,.528*s,.084*s,s,.05),H(a,Ws,0,.448*s*c,.53*s,.84*s,.104*s,.05);for(let c of[-1,1])for(let l of[-1,1])$(a,"#533a29",c*.448*s,l*.399*s,.528*s+.026,.025);H(a,Ws,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function vg(i,t){H(i,Gs,0,.418,0,2.92,.78,1.36);for(let e=0;e<17;e++)H(i,e%2?Ws:"#b16b39",1.36-.17*e,.43,.687,.158,.78,.036);for(let e of[-1,1])H(i,Ws,0,.885,.667*e,3.01,.156,.056);_1(i,t?"#cc8235":$b);for(let e of[-1,1]){H(i,Gs,1.29*e,.436,.733,.108,.83,.083);for(let n of[.156,.725])$(i,Fa,1.29*e,n,.789,.027)}for(let e=-1;e<=1;e++){let n=z(i,e*.918,.875,0);n.rotation.x=.24,H(n,Gs,0,0,0,.895,.092,1.272);for(let s of[-1,1])H(n,Ws,s*.427,.023,0,.061,.19,1.29);if(t){let s=[["#b2bc50","#869b30","#a4b232"],["#d95527","#ee9633","#de7626"],["#733864","#943d67","#562e55"]][e+1];for(let r=0;r<39;r++){let o=r>=24,a=o?(r-24)%3:r%4,c=Math.floor(o?(r-24)/3:r/4),l=Ir(s),h=(a-(o?1:1.5))*.193+(Bn()-.5)*.012,u=Bn()*Lt,d=(c-(o?2:2.5))*.19+(Bn()-.5)*.012,f=z(n,h,o?.272:.136,d,u);if(f.rotation.z=.18*D(u*4),$(f,l,0,0,0,.097,.094,.096,!0),!!o&&(ct(f,Gs,[0,.078,0],[.009,.119,.003],.008,.006,5),r%3!==1)){let m=[.004,.103,0],g=[.098,.138,.012];Zt(f,"#536729",[m,[.047,.13,-.022],g,g,[.053,.106,.028],m])}}}else for(let s=0;s<4;s++){let r=ro(n,e===0?"mullet":"fish");r.position.set(0,.046,.392-.271*s),r.rotation.y=dt+.14*(Bn()-.5),r.scale.set(1.14,1,.91)}}}function Qb(i,t,e,n,s,r){y1(i,t,e,n,s,r);let o=["#a84930","#486c6a","#bd7841","#994c37"][s%4];H(i,Ir(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,e/2,0,t,e,n),H(i,o,0,.57,0,t+.048,1.14,n+.047);for(let l of[.17,1.11,1.24,e-.1])H(i,l===.17?Mo:l===1.24?o:Hs,0,l,0,t+.145,l===.17?.34:.089,n+.145);for(let l of[-1,1])for(let h=0;h<Math.floor(e/.482);h++)H(i,h%2?Hs:Mo,l*(t/2-.154),.24+h*.482,n*.5,.39,.468,.23);let a=-Math.min(t*.195,t/2-1.36),c=z(i,a,0,n/2);H(c,bg,0,1.5,.026,1.95,2.95,.089);for(let l=-4;l<=4;l++)H(c,l%2?qu:"#91502e",l*.202,1.59,.093,.192,2.71,.055);for(let l of[-1,1]){H(c,Hs,l*.999,1.62,.147,.254,2.94,.33),H(c,Gs,0,1.64+.822*l,.133,1.78,.123,.055);for(let h of[-1,1]){let u=z(c,l*.759,1.64+h*.822,.167);H(u,"#473a30",0,0,0,.314,.149,.023);for(let d of[-1,1])$(u,"#c69b5c",d*.091,0,.012,.028)}H(c,"#64402a",l*.197,1.533,.145,.136,.231,.053),$(c,Fa,l*.197,1.552,.162,.082)}H(c,Hs,0,3.06,.142,2.429,.32,.42);for(let l=0;l<3;l++)H(c,l%2?Mo:Hs,0,.085+.17*l,.517-l*.166,3.19-l*.22,.17,1.141-.33*l);if(s===0){ct(c,Gs,[1.18,2.84,.09],[1.18,2.84,1.15],.049),we(c,Fa,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let l of[-1,1]){let h=.722+.38*l;for(let u of[-1,1])ct(c,Fa,[1.18,2.13,h],[1.18,1.772,h+u*.138],.014);nt(c,Fa,1.18,1.761,h,.105,.05,.176)}}for(let l of[-1,1]){let h=n*.22;Zt(i,Mo,[[t/2*l,e,-n/2],[t/2*l,e,n/2],[t/2*l,e+h,0]]);let u=Math.atan2(h,n/2),d=n*.59,f=z(i,0,e+h-d*.5*D(u),d*.5*X(u)*l);f.rotation.x=u*l,H(f,"#923f29",0,0,.014*l,t+.53,.166,d-.056);let m=Math.floor((t+.53)/.348);for(let g=0;g<=m;g++)nt(f,Ir([Xu,"#db7444","#ce5833"]),-t/2-.26+g*(t+.52)/m,.08,0,.131,d,.134,7).rotation.x=dt/2;for(let g=0;g<m;g++){let x=(g+.5)*(t+.52)/m-t/2-.26;for(let p=-2;p<=2;p++)H(f,Ir(["#c45835","#b64c2d","#c5623d"]),x,.094,d*.195*p,.245,.038,.193*d)}for(let g=1;g<6;g++)H(f,"#b44e30",0,.093,n*.102*(g-3),t+.61,.073,.048)}nt(i,Xu,0,e+n*.22+.132,0,.163,t+.91,.163,10).rotation.z=dt/2}function Kb(i){for(let[t,e,n,s]of[[.13,1.592,.26,Mo],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,Hs],[.75,1.319,.029,"#409c99"],[.943,.324,.51,Mo],[1.34,.266,.38,Hs],[1.55,.714,.111,Mo],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,Hs]])nt(i,s,0,t,0,e,n,e,22);for(let t=0;t<22;t++){let e=z(i,0,0,0,t*Lt/22);H(e,t%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),H(e,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=dt/4,$(e,"#db9e5c",0,.458,1.432,.072,.072,.027);let n=.48+Bn()*.72;nt(e,"#ffe094",0,.769,n,.039,.009,.039,7)}}function Mg(i){let t=z(i),e=z(i),n=[],s=[],r=Cm(i),o=R1(i,r.night),a=Ca(i,-9.85,-1.5,-dt/2),c=P1(a),h=[Ca(i,-10.7,-7.56,-.43,1.58,!0),Ca(i,-21,-10,1.48,1.31,!0),Ca(i,-18,20,1.97,1.8,!0),Ca(i,-35,1,.5,1.45,!0)],u=(Y,Q,B,W)=>ss(i,Y,.013,Q,B,W),d=new Map;function f(Y,Q,B,W,pt={}){let vt=[Q.position.x,Q.position.z],ht={id:Y,root:Q,point:vt,verbs:W,...B,...pt};return d.set(Y,ht),Q.userData.targetId=Y,ht}f("boat",a,Xf.boat,["board"],{landing:lo});function m(Y,Q,B={}){let W=Xf[Y],pt=W.verb?Y:Y+"-"+d.size;return f(pt,Q,W,W.verb?["inspect"]:[],{kind:Y,...B})}function g(Y,Q,B,W,pt,vt,ht){let Ot=z(i,Q,0,B,W);pt(Ot),Bt(Ot);let lt=Y==="house"?new ti().setFromObject(Ot):void 0;return m(Y,Ot,{w:vt,d:ht,yaw:W,bounds:lt}),vt&&(n.push([Q,B,vt,ht]),u(Q,B,vt*3,(ht||vt)*3)),Ot}let{west:x,east:p,north:v,south:_}=qe,y=mg(i);pg(i,n,{crate:Yf,pot:qf,lights:r}),tc(y.material),H(t,"#ac8863",(x+p)/2,-.816,(v+_)/2,p-x,1.582,_-v);for(let Y=v;Y<_;Y++){H(t,Hs,-5.474,-.145,Y+.5,.372,.318,.98);for(let Q=0;Q<3;Q++)H(t,Q?"#977757":"#c59969",-5.493,-.526-Q*.48,Y+.494,.272,.461,.973)}for(let Y=0;Y<13;Y++)H(t,Ir([qu,Ws,"#aa6d3b"]),-5.671-Y*.348,-.091,-3.6,.331,.182,2.26);for(let Y=1;Y<13;Y++)for(let Q of[-1,1]){let B=-5.671-Y*.348;nt(t,"#504138",B,.001,-3.6+Q*.817,.025,.011,.025,6),H(t,"#905931",B+.09,.002,-3.6+Q*.46,.011,.005,.26+Bn()*.63)}Ns(t,-6.94,.022,-4.32,.217);for(let Y of[-6.25,-8.234,-9.862])for(let Q of[-4.72,-2.48])nt(t,Gs,Y,-.619,Q,.153,2.24),nt(t,"#b98550",Y,.506,Q,.133,.015,.133,10),nt(t,qu,Y,.523,Q,.065,.019,.065,8),v1(z(t,Y,.208,Q,Y+Q)),n.push([Y,Q,.335]);m("mosaic",ag(i,2.189,1.484));for(let[Y,[Q,B,W,pt,vt,ht]]of Am.entries()){let Ot=Math.abs(ht)===1,lt=g("house",Q,B,ht*dt/2,bt=>Qb(bt,W,pt,vt,Y,r),(Ot?vt:W)/2+.25,(Ot?W:vt)/2+.25);if(Y!==0&&Y!==8){let bt=lt.localToWorld(Tt(-Math.min(W*.195,W/2-1.36)+1.038,2.51,vt/2+.31));r.lantern(bt.x,bt.y,bt.z,lt.rotation.y)}Y%4===0&&og(lt,W*.201,2.34,vt/2+.019,W*.415);let L=lt.localToWorld(Tt(-Math.min(W*.195,W/2-1.36),0,vt/2+.53));n.push([L.x,L.z,Ot?.82:1.84,Ot?1.84:.82])}g("fish",-3.978,1.411,1.22,Y=>vg(Y,!1),1.364,1.956),g("fruit",...Tm,-2.98,Y=>vg(Y,!0),1.96,1.26);for(let[Y,Q,B]of xu)g("tree",Y,Q,0,W=>{Hf(W,.69),Lu(z(W,0,.143,0),0,0,B,Math.min(.65,.54/B))},.99);for(let[Y,Q]of yu)g("cypress",Y,Q,0,B=>{Hf(B,.445),Du(z(B,0,.14,0),4.2+Bn()*1.9)},.714);for(let Y of[4.65,7.98])g("column",Y,-4.73,0,Q=>Sr(Q,0,0),.7);for(let Y of[4.65,7.98])r.lantern(Y,2.32,-4.464);nt(t,Gs,-6.25,1.49,-4.72,.095,2.04,.089),nt(t,Ws,-6.25,2.52,-4.72,.13,.08),r.lantern(-6.25,2.02,-4.72,dt);for(let Y of[-4.39,-8.73])for(let Q of[-1,1])g("banner",mu[0]+Q*2.53,Y,0,B=>M1(B,-Q),.449);g("temple",mu[0],-19.36,0,w1,4,.68);for(let[Y,Q,B,W]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])g(W?"flowers":"pot",Y,Q,0,pt=>{qf(pt,0,0,0,B),W&&Iu(pt,0,B*2.31,0,B*2.91)},B+.19);for(let[Y,Q,B]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])g("crate",Y,Q,0,W=>{for(let pt=0;pt<B;pt++)Yf(W,0,pt*.876,0);B===1&&Y<0&&Q<-2&&Ns(z(W,0,0,0,Y+Q),0,.893,0,.215)},.714,.714);for(let[Y,Q]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])g("barrel",Y,Q,0,B=>Mr(B,0,0),.66);let[b,M]=mu,T=z(i,b,0,M);Kb(T),n.push([b,M,1.799]),u(b,M,5.15);for(let[Y,Q]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])nt(T,"#bb8043",0,Y,0,Q,.044,Q,24);let C=[],S=z(T,0,1.688,0,-.831),w="#347c74",A="#65aca0";we(S,w,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),$(S,w,-.069,.447,.279,.153,.147,.181,!0),ct(S,A,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let Y of[-1,1])$(S,Fa,Y*.123-.059,.454,.342,.018),Zt(S,w,[[Y*.096-.059,.491,.2],[Y*.351,.321,-.048],[Y*.101,.428,.015]]);Zt(S,w,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let Y=0;Y<8;Y++){let Q=z(T,0,0,0,Lt*Y/8);we(Q,"#9be8e4",Array.from({length:9},(B,W)=>[0,1.632-.873*(W/8)**2,.631+.487*W/8]),.027,.014);for(let B=0;B<3;B++){let W=Y*Lt/8+B*.07,pt=vn(i,new lr(.045,0),new Te({color:"#d4ffef"}),b+D(W)*1.118,.768,M+X(W)*1.118);C.push(pt)}}Bt(T),m("fountain",T);for(let Y=0;Y<29;Y++){let Q=-76+Y*5.6;$(e,Ir(["#878962","#96866e","#728068"]),-42-Bn()*8,-2,Q,7+Bn()*7,4+Bn()*9,8,!0)}for(let[Y,Q]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){$(e,"#b0976f",Y,-1.6,Q,7.39,3.26,6,!0);for(let B=0;B<9;B++)$(e,Ir(["#65723e","#4a5b3b","#576631"]),Y+Bn()*6-3,1.1,Q+Bn()*5-2.5,.41,2+Bn()*2,.453,!0)}Bt(e),Bt(t),tc(t.children[0].material);function R(Y,Q,B,W,pt){let vt=Vs(i,{outfit:1,...pt});vt.root.position.set(Y,Dn(Y,Q),Q),vt.root.rotation.y=B;let ht=f(W,vt.root,Wf[W],["talk"],{...vt,name:W,x:Y,z:Q,yaw:B});return s.push(ht),!Kl[W]&&!["Nikos","Bion","Ione","Damaris"].includes(W)&&n.push([Y,Q,.414]),ht}R(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),R(4.11,-2.38,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),R(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),R(6.3,-4.28,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),R(15.46,7.11,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),R(16.427,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),R(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2}),R(1.82,8.97,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),R(...Gi(.04,.81),dt,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let N=_g(i,n,f,d,r),F=z(i,-2.4,0,3.326,.383);$(F,"#c06427",0,.196,0,.114,.115,.262,!0);for(let Y of[-1,1])for(let Q of[-1,1])ct(F,"#e99550",[.066*Y,.174,.147*Q],[.072*Y,.012,.158*Q],.046,.031);we(F,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Bt(F);let U=z(F,0,.305,.177);$(U,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let Y of[-1,1]){nt(U,Y>0?"#c66527":"#468098",Y*.071,.126,0,.053,.119,.003,5),$(U,"#f7c284",Y*.029,-.008,.118,.042,.037,.031,!0),$(U,"#ffe986",Y*.049,.039,.111,.022,.024,.012,!0),$(U,Zf,Y*.049,.039,.121,.009,.023,.005,!0);for(let Q of[-1,1])ct(U,"#ebddae",[Y*.034,-.015,.143],[Y*.152,Q*.021,.175],.002)}$(U,"#723b33",0,.007,.15,.017,.012,.009),Bt(U);let k=z(U);$(k,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),$(k,Zf,-.107,-.039,.167,.009);for(let Y of[-1,1])$(k,"#50808c",.197,-.052+.025*Y,.132,.048,.027,.013).rotation.z=Y*.65;Bt(k),s.push(f("cat",F,Wf.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let Z=yg(i,f,d,n,r),O=dg(i,n,f,{pot:qf,crate:Yf,lights:r}),tt=eg(i,r.night),rt=cg(i,O.shade,r.night);rt.ground.push(y);let ut={Phaon:{form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[Y,Q]of Object.entries(ut)){let[B,W,,pt]=Kl[Y].stops[0];R(B,W,pt,Y,Q)}let yt=Fm(n);for(let Y of s)Kl[Y.id]&&(Y.step=ig(yt,Kl[Y.id]));let Pt=d.get("cat");return Pt.z=3.326,Pt.animate=Y=>{let Q=Z.fed;k.visible=!Q,U.rotation.x=Q?.46+.14*D(Y*5):.07*X(Y*2)},{sites:Z,lights:r,ground:rt.ground,landmarks:O.landmarks,boat:a,talk:s,targets:d,ritual:N,nav:yt,animate(Y,Q,B,W,pt,vt){rt.update(Y,vt),O.update(Y),tt(Y,vt),c(Y,Q,W);for(let ht of[a,...h])I1(ht,Y);o(Y,a,B,vt);for(let[ht,Ot]of C.entries())Ot.position.y=.743+.134*Math.abs(D(Y*4.48+ht));for(let ht of s){if(ht.directed)continue;let Ot=ht.root.position,lt=ht.id===pt,L=Math.hypot(vt.x-Ot.x,vt.z-Ot.z),bt=ht===Pt&&Z.fed?1.376:ht.yaw,gt=0;ht.step&&([gt,bt]=ht.step(ht,Q,vt,lt),Ot.set(ht.point[0],Dn(...ht.point),ht.point[1])),lt&&L<2.7&&(bt=Math.atan2(vt.x-Ot.x,vt.z-Ot.z));let mt=Un(ht.root.rotation.y,bt);if(ht.step){let Rt=Math.max(-4.12,Math.min(4.12,mt*7));ht.root.rotation.y+=Math.sign(mt)*Math.min(Math.abs(mt),Math.abs(Rt)*Q);let ae=Un(bt,Math.atan2(vt.x-Ot.x,vt.z-Ot.z)),K=!lt&&L<3.2&&Math.abs(ae)<1.32?.56*ae:0,et=ht.motion;et.look=(et.look||0)+(Math.max(-.72,Math.min(.72,mt*.72+K))-(et.look||0))*(1-Math.exp(-9*Q)),et.turn=(et.turn||0)+(Rt/4.12-(et.turn||0))*(1-Math.exp(-7*Q)),et.manner=D(ht.x*4.76+ht.z*.59)}else ht.root.rotation.y+=mt*(1-Math.exp(-10*Q));L>40&&!lt||(ht.animate?.(Y+ht.z,Q,gt,!1,ht.greet>Y),ht.id==="Nikos"&&ht.point[1]<-14&&!lt&&(ht.reachForward(.85),ht.sockets.head.rotation.x=.21+.044*D(Y*2)))}}}}var ie=i=>document.getElementById(i),jf=ie("game"),So;try{So=new ha({canvas:jf,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw ie("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}So.shadowMap.enabled=!0;So.shadowMap.type=hh;var On=new Ms,Ur=new fn(36,1,.24,69);On.background=new Vt("#cce5eb");On.fog=new al("#d6e3db",16,64);var Yu=new Ss("#e0ebff","#e6c0b5",1.425);On.add(Yu);var ji=new Bi("#ffe5ba",2.827),nd=Tt(-10,16,6).normalize(),Ag=Tt(0,1,0).cross(nd).normalize(),tM=nd.clone().cross(Ag);function eM(i){let t=34/Jf,e=ji.target.position.copy(i);for(let n of[Ag,tM]){let s=e.dot(n);e.addScaledVector(n,Math.round(s/t)*t-s)}ji.position.copy(e).addScaledVector(nd,31)}On.add(ji.target);ji.castShadow=!0;Object.assign(ji.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var Jf=innerWidth<720?1024:2048;ji.shadow.mapSize.set(Jf,Jf);ji.shadow.normalBias=.023;ji.shadow.bias=-24e-5;On.add(ji);var lc=tg(),Jn=Mg(On),{boat:qs,nav:nM}=Jn,Zu=ie("night");function iM(i){Jn.lights.setNight(i),Zu.setAttribute("aria-pressed",String(i)),Zu.title=i?"Switch to day":"Switch to night"}Zu.onclick=()=>iM(Zu.getAttribute("aria-pressed")!=="true");var sM=new Vt("#ffe6c2"),rM=new Vt("#9bbcff"),oM=new Vt("#e0ebff"),aM=new Vt("#849ddd"),lM=new Vt("#e6c0b5"),cM=new Vt("#70648f"),hM=new Vt("#d6e3db"),uM=new Vt("#202f50");function fM(){let i=Jn.lights.night.value;Yu.color.copy(oM).lerp(aM,i),Yu.groundColor.copy(lM).lerp(cM,i),Yu.intensity=1.404-.791*i,ji.color.copy(sM).lerp(rM,i),ji.intensity=2.78-2.094*i,On.fog.color.copy(hM).lerp(uM,i),On.background.copy(On.fog.color),On.fog.far=64-16*i}var js=e1({getItem:i=>localStorage.getItem(i),setItem:(i,t)=>localStorage.setItem(i,t)}),Oa={...vr};try{let i=js.look;for(let[t,e]of Object.entries({...mi,..._r}))Number.isInteger(i?.[t])&&e[i[t]]&&(Oa[t]=i[t])}catch{}var Oe=z(On,0,0,.29),cs=Vs(Oe,Oa);Oe.rotation.y=-.05;var gn=0,Xs=[],ac=!1,Ge=!1,Js=!1,Ri=!1,Pr=0,$f=null,Lr=Oe.rotation.y,id=.095,Qf=0,za=!1,Ba=!1,Kf=0,hc=1,Sn=zm(nM,Jn.targets),Ys=Hm(On,Jn,js,Sn),Dr=O1(Ur,Jn),Eg=D1(ie("map"),Jn),dM=L1(Jn,Oe,Ur),Zs=z(On),Cg=new Te({color:"#fff2a0",side:Se}),pM=new Te({color:"#9b5124",side:Se});function td(i,t,e,n,s,r){let o=new me(new Fi(i,t,32,1,e,n),s);o.rotation.x=-dt/2,o.position.y=r,Zs.add(o)}td(.07,.107,0,dt*2,Cg,.003);for(let i=0;i<4;i++){let t=i*dt/2;td(.255,.34,t+.09,dt/2-.18,pM,0),td(.276,.321,t+.11,dt/2-.22,Cg,.004)}Zs.visible=!1;var Rg=0;function Ig(i){Zs.visible=!!i,Rg=gn,i&&Zs.position.set(i[0],Ge?ho+.133:Dn(...i)+.036,i[1])}function Pg(){So.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),So.setSize(innerWidth,innerHeight,!1),Ur.aspect=innerWidth/innerHeight,Ur.updateProjectionMatrix()}Pg();addEventListener("resize",Pg);function $u(){if(Ri){hc=1,id=-.435;return}Dr.reset()}ie("north").onclick=$u;ie("pace").onclick=()=>{ac=!ac,Sn.send({type:"pace",running:ac}),ie("pace").setAttribute("aria-pressed",ac),ie("pace").title=ac?"Walk":"Run",ie("pace").setAttribute("aria-label",ie("pace").title)};var Lg=Gm(ie("chat"),js.recent,()=>ri.leave()),{say:zn}=Lg;function Dg(i,t=null){Xs=i,$f=t,Ig(Xs.at(-1))}var wo=[-9.85,-1.5],jn;function kg(i){let t=Oe.getWorldPosition(Tt());On.attach(Oe),jn={toSea:i,start:t,elapsed:0},Lr=i?-.31:dt-.31,ie("sail").disabled=ie("edit").disabled=!0,on.refresh()}function mM(i){let{toSea:t,start:e}=jn;jn.elapsed+=i;let n=Qt(jn.elapsed/.53,0,1),s=t?qs.localToWorld(Tt(0,.235,0)):Tt(lo[0],0,lo[1]);Oe.position.copy(e).lerp(s,n),Oe.position.y+=D(n*dt)*.43,Oe.rotation.y+=Un(Oe.rotation.y,Lr)*(1-Math.exp(-16*i)),cs.animate(gn,i,i*1.16),n>=1&&(jn=null,ie("sail").disabled=ie("edit").disabled=!1,gM(t))}function gM(i){Ge=i,Js=!1,Pr=0,ie("sail").title=Ge?"Return to dock":"Board skiff",ie("pace").hidden=ie("edit").hidden=Ge,on.refresh(),ie("sail").setAttribute("aria-label",ie("sail").title),Ge?(qs.add(Oe),Oe.position.set(0,.235,0),Oe.rotation.set(0,0,0),Lr=-dt/2,$u()):(On.add(Oe),Oe.position.set(lo[0],0,lo[1]),Lr=dt/2,Oe.rotation.set(0,Lr,0),qs.rotation.y=-dt/2,qs.position.x=wo[0],qs.position.z=wo[1],Sn.send({type:"stop"}),zn("Back on the pier."))}function xM(){Js||jn||(Ge?(Js=!0,Dg([[wo[0],-.03],wo],()=>kg(!1)),zn("Heading back to the pier\u2026")):uc({type:"act",id:"boat",verb:"board"}))}ie("sail").onclick=()=>kr({verb:"board"});var as=ie("menu"),ls=ie("tag"),Ug=ie("conversation");function Ao(){as.hidden=ls.hidden=!0}document.addEventListener("pointerdown",i=>{as.contains(i.target)||Ao()});var ri=B1({account:js,world:Jn,view:Dr,anchor:Oe,camera:Ur,choose:kr,say:zn,player:()=>cs,clock:()=>gn,release(){Sn.send({type:"release"}),on.refresh(),Lg.bottom()},closeJournal:()=>on.collapse(),clear(){on.close(),Ao()}}),sd=ri.leave,on=x1({fight:Ys.fight,account:js,world:Jn,player:()=>cs,travel:Sn,choose:kr,say:zn,away:()=>!!(Ge||jn||Js),journal:ri.showJournal,menu:Fg,tip(i,t,e){if(!i||!as.hidden){ls.hidden=!0;return}ed=null,ls.textContent=i,ls.hidden=!1,rd(ls,t+12,e>64?e-ls.offsetHeight-10:e+18)},clear:Ao});function uc(i){if(i.verb==="attack"&&Ys.fight.attacking&&Ys.fight.active.id===i.id)return;Ys.fight.interrupt(),Sn.send(i)||(Sn.send({type:"stop"}),zn("There\u2019s no clear way to get close enough.")),Ig(Sn.view.route?.steps.at(-1)?.b)}function yM(i){let t=Jn.targets.get(i.id);switch(i.verb){case"attack":Ys.fight.engage(i.id,Sn.snapshot.point)||(Sn.send({type:"release"}),zn("It slipped away."));break;case"board":kg(!0);break;case"trade":case"fish":case"cook":case"pickup":on.arrive(i),Sn.send({type:"release"});break;case"feed":ri.bowl();break;case"talk":ri.speak(t);break;case"pet":t.pets=(t.pets??0)+1,zn(t.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),Sn.send({type:"release"});break;case"inspect":if(t.id==="arch"&&ri.atArch()||t.id==="counter"&&ri.atCounter())break;t.line=((t.line??-1)+1)%t.lines.length,zn(t.lines[t.line],t.name),Sn.send({type:"release"});break;case"miss":zn("They\u2019ve moved on. Try again.")}}function _M(i){if(Js)return;Rf(...i)||zn("Stay inside the bay. Select Return to dock to go ashore.");let t=[Qt(i[0],-30,-8.17),Qt(i[1],-.03,17)];Dg(qs.position.z<-.04?[[wo[0],-.03],t]:[t])}function kr(i){if(Ao(),Ri&&i?.verb==="build"){Rn.build=i.id,cc=To[i.id].motion;for(let s of ju)s();return}if(!i||Ri||jn||Js||ri.locked)return;let{verb:t,id:e,point:n}=i;if(t==="attack"&&Ys.unlock(),!(Ge&&!["sail","board","examine"].includes(t)))switch(t!=="examine"&&on.stop(),on.close(),sd(),t){case"walk":uc({type:"walk",point:n});break;case"examine":{let s=Jn.targets.get(e);zn(s.examine,s.name);break}case"board":xM();break;case"sail":_M(n);break;case"stopWork":break;case"edit":cd();break;default:uc({type:"act",id:e,verb:t})}}function Ng(i,t){if(i.textContent=t.label,t.name){let e=document.createElement("b");e.textContent=t.name,i.append(" ",e)}}function rd(i,t,e){i.style.left=Qt(t,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=Qt(e,5,innerHeight-i.offsetHeight-5)+"px"}function Fg(i,t,e,n){if(!i.length)return;ls.hidden=!0;let s=document.createElement("small");s.textContent=n||"Choose action",as.classList.toggle("itemActions",!!n),as.replaceChildren(s);for(let r of[...i,{label:"Cancel"}]){let o=document.createElement("button");Ng(o,r),o.onclick=()=>{Ao(),r.run?r.run():r.verb&&kr(r)},as.append(o)}as.hidden=!1,rd(as,t-24,e-17)}var ed,vM=l1(jf,{pick:(i,t,e)=>{if(Ri&&za){let s=lc.pickBuild(i);return s===void 0?[]:[{id:s,label:"Select",name:mi.build[s],verb:"build"}]}if(Ri||jn||Js||ri.locked)return[];let n=dM(i,t,e,Ge);return on.working&&n[0]?.verb==="edit"&&n.unshift({verb:"stopWork",label:on.working}),n},hover(i,t,e){let n=i?.[0],s=n&&as.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(ls.hidden=!s,jf.style.cursor=s?"pointer":"",s){let r=n.label+n.name;ed!==r&&(Ng(ls,n),ed=r),rd(ls,t+16,e-45)}},dismiss:Ao,choose:kr,options:Fg,drag(i,t){Ri?id+=i*.013:Dr.drag(i,t)},zoom(i){Ri?(za&&i<1&&ld(!1),hc=Qt(hc*i,.321,1.18)):Dr.zoomBy(i)}});ie("map").onclick=i=>{let t=Eg.pick(i);if(!t){$u();return}if(Ge&&!Rf(...t)&&!Js){zn("Choose a spot in the bay, or return to dock.");return}if(!Ge){for(let[e,n]of Object.entries(sn))if(Math.hypot(t[0]-n.point[0],t[1]-n.point[1])<.87){kr({verb:"fish",id:e});return}}if(!Ge&&t[0]<-5.6&&Math.abs(t[1]+3.6)>1.15){Math.hypot(t[0]-wo[0],t[1]-wo[1])<1.65?kr({verb:"board"}):zn("The skiff is tied up beside the pier.");return}kr({verb:Ge?"sail":"walk",point:t})};function od(i){ie("editor").classList.toggle("colors",i),ie("colors").setAttribute("aria-pressed",i),ie("body").setAttribute("aria-pressed",!i),ie("fields").scrollTop=0}ie("colors").onclick=()=>od(!0);ie("body").onclick=()=>od(!1);var Rn,To=[],cc,bM={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},MM={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},ju=[];for(let[i,t]of Object.entries(bM)){let o=function(a,c,l){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",c),h.title=c,h.onclick=()=>{l(),ad()},s.append(h),h},e=mi[i]||_r[i],n=document.createElement("div"),s=document.createElement("div");n.className=mi[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=t,n.append(r,s),ie("fields").append(n),mi[i]){let a=document.createElement("span");o("\u2039","Previous "+t,()=>Rn[i]=(Rn[i]+e.length-1)%e.length),s.append(a),o("\u203A","Next "+t,()=>Rn[i]=(Rn[i]+1)%e.length),ju.push(()=>a.textContent=e[Rn[i]])}else e.forEach((a,c)=>{let l=o("",t+" \xB7 "+MM[i][c],()=>Rn[i]=c);l.style.setProperty("--swatch",a),ju.push(()=>l.setAttribute("aria-pressed",Rn[i]===c))})}function ad(){for(let i of To)fu(i.root);To=za?mi.build.map((i,t)=>{let e=t===Rn.build?cc:{...cc},n=Vs(lc.scene,{...Rn,build:t},{motion:e});return n.root.position.x=(t-1)*lc.spacing,n}):[Vs(lc.scene,Rn,{motion:cc})];for(let i of ju)i()}var Bg=document.querySelectorAll("#preview [data-motion]");function Og(i){Ba=i,ie("freeze").textContent=Ba?"Resume":"Pause",ie("freeze").title=Ba?"Resume animation":"Pause the pose",ie("freeze").setAttribute("aria-pressed",Ba)}function zg(i){Qf=i,Og(!1),Bg.forEach((t,e)=>t.setAttribute("aria-pressed",e===i))}function ld(i){za=i,hc=1,ie("compare").setAttribute("aria-pressed",i),ie("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",ad()}Bg.forEach((i,t)=>i.onclick=()=>zg(t));ie("compare").onclick=()=>ld(!za);ie("freeze").onclick=()=>Og(!Ba);function cd(i=!1){if(Ys.fight.active){zn("Get clear of the fight first.");return}Ge||Ri||jn||(on.stop(),on.close(),Rn=i?{...vr}:{...Oa},Kf=0,cc={},sd(),uc({type:"stop"}),Pr=0,Ri=!0,Oe.visible=!1,ie("tag").hidden=!0,ie("preview").hidden=ie("editor").hidden=!1,document.body.classList.add("edit"),$u(),od(!1),zg(0),ld(i||location.hash==="#builds"))}ie("edit").onclick=()=>cd();function hd(i){for(let t of To)fu(t.root);To=[],i&&(Oa=Rn,fu(cs.root),cs=Vs(Oe,Oa),js.look=Oa,js.save()||zn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),Oe.visible=!0,Ri=!1,on.refresh(),ie("preview").hidden=ie("editor").hidden=!0,document.body.classList.remove("edit")}ie("cancel").onclick=()=>hd(!1);ie("done").onclick=()=>hd(!0);ie("dice").onclick=()=>{for(let[i,t]of Object.entries({...mi,..._r}))Rn[i]=Math.floor(Math.random()*t.length);Rn.form&&(Rn.beard=0),ad()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!ie("tablet").open)if(Ri)hd(!1);else if(!as.hidden)Ao();else if(ri.locked||!Ug.hidden)sd();else{if(on.close()||on.stop()||on.collapse())return;!Ge&&!jn&&(on.stop(),uc({type:"stop"}))}});function SM(i,t){if(jn){mM(i);return}if(!Ge){let o=Sn.view.metres,a=Sn.advance(t),c=Sn.view;Oe.position.set(c.point[0],Dn(...c.point),c.point[1]),Oe.rotation.y+=Un(Oe.rotation.y,c.heading)*(1-Math.exp(-17*i)),cs.animate(gn,i,c.metres-o,c.running),c.route||(Zs.visible=!1);for(let l of a)yM(l);return}let e=qs,n=qs.position;Pr+=(Xs.length?4.82-Pr:-Pr)*(1-Math.exp(-4*i));let r=Pr*i;for(;Xs.length&&r>0;){let[o,a]=Xs[0],c=o-n.x,l=a-n.z,h=Math.hypot(c,l);h>.001&&(Lr=Math.atan2(c,l));let u=Math.min(r,h);if(h>0&&(n.x+=c/h*u,n.z+=l/h*u),r-=u,u>=h)Xs.shift();else break}if(Ge&&n.z<-.026&&(Lr=-dt/2),e.rotation.y+=Un(e.rotation.y,Lr)*(1-Math.exp(-5*i)),!Xs.length){Zs.visible=!1,Pr=0;let o=$f;$f=null,o?.()}cs.animate(gn,i,0)}var Sg=-1,wg,Tg;function wM(i){let t=Sn.view,e=Ge?Xs:t.route?.steps.filter(r=>r.from+r.d>t.metres-t.route.base).map(r=>r.b)??[];if((t.route||Xs.length||gn-Sg>.09||wg!==Dr.yaw||Tg!==Oe.rotation.y)&&(Sg=gn,wg=Dr.yaw,Tg=Oe.rotation.y,Eg.draw(i,Dr.yaw,Ge?qs.rotation.y:Oe.rotation.y,e,Ge,js.life.tick)),Zs.visible){let r=1+.45*Math.exp(-10*(gn-Rg))+.045*D(gn*6);Zs.scale.setScalar(r),Zs.rotation.y=gn*.56}let n=Jn.targets.get(t.focus),s=ie("marker");if(s.hidden=!0,n?.height&&n.kind!=="beast"&&!Ge&&Ug.hidden&&!ri.locked){let r=n.root.position.clone();r.y+=n.height+.18,r.project(Ur),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*D(gn*4)+"px)")}}var Ju=performance.now();document.addEventListener("visibilitychange",()=>{Ju=performance.now()});function Vg(i){let t=Math.max(0,Math.min(i-Ju,500)),e=t*.001;if(Ju=i,gn+=e,Ri){let n=Ba?0:e;Kf+=n;for(let s of To)s.root.rotation.y=id,s.animate(Kf,n,[0,wu,Tu][Qf]*n,Qf===2);lc.render(So,Math.max(...To.map(s=>s.height)),hc,e,za?Rn.build:void 0)}else{SM(e,t);let n=Oe.getWorldPosition(Tt());eM(n),Jn.animate(gn,e,Ge?Pr/4.82:0,Ge&&!jn,Sn.view.focus,n),on.update(gn),Ys.update(gn,e,cs,on,zn,!!(on.working||Ge||jn||ri.locked));let s=ri.update(gn,e,Ge||jn||Js);Jn.lights.update(gn,e,n,cs,!on.fishing&&js.life.equipment.offhand?.id==="torch"),fM(),Dr.update(e,n,Ge,s),ri.project(),Ys.project(gn,Ur,n,cs),wM(n),vM(gn),So.render(On,Ur)}requestAnimationFrame(Vg)}(location.hash==="#builds"||location.hash==="#study")&&cd(location.hash==="#study");Vg(Ju);ie("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
