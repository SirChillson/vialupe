(()=>{var Jd=0,Du=1,Qd=2;var ku=1,uh=2,ns=3,bs=0,En=1,we=2,Es=0,Wr=1,vl=2,Uu=3,Nu=4,$d=5,or=100,Kd=101,tp=102,ep=103,np=104,ip=200,sp=201,rp=202,op=203,zc=204,Vc=205,ap=206,lp=207,cp=208,hp=209,up=210,fp=211,dp=212,pp=213,mp=214,fh=0,dh=1,ph=2,Xr=3,mh=4,gh=5,xh=6,yh=7,Fu=0,gp=1,xp=2,Cs=0,yp=1,_p=2,vp=3,bp=4,Mp=5,Sp=6,wp=7;var Ou=300,Qr=301,$r=302,_h=303,vh=304,bl=306,ts=1e3,sr=1001,Hc=1002,$n=1003,Tp=1004;var Ml=1005;var Tn=1006,bh=1007;var wi=1008,Bu=1008,zi=1009,zu=1010,Vu=1011,ia=1012,Mh=1013,fr=1014,Vi=1015,dr=1016,Sh=1017,wh=1018,sa=1020,Hu=35902,Gu=35899,Wu=1021,Xu=1022,Ti=1023,qo=1026,ra=1027,oa=1028,Th=1029,qu=1030,Ah=1031;var Eh=1033,Sl=33776,wl=33777,Tl=33778,Al=33779,Ch=35840,Rh=35841,Ih=35842,Ph=35843,Lh=36196,Dh=37492,kh=37496,Uh=37808,Nh=37809,Fh=37810,Oh=37811,Bh=37812,zh=37813,Vh=37814,Hh=37815,Gh=37816,Wh=37817,Xh=37818,qh=37819,Yh=37820,Zh=37821,jh=36492,Jh=36494,Qh=36495,$h=36283,Kh=36284,t0=36285,e0=36286;var Ka=2300,Gc=2301,Bc=2302,wu=2400,Tu=2401,Au=2402;var Ap=3200,n0=3201;var Yu=0,Ep=1,Rs="",je="srgb",qr="srgb-linear",tl="linear",Le="srgb";var Gr=7680;var Eu=519,Cp=512,Rp=513,Ip=514,Zu=515,Pp=516,Lp=517,Dp=518,kp=519,Wc=35044,El=35048;var ju="300 es",ki=2e3,el=2001;var Ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $0=Math.PI/180,Xc=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function n2(i,t){return(i%t+t)%t}function K0(i,t,e){return(1-e)*i+e*t}function Ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var le=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ss=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==m){let x=1-a,p=c*d+l*f+h*m+u*g,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,p*_);x=Math.sin(x*M)/b,a=Math.sin(a*M)/b}let y=a*_;if(c=c*x+d*y,l=l*x+f*y,h=h*x+m*y,u=u*x+g*y,x===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tu.copy(this).projectOnVector(t),this.sub(tu)}reflect(t){return this.sub(tu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tu=new H,Md=new Ss,he=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],x=s[3],p=s[6],_=s[1],v=s[4],y=s[7],b=s[2],M=s[5],T=s[8];return r[0]=o*g+a*_+c*b,r[3]=o*x+a*v+c*M,r[6]=o*p+a*y+c*T,r[1]=l*g+h*_+u*b,r[4]=l*x+h*v+u*M,r[7]=l*p+h*y+u*T,r[2]=d*g+f*_+m*b,r[5]=d*x+f*v+m*M,r[8]=d*p+f*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(eu.makeScale(t,e)),this}rotate(t){return this.premultiply(eu.makeRotation(-t)),this}translate(t,e){return this.premultiply(eu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eu=new he;function Ju(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function nl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=nl("canvas");return i.style.display="block",i}var Sd={};function Yo(i){i in Sd||(Sd[i]=!0,console.warn(i))}function Np(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wd=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i2(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Xo(s.r),s.g=Xo(s.g),s.b=Xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?tl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:t,whitePoint:n,transfer:tl,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var be=i2();function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Co,qc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Co===void 0&&(Co=nl("canvas")),Co.width=t.width,Co.height=t.height;let s=Co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Co}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vs(e[n]/255)*255):e[n]=vs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},s2=0,Zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nu(s[o].image)):r.push(nu(s[o]))}else r=nu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var r2=0,iu=new H,Gn=class i extends Ms{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=sr,s=sr,r=Tn,o=wi,a=Ti,c=zi,l=i.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=rr(),this.name="",this.source=new Zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case sr:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case sr:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Ou;Gn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,b=(p+1)/2,M=(h+d)/4,T=(u+g)/4,A=(m+x)/4;return v>y&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=T/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=A/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends Ms{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Gn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Yc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},il=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(t.matrixWorld),this.union(mc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ga),gc.subVectors(this.max,Ga),Ro.subVectors(t.a,Ga),Io.subVectors(t.b,Ga),Po.subVectors(t.c,Ga),$s.subVectors(Io,Ro),Ks.subVectors(Po,Io),Br.subVectors(Ro,Po);let e=[0,-$s.z,$s.y,0,-Ks.z,Ks.y,0,-Br.z,Br.y,$s.z,0,-$s.x,Ks.z,0,-Ks.x,Br.z,0,-Br.x,-$s.y,$s.x,0,-Ks.y,Ks.x,0,-Br.y,Br.x,0];return!su(e,Ro,Io,Po,gc)||(e=[1,0,0,0,1,0,0,0,1],!su(e,Ro,Io,Po,gc))?!1:(xc.crossVectors($s,Ks),e=[xc.x,xc.y,xc.z],su(e,Ro,Io,Po,gc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new H,new H,new H,new H,new H,new H,new H,new H],Pi=new H,mc=new Kn,Ro=new H,Io=new H,Po=new H,$s=new H,Ks=new H,Br=new H,Ga=new H,gc=new H,xc=new H,zr=new H;function su(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zr.fromArray(i,r);let a=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),c=t.dot(zr),l=e.dot(zr),h=n.dot(zr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var o2=new Kn,Wa=new H,ru=new H,Ui=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):o2.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wa.subVectors(t,this.center);let e=Wa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wa.copy(t.center).add(ru)),this.expandByPoint(Wa.copy(t.center).sub(ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ps=new H,ou=new H,yc=new H,tr=new H,au=new H,_c=new H,lu=new H,jo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ou.copy(t).add(e).multiplyScalar(.5),yc.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(ou);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yc),a=tr.dot(this.direction),c=-tr.dot(yc),l=tr.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ou).addScaledVector(yc,d),f}intersectSphere(t,e){ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){au.subVectors(e,t),_c.subVectors(n,t),lu.crossVectors(au,_c);let o=this.direction.dot(lu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;tr.subVectors(this.origin,t);let c=a*this.direction.dot(_c.crossVectors(tr,_c));if(c<0)return null;let l=a*this.direction.dot(au.cross(tr));if(l<0||c+l>o)return null;let h=-a*tr.dot(lu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Lo.setFromMatrixColumn(t,0).length(),r=1/Lo.setFromMatrixColumn(t,1).length(),o=1/Lo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d+g*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,g=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=g-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a2,t,l2)}lookAt(t,e,n){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),er.crossVectors(n,li),er.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),er.crossVectors(n,li)),er.normalize(),vc.crossVectors(li,er),s[0]=er.x,s[4]=vc.x,s[8]=li.x,s[1]=er.y,s[5]=vc.y,s[9]=li.y,s[2]=er.z,s[6]=vc.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],x=n[10],p=n[14],_=n[3],v=n[7],y=n[11],b=n[15],M=s[0],T=s[4],A=s[8],S=s[12],w=s[1],E=s[5],R=s[9],k=s[13],N=s[2],O=s[6],U=s[10],Q=s[14],B=s[3],K=s[7],nt=s[11],ct=s[15];return r[0]=o*M+a*w+c*N+l*B,r[4]=o*T+a*E+c*O+l*K,r[8]=o*A+a*R+c*U+l*nt,r[12]=o*S+a*k+c*Q+l*ct,r[1]=h*M+u*w+d*N+f*B,r[5]=h*T+u*E+d*O+f*K,r[9]=h*A+u*R+d*U+f*nt,r[13]=h*S+u*k+d*Q+f*ct,r[2]=m*M+g*w+x*N+p*B,r[6]=m*T+g*E+x*O+p*K,r[10]=m*A+g*R+x*U+p*nt,r[14]=m*S+g*k+x*Q+p*ct,r[3]=_*M+v*w+y*N+b*B,r[7]=_*T+v*E+y*O+b*K,r[11]=_*A+v*R+y*U+b*nt,r[15]=_*S+v*k+y*Q+b*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+g*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+x*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],_=u*x*l-g*d*l+g*c*f-a*x*f-u*c*p+a*d*p,v=m*d*l-h*x*l-m*c*f+o*x*f+h*c*p-o*d*p,y=h*g*l-m*u*l+m*a*f-o*g*f-h*a*p+o*u*p,b=m*u*c-h*g*c-m*a*d+o*g*d+h*a*x-o*u*x,M=e*_+n*v+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=_*T,t[1]=(g*d*r-u*x*r-g*s*f+n*x*f+u*s*p-n*d*p)*T,t[2]=(a*x*r-g*c*r+g*s*l-n*x*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*T,t[4]=v*T,t[5]=(h*x*r-m*d*r+m*s*f-e*x*f-h*s*p+e*d*p)*T,t[6]=(m*c*r-o*x*r-m*s*l+e*x*l+o*s*p-e*c*p)*T,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*T,t[8]=y*T,t[9]=(m*u*r-h*g*r-m*n*f+e*g*f+h*n*p-e*u*p)*T,t[10]=(o*g*r-m*a*r+m*n*l-e*g*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*T,t[12]=b*T,t[13]=(h*g*s-m*u*s+m*n*d-e*g*d-h*n*x+e*u*x)*T,t[14]=(m*a*s-o*g*s-m*n*c+e*g*c+o*n*x-e*a*x)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,g=o*h,x=o*u,p=a*u,_=c*l,v=c*h,y=c*u,b=n.x,M=n.y,T=n.z;return s[0]=(1-(g+p))*b,s[1]=(f+y)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+p))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(m+v)*T,s[9]=(x-_)*T,s[10]=(1-(d+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Lo.set(s[0],s[1],s[2]).length(),o=Lo.set(s[4],s[5],s[6]).length(),a=Lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Li.copy(this);let l=1/r,h=1/o,u=1/a;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=u,Li.elements[9]*=u,Li.elements[10]*=u,e.setFromRotationMatrix(Li),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ki,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===ki)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===el)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ki,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===ki)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===el)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Lo=new H,Li=new ge,a2=new H(0,0,0),l2=new H(1,1,1),er=new H,vc=new H,li=new H,Ad=new ge,Ed=new Ss,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},c2=0,Cd=new H,Do=new Ss,ms=new ge,bc=new H,Xa=new H,h2=new H,u2=new Ss,Rd=new H(1,0,0),Id=new H(0,1,0),Pd=new H(0,0,1),Ld={type:"added"},f2={type:"removed"},ko={type:"childadded",child:null},cu={type:"childremoved",child:null},yn=class i extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Ni,n=new Ss,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new he}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.multiply(Do),this}rotateOnWorldAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.premultiply(Do),this}rotateX(t){return this.rotateOnAxis(Rd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Pd,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bc.copy(t):bc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Xa,bc,this.up):ms.lookAt(bc,Xa,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(ms),this.quaternion.premultiply(Do.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),ko.child=t,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f2),cu.child=t,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),ko.child=t,this.dispatchEvent(ko),ko.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,t,h2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,u2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new H(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new H,gs=new H,hu=new H,xs=new H,Uo=new H,No=new H,Dd=new H,uu=new H,fu=new H,du=new H,pu=new _e,mu=new _e,gu=new _e,ys=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),gs.subVectors(n,e),hu.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(gs),c=Di.dot(hu),l=gs.dot(gs),h=gs.dot(hu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xs.x),c.addScaledVector(o,xs.y),c.addScaledVector(a,xs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,n),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),gs.subVectors(t,e),Di.cross(gs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Di.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Uo.subVectors(s,n),No.subVectors(r,n),uu.subVectors(t,n);let c=Uo.dot(uu),l=No.dot(uu);if(c<=0&&l<=0)return e.copy(n);fu.subVectors(t,s);let h=Uo.dot(fu),u=No.dot(fu);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Uo,o);du.subVectors(t,r);let f=Uo.dot(du),m=No.dot(du);if(m>=0&&f<=m)return e.copy(r);let g=f*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(No,a);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return Dd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Dd,a);let p=1/(x+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(Uo,o).addScaledVector(No,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function xu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=n2(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xu(o,r,t+1/3),this.g=xu(o,r,t),this.b=xu(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return be.workingToColorSpace(Ln.copy(this),t),Math.round(ye(Ln.r*255,0,255))*65536+Math.round(ye(Ln.g*255,0,255))*256+Math.round(ye(Ln.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=je){be.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(nr),this.setHSL(nr.h+t,nr.s+e,nr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(nr),t.getHSL(Mc);let n=K0(nr.h,Mc.h,e),s=K0(nr.s,Mc.s,e),r=K0(nr.l,Mc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Vt;Vt.NAMES=Fp;var d2=0,Fi=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Wr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Vc,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(n.blending=this.blending),this.side!==bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Vc&&(n.blendDst=this.blendDst),this.blendEquation!==or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ae=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var an=new H,Sc=new le,p2=0,Je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}};var sl=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rl=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},m2=0,Mi=new ge,yu=new yn,Fo=new H,ci=new Kn,qa=new Kn,xn=new H,ve=class i extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ju(t)?rl:sl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return yu.lookAt(t),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qa.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ci.min,qa.min),ci.expandByPoint(xn),xn.addVectors(ci.max,qa.max),ci.expandByPoint(xn)):(ci.expandByPoint(qa.min),ci.expandByPoint(qa.max))}ci.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xn.fromBufferAttribute(a,l),c&&(Fo.fromBufferAttribute(t,l),xn.add(Fo)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new H,c[A]=new H;let l=new H,h=new H,u=new H,d=new le,f=new le,m=new le,g=new H,x=new H;function p(A,S,w){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(E),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(E),a[A].add(g),a[S].add(g),a[w].add(g),c[A].add(x),c[S].add(x),c[w].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,S=_.length;A<S;++A){let w=_[A],E=w.start,R=w.count;for(let k=E,N=E+R;k<N;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new H,y=new H,b=new H,M=new H;function T(A){b.fromBufferAttribute(s,A),M.copy(b);let S=a[A];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(M,S);let E=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,S=_.length;A<S;++A){let w=_[A],E=w.start,R=w.count;for(let k=E,N=E+R;k<N;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new ge,Vr=new jo,wc=new Ui,Ud=new H,Tc=new H,Ac=new H,Ec=new H,_u=new H,Cc=new H,Nd=new H,Rc=new H,me=class extends yn{constructor(t=new ve,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Cc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_u.fromBufferAttribute(u,t),o?Cc.addScaledVector(_u,h):Cc.addScaledVector(_u.sub(e),h))}e.add(Cc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),Vr.copy(t.ray).recast(t.near),!(wc.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(wc,Ud)===null||Vr.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(kd.copy(r).invert(),Vr.copy(t.ray).applyMatrix4(kd),!(n.boundingBox!==null&&Vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let M=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);s=Ic(this,p,t,n,l,h,u,M,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let _=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);s=Ic(this,o,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let x=d[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,b=v;y<b;y+=3){let M=y,T=y+1,A=y+2;s=Ic(this,p,t,n,l,h,u,M,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let _=x,v=x+1,y=x+2;s=Ic(this,o,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function g2(i,t,e,n,s,r,o,a){let c;if(t.side===En?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bs,a),c===null)return null;Rc.copy(a),Rc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Rc);return l<e.near||l>e.far?null:{distance:l,point:Rc.clone(),object:i}}function Ic(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Tc),i.getVertexPosition(c,Ac),i.getVertexPosition(l,Ec);let h=g2(i,t,e,n,Tc,Ac,Ec,Nd);if(h){let u=new H;ys.getBarycoord(Nd,Tc,Ac,Ec,u),s&&(h.uv=ys.getInterpolatedAttribute(s,a,c,l,u,new le)),r&&(h.uv1=ys.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=ys.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};ys.getNormal(Tc,Ac,Ec,d.normal),h.face=d,h.barycoord=u}return h}var ar=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(g,x,p,_,v,y,b,M,T,A,S){let w=y/T,E=b/A,R=y/2,k=b/2,N=M/2,O=T+1,U=A+1,Q=0,B=0,K=new H;for(let nt=0;nt<U;nt++){let ct=nt*E-k;for(let bt=0;bt<O;bt++){let Pt=bt*w-R;K[g]=Pt*_,K[x]=ct*v,K[p]=N,l.push(K.x,K.y,K.z),K[g]=0,K[x]=0,K[p]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(bt/T),u.push(1-nt/A),Q+=1}}for(let nt=0;nt<A;nt++)for(let ct=0;ct<T;ct++){let bt=d+ct+O*nt,Pt=d+ct+O*(nt+1),Y=d+(ct+1)+O*(nt+1),j=d+(ct+1)+O*nt;c.push(bt,Pt,j),c.push(Pt,Y,j),B+=6}a.addGroup(f,B,S),f+=B,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Kr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=Kr(i[e]);for(let s in n)t[s]=n[s]}return t}function x2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var i0={clone:Kr,merge:Dn},y2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y2,this.fragmentShader=_2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=x2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ol=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new H,Fd=new le,Od=new le,dn=class extends ol{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xc*2*Math.atan(Math.tan($0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Od),e.subVectors(Od,Fd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oo=-90,Bo=1,jc=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Oo,Bo,t,e);s.layers=this.layers,this.add(s);let r=new dn(Oo,Bo,t,e);r.layers=this.layers,this.add(r);let o=new dn(Oo,Bo,t,e);o.layers=this.layers,this.add(o);let a=new dn(Oo,Bo,t,e);a.layers=this.layers,this.add(a);let c=new dn(Oo,Bo,t,e);c.layers=this.layers,this.add(c);let l=new dn(Oo,Bo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===el)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},al=class extends Gn{constructor(t=[],e=Qr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jc=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new al(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Es});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=Tn),new jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_s=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},v2={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ll=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new H,cl=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ki(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$o=class extends Fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zo,Ya=new H,Vo=new H,Ho=new H,Go=new le,Za=new le,Op=new ge,Pc=new H,ja=new H,Lc=new H,Bd=new le,vu=new le,zd=new le,hl=class extends yn{constructor(t=new $o){if(super(),this.isSprite=!0,this.type="Sprite",zo===void 0){zo=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qc(e,5);zo.setIndex([0,1,2,0,2,3]),zo.setAttribute("position",new cl(n,3,0,!1)),zo.setAttribute("uv",new cl(n,2,3,!1))}this.geometry=zo,this.material=t,this.center=new le(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vo.setFromMatrixScale(this.matrixWorld),Op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ho.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vo.multiplyScalar(-Ho.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Dc(Pc.set(-.5,-.5,0),Ho,o,Vo,s,r),Dc(ja.set(.5,-.5,0),Ho,o,Vo,s,r),Dc(Lc.set(.5,.5,0),Ho,o,Vo,s,r),Bd.set(0,0),vu.set(1,0),zd.set(1,1);let a=t.ray.intersectTriangle(Pc,ja,Lc,!1,Ya);if(a===null&&(Dc(ja.set(-.5,.5,0),Ho,o,Vo,s,r),vu.set(0,1),a=t.ray.intersectTriangle(Pc,Lc,ja,!1,Ya),a===null))return;let c=t.ray.origin.distanceTo(Ya);c<t.near||c>t.far||e.push({distance:c,point:Ya.clone(),uv:ys.getInterpolation(Ya,Pc,ja,Lc,Bd,vu,zd,new le),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Dc(i,t,e,n,s,r){Go.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Za.x=r*Go.x-s*Go.y,Za.y=s*Go.x+r*Go.y):Za.copy(Go),i.copy(t),i.x+=Za.x,i.y+=Za.y,i.applyMatrix4(Op)}var es=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=$n,h=$n,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ul=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wo=new ge,Vd=new ge,kc=[],Hd=new Kn,b2=new ge,Ja=new me,Qa=new Ui,fl=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ul(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Hd.copy(t.boundingBox).applyMatrix4(Wo),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Qa.copy(t.boundingSphere).applyMatrix4(Wo),this.boundingSphere.union(Qa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(n),t.ray.intersectsSphere(Qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wo),Vd.multiplyMatrices(n,Wo),Ja.matrixWorld=Vd,Ja.raycast(t,kc);for(let o=0,a=kc.length;o<a;o++){let c=kc[o];c.instanceId=r,c.object=this,e.push(c)}kc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,oa,Vi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bu=new H,M2=new H,S2=new he,Qn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bu.subVectors(n,e).cross(M2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||S2.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hr=new Ui,w2=new le(.5,.5),Uc=new H,Ko=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],x=r[10],p=r[11],_=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,f-h,p-m,b-_).normalize(),s[1].setComponents(l+o,f+h,p+m,b+_).normalize(),s[2].setComponents(l+a,f+u,p+g,b+v).normalize(),s[3].setComponents(l-a,f-u,p-g,b-v).normalize(),n)s[4].setComponents(c,d,x,y).normalize(),s[5].setComponents(l-c,f-d,p-x,b-y).normalize();else if(s[4].setComponents(l-c,f-d,p-x,b-y).normalize(),e===ki)s[5].setComponents(l+c,f+d,p+x,b+y).normalize();else if(e===el)s[5].setComponents(c,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){Hr.center.set(0,0,0);let e=w2.distanceTo(t.center);return Hr.radius=.7071067811865476+e,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uc.x=s.normal.x>0?t.max.x:t.min.x,Uc.y=s.normal.y>0?t.max.y:t.min.y,Uc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yr=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gd=new ge,Cu=new jo,Nc=new Ui,Fc=new H,lr=class extends yn{constructor(t=new ve,e=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(s),Nc.radius+=r,t.ray.intersectsSphere(Nc)===!1)return;Gd.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,g=f;m<g;m++){let x=l.getX(m);Fc.fromBufferAttribute(u,x),Wd(Fc,x,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,g=f;m<g;m++)Fc.fromBufferAttribute(u,m),Wd(Fc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(i,t,e,n,s,r,o){let a=Cu.distanceSqToPoint(i);if(a<e){let c=new H;Cu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var An=class extends Gn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},dl=class extends Gn{constructor(t,e,n=fr,s,r,o,a=$n,c=$n,l,h=qo,u=1){if(h!==qo&&h!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pl=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Zr=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,h=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ml=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],x=n/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function _(){let y=new H,b=new H,M=0,T=(e-t)/n;for(let A=0;A<=r;A++){let S=[],w=A/r,E=w*(e-t)+t;for(let R=0;R<=s;R++){let k=R/s,N=k*c+a,O=Math.sin(N),U=Math.cos(N);b.x=E*O,b.y=-w*n+x,b.z=E*U,u.push(b.x,b.y,b.z),y.set(O,T,U).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-w),S.push(m++)}g.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let w=g[S][A],E=g[S+1][A],R=g[S+1][A+1],k=g[S][A+1];(t>0||S!==0)&&(h.push(w,E,k),M+=3),(e>0||S!==r-1)&&(h.push(E,R,k),M+=3)}l.addGroup(p,M,0),p+=M}function v(y){let b=m,M=new le,T=new H,A=0,S=y===!0?t:e,w=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*w,0),d.push(0,w,0),f.push(.5,.5),m++;let E=m;for(let R=0;R<=s;R++){let N=R/s*c+a,O=Math.cos(N),U=Math.sin(N);T.x=S*U,T.y=x*w,T.z=S*O,u.push(T.x,T.y,T.z),d.push(0,w,0),M.x=O*.5+.5,M.y=U*.5*w+.5,f.push(M.x,M.y),m++}for(let R=0;R<s;R++){let k=b+R,N=E+R;y===!0?h.push(N,N+1,k):h.push(N+1,N,k),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $c=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new H,y=new H,b=new H;for(let M=0;M<e.length;M+=3)f(e[M+0],v),f(e[M+1],y),f(e[M+2],b),c(v,y,b,_)}function c(_,v,y,b){let M=b+1,T=[];for(let A=0;A<=M;A++){T[A]=[];let S=_.clone().lerp(y,A/M),w=v.clone().lerp(y,A/M),E=M-A;for(let R=0;R<=E;R++)R===0&&A===M?T[A][R]=S:T[A][R]=S.clone().lerp(w,R/E)}for(let A=0;A<M;A++)for(let S=0;S<2*(M-A)-1;S++){let w=Math.floor(S/2);S%2===0?(d(T[A][w+1]),d(T[A+1][w]),d(T[A][w])):(d(T[A][w+1]),d(T[A+1][w+1]),d(T[A+1][w]))}}function l(_){let v=new H;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new H;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=x(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],b=o[_+4],M=Math.max(v,y,b),T=Math.min(v,y,b);M>.9&&T<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new H,v=new H,y=new H,b=new H,M=new le,T=new le,A=new le;for(let S=0,w=0;S<r.length;S+=9,w+=6){_.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),M.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),b.copy(_).add(v).add(y).divideScalar(3);let E=x(b);g(M,w+0,_,E),g(T,w+2,v,E),g(A,w+4,y,E)}}function g(_,v,y,b){b<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=b/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var cr=class i extends $c{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ln=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-_,0),g.push(0,0,1),x.push(v/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),b=_+1+l*(p+1),M=_+1+l*p;f.push(v,y,M),f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Oi=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new H,m=new le;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let p=r+x/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<s;g++){let x=g*(n+1);for(let p=0;p<n;p++){let _=p+x,v=_,y=_+n+1,b=_+n+2,M=_+1;a.push(v,y,M),a.push(y,b,M)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var jr=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,f=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(M+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],b=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,M),(p!==n-1||c<Math.PI)&&f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gl=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let g=m/s*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;o.push(g,x,_),o.push(x,p,_)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var xl=class extends Fi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Vt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ti=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ta=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kc=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function T2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Jr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends Jr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=t,a=2*e-n;break;case Au:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tu:o=t,c=2*n-e;break;case Au:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,v=(-1-f)*x+(1.5+f)*g+.5*m,y=f*x-f*g;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+_*o[l+b]+v*o[c+b]+y*o[u+b];return r}},eh=class extends Jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},nh=class extends Jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oc(e,this.TimeBufferType),this.values=Oc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oc(t.times,Array),values:Oc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ka:e=this.InterpolantFactoryMethodDiscrete;break;case Gc:e=this.InterpolantFactoryMethodLinear;break;case Bc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&T2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Gc;var hr=class extends hi{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ka;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="color";var sh=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};sh.prototype.ValueTypeName="number";var rh=class extends Jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ss.slerpFlat(r,0,o,l-a,o,l,c);return r}},yl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends hi{constructor(t,e,n){super(t,e,n)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ka;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};oh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bp=new ah,lh=class{constructor(t){this.manager=t!==void 0?t:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ts=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Mu=new ge,Xd=new H,qd=new H,ch=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xd),qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qd),e.updateMatrixWorld(),Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yd=new ge,$a=new H,Su=new H,Ru=class extends ch{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$a.setFromMatrixPosition(t.matrixWorld),n.position.copy($a),Su.copy(n.position),Su.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Su),n.updateMatrixWorld(),s.makeTranslation(-$a.x,-$a.y,-$a.z),Yd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd,n.coordinateSystem,n.reversedDepth)}},na=class extends ea{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},As=class extends ol{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Iu=class extends ch{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hh=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $u="\\[\\]\\.:\\/",A2=new RegExp("["+$u+"]","g"),Ku="[^"+$u+"]",E2="[^"+$u.replace("\\.","")+"]",C2=/((?:WC+[\/:])*)/.source.replace("WC",Ku),R2=/(WCOD+)?/.source.replace("WCOD",E2),I2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),P2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),L2=new RegExp("^"+C2+R2+I2+P2+"$"),D2=["material","materials","bones","map"],Pu=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A2,"")}static parseTrackName(t){let e=L2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Pu;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Zd=new ge,_l=class{constructor(t,e,n=0,s=1/0){this.ray=new jo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(t,e=!0,n=[]){return Lu(t,this,n,e),n.sort(jd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lu(t[s],this,n,e);return n.sort(jd),n}};function jd(i,t){return i.distance-t.distance}function Lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lu(r[o],t,e,!0)}}function tf(i,t,e,n){let s=k2(n);switch(e){case Wu:return i*t;case oa:return i*t/s.components*s.byteLength;case Th:return i*t/s.components*s.byteLength;case qu:return i*t*2/s.components*s.byteLength;case Ah:return i*t*2/s.components*s.byteLength;case Xu:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case Eh:return i*t*4/s.components*s.byteLength;case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:case Ph:return Math.max(i,16)*Math.max(t,8)/4;case Ch:case Ih:return Math.max(i,8)*Math.max(t,8)/2;case Lh:case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jh:case Jh:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $h:case Kh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case t0:case e0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k2(i){switch(i){case zi:case zu:return{byteLength:1,components:1};case ia:case Vu:case dr:return{byteLength:2,components:1};case Sh:case wh:return{byteLength:2,components:4};case fr:case Mh:case Vi:return{byteLength:4,components:1};case Hu:case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function N2(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var F2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O2=`#ifdef USE_ALPHAHASH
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
#endif`,B2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G2=`#ifdef USE_AOMAP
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
#endif`,W2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X2=`#ifdef USE_BATCHING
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
#endif`,q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J2=`#ifdef USE_IRIDESCENCE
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
#endif`,Q2=`#ifdef USE_BUMPMAP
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
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Ux=`struct PhysicalMaterial {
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
}`,Nx=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qx=`#if defined( USE_POINTS_UV )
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
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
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
}`,Gy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`#define DISTANCE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,$y=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:F2,alphahash_pars_fragment:O2,alphamap_fragment:B2,alphamap_pars_fragment:z2,alphatest_fragment:V2,alphatest_pars_fragment:H2,aomap_fragment:G2,aomap_pars_fragment:W2,batching_pars_vertex:X2,batching_vertex:q2,begin_vertex:Y2,beginnormal_vertex:Z2,bsdfs:j2,iridescence_fragment:J2,bumpmap_pars_fragment:Q2,clipping_planes_fragment:$2,clipping_planes_pars_fragment:K2,clipping_planes_pars_vertex:tx,clipping_planes_vertex:ex,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:sx,color_vertex:rx,common:ox,cube_uv_reflection_fragment:ax,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:hx,emissivemap_fragment:ux,emissivemap_pars_fragment:fx,colorspace_fragment:dx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:xx,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Rx,envmap_vertex:_x,fog_vertex:vx,fog_pars_vertex:bx,fog_fragment:Mx,fog_pars_fragment:Sx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Ex,lights_pars_begin:Cx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Px,lights_phong_fragment:Lx,lights_phong_pars_fragment:Dx,lights_physical_fragment:kx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Nx,lights_fragment_maps:Fx,lights_fragment_end:Ox,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Hx,map_fragment:Gx,map_pars_fragment:Wx,map_particle_fragment:Xx,map_particle_pars_fragment:qx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:jx,morphcolor_vertex:Jx,morphnormal_vertex:Qx,morphtarget_pars_vertex:$x,morphtarget_vertex:Kx,normal_fragment_begin:ty,normal_fragment_maps:ey,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:sy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:ly,iridescence_pars_fragment:cy,opaque_fragment:hy,packing:uy,premultiplied_alpha_fragment:fy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:xy,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:_y,shadowmap_vertex:vy,shadowmask_pars_fragment:by,skinbase_vertex:My,skinning_pars_vertex:Sy,skinning_vertex:wy,skinnormal_vertex:Ty,specularmap_fragment:Ay,specularmap_pars_fragment:Ey,tonemapping_fragment:Cy,tonemapping_pars_fragment:Ry,transmission_fragment:Iy,transmission_pars_fragment:Py,uv_pars_fragment:Ly,uv_pars_vertex:Dy,uv_vertex:ky,worldpos_vertex:Uy,background_vert:Ny,background_frag:Fy,backgroundCube_vert:Oy,backgroundCube_frag:By,cube_vert:zy,cube_frag:Vy,depth_vert:Hy,depth_frag:Gy,distanceRGBA_vert:Wy,distanceRGBA_frag:Xy,equirect_vert:qy,equirect_frag:Yy,linedashed_vert:Zy,linedashed_frag:jy,meshbasic_vert:Jy,meshbasic_frag:Qy,meshlambert_vert:$y,meshlambert_frag:Ky,meshmatcap_vert:t_,meshmatcap_frag:e_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:h_,points_frag:u_,shadow_vert:f_,shadow_frag:d_,sprite_vert:p_,sprite_frag:m_},Ut={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},is={basic:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Dn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Dn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Dn([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Dn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Dn([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Dn([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Dn([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Dn([Ut.lights,Ut.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};is.physical={uniforms:Dn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var s0={r:0,b:0,g:0},to=new Ni,g_=new ge;function x_(i,t,e,n,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,b=m(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===bl)?(h===void 0&&(h=new me(new ar(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Kr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),to.copy(y.backgroundRotation),to.x*=-1,to.y*=-1,to.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(to)),h.material.toneMapped=be.getTransfer(b.colorSpace)!==Le,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new me(new ln(2,2),new _n({name:"BackgroundMaterial",uniforms:Kr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=be.getTransfer(b.colorSpace)!==Le,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(s0,Qu(i)),n.buffers.color.setClear(s0.r,s0.g,s0.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:g,addToRenderList:x,dispose:_}}function y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,E,R,k,N){let O=!1,U=u(k,R,E);r!==U&&(r=U,l(r.object)),O=f(w,k,R,N),O&&m(w,k,R,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(w,E,R,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,E,R){let k=R.wireframe===!0,N=n[w.id];N===void 0&&(N={},n[w.id]=N);let O=N[E.id];O===void 0&&(O={},N[E.id]=O);let U=O[k];return U===void 0&&(U=d(c()),O[k]=U),U}function d(w){let E=[],R=[],k=[];for(let N=0;N<e;N++)E[N]=0,R[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:k,object:w,attributes:{},index:null}}function f(w,E,R,k){let N=r.attributes,O=E.attributes,U=0,Q=R.getAttributes();for(let B in Q)if(Q[B].location>=0){let nt=N[B],ct=O[B];if(ct===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor)),nt===void 0||nt.attribute!==ct||ct&&nt.data!==ct.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function m(w,E,R,k){let N={},O=E.attributes,U=0,Q=R.getAttributes();for(let B in Q)if(Q[B].location>=0){let nt=O[B];nt===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(nt=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(nt=w.instanceColor));let ct={};ct.attribute=nt,nt&&nt.data&&(ct.data=nt.data),N[B]=ct,U++}r.attributes=N,r.attributesNum=U,r.index=k}function g(){let w=r.newAttributes;for(let E=0,R=w.length;E<R;E++)w[E]=0}function x(w){p(w,0)}function p(w,E){let R=r.newAttributes,k=r.enabledAttributes,N=r.attributeDivisors;R[w]=1,k[w]===0&&(i.enableVertexAttribArray(w),k[w]=1),N[w]!==E&&(i.vertexAttribDivisor(w,E),N[w]=E)}function _(){let w=r.newAttributes,E=r.enabledAttributes;for(let R=0,k=E.length;R<k;R++)E[R]!==w[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function v(w,E,R,k,N,O,U){U===!0?i.vertexAttribIPointer(w,E,R,N,O):i.vertexAttribPointer(w,E,R,k,N,O)}function y(w,E,R,k){g();let N=k.attributes,O=R.getAttributes(),U=E.defaultAttributeValues;for(let Q in O){let B=O[Q];if(B.location>=0){let K=N[Q];if(K===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){let nt=K.normalized,ct=K.itemSize,bt=t.get(K);if(bt===void 0)continue;let Pt=bt.buffer,Y=bt.type,j=bt.bytesPerElement,F=Y===i.INT||Y===i.UNSIGNED_INT||K.gpuType===Mh;if(K.isInterleavedBufferAttribute){let G=K.data,ft=G.stride,_t=K.offset;if(G.isInstancedInterleavedBuffer){for(let ht=0;ht<B.locationSize;ht++)p(B.location+ht,G.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ht=0;ht<B.locationSize;ht++)x(B.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let ht=0;ht<B.locationSize;ht++)v(B.location+ht,ct/B.locationSize,Y,nt,ft*j,(_t+ct/B.locationSize*ht)*j,F)}else{if(K.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)p(B.location+G,K.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let G=0;G<B.locationSize;G++)x(B.location+G);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let G=0;G<B.locationSize;G++)v(B.location+G,ct/B.locationSize,Y,nt,ct*j,ct/B.locationSize*G*j,F)}}else if(U!==void 0){let nt=U[Q];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(B.location,nt);break;case 3:i.vertexAttrib3fv(B.location,nt);break;case 4:i.vertexAttrib4fv(B.location,nt);break;default:i.vertexAttrib1fv(B.location,nt)}}}}_()}function b(){A();for(let w in n){let E=n[w];for(let R in E){let k=E[R];for(let N in k)h(k[N].object),delete k[N];delete E[R]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let E=n[w.id];for(let R in E){let k=E[R];for(let N in k)h(k[N].object),delete k[N];delete E[R]}delete n[w.id]}function T(w){for(let E in n){let R=n[E];if(R[w.id]===void 0)continue;let k=R[w.id];for(let N in k)h(k[N].object),delete k[N];delete R[w.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function __(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function v_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ti&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==zi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vi&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function b_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let b=0;b!==v;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=f+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,y=f;v!==g;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function M_(i){let t=new WeakMap;function e(o,a){return a===_h?o.mapping=Qr:a===vh&&(o.mapping=$r),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_h||a===vh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var la=4,zp=[.125,.215,.35,.446,.526,.582],io=20,ef=new As,Vp=new Vt,nf=null,sf=0,rf=0,of=!1,no=(1+Math.sqrt(5))/2,aa=1/no,Hp=[new H(-no,aa,0),new H(no,aa,0),new H(-aa,0,no),new H(aa,0,no),new H(0,no,-aa),new H(0,no,aa),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],S_=new H,a0=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=S_}=r;nf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nf,sf,rf),this._renderer.xr.enabled=of,t.scissorTest=!1,r0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qr||t.mapping===$r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:dr,format:Ti,colorSpace:qr,depthBuffer:!1},s=Gp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(r)),this._blurMaterial=T_(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,ef)}_sceneToCubeUV(t,e,n,s,r){let c=new dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Vp),u.toneMapping=Cs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Ae({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),x=new me(new ar,g),p=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,p=!0):(g.color.copy(Vp),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;r0(s,y*b,v>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qr||t.mapping===$r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;r0(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ef)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hp[(s-r-1)%Hp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*io-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):io;x>io&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${io}`);let p=[],_=0;for(let T=0;T<io;++T){let A=T/g,S=Math.exp(-A*A/2);p.push(S),T===0?_+=S:T<x&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let y=this._sizeLods[s],b=3*y*(s>v-la?s-v+la:0),M=4*(this._cubeSize-y);r0(e,b,M,3*y,2*y),c.setRenderTarget(e),c.render(u,ef)}};function w_(i){let t=[],e=[],n=[],s=i,r=i-la+1+zp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-la?c=zp[o-i+la-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*f),v=new Float32Array(x*m*f),y=new Float32Array(p*m*f);for(let M=0;M<f;M++){let T=M%3*2/3-1,A=M>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(S,g*m*M),v.set(d,x*m*M);let w=[M,M,M,M,M,M];y.set(w,p*m*M)}let b=new ve;b.setAttribute("position",new Je(_,g)),b.setAttribute("uv",new Je(v,x)),b.setAttribute("faceIndex",new Je(y,p)),t.push(b),s>la&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gp(i,t,e){let n=new Si(i,t,e);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function r0(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T_(i,t,e){let n=new Float32Array(io),s=new H(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:io,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gf(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Wp(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gf(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Xp(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function gf(){return`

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
	`}function A_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_h||c===vh,h=c===Qr||c===$r;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new a0(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new a0(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function E_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function C_(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,y=_.length;v<y;v+=3){let b=_[v+0],M=_[v+1],T=_[v+2];d.push(b,M,M,T,T,b)}}else if(m!==void 0){let _=m.array;g=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let b=v+0,M=v+1,T=v+2;d.push(b,M,M,T,T,b)}}else return;let x=new(Ju(d)?rl:sl)(d,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function R_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,n,1)}function u(d,f,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*g[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function I_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function P_(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*u),T=new il(M,y,b,u);T.type=Vi,T.needsUpdate=!0;let A=v*4;for(let w=0;w<u;w++){let E=x[w],R=p[w],k=_[w],N=y*b*4*w;for(let O=0;O<E.count;O++){let U=O*A;f===!0&&(s.fromBufferAttribute(E,O),M[N+U+0]=s.x,M[N+U+1]=s.y,M[N+U+2]=s.z,M[N+U+3]=0),m===!0&&(s.fromBufferAttribute(R,O),M[N+U+4]=s.x,M[N+U+5]=s.y,M[N+U+6]=s.z,M[N+U+7]=0),g===!0&&(s.fromBufferAttribute(k,O),M[N+U+8]=s.x,M[N+U+9]=s.y,M[N+U+10]=s.z,M[N+U+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new le(y,b)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function L_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var hm=new Gn,qp=new dl(1,1),um=new il,fm=new Zc,dm=new al,Yp=[],Zp=[],jp=new Float32Array(16),Jp=new Float32Array(9),Qp=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function l0(i,t){let e=Zp[t];e===void 0&&(e=new Int32Array(t),Zp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Qp.set(n),i.uniformMatrix2fv(this.addr,!1,Qp),mn(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Jp.set(n),i.uniformMatrix3fv(this.addr,!1,Jp),mn(e,n)}}function B_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;jp.set(n),i.uniformMatrix4fv(this.addr,!1,jp),mn(e,n)}}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qp.compareFunction=Zu,r=qp):r=hm,e.setTexture2D(t||r,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fm,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dm,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||um,s)}function $_(i){switch(i){case 5126:return D_;case 35664:return k_;case 35665:return U_;case 35666:return N_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return V_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return Q_}}function K_(i,t){i.uniform1fv(this.addr,t)}function t3(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function e3(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function n3(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function i3(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s3(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r3(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o3(i,t){i.uniform1iv(this.addr,t)}function a3(i,t){i.uniform2iv(this.addr,t)}function l3(i,t){i.uniform3iv(this.addr,t)}function c3(i,t){i.uniform4iv(this.addr,t)}function h3(i,t){i.uniform1uiv(this.addr,t)}function u3(i,t){i.uniform2uiv(this.addr,t)}function f3(i,t){i.uniform3uiv(this.addr,t)}function d3(i,t){i.uniform4uiv(this.addr,t)}function p3(i,t,e){let n=this.cache,s=t.length,r=l0(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hm,r[o])}function m3(i,t,e){let n=this.cache,s=t.length,r=l0(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fm,r[o])}function g3(i,t,e){let n=this.cache,s=t.length,r=l0(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dm,r[o])}function x3(i,t,e){let n=this.cache,s=t.length,r=l0(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||um,r[o])}function y3(i){switch(i){case 5126:return K_;case 35664:return t3;case 35665:return e3;case 35666:return n3;case 35674:return i3;case 35675:return s3;case 35676:return r3;case 5124:case 35670:return o3;case 35667:case 35671:return a3;case 35668:case 35672:return l3;case 35669:case 35673:return c3;case 5125:return h3;case 36294:return u3;case 36295:return f3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return p3;case 35679:case 36299:case 36307:return m3;case 35680:case 36300:case 36308:case 36293:return g3;case 36289:case 36303:case 36311:case 36292:return x3}}var lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$_(e.type)}},cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y3(e.type)}},hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},af=/(\w+)(\])?(\[|\.)?/g;function $p(i,t){i.seq.push(t),i.map[t.id]=t}function _3(i,t,e){let n=i.name,s=n.length;for(af.lastIndex=0;;){let r=af.exec(n),o=af.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$p(e,l===void 0?new lf(a,i,t):new cf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new hf(a),$p(e,u)),e=u}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_3(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v3=37297,b3=0;function M3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var tm=new he;function S3(i){be._getMatrix(tm,be.workingColorSpace,i);let t=`mat3( ${tm.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case tl:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function em(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+M3(i.getShaderSource(t),a)}else return r}function w3(i,t){let e=S3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T3(i,t){let e;switch(t){case yp:e="Linear";break;case _p:e="Reinhard";break;case vp:e="Cineon";break;case bp:e="ACESFilmic";break;case Sp:e="AgX";break;case wp:e="Neutral";break;case Mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var o0=new H;function A3(){be.getLuminanceCoefficients(o0);let i=o0.x.toFixed(4),t=o0.y.toFixed(4),e=o0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function C3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cl(i){return i!==""}function nm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I3=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(i){return i.replace(I3,L3)}var P3=new Map;function L3(i,t){let e=pe[t];if(e===void 0){let n=P3.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uf(e)}var D3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sm(i){return i.replace(D3,k3)}function k3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function U3(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ku?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function N3(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qr:case $r:t="ENVMAP_TYPE_CUBE";break;case bl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F3(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$r&&(t="ENVMAP_MODE_REFRACTION"),t}function O3(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fu:t="ENVMAP_BLENDING_MULTIPLY";break;case gp:t="ENVMAP_BLENDING_MIX";break;case xp:t="ENVMAP_BLENDING_ADD";break}return t}function B3(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z3(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=U3(e),l=N3(e),h=F3(e),u=O3(e),d=B3(e),f=E3(e),m=C3(r),g=s.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Cl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Cl).join(`
`),p.length>0&&(p+=`
`)):(x=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),p=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cs?"#define TONE_MAPPING":"",e.toneMapping!==Cs?pe.tonemapping_pars_fragment:"",e.toneMapping!==Cs?T3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,w3("linearToOutputTexel",e.outputColorSpace),A3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cl).join(`
`)),o=uf(o),o=nm(o,e),o=im(o,e),a=uf(a),a=nm(a,e),a=im(a,e),o=sm(o),a=sm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+x+o,y=_+p+a,b=Kp(s,s.VERTEX_SHADER,v),M=Kp(s,s.FRAGMENT_SHADER,y);s.attachShader(g,b),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(M)||"",O=R.trim(),U=k.trim(),Q=N.trim(),B=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,M);else{let nt=em(s,b,"vertex"),ct=em(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+nt+`
`+ct)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||Q==="")&&(K=!1);K&&(E.diagnostics={runnable:B,programLog:O,vertexShader:{log:U,prefix:x},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(b),s.deleteShader(M),A=new ca(s,g),S=R3(s,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,v3)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=M,this}var V3=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new df(t),e.set(t,n)),n}},df=class{constructor(t){this.id=V3++,this.code=t,this.usedTimes=0}};function H3(i,t,e,n,s,r,o){let a=new Jo,c=new ff,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,w,E,R,k){let N=R.fog,O=k.geometry,U=S.isMeshStandardMaterial?R.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),B=Q&&Q.mapping===bl?Q.image.height:null,K=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=nt!==void 0?nt.length:0,bt=0;O.morphAttributes.position!==void 0&&(bt=1),O.morphAttributes.normal!==void 0&&(bt=2),O.morphAttributes.color!==void 0&&(bt=3);let Pt,Y,j,F;if(K){let Ce=is[K];Pt=Ce.vertexShader,Y=Ce.fragmentShader}else Pt=S.vertexShader,Y=S.fragmentShader,c.update(S),j=c.getVertexShaderID(S),F=c.getFragmentShaderID(S);let G=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),_t=k.isInstancedMesh===!0,ht=k.isBatchedMesh===!0,Nt=!!S.map,it=!!S.matcap,L=!!Q,yt=!!S.aoMap,dt=!!S.lightMap,pt=!!S.bumpMap,Et=!!S.normalMap,ae=!!S.displacementMap,tt=!!S.emissiveMap,et=!!S.metalnessMap,It=!!S.roughnessMap,Dt=S.anisotropy>0,P=S.clearcoat>0,C=S.dispersion>0,q=S.iridescence>0,rt=S.sheen>0,mt=S.transmission>0,lt=Dt&&!!S.anisotropyMap,Ht=P&&!!S.clearcoatMap,Ct=P&&!!S.clearcoatNormalMap,Xt=P&&!!S.clearcoatRoughnessMap,qt=q&&!!S.iridescenceMap,Mt=q&&!!S.iridescenceThicknessMap,vt=rt&&!!S.sheenColorMap,Kt=rt&&!!S.sheenRoughnessMap,$t=!!S.specularMap,Ft=!!S.specularColorMap,de=!!S.specularIntensityMap,W=mt&&!!S.transmissionMap,Rt=mt&&!!S.thicknessMap,kt=!!S.gradientMap,Gt=!!S.alphaMap,Tt=S.alphaTest>0,xt=!!S.alphaHash,Zt=!!S.extensions,fe=Cs;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(fe=i.toneMapping);let He={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:Pt,fragmentShader:Y,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:F,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ht,batchingColor:ht&&k._colorsTexture!==null,instancing:_t,instancingColor:_t&&k.instanceColor!==null,instancingMorph:_t&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:qr,alphaToCoverage:!!S.alphaToCoverage,map:Nt,matcap:it,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:B,aoMap:yt,lightMap:dt,bumpMap:pt,normalMap:Et,displacementMap:d&&ae,emissiveMap:tt,normalMapObjectSpace:Et&&S.normalMapType===Ep,normalMapTangentSpace:Et&&S.normalMapType===Yu,metalnessMap:et,roughnessMap:It,anisotropy:Dt,anisotropyMap:lt,clearcoat:P,clearcoatMap:Ht,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Xt,dispersion:C,iridescence:q,iridescenceMap:qt,iridescenceThicknessMap:Mt,sheen:rt,sheenColorMap:vt,sheenRoughnessMap:Kt,specularMap:$t,specularColorMap:Ft,specularIntensityMap:de,transmission:mt,transmissionMap:W,thicknessMap:Rt,gradientMap:kt,opaque:S.transparent===!1&&S.blending===Wr&&S.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Tt,alphaHash:xt,combine:S.combine,mapUv:Nt&&g(S.map.channel),aoMapUv:yt&&g(S.aoMap.channel),lightMapUv:dt&&g(S.lightMap.channel),bumpMapUv:pt&&g(S.bumpMap.channel),normalMapUv:Et&&g(S.normalMap.channel),displacementMapUv:ae&&g(S.displacementMap.channel),emissiveMapUv:tt&&g(S.emissiveMap.channel),metalnessMapUv:et&&g(S.metalnessMap.channel),roughnessMapUv:It&&g(S.roughnessMap.channel),anisotropyMapUv:lt&&g(S.anisotropyMap.channel),clearcoatMapUv:Ht&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&g(S.sheenRoughnessMap.channel),specularMapUv:$t&&g(S.specularMap.channel),specularColorMapUv:Ft&&g(S.specularColorMap.channel),specularIntensityMapUv:de&&g(S.specularIntensityMap.channel),transmissionMapUv:W&&g(S.transmissionMap.channel),thicknessMapUv:Rt&&g(S.thicknessMap.channel),alphaMapUv:Gt&&g(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Et||Dt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(Nt||Gt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:k.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:bt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Nt&&S.map.isVideoTexture===!0&&be.getTransfer(S.map.colorSpace)===Le,decodeVideoTextureEmissive:tt&&S.emissiveMap.isVideoTexture===!0&&be.getTransfer(S.emissiveMap.colorSpace)===Le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===we,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&S.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)w.push(E),w.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(_(w,S),v(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function _(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let w=m[S.type],E;if(w){let R=is[w];E=i0.clone(R.uniforms)}else E=S.uniforms;return E}function b(S,w){let E;for(let R=0,k=h.length;R<k;R++){let N=h[R];if(N.cacheKey===w){E=N,++E.usedTimes;break}}return E===void 0&&(E=new z3(i,w,S,r),h.push(E)),E}function M(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:A}}function G3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function om(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function am(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,d,f,m,g,x){let p=o(u,d,f,m,g,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,g,x){let p=o(u,d,f,m,g,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||W3),n.length>1&&n.sort(d||om),s.length>1&&s.sort(d||om)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function X3(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new am,i.set(n,[o])):s>=r.length?(o=new am,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function q3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Vt};break;case"SpotLight":e={position:new H,direction:new H,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Y3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Z3=0;function j3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J3(i){let t=new q3,e=Y3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new ge,o=new ge;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,g=0,x=0,p=0,_=0,v=0,y=0,b=0,M=0,T=0;l.sort(j3);for(let S=0,w=l.length;S<w;S++){let E=l[S],R=E.color,k=E.intensity,N=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*k,u+=R.g*k,d+=R.b*k;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],k);T++}else if(E.isDirectionalLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Q=E.shadow,B=e.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=E.shadow.matrix,_++}n.directional[f]=U,f++}else if(E.isSpotLight){let U=t.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(R).multiplyScalar(k),U.distance=N,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[g]=U;let Q=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,Q.updateMatrices(E),E.castShadow&&M++),n.spotLightMatrix[g]=Q.matrix,E.castShadow){let B=e.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=O,y++}g++}else if(E.isRectAreaLight){let U=t.get(E);U.color.copy(R).multiplyScalar(k),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[x]=U,x++}else if(E.isPointLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let Q=E.shadow,B=e.get(E);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=E.shadow.matrix,v++}n.point[m]=U,m++}else if(E.isHemisphereLight){let U=t.get(E);U.skyColor.copy(E.color).multiplyScalar(k),U.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[p]=U,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,A.directionalLength=f,A.pointLength=m,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=T,n.version=Z3++)}function c(l,h){let u=0,d=0,f=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function lm(i){let t=new J3(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Q3(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lm(i),t.set(s,[a])):r>=o.length?(a=new lm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K3=`uniform sampler2D shadow_pass;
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
}`;function tv(i,t,e){let n=new Ko,s=new le,r=new le,o=new _e,a=new ta({depthPacking:n0}),c=new Kc,l={},h=e.maxTextureSize,u={[bs]:En,[En]:bs,[we]:we},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:$3,fragmentShader:K3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new me(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let p=this.type;this.render=function(M,T,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Es),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let k=p!==ns&&this.type===ns,N=p===ns&&this.type!==ns;for(let O=0,U=M.length;O<U;O++){let Q=M[O],B=Q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();if(s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y)),B.map===null||k===!0||N===!0){let ct=this.type!==ns?{minFilter:$n,magFilter:$n}:{};B.map!==null&&B.map.dispose(),B.map=new Si(s.x,s.y,ct),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let nt=B.getViewportCount();for(let ct=0;ct<nt;ct++){let bt=B.getViewport(ct);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),R.viewport(o),B.updateMatrices(Q,ct),n=B.getFrustum(),y(T,A,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===ns&&_(B,A),B.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(S,w,E)};function _(M,T){let A=t.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Si(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,A,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,A,f,g,null)}function v(M,T,A,S){let w=null,E=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)w=E;else if(w=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=w.uuid,k=T.uuid,N=l[R];N===void 0&&(N={},l[R]=N);let O=N[k];O===void 0&&(O=w.clone(),N[k]=O,T.addEventListener("dispose",b)),w=O}if(w.visible=T.visible,w.wireframe=T.wireframe,S===ns?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=A}return w}function y(M,T,A,S,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===ns)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let k=t.update(M),N=M.material;if(Array.isArray(N)){let O=k.groups;for(let U=0,Q=O.length;U<Q;U++){let B=O[U],K=N[B.materialIndex];if(K&&K.visible){let nt=v(M,K,S,w);M.onBeforeShadow(i,M,T,A,k,nt,B),i.renderBufferDirect(A,null,k,nt,M,B),M.onAfterShadow(i,M,T,A,k,nt,B)}}}else if(N.visible){let O=v(M,N,S,w);M.onBeforeShadow(i,M,T,A,k,O,null),i.renderBufferDirect(A,null,k,O,M,null),M.onAfterShadow(i,M,T,A,k,O,null)}}let R=M.children;for(let k=0,N=R.length;k<N;k++)y(R[k],T,A,S,w)}function b(M){M.target.removeEventListener("dispose",b);for(let A in l){let S=l[A],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var ev={[fh]:dh,[ph]:xh,[mh]:yh,[Xr]:gh,[dh]:fh,[xh]:ph,[yh]:mh,[gh]:Xr};function nv(i,t){function e(){let W=!1,Rt=new _e,kt=null,Gt=new _e(0,0,0,0);return{setMask:function(Tt){kt!==Tt&&!W&&(i.colorMask(Tt,Tt,Tt,Tt),kt=Tt)},setLocked:function(Tt){W=Tt},setClear:function(Tt,xt,Zt,fe,He){He===!0&&(Tt*=fe,xt*=fe,Zt*=fe),Rt.set(Tt,xt,Zt,fe),Gt.equals(Rt)===!1&&(i.clearColor(Tt,xt,Zt,fe),Gt.copy(Rt))},reset:function(){W=!1,kt=null,Gt.set(-1,0,0,0)}}}function n(){let W=!1,Rt=!1,kt=null,Gt=null,Tt=null;return{setReversed:function(xt){if(Rt!==xt){let Zt=t.get("EXT_clip_control");xt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Rt=xt;let fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return Rt},setTest:function(xt){xt?G(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(xt){kt!==xt&&!W&&(i.depthMask(xt),kt=xt)},setFunc:function(xt){if(Rt&&(xt=ev[xt]),Gt!==xt){switch(xt){case fh:i.depthFunc(i.NEVER);break;case dh:i.depthFunc(i.ALWAYS);break;case ph:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case mh:i.depthFunc(i.EQUAL);break;case gh:i.depthFunc(i.GEQUAL);break;case xh:i.depthFunc(i.GREATER);break;case yh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=xt}},setLocked:function(xt){W=xt},setClear:function(xt){Tt!==xt&&(Rt&&(xt=1-xt),i.clearDepth(xt),Tt=xt)},reset:function(){W=!1,kt=null,Gt=null,Tt=null,Rt=!1}}}function s(){let W=!1,Rt=null,kt=null,Gt=null,Tt=null,xt=null,Zt=null,fe=null,He=null;return{setTest:function(Ce){W||(Ce?G(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Ce){Rt!==Ce&&!W&&(i.stencilMask(Ce),Rt=Ce)},setFunc:function(Ce,fs,$i){(kt!==Ce||Gt!==fs||Tt!==$i)&&(i.stencilFunc(Ce,fs,$i),kt=Ce,Gt=fs,Tt=$i)},setOp:function(Ce,fs,$i){(xt!==Ce||Zt!==fs||fe!==$i)&&(i.stencilOp(Ce,fs,$i),xt=Ce,Zt=fs,fe=$i)},setLocked:function(Ce){W=Ce},setClear:function(Ce){He!==Ce&&(i.clearStencil(Ce),He=Ce)},reset:function(){W=!1,Rt=null,kt=null,Gt=null,Tt=null,xt=null,Zt=null,fe=null,He=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,b=null,M=null,T=new Vt(0,0,0),A=0,S=!1,w=null,E=null,R=null,k=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=Q>=1):B.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=Q>=2);let K=null,nt={},ct=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Pt=new _e().fromArray(ct),Y=new _e().fromArray(bt);function j(W,Rt,kt,Gt){let Tt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(W,xt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<kt;Zt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(Rt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return xt}let F={};F[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Xr),pt(!1),Et(Du),G(i.CULL_FACE),yt(Es);function G(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function ft(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function _t(W,Rt){return u[W]!==Rt?(i.bindFramebuffer(W,Rt),u[W]=Rt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ht(W,Rt){let kt=f,Gt=!1;if(W){kt=d.get(Rt),kt===void 0&&(kt=[],d.set(Rt,kt));let Tt=W.textures;if(kt.length!==Tt.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Zt=Tt.length;xt<Zt;xt++)kt[xt]=i.COLOR_ATTACHMENT0+xt;kt.length=Tt.length,Gt=!0}}else kt[0]!==i.BACK&&(kt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(kt)}function Nt(W){return m!==W?(i.useProgram(W),m=W,!0):!1}let it={[or]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};it[ep]=i.MIN,it[np]=i.MAX;let L={[ip]:i.ZERO,[sp]:i.ONE,[rp]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(W,Rt,kt,Gt,Tt,xt,Zt,fe,He,Ce){if(W===Es){g===!0&&(ft(i.BLEND),g=!1);return}if(g===!1&&(G(i.BLEND),g=!0),W!==$d){if(W!==x||Ce!==S){if((p!==or||y!==or)&&(i.blendEquation(i.FUNC_ADD),p=or,y=or),Ce)switch(W){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,v=null,b=null,M=null,T.set(0,0,0),A=0,x=W,S=Ce}return}Tt=Tt||Rt,xt=xt||kt,Zt=Zt||Gt,(Rt!==p||Tt!==y)&&(i.blendEquationSeparate(it[Rt],it[Tt]),p=Rt,y=Tt),(kt!==_||Gt!==v||xt!==b||Zt!==M)&&(i.blendFuncSeparate(L[kt],L[Gt],L[xt],L[Zt]),_=kt,v=Gt,b=xt,M=Zt),(fe.equals(T)===!1||He!==A)&&(i.blendColor(fe.r,fe.g,fe.b,He),T.copy(fe),A=He),x=W,S=!1}function dt(W,Rt){W.side===we?ft(i.CULL_FACE):G(i.CULL_FACE);let kt=W.side===En;Rt&&(kt=!kt),pt(kt),W.blending===Wr&&W.transparent===!1?yt(Es):yt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Gt=W.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),tt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(W){w!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),w=W)}function Et(W){W!==Jd?(G(i.CULL_FACE),W!==E&&(W===Du?i.cullFace(i.BACK):W===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),E=W}function ae(W){W!==R&&(U&&i.lineWidth(W),R=W)}function tt(W,Rt,kt){W?(G(i.POLYGON_OFFSET_FILL),(k!==Rt||N!==kt)&&(i.polygonOffset(Rt,kt),k=Rt,N=kt)):ft(i.POLYGON_OFFSET_FILL)}function et(W){W?G(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function It(W){W===void 0&&(W=i.TEXTURE0+O-1),K!==W&&(i.activeTexture(W),K=W)}function Dt(W,Rt,kt){kt===void 0&&(K===null?kt=i.TEXTURE0+O-1:kt=K);let Gt=nt[kt];Gt===void 0&&(Gt={type:void 0,texture:void 0},nt[kt]=Gt),(Gt.type!==W||Gt.texture!==Rt)&&(K!==kt&&(i.activeTexture(kt),K=kt),i.bindTexture(W,Rt||F[W]),Gt.type=W,Gt.texture=Rt)}function P(){let W=nt[K];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function mt(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(W){Pt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Pt.copy(W))}function Kt(W){Y.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Y.copy(W))}function $t(W,Rt){let kt=l.get(Rt);kt===void 0&&(kt=new WeakMap,l.set(Rt,kt));let Gt=kt.get(W);Gt===void 0&&(Gt=i.getUniformBlockIndex(Rt,W.name),kt.set(W,Gt))}function Ft(W,Rt){let Gt=l.get(Rt).get(W);c.get(Rt)!==Gt&&(i.uniformBlockBinding(Rt,Gt,W.__bindingPointIndex),c.set(Rt,Gt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,nt={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,b=null,M=null,T=new Vt(0,0,0),A=0,S=!1,w=null,E=null,R=null,k=null,N=null,Pt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:ft,bindFramebuffer:_t,drawBuffers:ht,useProgram:Nt,setBlending:yt,setMaterial:dt,setFlipSided:pt,setCullFace:Et,setLineWidth:ae,setPolygonOffset:tt,setScissorTest:et,activeTexture:It,bindTexture:Dt,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:q,texImage2D:qt,texImage3D:Mt,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Ct,texStorage3D:Xt,texSubImage2D:rt,texSubImage3D:mt,compressedTexSubImage2D:lt,compressedTexSubImage3D:Ht,scissor:vt,viewport:Kt,reset:de}}function iv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,C){return f?new OffscreenCanvas(P,C):nl("canvas")}function g(P,C,q){let rt=1,mt=Dt(P);if((mt.width>q||mt.height>q)&&(rt=q/Math.max(mt.width,mt.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let lt=Math.floor(rt*mt.width),Ht=Math.floor(rt*mt.height);u===void 0&&(u=m(lt,Ht));let Ct=C?m(lt,Ht):u;return Ct.width=lt,Ct.height=Ht,Ct.getContext("2d").drawImage(P,0,0,lt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+lt+"x"+Ht+")."),Ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,C,q,rt,mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt=C;if(C===i.RED&&(q===i.FLOAT&&(lt=i.R32F),q===i.HALF_FLOAT&&(lt=i.R16F),q===i.UNSIGNED_BYTE&&(lt=i.R8)),C===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(lt=i.R8UI),q===i.UNSIGNED_SHORT&&(lt=i.R16UI),q===i.UNSIGNED_INT&&(lt=i.R32UI),q===i.BYTE&&(lt=i.R8I),q===i.SHORT&&(lt=i.R16I),q===i.INT&&(lt=i.R32I)),C===i.RG&&(q===i.FLOAT&&(lt=i.RG32F),q===i.HALF_FLOAT&&(lt=i.RG16F),q===i.UNSIGNED_BYTE&&(lt=i.RG8)),C===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),q===i.UNSIGNED_INT&&(lt=i.RG32UI),q===i.BYTE&&(lt=i.RG8I),q===i.SHORT&&(lt=i.RG16I),q===i.INT&&(lt=i.RG32I)),C===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),q===i.UNSIGNED_INT&&(lt=i.RGB32UI),q===i.BYTE&&(lt=i.RGB8I),q===i.SHORT&&(lt=i.RGB16I),q===i.INT&&(lt=i.RGB32I)),C===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),q===i.UNSIGNED_INT&&(lt=i.RGBA32UI),q===i.BYTE&&(lt=i.RGBA8I),q===i.SHORT&&(lt=i.RGBA16I),q===i.INT&&(lt=i.RGBA32I)),C===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),C===i.RGBA){let Ht=mt?tl:be.getTransfer(rt);q===i.FLOAT&&(lt=i.RGBA32F),q===i.HALF_FLOAT&&(lt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(lt=Ht===Le?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(P,C){let q;return P?C===null||C===fr||C===sa?q=i.DEPTH24_STENCIL8:C===Vi?q=i.DEPTH32F_STENCIL8:C===ia&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fr||C===sa?q=i.DEPTH_COMPONENT24:C===Vi?q=i.DEPTH_COMPONENT32F:C===ia&&(q=i.DEPTH_COMPONENT16),q}function b(P,C){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==$n&&P.minFilter!==Tn?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function M(P){let C=P.target;C.removeEventListener("dispose",M),A(C),C.isVideoTexture&&h.delete(C)}function T(P){let C=P.target;C.removeEventListener("dispose",T),w(C)}function A(P){let C=n.get(P);if(C.__webglInit===void 0)return;let q=P.source,rt=d.get(q);if(rt){let mt=rt[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&S(P),Object.keys(rt).length===0&&d.delete(q)}n.remove(P)}function S(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let q=P.source,rt=d.get(q);delete rt[C.__cacheKey],o.memory.textures--}function w(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(C.__webglFramebuffer[rt]))for(let mt=0;mt<C.__webglFramebuffer[rt].length;mt++)i.deleteFramebuffer(C.__webglFramebuffer[rt][mt]);else i.deleteFramebuffer(C.__webglFramebuffer[rt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[rt])}else{if(Array.isArray(C.__webglFramebuffer))for(let rt=0;rt<C.__webglFramebuffer.length;rt++)i.deleteFramebuffer(C.__webglFramebuffer[rt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let rt=0;rt<C.__webglColorRenderbuffer.length;rt++)C.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[rt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=P.textures;for(let rt=0,mt=q.length;rt<mt;rt++){let lt=n.get(q[rt]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(q[rt])}n.remove(P)}let E=0;function R(){E=0}function k(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function N(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function O(P,C){let q=n.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let rt=P.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(q,P,C);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+C)}function U(P,C){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){F(q,P,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+C)}function Q(P,C){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){F(q,P,C);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+C)}function B(P,C){let q=n.get(P);if(P.version>0&&q.__version!==P.version){G(q,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+C)}let K={[ts]:i.REPEAT,[sr]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},nt={[$n]:i.NEAREST,[Tp]:i.NEAREST_MIPMAP_NEAREST,[Ml]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[bh]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},ct={[Cp]:i.NEVER,[kp]:i.ALWAYS,[Rp]:i.LESS,[Zu]:i.LEQUAL,[Ip]:i.EQUAL,[Dp]:i.GEQUAL,[Pp]:i.GREATER,[Lp]:i.NOTEQUAL};function bt(P,C){if(C.type===Vi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Tn||C.magFilter===bh||C.magFilter===Ml||C.magFilter===wi||C.minFilter===Tn||C.minFilter===bh||C.minFilter===Ml||C.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,nt[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,nt[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ct[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$n||C.minFilter!==Ml&&C.minFilter!==wi||C.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Pt(P,C){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",M));let rt=C.source,mt=d.get(rt);mt===void 0&&(mt={},d.set(rt,mt));let lt=N(C);if(lt!==P.__cacheKey){mt[lt]===void 0&&(mt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),mt[lt].usedTimes++;let Ht=mt[P.__cacheKey];Ht!==void 0&&(mt[P.__cacheKey].usedTimes--,Ht.usedTimes===0&&S(C)),P.__cacheKey=lt,P.__webglTexture=mt[lt].texture}return q}function Y(P,C,q){return Math.floor(Math.floor(P/q)/C)}function j(P,C,q,rt){let lt=P.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,q,rt,C.data);else{lt.sort((Mt,vt)=>Mt.start-vt.start);let Ht=0;for(let Mt=1;Mt<lt.length;Mt++){let vt=lt[Ht],Kt=lt[Mt],$t=vt.start+vt.count,Ft=Y(Kt.start,C.width,4),de=Y(vt.start,C.width,4);Kt.start<=$t+1&&Ft===de&&Y(Kt.start+Kt.count-1,C.width,4)===Ft?vt.count=Math.max(vt.count,Kt.start+Kt.count-vt.start):(++Ht,lt[Ht]=Kt)}lt.length=Ht+1;let Ct=i.getParameter(i.UNPACK_ROW_LENGTH),Xt=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Mt=0,vt=lt.length;Mt<vt;Mt++){let Kt=lt[Mt],$t=Math.floor(Kt.start/4),Ft=Math.ceil(Kt.count/4),de=$t%C.width,W=Math.floor($t/C.width),Rt=Ft,kt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,de),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,de,W,Rt,kt,q,rt,C.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function F(P,C,q){let rt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(rt=i.TEXTURE_3D);let mt=Pt(P,C),lt=C.source;e.bindTexture(rt,P.__webglTexture,i.TEXTURE0+q);let Ht=n.get(lt);if(lt.version!==Ht.__version||mt===!0){e.activeTexture(i.TEXTURE0+q);let Ct=be.getPrimaries(be.workingColorSpace),Xt=C.colorSpace===Rs?null:be.getPrimaries(C.colorSpace),qt=C.colorSpace===Rs||Ct===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Mt=g(C.image,!1,s.maxTextureSize);Mt=It(C,Mt);let vt=r.convert(C.format,C.colorSpace),Kt=r.convert(C.type),$t=v(C.internalFormat,vt,Kt,C.colorSpace,C.isVideoTexture);bt(rt,C);let Ft,de=C.mipmaps,W=C.isVideoTexture!==!0,Rt=Ht.__version===void 0||mt===!0,kt=lt.dataReady,Gt=b(C,Mt);if(C.isDepthTexture)$t=y(C.format===ra,C.type),Rt&&(W?e.texStorage2D(i.TEXTURE_2D,1,$t,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,$t,Mt.width,Mt.height,0,vt,Kt,null));else if(C.isDataTexture)if(de.length>0){W&&Rt&&e.texStorage2D(i.TEXTURE_2D,Gt,$t,de[0].width,de[0].height);for(let Tt=0,xt=de.length;Tt<xt;Tt++)Ft=de[Tt],W?kt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,vt,Kt,Ft.data):e.texImage2D(i.TEXTURE_2D,Tt,$t,Ft.width,Ft.height,0,vt,Kt,Ft.data);C.generateMipmaps=!1}else W?(Rt&&e.texStorage2D(i.TEXTURE_2D,Gt,$t,Mt.width,Mt.height),kt&&j(C,Mt,vt,Kt)):e.texImage2D(i.TEXTURE_2D,0,$t,Mt.width,Mt.height,0,vt,Kt,Mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){W&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,$t,de[0].width,de[0].height,Mt.depth);for(let Tt=0,xt=de.length;Tt<xt;Tt++)if(Ft=de[Tt],C.format!==Ti)if(vt!==null)if(W){if(kt)if(C.layerUpdates.size>0){let Zt=tf(Ft.width,Ft.height,C.format,C.type);for(let fe of C.layerUpdates){let He=Ft.data.subarray(fe*Zt/Ft.data.BYTES_PER_ELEMENT,(fe+1)*Zt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,fe,Ft.width,Ft.height,1,vt,He)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Ft.width,Ft.height,Mt.depth,vt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,$t,Ft.width,Ft.height,Mt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Ft.width,Ft.height,Mt.depth,vt,Kt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,$t,Ft.width,Ft.height,Mt.depth,0,vt,Kt,Ft.data)}else{W&&Rt&&e.texStorage2D(i.TEXTURE_2D,Gt,$t,de[0].width,de[0].height);for(let Tt=0,xt=de.length;Tt<xt;Tt++)Ft=de[Tt],C.format!==Ti?vt!==null?W?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,vt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?kt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Ft.width,Ft.height,vt,Kt,Ft.data):e.texImage2D(i.TEXTURE_2D,Tt,$t,Ft.width,Ft.height,0,vt,Kt,Ft.data)}else if(C.isDataArrayTexture)if(W){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,$t,Mt.width,Mt.height,Mt.depth),kt)if(C.layerUpdates.size>0){let Tt=tf(Mt.width,Mt.height,C.format,C.type);for(let xt of C.layerUpdates){let Zt=Mt.data.subarray(xt*Tt/Mt.data.BYTES_PER_ELEMENT,(xt+1)*Tt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,vt,Kt,Zt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,vt,Kt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,Mt.width,Mt.height,Mt.depth,0,vt,Kt,Mt.data);else if(C.isData3DTexture)W?(Rt&&e.texStorage3D(i.TEXTURE_3D,Gt,$t,Mt.width,Mt.height,Mt.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,vt,Kt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,Mt.width,Mt.height,Mt.depth,0,vt,Kt,Mt.data);else if(C.isFramebufferTexture){if(Rt)if(W)e.texStorage2D(i.TEXTURE_2D,Gt,$t,Mt.width,Mt.height);else{let Tt=Mt.width,xt=Mt.height;for(let Zt=0;Zt<Gt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,$t,Tt,xt,0,vt,Kt,null),Tt>>=1,xt>>=1}}else if(de.length>0){if(W&&Rt){let Tt=Dt(de[0]);e.texStorage2D(i.TEXTURE_2D,Gt,$t,Tt.width,Tt.height)}for(let Tt=0,xt=de.length;Tt<xt;Tt++)Ft=de[Tt],W?kt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,vt,Kt,Ft):e.texImage2D(i.TEXTURE_2D,Tt,$t,vt,Kt,Ft);C.generateMipmaps=!1}else if(W){if(Rt){let Tt=Dt(Mt);e.texStorage2D(i.TEXTURE_2D,Gt,$t,Tt.width,Tt.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Kt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,$t,vt,Kt,Mt);x(C)&&p(rt),Ht.__version=lt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function G(P,C,q){if(C.image.length!==6)return;let rt=Pt(P,C),mt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let lt=n.get(mt);if(mt.version!==lt.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let Ht=be.getPrimaries(be.workingColorSpace),Ct=C.colorSpace===Rs?null:be.getPrimaries(C.colorSpace),Xt=C.colorSpace===Rs||Ht===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let qt=C.isCompressedTexture||C.image[0].isCompressedTexture,Mt=C.image[0]&&C.image[0].isDataTexture,vt=[];for(let xt=0;xt<6;xt++)!qt&&!Mt?vt[xt]=g(C.image[xt],!0,s.maxCubemapSize):vt[xt]=Mt?C.image[xt].image:C.image[xt],vt[xt]=It(C,vt[xt]);let Kt=vt[0],$t=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),de=v(C.internalFormat,$t,Ft,C.colorSpace),W=C.isVideoTexture!==!0,Rt=lt.__version===void 0||rt===!0,kt=mt.dataReady,Gt=b(C,Kt);bt(i.TEXTURE_CUBE_MAP,C);let Tt;if(qt){W&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,de,Kt.width,Kt.height);for(let xt=0;xt<6;xt++){Tt=vt[xt].mipmaps;for(let Zt=0;Zt<Tt.length;Zt++){let fe=Tt[Zt];C.format!==Ti?$t!==null?W?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,0,0,fe.width,fe.height,$t,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,0,0,fe.width,fe.height,$t,Ft,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,de,fe.width,fe.height,0,$t,Ft,fe.data)}}}else{if(Tt=C.mipmaps,W&&Rt){Tt.length>0&&Gt++;let xt=Dt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,de,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,vt[xt].width,vt[xt].height,$t,Ft,vt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,de,vt[xt].width,vt[xt].height,0,$t,Ft,vt[xt].data);for(let Zt=0;Zt<Tt.length;Zt++){let He=Tt[Zt].image[xt].image;W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,0,0,He.width,He.height,$t,Ft,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,de,He.width,He.height,0,$t,Ft,He.data)}}else{W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,$t,Ft,vt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,de,$t,Ft,vt[xt]);for(let Zt=0;Zt<Tt.length;Zt++){let fe=Tt[Zt];W?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,0,0,$t,Ft,fe.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,de,$t,Ft,fe.image[xt])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),lt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function ft(P,C,q,rt,mt,lt){let Ht=r.convert(q.format,q.colorSpace),Ct=r.convert(q.type),Xt=v(q.internalFormat,Ht,Ct,q.colorSpace),qt=n.get(C),Mt=n.get(q);if(Mt.__renderTarget=C,!qt.__hasExternalTextures){let vt=Math.max(1,C.width>>lt),Kt=Math.max(1,C.height>>lt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,lt,Xt,vt,Kt,C.depth,0,Ht,Ct,null):e.texImage2D(mt,lt,Xt,vt,Kt,0,Ht,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,mt,Mt.__webglTexture,0,ae(C)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,mt,Mt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(P,C,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let rt=C.depthTexture,mt=rt&&rt.isDepthTexture?rt.type:null,lt=y(C.stencilBuffer,mt),Ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=ae(C);tt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,lt,C.width,C.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,lt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,P)}else{let rt=C.textures;for(let mt=0;mt<rt.length;mt++){let lt=rt[mt],Ht=r.convert(lt.format,lt.colorSpace),Ct=r.convert(lt.type),Xt=v(lt.internalFormat,Ht,Ct,lt.colorSpace),qt=ae(C);q&&tt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Xt,C.width,C.height):tt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Xt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(C.depthTexture);rt.__renderTarget=C,(!rt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let mt=rt.__webglTexture,lt=ae(C);if(C.depthTexture.format===qo)tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(C.depthTexture.format===ra)tt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Nt(P){let C=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),rt){let mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,rt.removeEventListener("dispose",mt)};rt.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=rt}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let rt=P.texture.mipmaps;rt&&rt.length>0?ht(C.__webglFramebuffer[0],P):ht(C.__webglFramebuffer,P)}else if(q){C.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[rt]),C.__webglDepthbuffer[rt]===void 0)C.__webglDepthbuffer[rt]=i.createRenderbuffer(),_t(C.__webglDepthbuffer[rt],P,!1);else{let mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,lt)}}else{let rt=P.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),_t(C.__webglDepthbuffer,P,!1);else{let mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,lt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(P,C,q){let rt=n.get(P);C!==void 0&&ft(rt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Nt(P)}function L(P){let C=P.texture,q=n.get(P),rt=n.get(C);P.addEventListener("dispose",T);let mt=P.textures,lt=P.isWebGLCubeRenderTarget===!0,Ht=mt.length>1;if(Ht||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=C.version,o.memory.textures++),lt){q.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[Ct]=[];for(let Xt=0;Xt<C.mipmaps.length;Xt++)q.__webglFramebuffer[Ct][Xt]=i.createFramebuffer()}else q.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ct=0;Ct<C.mipmaps.length;Ct++)q.__webglFramebuffer[Ct]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let Ct=0,Xt=mt.length;Ct<Xt;Ct++){let qt=n.get(mt[Ct]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&tt(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ct=0;Ct<mt.length;Ct++){let Xt=mt[Ct];q.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Ct]);let qt=r.convert(Xt.format,Xt.colorSpace),Mt=r.convert(Xt.type),vt=v(Xt.internalFormat,qt,Mt,Xt.colorSpace,P.isXRRenderTarget===!0),Kt=ae(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,vt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,q.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),bt(i.TEXTURE_CUBE_MAP,C);for(let Ct=0;Ct<6;Ct++)if(C.mipmaps&&C.mipmaps.length>0)for(let Xt=0;Xt<C.mipmaps.length;Xt++)ft(q.__webglFramebuffer[Ct][Xt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Xt);else ft(q.__webglFramebuffer[Ct],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);x(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Ct=0,Xt=mt.length;Ct<Xt;Ct++){let qt=mt[Ct],Mt=n.get(qt),vt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Mt.__webglTexture),bt(vt,qt),ft(q.__webglFramebuffer,P,qt,i.COLOR_ATTACHMENT0+Ct,vt,0),x(qt)&&p(vt)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ct=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,rt.__webglTexture),bt(Ct,C),C.mipmaps&&C.mipmaps.length>0)for(let Xt=0;Xt<C.mipmaps.length;Xt++)ft(q.__webglFramebuffer[Xt],P,C,i.COLOR_ATTACHMENT0,Ct,Xt);else ft(q.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,Ct,0);x(C)&&p(Ct),e.unbindTexture()}P.depthBuffer&&Nt(P)}function yt(P){let C=P.textures;for(let q=0,rt=C.length;q<rt;q++){let mt=C[q];if(x(mt)){let lt=_(P),Ht=n.get(mt).__webglTexture;e.bindTexture(lt,Ht),p(lt),e.unbindTexture()}}}let dt=[],pt=[];function Et(P){if(P.samples>0){if(tt(P)===!1){let C=P.textures,q=P.width,rt=P.height,mt=i.COLOR_BUFFER_BIT,lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(P),Ct=C.length>1;if(Ct)for(let qt=0;qt<C.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);let Xt=P.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let qt=0;qt<C.length;qt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);let Mt=n.get(C[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,mt,i.NEAREST),c===!0&&(dt.length=0,pt.length=0,dt.push(i.COLOR_ATTACHMENT0+qt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(dt.push(lt),pt.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,pt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let qt=0;qt<C.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);let Mt=n.get(C[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ae(P){return Math.min(s.maxSamples,P.samples)}function tt(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function et(P){let C=o.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function It(P,C){let q=P.colorSpace,rt=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==qr&&q!==Rs&&(be.getTransfer(q)===Le?(rt!==Ti||mt!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=Q,this.setTextureCube=B,this.rebindTextures=it,this.setupRenderTarget=L,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=tt}function sv(i,t){function e(n,s=Rs){let r,o=be.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===Sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zu)return i.BYTE;if(n===Vu)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===Mh)return i.INT;if(n===fr)return i.UNSIGNED_INT;if(n===Vi)return i.FLOAT;if(n===dr)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===Ti)return i.RGBA;if(n===qo)return i.DEPTH_COMPONENT;if(n===ra)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===Th)return i.RED_INTEGER;if(n===qu)return i.RG;if(n===Ah)return i.RG_INTEGER;if(n===Eh)return i.RGBA_INTEGER;if(n===Sl||n===wl||n===Tl||n===Al)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ch||n===Rh||n===Ih||n===Ph)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ph)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lh||n===Dh||n===kh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lh||n===Dh)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uh||n===Nh||n===Fh||n===Oh||n===Bh||n===zh||n===Vh||n===Hh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===Zh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jh||n===Jh||n===Qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jh)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===Kh||n===t0||n===e0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===t0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===e0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:rv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends Ms{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new pf,p={},_=e.getContextAttributes(),v=null,y=null,b=[],M=[],T=new le,A=null,S=new dn;S.viewport=new _e;let w=new dn;w.viewport=new _e;let E=[S,w],R=new hh,k=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let G=b[F];return G===void 0&&(G=new Qo,b[F]=G),G.getTargetRaySpace()},this.getControllerGrip=function(F){let G=b[F];return G===void 0&&(G=new Qo,b[F]=G),G.getGripSpace()},this.getHand=function(F){let G=b[F];return G===void 0&&(G=new Qo,b[F]=G),G.getHandSpace()};function O(F){let G=M.indexOf(F.inputSource);if(G===-1)return;let ft=b[G];ft!==void 0&&(ft.update(F.inputSource,F.frame,l||o),ft.dispatchEvent({type:F.type,data:F.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Q);for(let F=0;F<b.length;F++){let G=M[F];G!==null&&(M[F]=null,b[F].disconnect(G))}k=null,N=null,x.reset();for(let F in p)delete p[F];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,_t=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?ra:qo,_t=_.stencil?sa:fr);let Nt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Si(d.textureWidth,d.textureHeight,{format:Ti,type:zi,depthTexture:new dl(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Si(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(F){for(let G=0;G<F.removed.length;G++){let ft=F.removed[G],_t=M.indexOf(ft);_t>=0&&(M[_t]=null,b[_t].disconnect(ft))}for(let G=0;G<F.added.length;G++){let ft=F.added[G],_t=M.indexOf(ft);if(_t===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=M.length){M.push(ft),_t=Nt;break}else if(M[Nt]===null){M[Nt]=ft,_t=Nt;break}if(_t===-1)break}let ht=b[_t];ht&&ht.connect(ft)}}let B=new H,K=new H;function nt(F,G,ft){B.setFromMatrixPosition(G.matrixWorld),K.setFromMatrixPosition(ft.matrixWorld);let _t=B.distanceTo(K),ht=G.projectionMatrix.elements,Nt=ft.projectionMatrix.elements,it=ht[14]/(ht[10]-1),L=ht[14]/(ht[10]+1),yt=(ht[9]+1)/ht[5],dt=(ht[9]-1)/ht[5],pt=(ht[8]-1)/ht[0],Et=(Nt[8]+1)/Nt[0],ae=it*pt,tt=it*Et,et=_t/(-pt+Et),It=et*-pt;if(G.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(It),F.translateZ(et),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ht[10]===-1)F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Dt=it+et,P=L+et,C=ae-It,q=tt+(_t-It),rt=yt*L/P*Dt,mt=dt*L/P*Dt;F.projectionMatrix.makePerspective(C,q,rt,mt,Dt,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ct(F,G){G===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(G.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let G=F.near,ft=F.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),R.near=w.near=S.near=G,R.far=w.far=S.far=ft,(k!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),k=R.near,N=R.far),R.layers.mask=F.layers.mask|6,S.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let _t=F.parent,ht=R.cameras;ct(R,_t);for(let Nt=0;Nt<ht.length;Nt++)ct(ht[Nt],_t);ht.length===2?nt(R,S,w):R.projectionMatrix.copy(S.projectionMatrix),bt(F,R,_t)};function bt(F,G,ft){ft===null?F.matrix.copy(G.matrixWorld):(F.matrix.copy(ft.matrixWorld),F.matrix.invert(),F.matrix.multiply(G.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Xc*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(F){c=F,d!==null&&(d.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(F){return p[F]};let Pt=null;function Y(F,G){if(h=G.getViewerPose(l||o),m=G,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let _t=!1;ft.length!==R.cameras.length&&(R.cameras.length=0,_t=!0);for(let L=0;L<ft.length;L++){let yt=ft[L],dt=null;if(f!==null)dt=f.getViewport(yt);else{let Et=u.getViewSubImage(d,yt);dt=Et.viewport,L===0&&(t.setRenderTargetTextures(y,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(y))}let pt=E[L];pt===void 0&&(pt=new dn,pt.layers.enable(L),pt.viewport=new _e,E[L]=pt),pt.matrix.fromArray(yt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(yt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(dt.x,dt.y,dt.width,dt.height),L===0&&(R.matrix.copy(pt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),_t===!0&&R.cameras.push(pt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(ft[0]);L&&L.isValid&&L.texture&&x.init(L,s.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ft.length;L++){let yt=ft[L].camera;if(yt){let dt=p[yt];dt||(dt=new pl,p[yt]=dt);let pt=u.getCameraImage(yt);dt.sourceTexture=pt}}}}for(let ft=0;ft<b.length;ft++){let _t=M[ft],ht=b[ft];_t!==null&&ht!==void 0&&ht.update(_t,G,l||o)}Pt&&Pt(F,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),m=null}let j=new cm;j.setAnimationLoop(Y),this.setAnimationLoop=function(F){Pt=F},this.dispose=function(){}}},eo=new Ni,av=new ge;function lv(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Qu(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,_,v):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===En&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===En&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(x.envMap.value=v,eo.copy(y),eo.x*=-1,eo.y*=-1,eo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(eo.y*=-1,eo.z*=-1),x.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(eo)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,_,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=v*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let _=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",x));let b=v.program;n.updateUBOMapping(_,b);let M=t.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function h(_){let v=u();_.__bindingPointIndex=v;let y=i.createBuffer(),b=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,T=y.length;M<T;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let S=0,w=A.length;S<w;S++){let E=A[S];if(f(E,M,S,b)===!0){let R=E.__offset,k=Array.isArray(E.value)?E.value:[E.value],N=0;for(let O=0;O<k.length;O++){let U=k[O],Q=g(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,R+N,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,v,y,b){let M=_.value,T=v+"_"+y;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let A=b[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return b[T]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(_){let v=_.uniforms,y=0,b=16;for(let T=0,A=v.length;T<A;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,E=S.length;w<E;w++){let R=S[w],k=Array.isArray(R.value)?R.value:[R.value];for(let N=0,O=k.length;N<O;N++){let U=k[N],Q=g(U),B=y%b,K=B%Q.boundary,nt=B+K;y+=K,nt!==0&&b-nt<Q.storage&&(y+=b-nt),R.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=Q.storage}}}let M=y%b;return M>0&&(y+=b-M),_.__size=y,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){let v=_.target;v.removeEventListener("dispose",x);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ha=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=je;let M=0,T=0,A=null,S=-1,w=null,E=new _e,R=new _e,k=null,N=new Vt(0),O=0,U=e.width,Q=e.height,B=1,K=null,nt=null,ct=new _e(0,0,U,Q),bt=new _e(0,0,U,Q),Pt=!1,Y=new Ko,j=!1,F=!1,G=new ge,ft=new H,_t=new _e,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function it(){return A===null?B:1}let L=n;function yt(I,Z){return e.getContext(I,Z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),L===null){let Z="webgl2";if(L=yt(Z,I),L===null)throw yt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let dt,pt,Et,ae,tt,et,It,Dt,P,C,q,rt,mt,lt,Ht,Ct,Xt,qt,Mt,vt,Kt,$t,Ft,de;function W(){dt=new E_(L),dt.init(),$t=new sv(L,dt),pt=new v_(L,dt,t,$t),Et=new nv(L,dt),pt.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),ae=new I_(L),tt=new G3,et=new iv(L,dt,Et,tt,pt,$t,ae),It=new M_(y),Dt=new A_(y),P=new N2(L),Ft=new y_(L,P),C=new C_(L,P,ae,Ft),q=new L_(L,C,P,ae),Mt=new P_(L,pt,et),Ct=new b_(tt),rt=new H3(y,It,Dt,dt,pt,Ft,Ct),mt=new lv(y,tt),lt=new X3,Ht=new Q3(dt),qt=new x_(y,It,Dt,Et,q,f,c),Xt=new tv(y,q,pt),de=new cv(L,ae,pt,Et),vt=new __(L,dt,ae),Kt=new R_(L,dt,ae),ae.programs=rt.programs,y.capabilities=pt,y.extensions=dt,y.properties=tt,y.renderLists=lt,y.shadowMap=Xt,y.state=Et,y.info=ae}W();let Rt=new mf(y,L);this.xr=Rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=dt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=dt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(U,Q,!1))},this.getSize=function(I){return I.set(U,Q)},this.setSize=function(I,Z,ot=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,Q=Z,e.width=Math.floor(I*B),e.height=Math.floor(Z*B),ot===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(U*B,Q*B).floor()},this.setDrawingBufferSize=function(I,Z,ot){U=I,Q=Z,B=ot,e.width=Math.floor(I*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(ct)},this.setViewport=function(I,Z,ot,at){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,Z,ot,at),Et.viewport(E.copy(ct).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(bt)},this.setScissor=function(I,Z,ot,at){I.isVector4?bt.set(I.x,I.y,I.z,I.w):bt.set(I,Z,ot,at),Et.scissor(R.copy(bt).multiplyScalar(B).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(I){Et.setScissorTest(Pt=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,ot=!0){let at=0;if(I){let J=!1;if(A!==null){let At=A.texture.format;J=At===Eh||At===Ah||At===Th}if(J){let At=A.texture.type,Ot=At===zi||At===fr||At===ia||At===sa||At===Sh||At===wh,Yt=qt.getClearColor(),zt=qt.getClearAlpha(),se=Yt.r,re=Yt.g,te=Yt.b;Ot?(m[0]=se,m[1]=re,m[2]=te,m[3]=zt,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=se,g[1]=re,g[2]=te,g[3]=zt,L.clearBufferiv(L.COLOR,0,g))}else at|=L.COLOR_BUFFER_BIT}Z&&(at|=L.DEPTH_BUFFER_BIT),ot&&(at|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),qt.dispose(),lt.dispose(),Ht.dispose(),tt.dispose(),It.dispose(),Dt.dispose(),q.dispose(),Ft.dispose(),de.dispose(),rt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",$i),Rt.removeEventListener("sessionend",gd),Fr.stop()};function kt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=ae.autoReset,Z=Xt.enabled,ot=Xt.autoUpdate,at=Xt.needsUpdate,J=Xt.type;W(),ae.autoReset=I,Xt.enabled=Z,Xt.autoUpdate=ot,Xt.needsUpdate=at,Xt.type=J}function Tt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xt(I){let Z=I.target;Z.removeEventListener("dispose",xt),Zt(Z)}function Zt(I){fe(I),tt.remove(I)}function fe(I){let Z=tt.get(I).programs;Z!==void 0&&(Z.forEach(function(ot){rt.releaseProgram(ot)}),I.isShaderMaterial&&rt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,ot,at,J,At){Z===null&&(Z=ht);let Ot=J.isMesh&&J.matrixWorld.determinant()<0,Yt=Jg(I,Z,ot,at,J);Et.setMaterial(at,Ot);let zt=ot.index,se=1;if(at.wireframe===!0){if(zt=C.getWireframeAttribute(ot),zt===void 0)return;se=2}let re=ot.drawRange,te=ot.attributes.position,xe=re.start*se,Ue=(re.start+re.count)*se;At!==null&&(xe=Math.max(xe,At.start*se),Ue=Math.min(Ue,(At.start+At.count)*se)),zt!==null?(xe=Math.max(xe,0),Ue=Math.min(Ue,zt.count)):te!=null&&(xe=Math.max(xe,0),Ue=Math.min(Ue,te.count));let nn=Ue-xe;if(nn<0||nn===1/0)return;Ft.setup(J,at,Yt,ot,zt);let Xe,Be=vt;if(zt!==null&&(Xe=P.get(zt),Be=Kt,Be.setIndex(Xe)),J.isMesh)at.wireframe===!0?(Et.setLineWidth(at.wireframeLinewidth*it()),Be.setMode(L.LINES)):Be.setMode(L.TRIANGLES);else if(J.isLine){let ee=at.linewidth;ee===void 0&&(ee=1),Et.setLineWidth(ee*it()),J.isLineSegments?Be.setMode(L.LINES):J.isLineLoop?Be.setMode(L.LINE_LOOP):Be.setMode(L.LINE_STRIP)}else J.isPoints?Be.setMode(L.POINTS):J.isSprite&&Be.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Be.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Be.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ee=J._multiDrawStarts,Qe=J._multiDrawCounts,Se=J._multiDrawCount,oi=zt?P.get(zt).bytesPerElement:1,Eo=tt.get(at).currentProgram.getUniforms();for(let ai=0;ai<Se;ai++)Eo.setValue(L,"_gl_DrawID",ai),Be.render(ee[ai]/oi,Qe[ai])}else if(J.isInstancedMesh)Be.renderInstances(xe,nn,J.count);else if(ot.isInstancedBufferGeometry){let ee=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Qe=Math.min(ot.instanceCount,ee);Be.renderInstances(xe,nn,Qe)}else Be.render(xe,nn)};function He(I,Z,ot){I.transparent===!0&&I.side===we&&I.forceSinglePass===!1?(I.side=En,I.needsUpdate=!0,pc(I,Z,ot),I.side=bs,I.needsUpdate=!0,pc(I,Z,ot),I.side=we):pc(I,Z,ot)}this.compile=function(I,Z,ot=null){ot===null&&(ot=I),p=Ht.get(ot),p.init(Z),v.push(p),ot.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),I!==ot&&I.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let at=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let At=J.material;if(At)if(Array.isArray(At))for(let Ot=0;Ot<At.length;Ot++){let Yt=At[Ot];He(Yt,ot,J),at.add(Yt)}else He(At,ot,J),at.add(At)}),p=v.pop(),at},this.compileAsync=function(I,Z,ot=null){let at=this.compile(I,Z,ot);return new Promise(J=>{function At(){if(at.forEach(function(Ot){tt.get(Ot).currentProgram.isReady()&&at.delete(Ot)}),at.size===0){J(I);return}setTimeout(At,10)}dt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ce=null;function fs(I){Ce&&Ce(I)}function $i(){Fr.stop()}function gd(){Fr.start()}let Fr=new cm;Fr.setAnimationLoop(fs),typeof self<"u"&&Fr.setContext(self),this.setAnimationLoop=function(I){Ce=I,Rt.setAnimationLoop(I),I===null?Fr.stop():Fr.start()},Rt.addEventListener("sessionstart",$i),Rt.addEventListener("sessionend",gd),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(Z),Z=Rt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Z,A),p=Ht.get(I,v.length),p.init(Z),v.push(p),G.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Y.setFromProjectionMatrix(G,ki,Z.reversedDepth),F=this.localClippingEnabled,j=Ct.init(this.clippingPlanes,F),x=lt.get(I,_.length),x.init(),_.push(x),Rt.enabled===!0&&Rt.isPresenting===!0){let At=y.xr.getDepthSensingMesh();At!==null&&J0(At,Z,-1/0,y.sortObjects)}J0(I,Z,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(K,nt),Nt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Nt&&qt.addToRenderList(x,I),this.info.render.frame++,j===!0&&Ct.beginShadows();let ot=p.state.shadowsArray;Xt.render(ot,I,Z),j===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=x.opaque,J=x.transmissive;if(p.setupLights(),Z.isArrayCamera){let At=Z.cameras;if(J.length>0)for(let Ot=0,Yt=At.length;Ot<Yt;Ot++){let zt=At[Ot];yd(at,J,I,zt)}Nt&&qt.render(I);for(let Ot=0,Yt=At.length;Ot<Yt;Ot++){let zt=At[Ot];xd(x,I,zt,zt.viewport)}}else J.length>0&&yd(at,J,I,Z),Nt&&qt.render(I),xd(x,I,Z);A!==null&&T===0&&(et.updateMultisampleRenderTarget(A),et.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(y,I,Z),Ft.resetDefaultState(),S=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],j===!0&&Ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function J0(I,Z,ot,at){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)ot=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Y.intersectsSprite(I)){at&&_t.setFromMatrixPosition(I.matrixWorld).applyMatrix4(G);let Ot=q.update(I),Yt=I.material;Yt.visible&&x.push(I,Ot,Yt,ot,_t.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Y.intersectsObject(I))){let Ot=q.update(I),Yt=I.material;if(at&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),_t.copy(I.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),_t.copy(Ot.boundingSphere.center)),_t.applyMatrix4(I.matrixWorld).applyMatrix4(G)),Array.isArray(Yt)){let zt=Ot.groups;for(let se=0,re=zt.length;se<re;se++){let te=zt[se],xe=Yt[te.materialIndex];xe&&xe.visible&&x.push(I,Ot,xe,ot,_t.z,te)}}else Yt.visible&&x.push(I,Ot,Yt,ot,_t.z,null)}}let At=I.children;for(let Ot=0,Yt=At.length;Ot<Yt;Ot++)J0(At[Ot],Z,ot,at)}function xd(I,Z,ot,at){let J=I.opaque,At=I.transmissive,Ot=I.transparent;p.setupLightsView(ot),j===!0&&Ct.setGlobalState(y.clippingPlanes,ot),at&&Et.viewport(E.copy(at)),J.length>0&&dc(J,Z,ot),At.length>0&&dc(At,Z,ot),Ot.length>0&&dc(Ot,Z,ot),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function yd(I,Z,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new Si(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?dr:zi,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let At=p.state.transmissionRenderTarget[at.id],Ot=at.viewport||E;At.setSize(Ot.z*y.transmissionResolutionScale,Ot.w*y.transmissionResolutionScale);let Yt=y.getRenderTarget(),zt=y.getActiveCubeFace(),se=y.getActiveMipmapLevel();y.setRenderTarget(At),y.getClearColor(N),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Nt&&qt.render(ot);let re=y.toneMapping;y.toneMapping=Cs;let te=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),j===!0&&Ct.setGlobalState(y.clippingPlanes,at),dc(I,ot,at),et.updateMultisampleRenderTarget(At),et.updateRenderTargetMipmap(At),dt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ue=0,nn=Z.length;Ue<nn;Ue++){let Xe=Z[Ue],Be=Xe.object,ee=Xe.geometry,Qe=Xe.material,Se=Xe.group;if(Qe.side===we&&Be.layers.test(at.layers)){let oi=Qe.side;Qe.side=En,Qe.needsUpdate=!0,_d(Be,ot,at,ee,Qe,Se),Qe.side=oi,Qe.needsUpdate=!0,xe=!0}}xe===!0&&(et.updateMultisampleRenderTarget(At),et.updateRenderTargetMipmap(At))}y.setRenderTarget(Yt,zt,se),y.setClearColor(N,O),te!==void 0&&(at.viewport=te),y.toneMapping=re}function dc(I,Z,ot){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,At=I.length;J<At;J++){let Ot=I[J],Yt=Ot.object,zt=Ot.geometry,se=Ot.group,re=Ot.material;re.allowOverride===!0&&at!==null&&(re=at),Yt.layers.test(ot.layers)&&_d(Yt,Z,ot,zt,re,se)}}function _d(I,Z,ot,at,J,At){I.onBeforeRender(y,Z,ot,at,J,At),I.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(y,Z,ot,at,I,At),J.transparent===!0&&J.side===we&&J.forceSinglePass===!1?(J.side=En,J.needsUpdate=!0,y.renderBufferDirect(ot,Z,at,J,I,At),J.side=bs,J.needsUpdate=!0,y.renderBufferDirect(ot,Z,at,J,I,At),J.side=we):y.renderBufferDirect(ot,Z,at,J,I,At),I.onAfterRender(y,Z,ot,at,J,At)}function pc(I,Z,ot){Z.isScene!==!0&&(Z=ht);let at=tt.get(I),J=p.state.lights,At=p.state.shadowsArray,Ot=J.state.version,Yt=rt.getParameters(I,J.state,At,Z,ot),zt=rt.getProgramCacheKey(Yt),se=at.programs;at.environment=I.isMeshStandardMaterial?Z.environment:null,at.fog=Z.fog,at.envMap=(I.isMeshStandardMaterial?Dt:It).get(I.envMap||at.environment),at.envMapRotation=at.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,se===void 0&&(I.addEventListener("dispose",xt),se=new Map,at.programs=se);let re=se.get(zt);if(re!==void 0){if(at.currentProgram===re&&at.lightsStateVersion===Ot)return bd(I,Yt),re}else Yt.uniforms=rt.getUniforms(I),I.onBeforeCompile(Yt,y),re=rt.acquireProgram(Yt,zt),se.set(zt,re),at.uniforms=Yt.uniforms;let te=at.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(te.clippingPlanes=Ct.uniform),bd(I,Yt),at.needsLights=$g(I),at.lightsStateVersion=Ot,at.needsLights&&(te.ambientLightColor.value=J.state.ambient,te.lightProbe.value=J.state.probe,te.directionalLights.value=J.state.directional,te.directionalLightShadows.value=J.state.directionalShadow,te.spotLights.value=J.state.spot,te.spotLightShadows.value=J.state.spotShadow,te.rectAreaLights.value=J.state.rectArea,te.ltc_1.value=J.state.rectAreaLTC1,te.ltc_2.value=J.state.rectAreaLTC2,te.pointLights.value=J.state.point,te.pointLightShadows.value=J.state.pointShadow,te.hemisphereLights.value=J.state.hemi,te.directionalShadowMap.value=J.state.directionalShadowMap,te.directionalShadowMatrix.value=J.state.directionalShadowMatrix,te.spotShadowMap.value=J.state.spotShadowMap,te.spotLightMatrix.value=J.state.spotLightMatrix,te.spotLightMap.value=J.state.spotLightMap,te.pointShadowMap.value=J.state.pointShadowMap,te.pointShadowMatrix.value=J.state.pointShadowMatrix),at.currentProgram=re,at.uniformsList=null,re}function vd(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=ca.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function bd(I,Z){let ot=tt.get(I);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function Jg(I,Z,ot,at,J){Z.isScene!==!0&&(Z=ht),et.resetTextureUnits();let At=Z.fog,Ot=at.isMeshStandardMaterial?Z.environment:null,Yt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qr,zt=(at.isMeshStandardMaterial?Dt:It).get(at.envMap||Ot),se=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,re=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),te=!!ot.morphAttributes.position,xe=!!ot.morphAttributes.normal,Ue=!!ot.morphAttributes.color,nn=Cs;at.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(nn=y.toneMapping);let Xe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Be=Xe!==void 0?Xe.length:0,ee=tt.get(at),Qe=p.state.lights;if(j===!0&&(F===!0||I!==w)){let Vn=I===w&&at.id===S;Ct.setState(at,I,Vn)}let Se=!1;at.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Qe.state.version||ee.outputColorSpace!==Yt||J.isBatchedMesh&&ee.batching===!1||!J.isBatchedMesh&&ee.batching===!0||J.isBatchedMesh&&ee.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ee.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ee.instancing===!1||!J.isInstancedMesh&&ee.instancing===!0||J.isSkinnedMesh&&ee.skinning===!1||!J.isSkinnedMesh&&ee.skinning===!0||J.isInstancedMesh&&ee.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ee.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ee.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ee.instancingMorph===!1&&J.morphTexture!==null||ee.envMap!==zt||at.fog===!0&&ee.fog!==At||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Ct.numPlanes||ee.numIntersection!==Ct.numIntersection)||ee.vertexAlphas!==se||ee.vertexTangents!==re||ee.morphTargets!==te||ee.morphNormals!==xe||ee.morphColors!==Ue||ee.toneMapping!==nn||ee.morphTargetsCount!==Be)&&(Se=!0):(Se=!0,ee.__version=at.version);let oi=ee.currentProgram;Se===!0&&(oi=pc(at,Z,J));let Eo=!1,ai=!1,Ha=!1,$e=oi.getUniforms(),vi=ee.uniforms;if(Et.useProgram(oi.program)&&(Eo=!0,ai=!0,Ha=!0),at.id!==S&&(S=at.id,ai=!0),Eo||w!==I){Et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),$e.setValue(L,"projectionMatrix",I.projectionMatrix),$e.setValue(L,"viewMatrix",I.matrixWorldInverse);let Jn=$e.map.cameraPosition;Jn!==void 0&&Jn.setValue(L,ft.setFromMatrixPosition(I.matrixWorld)),pt.logarithmicDepthBuffer&&$e.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&$e.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,ai=!0,Ha=!0)}if(J.isSkinnedMesh){$e.setOptional(L,J,"bindMatrix"),$e.setOptional(L,J,"bindMatrixInverse");let Vn=J.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),$e.setValue(L,"boneTexture",Vn.boneTexture,et))}J.isBatchedMesh&&($e.setOptional(L,J,"batchingTexture"),$e.setValue(L,"batchingTexture",J._matricesTexture,et),$e.setOptional(L,J,"batchingIdTexture"),$e.setValue(L,"batchingIdTexture",J._indirectTexture,et),$e.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&$e.setValue(L,"batchingColorTexture",J._colorsTexture,et));let bi=ot.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&Mt.update(J,ot,oi),(ai||ee.receiveShadow!==J.receiveShadow)&&(ee.receiveShadow=J.receiveShadow,$e.setValue(L,"receiveShadow",J.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(vi.envMap.value=zt,vi.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Z.environment!==null&&(vi.envMapIntensity.value=Z.environmentIntensity),ai&&($e.setValue(L,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&Qg(vi,Ha),At&&at.fog===!0&&mt.refreshFogUniforms(vi,At),mt.refreshMaterialUniforms(vi,at,B,Q,p.state.transmissionRenderTarget[I.id]),ca.upload(L,vd(ee),vi,et)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ca.upload(L,vd(ee),vi,et),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&$e.setValue(L,"center",J.center),$e.setValue(L,"modelViewMatrix",J.modelViewMatrix),$e.setValue(L,"normalMatrix",J.normalMatrix),$e.setValue(L,"modelMatrix",J.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Vn=at.uniformsGroups;for(let Jn=0,Q0=Vn.length;Jn<Q0;Jn++){let Or=Vn[Jn];de.update(Or,oi),de.bind(Or,oi)}}return oi}function Qg(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function $g(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Z,ot){let at=tt.get(I);at.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),tt.get(I.texture).__webglTexture=Z,tt.get(I.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ot,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let ot=tt.get(I);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0};let Kg=L.createFramebuffer();this.setRenderTarget=function(I,Z=0,ot=0){A=I,M=Z,T=ot;let at=!0,J=null,At=!1,Ot=!1;if(I){let zt=tt.get(I);if(zt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(L.FRAMEBUFFER,null),at=!1;else if(zt.__webglFramebuffer===void 0)et.setupRenderTarget(I);else if(zt.__hasExternalTextures)et.rebindTextures(I,tt.get(I.texture).__webglTexture,tt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let te=I.depthTexture;if(zt.__boundDepthTexture!==te){if(te!==null&&tt.has(te)&&(I.width!==te.image.width||I.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(I)}}let se=I.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ot=!0);let re=tt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(re[Z])?J=re[Z][ot]:J=re[Z],At=!0):I.samples>0&&et.useMultisampledRTT(I)===!1?J=tt.get(I).__webglMultisampledFramebuffer:Array.isArray(re)?J=re[ot]:J=re,E.copy(I.viewport),R.copy(I.scissor),k=I.scissorTest}else E.copy(ct).multiplyScalar(B).floor(),R.copy(bt).multiplyScalar(B).floor(),k=Pt;if(ot!==0&&(J=Kg),Et.bindFramebuffer(L.FRAMEBUFFER,J)&&at&&Et.drawBuffers(I,J),Et.viewport(E),Et.scissor(R),Et.setScissorTest(k),At){let zt=tt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,zt.__webglTexture,ot)}else if(Ot){let zt=Z;for(let se=0;se<I.textures.length;se++){let re=tt.get(I.textures[se]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+se,re.__webglTexture,ot,zt)}}else if(I!==null&&ot!==0){let zt=tt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zt.__webglTexture,ot)}S=-1},this.readRenderTargetPixels=function(I,Z,ot,at,J,At,Ot,Yt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt){Et.bindFramebuffer(L.FRAMEBUFFER,zt);try{let se=I.textures[Yt],re=se.format,te=se.type;if(!pt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-at&&ot>=0&&ot<=I.height-J&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Yt),L.readPixels(Z,ot,at,J,$t.convert(re),$t.convert(te),At))}finally{let se=A!==null?tt.get(A).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(I,Z,ot,at,J,At,Ot,Yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt)if(Z>=0&&Z<=I.width-at&&ot>=0&&ot<=I.height-J){Et.bindFramebuffer(L.FRAMEBUFFER,zt);let se=I.textures[Yt],re=se.format,te=se.type;if(!pt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.bufferData(L.PIXEL_PACK_BUFFER,At.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Yt),L.readPixels(Z,ot,at,J,$t.convert(re),$t.convert(te),0);let Ue=A!==null?tt.get(A).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,Ue);let nn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Np(L,nn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,At),L.deleteBuffer(xe),L.deleteSync(nn),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,ot=0){let at=Math.pow(2,-ot),J=Math.floor(I.image.width*at),At=Math.floor(I.image.height*at),Ot=Z!==null?Z.x:0,Yt=Z!==null?Z.y:0;et.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,ot,0,0,Ot,Yt,J,At),Et.unbindTexture()};let t2=L.createFramebuffer(),e2=L.createFramebuffer();this.copyTextureToTexture=function(I,Z,ot=null,at=null,J=0,At=null){At===null&&(J!==0?(Yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=J,J=0):At=0);let Ot,Yt,zt,se,re,te,xe,Ue,nn,Xe=I.isCompressedTexture?I.mipmaps[At]:I.image;if(ot!==null)Ot=ot.max.x-ot.min.x,Yt=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,se=ot.min.x,re=ot.min.y,te=ot.isBox3?ot.min.z:0;else{let bi=Math.pow(2,-J);Ot=Math.floor(Xe.width*bi),Yt=Math.floor(Xe.height*bi),I.isDataArrayTexture?zt=Xe.depth:I.isData3DTexture?zt=Math.floor(Xe.depth*bi):zt=1,se=0,re=0,te=0}at!==null?(xe=at.x,Ue=at.y,nn=at.z):(xe=0,Ue=0,nn=0);let Be=$t.convert(Z.format),ee=$t.convert(Z.type),Qe;Z.isData3DTexture?(et.setTexture3D(Z,0),Qe=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(et.setTexture2DArray(Z,0),Qe=L.TEXTURE_2D_ARRAY):(et.setTexture2D(Z,0),Qe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let Se=L.getParameter(L.UNPACK_ROW_LENGTH),oi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Eo=L.getParameter(L.UNPACK_SKIP_PIXELS),ai=L.getParameter(L.UNPACK_SKIP_ROWS),Ha=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Xe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,se),L.pixelStorei(L.UNPACK_SKIP_ROWS,re),L.pixelStorei(L.UNPACK_SKIP_IMAGES,te);let $e=I.isDataArrayTexture||I.isData3DTexture,vi=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let bi=tt.get(I),Vn=tt.get(Z),Jn=tt.get(bi.__renderTarget),Q0=tt.get(Vn.__renderTarget);Et.bindFramebuffer(L.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,Q0.__webglFramebuffer);for(let Or=0;Or<zt;Or++)$e&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(I).__webglTexture,J,te+Or),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(Z).__webglTexture,At,nn+Or)),L.blitFramebuffer(se,re,Ot,Yt,xe,Ue,Ot,Yt,L.DEPTH_BUFFER_BIT,L.NEAREST);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||tt.has(I)){let bi=tt.get(I),Vn=tt.get(Z);Et.bindFramebuffer(L.READ_FRAMEBUFFER,t2),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,e2);for(let Jn=0;Jn<zt;Jn++)$e?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bi.__webglTexture,J,te+Jn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bi.__webglTexture,J),vi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vn.__webglTexture,At,nn+Jn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vn.__webglTexture,At),J!==0?L.blitFramebuffer(se,re,Ot,Yt,xe,Ue,Ot,Yt,L.COLOR_BUFFER_BIT,L.NEAREST):vi?L.copyTexSubImage3D(Qe,At,xe,Ue,nn+Jn,se,re,Ot,Yt):L.copyTexSubImage2D(Qe,At,xe,Ue,se,re,Ot,Yt);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else vi?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(Qe,At,xe,Ue,nn,Ot,Yt,zt,Be,ee,Xe.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(Qe,At,xe,Ue,nn,Ot,Yt,zt,Be,Xe.data):L.texSubImage3D(Qe,At,xe,Ue,nn,Ot,Yt,zt,Be,ee,Xe):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,At,xe,Ue,Ot,Yt,Be,ee,Xe.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,At,xe,Ue,Xe.width,Xe.height,Be,Xe.data):L.texSubImage2D(L.TEXTURE_2D,At,xe,Ue,Ot,Yt,Be,ee,Xe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,oi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Eo),L.pixelStorei(L.UNPACK_SKIP_ROWS,ai),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ha),At===0&&Z.generateMipmaps&&L.generateMipmap(Qe),Et.unbindTexture()},this.initRenderTarget=function(I){tt.get(I).__webglFramebuffer===void 0&&et.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?et.setTextureCube(I,0):I.isData3DTexture?et.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?et.setTexture2DArray(I,0):et.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){M=0,T=0,A=null,Et.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var pr={Attack:{name:"Accurate",move:"Thrust",bonus:3},Strength:{name:"Aggressive",bonus:3},Defense:{name:"Defensive",bonus:3}},fa={fists:{name:"Unarmed",hands:0,ticks:4,accuracy:0,power:0,reach:1.34},dagger:{name:"Wooden dagger",hands:1,ticks:3,accuracy:10,power:1,reach:1.49,length:.335},shortSword:{name:"Wooden short sword",hands:1,ticks:4,accuracy:18,power:2,reach:1.63,length:.63},longSword:{name:"Wooden longsword",hands:2,ticks:6,accuracy:24,power:4,reach:1.79,length:.98}},xf={name:"Wooden shield",slot:"offhand",defense:24,about:"Strapped willow planks. Requires a one-handed weapon. +24 guard."},so=["dagger","shortSword","longSword","shield"],c0=Object.fromEntries(so.map(i=>{if(i==="shield")return[i,xf];let t=fa[i];return[i,{name:t.name,slot:"weapon",about:(t.hands===1?"One hand":"Two hands")+" \xB7 "+(t.ticks*.6).toFixed(1)+"s \xB7 +"+t.accuracy+" accuracy \xB7 +"+t.power+" power."}]})),ei=i=>fa[i.equipment.weapon?.id??"fists"];function pm(i,t,e){let n=e?c0[e]?.slot??(e==="torch"?"offhand":null):null;if(e&&(!n||i.equipment[n]?.id!==e))return"That isn\u2019t equipped.";let s=e?null:i.bag[t],r=n??(s?.id==="torch"?"offhand":c0[s?.id]?.slot);if(!r)return"You can\u2019t equip that.";if(s?.id==="shield"&&ei(i).hands!==1)return"Equip a one-handed weapon first.";if(s&&r==="offhand"&&ei(i).hands===2)return"The longsword takes both hands.";let o={...i.equipment,[r]:s},a=i.bag.slice();s&&(a[t]=null);let c=[i.equipment[r]],l=fa[o.weapon?.id??"fists"].hands;o.offhand&&(l===2||!l&&o.offhand.id==="shield")&&(c.push(o.offhand),o.offhand=null);for(let h of c){if(!h)continue;let u=s&&!a[t]?t:a.indexOf(null);if(u<0)return"Make room in your bag first.";a[u]=h}i.equipment=o,i.bag=a}var ss=28,Fe={...c0,pork:{name:"Boar cut",about:"A thick cut of wild pork. Roast it at the quayside grill."},chop:{name:"Roast chop",food:6,about:"Crackling on one side. Charcoal on the other."},tusk:{name:"Boar tusk",about:"Ione buys these for the carver who makes her hairpins."},coin:{name:"Obols",stack:!0,about:"Good at any counter in Portus Debitum."},torch:{name:"Pitch torch",slot:"offhand",about:"Pine heartwood bound in pitch-soaked linen. Equip it to light the way."},line:{name:"Flax handline",about:"Enough for sardines. The fish stall keeps spare lines for newcomers."},rod:{name:"Reed rod",about:"Catches mullet. Replaces the handline automatically and saves one tick per cast."},net:{name:"Weighted net",about:"Unfurls at the cove for octopus. The fastest way to catch sardines."},bait:{name:"Sandworms",stack:!0,about:"One worm per cast at the outer pilings."},thyme:{name:"Wild thyme",stack:!0,about:"A pinch goes a long way on hot coals."},fish:{name:"Sardine",about:"Silver as a new coin. The wine bar pays four obols for it hot off the grill."},mullet:{name:"Red mullet",plural:"red mullet",about:"Two gold stripes along its flanks. Best with fresh thyme."},octopus:{name:"Octopus",plural:"octopuses",about:"You check the lid twice."},pearl:{name:"Rose pearl",about:"Found in the mouth of a fish under a feeding gull. Thaleia knows a buyer."},grilled:{name:"Grilled sardine",food:4,about:"Salty fingers for the rest of the day."},roast:{name:"Thyme mullet",plural:"thyme mullet",food:8,about:"A good reason to get up before sunrise."},skewer:{name:"Octopus skewer",food:14,about:"Crisp at the edges, tender in the middle."}},sn={shallows:{name:"Inner pier",catch:"fish",level:1,gear:["line","rod","net"],ticks:7,xp:12,point:[-7.1,-1.69],landing:[-7.1,-2.87]},pilings:{name:"Outer pilings",catch:"mullet",level:2,gear:["rod"],cost:{bait:1},ticks:8,xp:24,point:[-7.92,-5.43],landing:[-7.92,-4.31]},cove:{name:"Potter\u2019s cove",catch:"octopus",level:4,gear:["net"],ticks:9,xp:40,point:[-6.69,5.51],landing:[-5.14,5.62]}},mr={chop:{level:1,cost:{pork:1},ticks:5,xp:15},grilled:{level:1,cost:{fish:1},ticks:4,xp:12},roast:{level:2,cost:{mullet:1,thyme:1},ticks:5,xp:24},skewer:{level:4,cost:{octopus:1,thyme:1},ticks:6,xp:42}},pa={fish:{name:"Thaleia\u2019s stall",stock:{line:0,bait:1,rod:14,net:62,fish:5},buys:{fish:2,mullet:6,octopus:11,pearl:34},line:"I\u2019ll buy anything from the sea. Except sandals. I\u2019ve got my own."},fruit:{name:"Ione\u2019s stall",stock:{thyme:2,grilled:7},buys:{tusk:9,pork:3,fish:1,mullet:4,grilled:3,roast:8},line:"Rub a sprig between your fingers. There. Now imagine that on a mullet."},counter:{name:"The wine bar",stock:{grilled:6,roast:14,skewer:24},buys:{chop:7,grilled:4,roast:10,skewer:17,pearl:24},line:"The first table\u2019s still waiting on its supper. What have you got?"}},h0=["Fishing","Cooking",...Object.keys(pr),"Vitality"],Wn=i=>9+gr(i.xp.Vitality),gm=i=>32*(i-1)*(i-1),gr=i=>1+Math.floor(Math.sqrt(i/32)),ui=(i,t)=>i.bag.reduce((e,n)=>e+(n?.id===t?n.qty:0),0),hv=i=>i.bag.filter(Boolean).length,da=i=>Number.isSafeInteger(i)&&i>0&&i<=1e8;function uv(){let i=Array(ss).fill(null);return i[0]={id:"line",qty:1},i[1]={id:"torch",qty:1},{equipment:{weapon:null,offhand:null},hp:10,style:"Attack",vitalityRemainder:0,issued:!1,bag:i,xp:Object.fromEntries(h0.map(t=>[t,0])),fed:0,pending:0,paid:!1,casts:0,tick:0,ground:[],breakfast:"new",credit:!1,shrine:!1}}var fv=["new","errand","story","bowl","watch","refund","jar","hired","regulars"];function xm(i){let t=uv();if(!i||!Array.isArray(i.bag)||i.bag.length!==ss)return t;let e=r=>Object.hasOwn(Fe,r?.id)&&da(r.qty)&&(Fe[r.id].stack||r.qty===1);t.bag=i.bag.map(r=>e(r)?{id:r.id,qty:r.qty}:null);for(let r of["fed","pending","casts","tick"])da(i[r])&&(t[r]=i[r]);for(let r of["credit","paid","shrine"])t[r]=i[r]===!0;for(let r of h0)da(i.xp?.[r])&&(t.xp[r]=i.xp[r]);fv.includes(i.breakfast)&&(t.breakfast=i.breakfast),Array.isArray(i.ground)&&(t.ground=i.ground.filter(r=>e(r)&&Array.isArray(r.point)&&r.point.length===2&&r.point.every(Number.isFinite)).slice(0,ss)),t.issued=i.issued===!0,Object.hasOwn(pr,i.style)&&(t.style=i.style),t.hp=da(i.hp)?Math.min(i.hp,Wn(t)):Wn(t),t.vitalityRemainder=da(i.vitalityRemainder)?i.vitalityRemainder%3:0;let n=i.equipment?.weapon;e(n)&&Fe[n.id].slot==="weapon"&&(t.equipment.weapon={id:n.id,qty:1});let s=i.equipment?.offhand;if(e(s)&&Fe[s.id].slot==="offhand"&&ei(t).hands!==2&&(s.id!=="shield"||ei(t).hands===1)&&(t.equipment.offhand={id:s.id,qty:1}),!i.equipment&&!ui(t,"torch")&&!t.ground.some(r=>r.id==="torch")){let r=t.bag.indexOf(null),o={id:"torch",qty:1};r<0?t.equipment.offhand=o:t.bag[r]=o}return t}function Is(i,t={},e={}){let n=i.bag.map(s=>s&&{...s});for(let[s,r]of Object.entries(t)){let o=r;for(let a=0;a<n.length&&o;a++){if(n[a]?.id!==s)continue;let c=Math.min(o,n[a].qty);o-=c,(n[a].qty-=c)||(n[a]=null)}if(o)return"You need "+r+" "+Fe[s].name.toLowerCase()+"."}for(let[s,r]of Object.entries(e)){let o=r;if(!o)continue;let a=Fe[s].stack,c=a&&n.find(l=>l?.id===s);if(c){c.qty+=o;continue}for(;o>0;){let l=n.indexOf(null);if(l<0)return"Bag full. Sell or drop something to make room.";let h=a?o:1;n[l]={id:s,qty:h},o-=h}}i.bag=n}function Ps(i,t=0){t&&!i.paid&&(i.pending+=t,i.paid=!0),i.pending&&!Is(i,{},{coin:i.pending})&&(i.pending=0)}function yf(i,t,e,n){let s=pa[t],r=(n?s?.buys:s?.stock)?.[e];return Number.isFinite(r)?n&&t==="fish"&&e==="fish"&&i.credit?r+1:r:null}var mm=Object.keys(sn),Il=i=>mm[Math.floor(i/50)%mm.length];function Pl(i,t){return sn[t].gear.filter(e=>ui(i,e)).at(-1)}function ro(i,t,e){let n=Object.hasOwn(sn,t)?sn[t]:null,s=n||(Object.hasOwn(mr,e)?mr[e]:null),r=n?"Fishing":"Cooking";if(!s)return"Unknown task.";if(gr(i.xp[r])<s.level)return"Requires "+r+" level "+s.level+".";if(n&&!Pl(i,t))return"Get a "+Fe[n.gear[0]].name.toLowerCase()+" at the fish stall.";for(let[o,a]of Object.entries(s.cost??{}))if(ui(i,o)<a)return"Missing "+Fe[o].name.toLowerCase()+".";if(n&&hv(i)===ss)return"Bag full. Sell your catch at the fish stall."}function ym(i,t,e){if(!sn[t])return mr[e].ticks;let n=Pl(i,t);return sn[t].ticks-(n==="net"?2:n==="rod"?1:0)}function Rl(i,t,e){let n=gr(i.xp[t]);i.xp[t]+=e;let s=gr(i.xp[t]);return{skill:t,xp:e,level:s,up:n<s}}function xr(i,t){let{type:e,id:n,shop:s,index:r}=t,o=Number.isInteger(r)?i.bag[r]:null;switch(e){case"buy":case"sell":{let a=e==="sell",c=t.qty??1,l=yf(i,s,n,a);if(l===null||!da(c)||c>1e4)return{error:"That trade isn\u2019t available."};if(!a&&["rod","net","line"].includes(n)&&(c>1||ui(i,n)))return{error:"You already have that tool."};let h={[n]:c},u={coin:l*c},d=Is(i,a?h:u,a?u:h);return d?{error:d}:(Ps(i),{text:(a?"Sold ":"Bought ")+c+" \xD7 "+Fe[n].name+" \xB7 "+(a?"+":"\u2212")+c*l+" obols"})}case"kit":return i.issued?{error:"You already have the practice set."}:Is(i,{},Object.fromEntries(so.map(c=>[c,1])))?{error:"Free four bag slots for the practice set."}:(i.issued=!0,{});case"stance":return Object.hasOwn(pr,n)?(i.style=n,{}):{error:"Unknown attack style."};case"equip":case"unequip":{if(e==="unequip"&&!n)return{error:"That isn\u2019t equipped."};if(e==="equip"&&!o)return{error:"Choose an item."};let a=pm(i,r,e==="unequip"?n:null);return a?{error:a}:(Ps(i),{})}case"move":return!o||!Number.isInteger(t.to)||t.to<0||t.to>=ss?{error:"Choose another slot."}:([i.bag[r],i.bag[t.to]]=[i.bag[t.to],o],{});case"drop":return!o||!Array.isArray(t.point)||t.point.length!==2||!t.point.every(Number.isFinite)||i.ground.length>=ss?{error:"Pick something up first."}:(i.ground.push({...o,point:t.point.slice()}),i.bag[r]=null,Ps(i),{text:"Dropped "+Fe[o.id].name+"."});case"pickup":{let a=i.ground[r];if(!a||!Number.isInteger(r))return{error:"That\u2019s no longer there."};let c=Is(i,{},{[a.id]:a.qty});return c?{error:c}:(i.ground.splice(r,1),{text:"Picked up "+Fe[a.id].name+"."})}case"eat":{let a=Fe[o?.id]?.food;if(!a)return{error:"That isn\u2019t a meal."};i.bag[r]=null;let c=Math.min(Wn(i)-i.hp,a);return i.hp+=c,i.fed+=a,Ps(i),c?{text:"You recover "+c+" health."}:{text:"+25% Fishing XP for the next "+i.fed+" catches."}}case"catch":{let a=sn[n];if(!Object.hasOwn(sn,n))return{error:"Choose a fishing spot."};let c=ro(i,n);if(c)return{error:c};let l=Il(i.tick)===n,h=l&&(i.casts+1)%7===0,u=Is(i,a.cost,{[a.catch]:1});if(u)return{error:u};i.casts++;let d=l&&!Is(i,{},{[h?"pearl":a.catch]:1}),f=a.xp+(l?a.xp/2:0)+(i.fed?a.xp/4:0);return i.fed&&i.fed--,{caught:a.catch,quantity:d&&!h?2:1,pearl:!!(d&&h),...Rl(i,"Fishing",f)}}case"cook":{let a=mr[n];if(!Object.hasOwn(mr,n))return{error:"Choose a recipe."};let c=ro(i,null,n)||Is(i,a.cost,{[n]:1});return c?{error:c}:{cooked:n,...Rl(i,"Cooking",a.xp)}}case"breakfast":{let c={new:{take:"errand"},errand:{hear:"story",pool:"bowl",return:"refund"},story:{pool:"bowl",return:"refund",hire:"watch"},bowl:{feed:"jar"},watch:{feed:"hired"},refund:{return:"regulars"}}[i.breakfast]?.[t.choice];if(typeof c!="string")return{error:"That errand has changed."};if(t.choice==="feed"&&!t.stall){let l=Is(i,{fish:1});if(l)return{error:l}}if(i.breakfast=c,["jar","hired","regulars"].includes(c)){i.credit=!0;let l=!!Is(i,{},{grilled:1});return l&&(i.pending+=4),Ps(i),{text:"Thaleia now pays 3 obols per sardine. "+(l?"4 obols held for a free slot.":"She wrapped up a grilled sardine for you.")}}return{}}default:return{error:"Unknown action."}}}var Mm=[-2,26],_m={boar:{name:"Wild boar",level:3,hp:9,guard:8,attack:7,max:2,ticks:5,size:1,loot:[["pork",1],["tusk",.26]],examine:"It has dug up the boundary stone. Nobody has volunteered to put it back."},tusker:{name:"Old Tusk",level:7,hp:19,guard:13,attack:12,max:3,ticks:5,size:1.24,loot:[["pork",1],["tusk",1]],charge:5,examine:"The orchard wall has a gap exactly his width."}},dv=[["boar",.7,25.8],["boar",3.45,29.1],["boar",-2.6,32.6],["boar",.9,36.8],["tusker",7.6,35.6]],ma=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),vm=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),Sm=i=>(i.size-1)*.85,vf=(i,t)=>ei(i).reach+Sm(t),_f=1.8;function u0(i){let t=ei(i),e=s=>gr(i.xp[s])+8+(s===i.style?pr[s].bonus:0),n=i.equipment.offhand?.id==="shield"?xf.defense:0;return{attack:e("Attack")*(64+t.accuracy),guard:e("Defense")*(64+n),max:1+t.power+Math.floor((e("Strength")-9)/3),ticks:t.ticks,reach:t.reach}}function pv(i,t){return i>t?1-(t+2)/(2*(i+1)):i/(2*(t+1))}function bm(i,t,e,n){return i()<pv(t,e)?1+Math.floor(i()*n):0}function mv(i,t,e){if(!e)return[];let n=Wn(i),s=e*4+i.vitalityRemainder;i.vitalityRemainder=s%3;let r=[Rl(i,t,4*e),Rl(i,"Vitality",Math.floor(s/3))];return i.hp+=Wn(i)-n,r}function wm(i,t,e=Math.random){let n=dv.map(([v,y,b],M)=>({id:"game-"+M,type:v,spec:_m[v],home:[y,b],point:[y,b],yaw:M*1.8,hp:_m[v].hp,next:0,dead:0,steps:0,rest:3+M*2,goal:null})),s=null,r=!1,o=null,a=null,c=0,l=0,h=0,u=0,d=(v,y,b)=>ma(v,y.point)<=b+.21+Sm(y.spec)&&t.clear(v,y.point);function f(){s&&(s.rest=l+5),s=null,r=!1,o=a=null}function m(){r=!1,o=null}function g(v,y){let b=n.find(M=>M.id===v);return!b||b.dead||!d(y,b,_f)?!1:(s!==b&&(f(),s=b,b.goal=null,b.steps=0,b.next=Math.max(b.next,l+3)),r=!0,!0)}function x(v,y,b){let M=ma(v.point,y);if(M<.001)return;let T=Math.min(1,b/M),A=v.point.map((S,w)=>S+(y[w]-S)*T);if(!t.clear(v.point,A)){v.goal=null;return}v.yaw=vm(v.point,y),v.point=A}function p(v,y,b){if(v.dead){if(l<v.dead)return;v.dead=0,v.point=v.home.slice(),v.hp=v.spec.hp,v.rest=l+4}if(!(b===v.id||l<v.rest)){if(v.hp<v.spec.hp&&v.hp++,!v.goal){let M=(y*7+l)*2.39996,T=1.34+.51*Math.sin(M*4),A=[v.home[0]+Math.sin(M)*T,v.home[1]+Math.cos(M)*T];v.goal=t.clear(v.point,A)?A:v.home.slice()}x(v,v.goal,.33),(!v.goal||ma(v.point,v.goal)<.01)&&(v.goal=null,v.rest=l+5+(l+y)%8)}}function _(v,y,b){if(v<=l)return[];l=v;let M=[];if(n.forEach((R,k)=>{R!==s&&p(R,k,b)}),!s)return l>=u&&i.hp<Wn(i)&&(i.hp++,u=l+9,M.push({type:"heal"})),M;let T=s,A=T.spec;u=l+12;let S=ma(y,T.point);if(S>5||ma(y,T.home)>6||!t.clear(y,T.point))return f(),[{type:"escape"}];let w=(R,k={})=>M.push({type:R,id:T.id,...k});if(T.yaw=vm(T.point,a?.aim??y),o&&l>=o.at){if(d(y,T,o.reach)){let R=Math.min(T.hp,bm(e,o.attack,A.guard*64,o.max));if(T.hp-=R,w("strike",{damage:R,gains:mv(i,o.style,R)}),!T.hp){T.dead=l+24;let k=[];for(let[N,O]of A.loot)e()<O&&k.push(N);return w("slain",{drops:k}),f(),M}}o=null}if(a&&l>=a.at){let R=a.aim,k=R?ma(y,R)<.89:d(y,T,_f),N=k?R?A.charge:bm(e,A.attack*64,u0(i).guard,A.max):0;if(i.hp=Math.max(0,i.hp-N),w("hurt",{damage:N,avoided:!k}),a=null,!i.hp)return i.hp=Wn(i),T.hp=A.hp,f(),w("defeat"),M}if(!r&&b===T.id)return M;let E=vf(i,A);if(!a&&r&&S<E-.12&&S>.001&&x(T,y,Math.max(-.38,S-E)),!a&&!d(y,T,ei(i).reach))return!r&&S>3.2?(f(),w("escape"),M):(x(T,y,Math.min(.72,Math.max(0,S-E))),M);if(r&&!o&&l>=c&&d(y,T,ei(i).reach)){let R=u0(i);o={...R,style:i.style,at:l+1},c=l+R.ticks,w("swing",{weapon:i.equipment.weapon?.id,style:i.style})}if(!a&&l>=T.next&&d(y,T,_f)){let R=A.charge&&++T.steps%3===2;a={at:l+(R?3:1),aim:R?y.slice():null},T.next=l+A.ticks+(R?2:0),w(R?"charge":"lunge",{aim:a.aim})}return M}return{herd:n,engage:g,interrupt:m,step:_,leave:f,get active(){return s},get attacking(){return r},get canEat(){return l>=h},eat(){h=l+3,s&&(c=Math.max(l,c)+2)}}}var Ll={value:0};function rs(i,t,e=1){let n=typeof t=="function"?t:s=>Math.max(0,t-s.y)*e;return i.traverse(s=>{s.isMesh&&(s.userData.wind=n)}),i}function Tm(i){i.uniforms.harborTime=Ll,i.vertexShader=`attribute float freeEdge;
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
}`)}var Am=new ta({depthPacking:n0,side:we});Am.onBeforeCompile=Tm;var f0;function Em(i,t){if(!f0){let e=i.material;f0=e.clone(),f0.onBeforeCompile=(n,s)=>{e.onBeforeCompile(n,s),Tm(n)}}i.geometry.setAttribute("freeEdge",new Je(t,1)),i.material=f0,i.customDepthMaterial=Am}var gt=Math.PI,Lt=gt*2,D=Math.sin,X=Math.cos,wt=(...i)=>new H(...i),Qt=(i,t,e)=>Math.max(t,Math.min(i,e));function De(i=92){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function z(i,t=0,e=0,n=0,s=0){let r=new _s;return r.position.set(t,e,n),r.rotation.y=s,i?.add(r),r}var Cm=new ti({vertexColors:!0,roughness:.91,side:we}),gv=new ar().toNonIndexed(),xv=new cr(1,0),yv=new cr(1,1);function vn(i,t,e,n=0,s=0,r=0){let o=new me(t,e);return i.add(o),o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,o}function Mf(i,t,e,n,s,r,o=1,a=1,c=1){let l=vn(i,e,Cm,n,s,r);return l.scale.set(o,a,c),l.userData.pigment=new Vt(t),l}var V=(i,t,e,n,s,r,o,a)=>Mf(i,t,gv,e,n,s,r,o,a),$=(i,t,e,n,s,r,o=r,a=r,c=!1)=>Mf(i,t,c?yv:xv,e,n,s,r,o,a);function Jt(i,t,e){let n=new ve;return n.setAttribute("position",new ne(e.flat(),3)),n.computeVertexNormals(),Mf(i,t,n,0,0,0)}function Ke(i,t,e,n=10,s=gt/n){let r=[],o=e.map(([a,c,l=c,h=0,u=0,d=0])=>Array.from({length:n},(f,m)=>{let g=m*Lt/n+s+d;return[h+c*D(g),a,u+l*X(g)]}));for(let a=1;a<o.length;a++){let c=o[a-1],l=o[a];for(let h=0;h<n;h++){let u=(h+1)%n;r.push(c[h],c[u],l[h],l[h],c[u],l[u]),a===1&&h&&u&&r.push(c[0],c[u],c[h]),a===o.length-1&&h&&u&&r.push(l[0],l[h],l[u])}}return Jt(i,t,r)}function st(i,t,e,n,s,r,o,a=r,c=12){let l=Ke(i,t,[[-o/2,r],[o/2,a]],c);return l.position.set(e,n,s),l}function ut(i,t,e,n,s,r=s,o=7){let a=wt(...e),c=wt(...n),l=a.clone().lerp(c,.5),h=st(i,t,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return h.quaternion.setFromUnitVectors(wt(0,1,0),c.sub(a).normalize()),h}function Ee(i,t,e,n,s=n,r=7){for(let o=1;o<e.length;o++)ut(i,t,e[o-1],e[o],n+(s-n)*(o-1)/(e.length-1),n+(s-n)*o/(e.length-1),r)}function Bt(i){let t=0,e=[];i.traverse(d=>{d.isMesh&&(e.push(d),t+=d.geometry.attributes.position.count)});let n=e.some(d=>d.userData.wind||d.geometry.attributes.freeEdge)?new Float32Array(t):null,s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*3),a=wt(),c=new ge,l=new he;i.updateWorldMatrix(!0,!0);let h=i.matrixWorld.clone().invert(),u=0;for(let d of e){c.multiplyMatrices(h,d.matrixWorld),l.getNormalMatrix(c);let{position:f,normal:m,color:g}=d.geometry.attributes,x=d.userData.pigment;for(let p=0;p<f.count;p++)a.fromBufferAttribute(f,p).applyMatrix4(c),a.toArray(s,u),n&&(n[u/3]=d.userData.wind?.(a)??d.geometry.attributes.freeEdge?.getX(p)??0),a.fromBufferAttribute(m,p).applyNormalMatrix(l).toArray(r,u),g?a.fromBufferAttribute(g,p).toArray(o,u):x.toArray(o,u),u+=3}if(i.clear(),t){let d=new ve;for(let[m,g]of Object.entries({position:s,normal:r,color:o}))d.setAttribute(m,new Je(g,3));let f=vn(i,d,Cm);n&&Em(f,n)}return i}var bf;function os(i,t,e,n,s,r=s){if(!bf){let a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(40,18,24,.56)"),l.addColorStop(.55,"rgba(51,26,21,.22)"),l.addColorStop(1,"rgba(61,42,40,0)"),c.fillStyle=l,c.fillRect(0,0,64,64),bf=new Ae({map:new An(a),transparent:!0,depthWrite:!1})}let o=vn(i,new ln(s,r),bf,t,e,n);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-gt/2,o}function d0(i){i.traverse(t=>t.geometry?.dispose()),i.removeFromParent()}var Re=(i,t=1)=>new Vt(i).multiplyScalar(t),oo=(i,t,e)=>new Vt(i).lerp(new Vt(t),e),kn="#773e20",Hi="#472519",bn="#d69236",Ls="#ffd577";var Sf=new Map;function _v(i,t){if(!Sf.has(t)){let s=De(4831),r=new Uint8Array(16384*4);for(let c=0;c<16384;c++){let h=255-(t?14*((c+(c>>7))%2)+7*((c>>7)%3):0)-s()*(t?56:39);r.set([h,h,h,255],4*c)}let o=new es(r,128,128);o.wrapS=o.wrapT=ts,o.generateMipmaps=!0,o.minFilter=wi,o.magFilter=Tn,o.needsUpdate=!0;let a=i.material.clone();a.map=o,a.color.multiplyScalar(1.025),Sf.set(t,a)}i.material=Sf.get(t);let e=i.geometry.attributes.position,n=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let r=t?2.77:4.53;n[2*s]=r*(e.getX(s)+e.getZ(s)*.74),n[2*s+1]=r*(e.getY(s)-e.getZ(s)*.33)}i.geometry.setAttribute("uv",new ne(n,2))}function ni(i,t,e){let n=z(i);return n.name=t,e(n),Bt(n),_v(n.children[0],["linen","bordered","apron","Scarf ends","Tunic hem"].includes(t)),n}function Gi(i,t,e,{closed:n=!0,cap:s=n}={}){let r=[],o=[],a=[],c=Re(t),l=e[0].length,h=(...g)=>{for(let x of g){r.push(x),o.push([x[0],x[1],x[2]]);let p=x[3]??1;a.push(c.r*p,c.g*p,c.b*p)}};for(let g=1;g<e.length;g++){let x=e[g-1],p=e[g];for(let _=0;_<(n?l:l-1);_++){let v=(_+1)%l;(g+_)%2?(h(x[_],x[v],p[_]),h(x[v],p[v],p[_])):(h(x[_],x[v],p[v]),h(x[_],p[v],p[_])),s&&_>0&&v&&(g===1&&h(x[0],x[v],x[_]),g===e.length-1&&h(p[0],p[_],p[v]))}}let u=Jt(i,t,o),d=u.geometry.attributes.normal,f=new Map,m=wt();for(let g=0;g<r.length;g++){let x=r[g];f.has(x)||f.set(x,wt()),f.get(x).add(m.fromBufferAttribute(d,g))}for(let g of f.values())g.normalize();for(let g=0;g<r.length;g++){let x=f.get(r[g]);m.fromBufferAttribute(d,g),m.dot(x)>.46&&m.lerp(x,n?.265:.155).normalize(),d.setXYZ(g,m.x,m.y,m.z)}return u.geometry.setAttribute("color",new ne(a,3)),u}function ke(i,t,e,n=12,s=null,r=!0){return Gi(i,t,e.map(([o,a,c=a,l=0,h=0,u=1],d)=>Array.from({length:n},(f,m)=>{let g=Lt*m/n,x=[l+a*D(g),o,h+c*X(g),u];return s?s(x,g,d,m):x})),{cap:r})}function Me(i,t,e,n=7,s=[0,0,1]){let r=wt(...s),o=e.map(c=>wt(c[0],c[1],c[2])),a=e.map(([c,l,h,u,d=u,f=1],m)=>{let g=o[Math.min(m+1,o.length-1)].clone().sub(o[Math.max(m-1,0)]).normalize();Math.abs(g.dot(r))>.998&&(r=Math.abs(g.x)<.8?wt(1,0,0):wt(0,1,0));let x=g.clone().cross(r).normalize();return r=x.clone().cross(g).normalize(),Array.from({length:n},(p,_)=>{let v=Lt*(_+.5)/n;return[...o[m].clone().addScaledVector(x,u*D(v)).addScaledVector(r,d*X(v)).toArray(),f*(.94+.06*X(v))]})});return Gi(i,t,a)}function Ds(i,t,e){return Gi(i,t,e,{closed:!1})}var ao=i=>Qt(i,0,1);var vv="#be7136",Rm="#fdc779",Dl="#63351e",bv="#934622",ga="#d79342";function wf(i,t){if(t==="shield"){st(i,Dl,0,0,0,.023,.244);for(let h of[-1,1])V(i,Dl,0,h*.11,.057,.042,.028,.118);for(let h=-3;h<=3;h++){let u=h*.074,d=Math.sqrt(.277**2-(Math.abs(u)+.037)**2);V(i,h%2?"#94552d":"#a86635",u,0,.103,.071,2*d,.01)}for(let h of[-1,1]){V(i,Dl,0,.117*h,.094,.432,.033,.017);for(let u of[-.19,.19])$(i,ga,u,.117*h,.083,.009)}let l=z(i,0,0,.104);l.rotation.x=gt/2,Ke(l,"#643720",[[0,.29],[.028,.311],[.055,.307],[.061,.277]],24),st(l,ga,0,.053,0,.305,.016,.302,24),st(l,"#6c3218",0,.061,0,.275,.01,.274,24);for(let h=-4;h<=4;h++){let u=.06*h,d=(f,m)=>[f,.068,m*Math.sqrt(.272**2-f*f)];for(let f=-2;f<2;f++){let m=u+f*.0146,g=m+.0146,x=d(m,-1),p=d(m,1),_=d(g,1),v=d(g,-1);Jt(l,h%2?"#b97438":"#ca8843",[x,p,_,_,v,x])}}for(let h=0;h<12;h++){let u=Lt*h/12;$(l,Rm,.288*D(u),.065,.288*X(u),.012);let d=(f,m)=>[m*D(u+f),.07,m*X(u+f)];Jt(l,h%2?"#91492b":"#f0bd63",[d(-.19,.083),d(.19,.083),d(0,h%2?.17:.225)])}Ke(l,ga,[[.067,.107],[.078,.112],[.087,.092],[.118,.061],[.13,.024]],14);return}let e=fa[t],n=e.hands===2,s=n?-.314:-.128,r=.11,o=n?.151:.105;ut(i,Dl,[0,s,0],[0,r,0],.026);for(let l=s+.014;l<r-.008;l+=.031)st(i,bv,0,l,0,.028,.025,.027,9).rotation.z=.1;st(i,vv,0,s,0,.041,.042,.038,9),st(i,ga,0,s+.02,0,.042,.014,.043,9),V(i,Dl,0,r,0,o*2,.043,.053);for(let l of[-1,1])V(i,ga,l*o,r+.007,0,.028,.057,.059).rotation.z=l*.24,st(i,ga,0,r,.029*l,.022,.008,.022,8).rotation.x=gt/2;let a=e.length,c=[[.126,.038],[.169,.046],[.127+.73*a,t==="dagger"?.054:.036],[.127+a,.003]];for(let l=1;l<c.length;l++){let[h,u]=c[l-1],[d,f]=c[l];for(let m of[-1,1])for(let g of[-1,1]){let x=[0,h,.021*g],p=[m*u,h,0],_=[m*f,d,0],v=[0,d,(l===3?.003:.021)*g];Jt(i,m*g>0?"#e7a95e":"#bf723a",[x,p,_,_,v,x]),ut(i,Rm,p,_,.0035,.0035,4)}}for(let l of[-1,1])ut(i,"#935022",[0,.184,.021*l],[0,.123+a*.673,.021*l],.004,.001)}function Im(i,t){let e=z(i);wf(e,t),e.rotation.x=gt/2,t==="shield"?e.rotation.x=-gt/2:e.position.z=-fa[t].length*.44}var kl={brass:["#fff8b2","#ffd560","#d48723","#874021"],bronze:["#ffe299","#dc9148","#a35426","#5c2920"],ash:["#ffd795","#be7941","#8c4325","#482018"],iron:["#fffbea","#c2dfe1","#7293a2","#354056"],flax:["#ffffd8","#f8db94","#cd9551","#85532b"],pine:["#c8f09a","#80bd69","#43835c","#1f4544"],plum:["#ffe0f6","#db91cd","#99558e","#55345e"],sea:["#88e8ed","#4595bb","#23537b","#152e4c"],jade:["#a5eee1","#4fb7ac","#286770","#193445"],reef:["#ffde87","#ff8d51","#cc4841","#752438"],rose:["#ffc6a4","#ed806d","#c14756","#642745"],wine:["#ffab87","#d6533f","#9f2d2c","#541b28"],roast:["#fff0a0","#ffb444","#c86626","#763429"]};function p0(i){return i>=50?3:i>=10?2:i>1?1:0}var Ye={west:-5.5,east:46.5,north:-22,south:20},Cn={west:-5.5,east:110.5,north:-68,south:68},Wi=[14.5,-13.5],m0=[14.5,0],Xi=[21,12.5],Pm=[16.6,8.64],ks=(i=0,t=0)=>[Wi[0]+i,Wi[1]+t],qi=(i=0,t=0)=>[Xi[0]+i,Xi[1]+t],g0=[[[-5.5,-3.6],[2.19,-3.6],[2.19,1.48],[12,1.48],[14.5,0],[17,1.48],[46.5,1.48]],[[14.5,-15.3],[14.5,5.8],[21,5.8],[21,11.55]],[[2.19,1.48],[2.19,9.4],[12.36,9.4],[12.36,5.8],[14.5,5.8]],[[36,20],[36,-22]],[[36,-11],[25.6,-11],[25.6,1.48]],[[-2.55,-22],[-2.55,-12.95],[11,-12.95],[12,-11.11],[14.5,-11.11]],[[-2.55,-12.95],[-1.12,-9.25],[-1.12,-3.6]],[[2.19,9.4],[-2,9.4],[-2,20]],[[21,10.86],[25.6,10.86],[25.6,1.48]],[[25.6,10.86],[25.6,12.82],[36,12.82]]],Lm=[[4.3,-8,7.6,4.6,4.34,0],[7.91,-17.52,5.52,3.96,4.74,0],[1.94,-18.25,4.83,4.83,4.39,0],[21.34,-17.55,5.34,4.63,4.83,0],[29.11,-17.11,7.34,3.87,5.23,0],[21.37,-5.25,6.27,4.48,5.51,-1],[30.38,-5.12,8.4,4.12,4.47,-1],[30.12,7.27,7.49,5.54,4.5,-1],[21.82,16.93,8.94,4.91,4.76,2],[11.92,16.98,7.16,4.28,4.39,2],[4.04,16.31,6.64,3.91,4.87,2],[7.06,5.58,5.94,4.18,3.47,2],[30.52,17.32,6.41,4.18,3.83,2],[41.93,-17.98,5.97,4.17,4.12,0],[42.35,16.3,5.94,5.32,4.14,2]],x0=[[-4.1,8.09,.87],[-4.19,-9.52,.91],[2.28,-11.24,.75],[10.03,-4.8,.97],[11.08,3.51,.74],[18.5,3.62,.8],[15.23,12.29,.96],[6.69,11.62,.76],[26.68,14.19,.67],[26.89,-13.21,.77],[23.48,-9.55,.73],[10.12,-9.47,.81],[18.31,-10.57,.78],[34,-8.09,.68],[33.57,4.65,.85],[44.98,4.25,.65]],y0=[[11.42,-17.9],[17.66,-17.9],[11.15,-14.7],[17.86,-14.7],[16.56,16.34],[-4.41,14],[.08,11.67],[33.83,-16.82],[38.32,-16.82],[33.83,17.48],[38.32,17.48]],Ul=[[-2.55,-22],[36,-22],[-2,20],[36,20],[46.5,1.48]],Ge={x:75,bank:4,crossings:[-28,26],halfWidth:1.58},Nl=[[[-2.55,-22],[-2.55,-26],[.5,-33],[3,-40],[3,-45.5],[7.7,-47],[9,-53],[16,-54],[26,-50],[32,-43],[36,-35],[36,-22]],[[.5,-33],[8,-35],[16,-35],[23,-33],[29,-34],[36,-35],[47,-32],[58,-28],[67,-28],[83,-28],[90,-25],[97,-19],[99,-10],[96,1],[88.5,11],[88.5,20],[86,26],[67,26],[60,25],[51,29],[43,31],[36,30],[36,20]],[[46.5,1.48],[51,1.48],[57,0],[62,-6],[63,-14],[60,-22],[58,-28]],[[57,0],[61,6],[62,17],[60,25],[57,34],[52,40],[44,44],[35,44],[27,41],[21,36],[15,33],[7,33],[1,30],[-2,26],[-2,20]],[[36,30],[29,30],[21,36]],[[7,33],[4,41],[6,48],[13,53],[23,55],[31,51],[35,44],[36,30]],[[36,-35],[40,-43],[48,-49],[56,-49],[63,-43],[61,-36],[58,-28]],[[83,-28],[86,-35],[86,-44],[91,-50],[100,-49],[103,-41],[100,-33],[90,-25]],[[86,26],[85,36],[89,45],[96,51],[105,46],[105,35],[98,27],[88.5,20]],[[96,1],[99,2.7],[98,11]],[[44,44],[50,51],[57,55],[64,52],[67,43],[65,34],[60,25]]],Tf={quay:[0,.29,1],workshops:[40.6,-6,1.51],palaestra:[41,8.5,3],beacon:[4,-44,2],shipyard:[14,-31.8,1.78],timber:[31.83,-40.79,1.12],grove:[50,-40,3.59],ruins:[94,-40,4.28],pit:[98,11,3.75],estate:[19.67,44.42,2.48],mill:[37.98,39,1.52],vineyard:[56,46,2],camp:[95,40,2.48],ford:[66,0,3]},ya=[...[49,51.3,53.6,55.9].map(i=>[i,15,13]),...[43,45.3,47.6].map(i=>[i,21,7])],Fl=[[27,34.5,4,3],[29.5,38,5,3],[40,36.5,3.6,6.2],[45,35.4,5,4]],Ol=(i,t)=>i>=Ye.west&&i<=Ye.east&&t>=Ye.north&&t<=Ye.south,xa=i=>i<=0?0:i>=1?1:i*i*(3-2*i),yr=(i,t)=>Math.abs(i-Ge.x-.45*Math.sin(t*.36)-.32*Math.cos(t*.68)),Af=(i,t)=>Math.abs(i-Ge.x)<=4.55&&Ge.crossings.some(e=>Math.abs(t-e)<=1.85);function Oe(i,t){let e=Math.max(0,i-46.5,-22-t,t-20),n=yr(i,t),s=xa((e-4)/21)*xa((n-4)/16),r=.79+.64*Math.sin(.095*i+.04*t)+.58*Math.cos(.146*t-.031*i)+.16*Math.cos(.32*i)*Math.sin(.28*t),o=xa(Math.max((i-106)/11,(Math.abs(t)-62)/12));return r*s+o*(6+1.9*Math.sin(.43*i+.2*t))-1.62*xa((3.38-n)/1.3)-.53*xa((-i-3.7)/2.31)*xa((e-1)/9)}var Un=(i,t)=>Af(i,t)?0:Oe(i,t);function Dm(i){let t=[],e=[],n=[];for(let a=0;a<i;a++){let c=t.length/3;for(let l=0;l<=9;l++)for(let h=0;h<8;h++){let u=h*Lt/8,d=l/9;if(t.push(X(u),d,D(u)),e.push(a*2.4,a?1:0,a?.64+.22*D(a*4.3):1),l<9){let f=c+l*8+h,m=c+l*8+(h+1)%8;n.push(f,f+8,m,m,f+8,m+8)}}}let o=new ve;return o.setAttribute("position",new ne(t,3)),o.setAttribute("part",new ne(e,3)),o.setIndex(n),o.boundingSphere=new Ui(wt(0,.57,0),1.75),o}var Mv=Dm(8),Sv=Dm(1);function wv(i,t){return new _n({uniforms:{clock:i,seed:{value:t}},transparent:!0,side:we,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
   }`})}function Tv(i,t,e){let n=new ve,s=[];for(let a=0;a<16;a++)s.push(D(a*8.37)*.26,a/16,X(a*3.82)*.27);n.setAttribute("position",new ne(s,3));let r=new _n({uniforms:{clock:t,seed:{value:e}},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,seed; varying float life;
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
   }`}),o=new lr(n,r);o.renderOrder=3,i.add(o)}function Av(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[n,s]of[[0,1],[.11,.62],[.32,.21],[.62,.048],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new An(i)}function Ef(i){let t=z(i);st(t,"#76452b",0,.103,0,.032,.71,.05,9);for(let e=0;e<6;e++)st(t,e%2?"#4e3024":"#a56837",0,-.153+e*.049,0,.043,.044,.043,9);for(let e of[-.227,.176,.379])st(t,"#e89945",0,e,0,.053,.032,.054,10);st(t,"#44261c",0,.452,0,.054,.156,.102,10);for(let e=0;e<5;e++)st(t,e%2?"#66351d":"#bd652a",0,.415+e*.032,0,.077+e*.006,.029,.085+e*.006,9);return Bt(t)}function km(i){let t={value:0},e={value:0},n=[],s=Av(),r=Array.from({length:6},()=>{let b=new na("#ffab5a",0,7,1.7);return i.add(b),b});function o(b,M,T,A,S,w=!1){let E=new hl(new $o({map:s,color:"#ff982c",transparent:!0,blending:vl,depthWrite:!1}));E.scale.setScalar(S),E.position.y=M,E.raycast=()=>{},E.renderOrder=2,b.add(E);let R={parent:b,power:T,range:A,onlyNight:w,glow:E,position:wt(),seed:n.length*3.427};return n.push(R),R}function a(b,M,T,A,S,w=!1){let E=z(b);E.scale.set(T,M,T);let R=o(b,M*.37,A,S,Math.max(T*3,M*2.64)),k=new me(w?Sv:Mv,wv(t,R.seed));return k.renderOrder=1,E.add(k),w||Tv(E,t,R.seed),R}let c=new Ae({color:"#976034"}),l=new Vt("#b97630"),h=new Vt("#ffde79"),u=new Ae({color:"#ffbd53",transparent:!0,opacity:0,depthWrite:!1}),d=new ln(.99,1.168);function f(b){let M=new me(d,u);b.localToWorld(M.position.set(0,0,.037)),b.getWorldQuaternion(M.quaternion),i.add(M)}function m(b,M,T,A=0){let S=z(i,b,M,T,A);V(S,"#462f26",0,.1,0,.17,.59,.128),ut(S,"#524032",[0,.39,0],[0,.39,.51],.036),ut(S,"#4b3931",[0,.13,.02],[0,.39,.39],.029),ut(S,"#b98c4a",[0,.39,.43],[0,.237,.43],.022);for(let E of[-1,1]){st(S,"#83502c",0,E*.18,.43,.177,.062,.167,8);for(let R of[-1,1])V(S,"#543323",E*.087,0,.43+R*.087,.028,.352,.028)}st(S,"#ac6932",0,.227,.43,.189,.087,.037,8),Bt(S);let w=z(S,0,0,.43);w.add(new me(new ml(.12,.12,.32,8),c)),o(w,0,6.4,6.2,2.13,!0)}let g=Ef(i),x=a(z(g,0,.55,0),.52,.271,4.9,6.1),p=new na("#ffad57",0,6.1,1.29);i.add(p);let _=wt(0,1,0),v=wt(),y=0;return{night:e,flame:a,lantern:m,windowAt:f,torch:g,setNight(b){y=Number(b)},update(b,M,T,A,S){t.value=b,e.value+=Qt(y-e.value,-M*.97,M*.97);let w=e.value;c.color.copy(l).lerp(h,w),u.opacity=w*.91,g.visible=S,S&&(v.set(.35+.034*D(3*b),1,.29).normalize().applyQuaternion(A.root.getWorldQuaternion(g.quaternion)),g.position.copy(A.carryTorch(b,v)),g.quaternion.setFromUnitVectors(_,v)),p.intensity=0;let E=[];for(let k of n){let{glow:N,seed:O,onlyNight:U,power:Q,range:B}=k;if(k===x&&!S)continue;N.getWorldPosition(k.position);let K=.95+.061*D(b*8+O)+.043*D(b*13.73-O)+.033*D(b*2.17),nt=T.distanceTo(k.position);N.material.opacity=K*(U?w*.51:.18+.22*w),k.strength=K*Q*(U?w:.49+.51*w),k===x?(p.position.copy(k.position).addScaledVector(v,.21),p.intensity=k.strength):nt<B+16&&k.strength>0&&(k.weight=k.strength/(4+nt*nt),E.push(k))}E.sort((k,N)=>N.weight-k.weight);let R=E[r.length]?.weight??0;for(let[k,N]of r.entries()){let O=E[k];if(!O){N.intensity=0;continue}N.position.copy(O.position),N.distance=O.range,N.intensity=O.strength*Qt(3*(1-R/O.weight),0,1)}}}}var{brass:Us,bronze:Um,ash:lo,iron:_a,flax:Ai,jade:Nm,sea:Ev,pine:Cf,reef:Rf,plum:Om,rose:Bl,wine:Pf,roast:If}=kl,v0="#352029";function Cv(i,t){let e=[[[0,0,1]],[[-.065,-.027,1],[.058,.048,1]],[[-.093,-.05,3],[.09,.05,2],[-.052,.09,1]],[[-.098,-.06,6],[.094,-.04,3],[-.02,.093,2]]][t];for(let[n,s,r]of e){let o=z(i,n,0,s),a=t?.095:.133;for(let l=0;l<r;l++)st(o,Us[2],0,.012+l*.027,0,a,.023,a,14),st(o,Us[1],0,.023+l*.027,0,a,.006,a*.97,14);let c=.027*r;st(o,Us[2],0,c,0,a*.77,.007,a*.77,14),$(o,Us[0],-.012,c+.006,0,a*.41,.009,a*.175);for(let l of[-1,1])ut(o,Us[0],[.012,c+.005,0],[.049,c+.005,l*.026],.006,.011,5)}}function Rv(i){let t=(e,n)=>[n*X(e),.245-.77*n,n*D(e)];for(let e=0;e<14;e++){let n=e*Lt/14;for(let s of[.275,.214,.145,.084]){let r=t(n,s);for(let o of[-1,1])ut(i,Ai[1],r,t(n+o*.266,s-.066),.008,.008,5);ut(i,Nm[2],r,t(n+Lt/14,s),.013,.013,5)}e%2===0&&$(i,_a[2],...t(n,.278),.047,.036,.047,!0),Jt(i,Nm[e%3?2:1],[t(n,.278),t(n+Lt/14,.278),[0,.207,0]])}st(i,Pf[1],0,.225,0,.059,.063,.046),Ee(i,Ai[1],[[0,.24,0],[.081,.3,0],[.134,.269,0],[.101,.206,0],[0,.244,0]],.016)}function Iv(i){let t=z(i,-.079,.077,-.035,-.23);V(t,lo[1],0,0,0,.156,.063,.39);for(let n of[-1,1]){V(t,lo[2],0,0,n*.192,.197,.089,.044);for(let s of[-1,1])V(t,lo[1],s*.074,0,n*.218,.048,.071,.069)}for(let n=-3;n<=3;n++)ut(t,n%2?Ai[0]:Ai[1],[0,0,n*.04-.02],[0,0,n*.04+.018],.097,.099,10).scale.z=.71;Ee(i,Ai[1],[[-.04,.14,.01],[.067,.063,-.092],[.131,.022,-.147],[.194,.019,-.112],[.173,.019,.02]],.008);let e=[[.174,.024,-.036],[.179,.024,.126],[.137,.024,.168],[.078,.024,.158],[.066,.024,.101],[.084,.024,.066]];Ee(i,_a[1],e,.016,.011),ut(i,_a[0],e.at(-1),[.11,.023,.094],.018,.002)}function Pv(i){let t=z(i,0,.041,-.024);ut(t,Us[1],[-.456,0,0],[.468,0,0],.034,.012),ut(t,lo[2],[-.457,0,0],[-.246,0,0],.044,.039);for(let e=0;e<7;e++){let n=-.434+e*.143,s=e<2?.047:.039-e*.003;ut(t,e<2?Us[1]:lo[3],[n,0,0],[n+.033,0,0],s,s)}Ee(t,Ai[0],[[.468,0,0],[.37,-.016,.097],[.177,-.019,.131],[.043,0,.121]],.006),$(t,Pf[1],0,.007,.118,.092,.046,.043,!0),ut(t,Ai[0],[0,.007,.118],[.038,.007,.118],.048,.044,9)}function Bm(i){for(let t=-1;t<=1;t++){let e=z(i,-.169,.021,0,t*.56);ut(e,Cf[2],[0,.01,0],[.385,.033,0],.015,.008);for(let n=1;n<=5;n++){let s=n%2?1:-1,r=z(e,.08+.045*n,.04+.006*n,s*.035,s*-.87);$(r,Cf[n%2?1:0],0,0,0,.066,.019,.041)}for(let n=0;n<4;n++)$(e,Om[1+n%2],.35+n*.019,.057+n%2*.023,.012*D(n*2),.033)}ut(i,Ai[1],[-.16,.036,0],[-.125,.036,0],.038,.041)}function Lv(i){st(i,Um[1],0,.099,0,.129,.194,.18,14),st(i,lo[3],0,.112,0,.167,.06,.178,14),st(i,Ai[1],0,.117,0,.176,.021,.18,14),st(i,Um[2],0,.202,0,.187,.042,.197,14),st(i,v0,0,.223,0,.163,.007,.163,14);for(let t of[-1,1]){let e=z(i,0,0,0,t*1.47),n=[[.025,.237,.018],[.057,.285,-.026],[.128,.296,-.038],[.185,.251,.004],[.216,.158,.013],[.199,.121,.075],[.161,.134,.107]];Ee(e,Bl[1],n,.037,.021,7);for(let s of n)$(e,Rf[2],...s,.03)}}function _0(i,t,e){let n=e?If:t?Rf:Ev,s=z(i,0,.079,0);s.scale.z=t?1.19:1;let r=[[-.214,.026,.024],[-.138,.064,.047],[-.013,.098,.074],[.113,.099,.078],[.195,.071,.06],[.269,.015,.022]];function o([a,c,l],h){return[a,l*D(h*Lt/12),c*X(h*Lt/12)]}for(let a=0;a<12;a++)for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c],u=a<2?e?Ai[1]:_a[0]:a===2?e?If[1]:t?Rf[1]:_a[1]:a<5?n[1]:n[2];Jt(s,u,[o(l,a),o(l,a+1),o(h,a),o(h,a),o(l,a+1),o(h,a+1)])}for(let a of[-1,1])Jt(s,n[1],[[-.18,.003,0],[-.302,.009,a*.088],[-.277,.016,0]]),ut(s,n[2],[-.2,0,0],[-.302,.009,a*.088],.018,.007);if(Jt(s,n[2],[[-.094,0,-.061],[-.114,.011,-.148],[.045,0,-.08]]),$(s,Ai[0],.168,.054,-.018,.036,.017,.036,!0),$(s,v0,.174,.069,-.018,.019,.008,.021,!0),e){for(let a=-1;a<=1;a++)Ee(s,lo[3],[[a*.063-.024,.052,-.066],[a*.063,.078,0],[a*.063+.029,.056,.065]],.012,.008);if(t){let a=z(s,.056,.045,.075,-.58);a.scale.setScalar(.49),Bm(a)}}else for(let a of t?[-.031,.011]:[0])Ee(s,t?Us[1]:_a[0],[[-.182,.035,a*.55],[-.081,.068,a],[.03,.078,a],[.117,.077,a]],.008)}function Dv(i){for(let t=0;t<8;t++){let e=z(i,0,.032,0,t*Lt/8),n=[[0,.054,0],[.121,.022,.014],[.169,.013,.053],[.243,.007,.037],[.249,.001,-.032],[.204,.004,-.044]];Ee(e,Bl[2],n,.049,.013);for(let s of n.slice(1,4))$(e,Bl[0],s[0],s[1]+.025,s[2],.016)}$(i,Bl[1],0,.129,-.028,.141,.157,.136,!0);for(let t of[-1,1])$(i,Us[1],t*.078,.125,.085,.044,.043,.034,!0),$(i,v0,t*.078,.129,.114,.032,.015,.013)}function kv(i){ut(i,Ai[1],[-.367,.067,0],[.357,.067,0],.017,.009);for(let t=-1;t<=1;t++){let e=t*.16;$(i,Pf[1],e,.077,0,.087,.079,.117,!0),$(i,If[1],e,.131,-.012,.067,.029,.093);for(let n of[-.06,.004,.06])$(i,Bl[0],e,.154,n,.024,.01,.023);t<1&&V(i,Cf[1],e+.078,.069,0,.023,.111,.134)}}function Fm(i,t){let e=t?"#f5d29a":"#ffefc7";Me(i,e,[[.017,.063,-.069,.045],[.119,.068,-.098,.033],[.197,.058,-.122,.026],[.233,.052,-.159,.033],[.246,.052,-.18,.03]],10),$(i,e,.248,.05,-.169,.035,.038,.027,!0),$(i,e,.225,.054,-.187,.032,.035,.027,!0);let n=[[-.179,.045],[-.143,.112],[-.069,.15],[.019,.156],[.1,.12],[.155,.04],[.191,-.061],[.17,-.123],[.107,-.15],[.01,-.162],[-.09,-.133],[-.151,-.077],[-.184,-.016]],s=(r,o,a,c=0,l=0)=>n.map(([h,u])=>[h*o+c-.061,r,u*o+l,a]);if(Gi(i,t?"#863824":"#b32f40",[s(.006,.87,.59),s(.026,.99,.83),s(.085,1,1),s(.104,.97,1.22)]),Gi(i,t?"#f19a45":"#ffe2bc",[s(.072,1.009,.65),s(.098,1.01,1),s(.12,.943,1.14),s(.121,.79,.89,.012,-.014)]),Gi(i,t?"#bc5720":"#e25051",[s(.119,.836,.68,.012,-.014),s(.13,.8,1,.012,-.014)]),t)for(let r of[-1,0,1]){let o=-.044+r*.063,a=-.016-r*.02,c=r===0?.092:.064;Me(i,"#65251b",[[o-.038,.131,a-c,.003],[o,.132,a,.011],[o+.037,.131,a+c,.005]])}else{let r="#ffc2a3";Me(i,r,[[-.174,.13,.032,.009],[-.119,.13,.018,.006],[-.052,.13,.045,.009],[.019,.13,.027,.007],[.084,.13,-.046,.003]]),Me(i,r,[[-.122,.13,.02,.006],[-.085,.13,-.023,.004],[-.068,.13,-.067,.002]]),Me(i,r,[[-.096,.13,-.137,.006],[-.078,.13,-.108,.005],[-.041,.13,-.09,.003],[.006,.13,-.048,.001]]),Me(i,"#a72a3a",[[-.12,.13,-.071,.002],[-.047,.13,-.092,.005],[.03,.13,-.093,.001]])}}function Uv(i){Me(i,"#ffedbf",[[-.18,.082,-.048,.069,.07,.54],[-.145,.08,-.011,.069,.07,.75],[-.095,.069,.035,.063,.068,.89],[-.029,.057,.068,.054,.057],[.043,.049,.076,.042,.048],[.107,.048,.059,.033,.038],[.161,.057,.021,.02,.026],[.205,.077,-.047,.002,.003]],12,[0,1,0]);let t=wt(-.18,.082,-.048),e=wt(.69,0,.73),n=s=>t.clone().addScaledVector(e,s).toArray();ut(i,"#b57a49",n(-.006),n(.016),.079,.081,12),ut(i,"#e4b776",n(.016),n(.034),.081,.078,12),ut(i,"#94643d",n(-.008),n(-.006),.049,.05,12),ut(i,"#cd9356",n(.044),n(.051),.075,.075,12)}var Nv={...Object.fromEntries(so.map(i=>[i,t=>Im(t,i)])),pork:i=>Fm(i,!1),chop:i=>Fm(i,!0),tusk:Uv,coin:Cv,rod:Pv,line:Iv,net:Rv,bait:Lv,thyme:Bm,fish:i=>_0(i,!1,!1),mullet:i=>_0(i,!0,!1),grilled:i=>_0(i,!1,!0),roast:i=>_0(i,!0,!0),octopus:Dv,skewer:kv,pearl(i){$(i,Om[2],0,.097,0,.129,.098,.127,!0),$(i,"#ffb6bd",0,.139,0,.133,.13,.133,!0),$(i,"#fff5e3",.028,.241,.038,.052,.027,.047,!0)},torch(i){let t=Ef(i);t.position.set(-.155,.069,0),t.rotation.z=-gt/2+.063,$(i,v0,.39,.108,0,.025,.104,.109)}};function co(i,t,e=0){let n=z(i);return Nv[t](n,e),Bt(n)}function zl(i,t,e){let n=t,s=-1;for(let r of[.66,1.09,1.52,1.93])for(let o=0;o<18;o++){let a=.41+o*2.39996,c=[t[0]+r*X(a),t[1]+r*D(a)];if(!i.clear(t,c))continue;let l=Math.min(...e.map(({point:[h,u]})=>Math.hypot(h-c[0],u-c[1])));if(l>.61)return c;l>s&&(n=c,s=l)}return n}function zm(i,t){let e=new Map,n=new jr(1,10,7),s=new Ae({visible:!1});function r(a,c){let l=a+":"+c;if(!e.has(l)){let h=co(null,a,c),u=h.children[0];u.geometry.computeBoundingBox();let d=u.geometry.boundingBox,f=d.getSize(wt()),m=d.getCenter(wt());u.position.y=-d.min.y;let g=Math.max(.39,f.x),x=Math.max(.38,f.z);os(h,m.x,.001,m.z,g*1.42,x*1.48);let p=new me(n,s);p.position.set(m.x,.083,m.z),p.scale.set(g*.59,Math.max(.143,f.y*.64),x*.59),h.add(p),e.set(l,h)}return e.get(l)}let o=Array.from({length:ss},(a,c)=>{let l=z(i);return l.visible=!1,t("drop"+c,l,{verb:"Take",index:c,reach:.64,kind:"pickup"},["pickup"])});return a=>o.forEach((c,l)=>{let h=a.ground[l],u=c.root;if(u.visible=!!h,!h){u.clear(),c.model=null;return}let d=r(h.id,h.id==="coin"?p0(h.qty):0);c.model!==d&&(u.clear(),u.add(d.clone()),c.model=d),c.name=Fe[h.id].name+(h.qty>1?" \xD7 "+h.qty:""),c.examine=Fe[h.id].about,c.point=h.point.slice();let[f,m]=c.point,g=wt(Un(f-.18,m)-Un(f+.18,m),.36,Un(f,m-.18)-Un(f,m+.18)).normalize();u.position.set(f,Un(f,m)+.016,m),u.quaternion.setFromUnitVectors(wt(0,1,0),g),u.rotateY(.48+.43*D(9*f+5*m))})}function Vm(i,t,e){let n=z(i),s=z(n,0,.39),r=z(s),o=z(r,0,.151,.299);n.scale.setScalar(t.size);let a=t.charge?"#523933":["#885038","#81503b","#754834","#a06340"][e%4],c="#40282a",l="#23191b",h=t.charge?"#895d4a":"#ae714d",u="#fff0c5",d=z(r),f=z(o),m=(_,v,y)=>{Ke(_,v,y,12).rotation.x=gt/2};m(d,a,[[-.555,.1,.128,0,-.035],[-.458,.244,.233,0,-.06],[-.24,.303,.284,0,-.072],[.01,.31,.316,0,-.095],[.223,.324,.336,0,-.143],[.39,.235,.26,0,-.157],[.47,.152,.157,0,-.14]]),$(d,"#59352a",0,-.046,-.036,.288,.178,.444,!0);for(let _=0;_<11;_++){let v=.39-.074*_,y=.49-.165*(.5-.5*X(_*.35));for(let b=-1;b<=1;b++){let M=b*.078,T=y-Math.abs(b)*.022,A=[M-.072,T-.074,v],S=[M+.072,T-.074,v],w=[M,T+.086+.019*D(3*_+b),v-.138],E=[M,T-.062,v+.127];Jt(d,_%3===0?"#52302a":c,[A,S,w,S,E,w,E,A,w])}}for(let _ of[-1,1])if($(d,a,.204*_,.005,-.32,.128,.218,.206,!0),$(d,a,.221*_,.051,.216,.13,.247,.195,!0),t.charge)for(let v=0;v<3;v++){let y=_*(.11+.038*v);ut(f,"#c98263",[y,.237-.015*v,.249-.019*v],[y+_*.047,.115,.306-.019*v],.009,.006,4)}Bt(d),m(f,a,[[-.047,.21,.22,0,-.075],[.144,.269,.27,0,-.074],[.281,.221,.215,0,-.021],[.422,.156,.131,0,.047],[.564,.127,.102,0,.055]]),$(f,"#56312a",0,-.143,.368,.153,.077,.19,!0),$(f,"#c47760",0,-.051,.559,.154,.102,.055,!0);for(let _ of[-1,1]){$(f,l,_*.064,-.048,.606,.029,.043,.013,!0);let v=[_*.082,.186,.15],y=[_*.231,.12,.159],b=[_*.314,.371,.052],M=[_*.155,.202,-.023];Jt(f,c,[v,y,b,y,M,b,M,v,b]),Jt(f,"#c87b64",[[_*.144,.196,.159],[_*.226,.161,.166],[_*.282,.322,.089]]),$(f,c,_*.164,.088,.307,.067,.054,.039,!0),$(f,"#e39d51",_*.171,.083,.337,.037,.032,.02,!0),$(f,l,_*.168,.083,.351,.021,.024,.013,!0),$(f,u,_*.164,.094,.361,.007),ut(f,c,[_*.094,.106,.36],[_*.226,.171,.241],.033,.052,6),$(f,h,_*.162,-.047,.248,.096,.106,.118);let T=t.charge?.26:.135;Ee(f,u,[[_*.119,-.15,.398],[_*.176,-.114,.457],[_*.214,-.055,.475],[_*.224,-.02+T*.32,.454],[_*.2,-.02+T,.412]],.046,.004,9)}Bt(f);let g=[];for(let _ of[-1,1])for(let v of[-1,1]){let y=z(r,_*.186,-.014,v*.304);Ke(y,a,[[-.28,.044,.054,0,-.018*v],[-.183,.072,.08,0,-.046*v],[-.05,.1,.112],[.097,.088,.094]],8),st(y,c,0,-.29,0,.059,.102,.054,8);for(let b of[-1,1])$(y,l,b*.027,-.342,.025,.037,.04,.076);Bt(y),g.push({leg:y,sign:_*v})}let x=z(r,0,.094,-.504);Ee(x,c,[[0,0,0],[0,.004,-.124],[.052,-.103,-.151],[.007,-.206,-.132]],.025,.014),$(x,c,.01,-.196,-.144,.038,.068,.041),Bt(x),os(n,0,.019,0,1.38,1.91);let p=0;return{root:n,pose(_,v,y,b,M,T,A,S=1.45){p+=v*8;let w=_+e*1.74;r.position.set(.021*D(p)*y,.01*D(3*w)+.032*y*Math.abs(D(p))-.055*M,Qt((S-.24)/t.size-.95,0,.7)*b-.134*M-.075*T),r.rotation.x=.092*M-.133*b+.09*T,o.rotation.set(.28+.058*D(w*3)+.37*M-.45*b-.25*T+.22*Math.max(0,D(w*1.46))*(1-y),.11*D(1.9*w)*(1-M),.052*D(2.12*w));for(let{leg:E,sign:R}of g)E.rotation.x=.52*R*y*D(p)+.21*M*R-.43*b*Math.sign(E.position.z),E.position.y=-.014+.066*y*Math.max(0,X(p)*R)+.041*M*Math.max(0,D(_*17)*R);x.rotation.y=.5*D(w*4),s.rotation.z=-1.49*A,s.position.y=.39-.119*A}}}function Fv(i,t,e,n,s,r){let o=n.z,a=s+.019*r,c=n.x+t*a,l=n.y;ke(i,e,[[l-.025,.016*r,.058*r,c,o],[l+.014,.022*r,.078*r,c,o],[l+.056,.034*r,.069*r,c*.78,o*.68],[-.012,.045*r,.052*r,0,o*.24],[.018,.039*r,.039*r,0]],10);for(let h=0;h<4;h++){let u=o+(.056-.037*h)*r,d=(h===3?.016:.019)*r,f=[.47,0,-.57,-1.24,-1.88,-2.54,-3.05,-3.28+h*.09];Me(i,e,f.map((m,g)=>{let x=g===7?.67:g===0?1.23:1;return[n.x+t*a*X(m),l+a*D(m),u-.004*g/7,d*x,d*x,g>5?.83:1]}),8)}Me(i,Re(e,1.025),[[.006*t,-.024,.026*r,.03*r,.034*r],[n.x*.72,l+a+.012,o+.046*r,.03*r,.031*r],[n.x-t*.56*a,l+a,o+.062*r,.026*r,.026*r],[n.x-t*(a+.016),l+.61*a,o+.058*r,.023*r,.023*r],[n.x-t*(a+.029),l+.005,o+.032*r,.021*r,.021*r],[n.x-t*(a+.027),l-.006,o+.021*r,.014*r,.015*r]],8)}function Lf(i,t,e,n=!1){return n?wt(-i*(e+.006),-.092*t,.056*t):wt(-i*(e+.006),-.105*t-e*.33,0)}function Hm(i,t,e,n,s){let r=.83+.19*s.arm,o=new Map,a;function c(){a&&(a.visible=!1),a=null,t.visible=!0}function l(h,u,d,f=!1){c();let m=Lf(e,r,u,f),g=f?-u:u;if(!o.has(g)){let b=ni(i,"Grip",M=>Fv(M,e,n,m,u,r));b.matrixAutoUpdate=!1,o.set(g,b)}a=o.get(g),a.visible=!0,t.visible=!1,i.rotation.set(0,0,0),i.updateWorldMatrix(!0,!1);let x=wt().setFromMatrixPosition(i.matrixWorld),p=h.clone().normalize(),_=d?.clone()??wt(1,0,0).transformDirection(i.matrixWorld);Math.abs(_.dot(p))>.98&&_.copy(wt(0,1,0).transformDirection(i.matrixWorld));let v=wt().crossVectors(p,_).normalize();_.crossVectors(v,p);let y=new ge().makeBasis(_,v,p).setPosition(x);return a.matrix.copy(i.matrixWorld).invert().multiply(y),a.matrixWorldNeedsUpdate=!0,m.applyMatrix4(y)}return{grip:l,relax:c,width:r}}var Ns=.416,_r=.412,Ei=.098;function Ov(i,t,e){ke(i,e,[[-.092,.042,.061,-.003*t,.006,.85],[-.071,.046,.064],[-.029,.046,.054],[.016,.038,.041]],9);for(let n=0;n<4;n++){let s=.047-.029*n,r=[.163,.177,.165,.143][n],o=n===3?.014:.016;Me(i,e,[[.019*t,-.069,s,o*1.36,o,.89],[.021*t,-.11,s,o*1.12,o],[-.003*t,.024-r,s,o,o],[-.034*t,-r,s+.004,o*.88,o*.86,.82],[-.044*t,-r,s+.005,.008,.009,.61]],6)}Me(i,e,[[-.015*t,-.032,.02,.025,.029],[-.029*t,-.057,.057,.028,.026],[-.061*t,-.093,.07,.022,.02],[-.076*t,-.112,.048,.016,.014]],7)}function Bv(i,t,e,n,s){ke(i,t,[[-.122,.121,.128,0,0,.69],[-.105,.121,.127],[-.035,.115,.13,0,0,1.06],[.041,.097,.109,-e*.038,.003,1],[.053,.062,.072,-e*.069,0,.82]],11,([r,o,a,c],l,h,u)=>[r,o+.016*D(l)*e+(u%3===1?.012:0),a,c*(u%4===1?.89:1)]),ke(i,s?n:Re(t,.854),[[-.126,.124,.132,0,0,.71],[-.116,.123,.131],[-.106,.121,.127,0,0,1.17]],11,([r,o,a,c],l,h,u)=>[r,o+.016*D(l)*e+(u%3===1?.012:0),a,c])}function Gm(i,t,{fit:e,colors:n,clothing:s}){let{skin:r,cloth:o,scarf:a}=n,c=z(i,t*e.shoulder,.524,-.002);c.scale.y=.973+.066*e.arm,ni(c,"Upper arm",m=>{ke(m,r,[[-.354,.036,.037,0,-.003,.84],[-.325,.056,.056,.002*t,-.004],[-.277,.058,.065,-.007*t,.007],[-.198,.076,.082,.003*t,.014,1.06],[-.15,.083,.092,.006*t,.003,.72],[-.116,.084,.088,0,0,.39],[-.015,.094,.089]],10,([g,x,p,_],v,y)=>[g,x+(y>1&&y<5?.025*D(v+y*.9):0),p,_*(1+.07*D(v*3+y*.8))]),Bv(m,o,t,a,s.top==="bordered")}).scale.set(e.arm,1,e.arm);let h=z(c,0,-.318,0);ni(h,"Forearm",m=>{if($(m,r,0,0,0,.058,.047,.058,!0),ke(m,r,[[-.298,.039,.041],[-.263,.042,.042,.004*t,.002],[-.221,.047,.051,.015*t,.003],[-.119,.065,.074,.022*t,.006],[-.076,.076,.078,.017*t,.005,1.06],[-.041,.069,.071,.01*t,.004],[-.014,.061,.06,.005*t,-.005,.9],[.031,.047,.043,0,-.004,.86]],11),s.top==="apron"||s.neck==="mantle"){ke(m,kn,[[-.275,.05,.053],[-.162,.066,.07,.014*t,.008]],12);for(let g of[0,1,2])$(m,bn,.071*t-g*.008*t,-.18-g*.038,.012,.008)}}).scale.set(e.arm,1,e.arm);let d=z(h,0,-.279,.002),f=ni(d,"Hand",m=>Ov(m,t,r));return f.scale.set(e.arm*1.22,1.35*Math.pow(e.arm,.22),e.arm*1.18),{joint:c,fore:h,wrist:d,a:t,...Hm(d,f,t,r,e)}}function zv(i,t,e){let n=t?[[.057,-.394],[.089,-.19],[.095,-.159]]:[[.056,-.392],[.058,-.318],[.063,-.263]];for(let[s,r]of n){let o=t?0:Math.max(0,Math.min(1,(r+.312)/.106)),a=t?0:e*(.016*o-.005*(1-o)*Math.max(0,1-Math.abs(r+.312)*19)),c=t?(r+.39)*-.065:-.012*o;ke(i,kn,[[r-.012,s,s*1.06,a,c,.62],[r-.008,s+.002,s*1.07,a,c,.93],[r+.012,s+.003,s*1.09,a,c,1.06],[r+.015,s+.002,s*1.07,a,c,.71]],12)}if(!t){Me(i,Hi,[[0,-.416,.051,.011,.006],[0,-.321,.063,.012,.007],[e*.006,-.26,.068,.012,.006]],6,[1,0,0]);return}for(let s of[-1,1]){let r=[];for(let o=0;o<9;o++){let a=o/8,c=(a-.5)*2.7*s,l=.061+a*(t?.033:.03)+.003*s;r.push([D(c)*l,-.375+a*.161,X(c)*l-.009*a,.012,.008])}Me(i,t?Hi:kn,r,6)}}function Vv(i,t,e,n){let s=z(i);if(ke(s,Hi,[[-.098,.085,.162,0,.072,.68],[-.09,.089,.165,0,.072],[-.073,.089,.165,0,.072,1.26],[-.067,.085,.163,0,.072]],14),ke(s,n?kn:t,[[-.07,.081,.151,0,.068,.74],[-.036,.08,.135,0,.055],[-.006,.067,.108,0,.018],[.031,.049,.056]],12),n)$(s,kn,0,-.044,.159,.084,.041,.074,!0);else for(let r=0;r<5;r++){let o=.02-r*.0016;$(s,t,e*(-.055+r*.03),-.051,.192-.005*r,o,.02,.044-r*.003,!0)}for(let r of[.019,.126]){let o=r>.1?-.021:.018;Me(s,n?Hi:kn,[[-.079,-.07,r,.026,.01],[-.077,o-.029,r,.026,.012],[-.046,o-.003,r,.026,.012],[0,o+.008,r,.026,.012],[.046,o-.003,r,.026,.012],[.077,o-.029,r,.026,.012],[.079,-.07,r,.026,.01]],6,[1,0,0])}Me(s,kn,[[0,.028,.044,.013,.006],[0,.009,.087,.012,.006],[0,-.008,.139,.013,.006]],6,[0,1,0]),$(s,bn,0,.002,.113,.008,.008,.009)}function Wm(i,t,{fit:e,colors:n,footwear:s}){let r=n.skin,o=s==="boots",a=z(i,t*e.hips*.53,0,0);ni(a,"Thigh",f=>{ke(f,r,[[-.467,.047,.052,0,.007,.9],[-.427,.065,.063,0,.015],[-.391,.066,.075,-t*.011,.012],[-.337,.074,.081,-t*.006,.008,1.079],[-.264,.095,.105,.013*t,.005,.82],[-.173,.098,.101,0,.006,.65],[-.095,.071,.074,0,0,.66]],11)}).scale.set(e.leg,1,e.leg);let l=z(a,0,-Ns,0);ni(l,"Calf",f=>{ke(f,r,[[-.433,.05,.049],[-.365,.046,.05],[-.312,.043,.054,-.005*t],[-.206,.068,.074,.017*t,-.012],[-.148,.078,.089,.02*t,-.021],[-.096,.072,.077,.015*t,-.014],[-.041,.06,.067,0,-.005],[.019,.059,.058,0,0,.82]],10,([m,g,x,p],_,v)=>[m,g+(v>2&&v<7?.014*D(_*2+v*.59):0),x,p*(1+.067*X(_*3+v*.4))]),ke(f,r,[[-.055,.025,.019,-t*.005,.042,.78],[-.026,.051,.033,0,.047],[.01,.055,.032,0,.053],[.046,.041,.023,0,.052]],7),o&&ke(f,kn,[[-.437,.063,.063],[-.321,.062,.064],[-.179,.097,.098,0,-.013],[-.129,.1,.103,0,-.018]],12),s!=="low"&&zv(f,o,t)}).scale.set(e.leg,1,e.leg);let u=z(l,0,-_r,0);return ni(u,"Footwear",f=>Vv(f,r,t,o)).scale.set(e.leg*.83+.115,1,Math.sqrt(e.leg)),{hip:a,knee:l,foot:u,a:t}}var Vl=(i,t)=>i>=-5.27&&i<=Cn.east-.42&&t>=Cn.north+.42&&t<=Cn.south-.42||i>=-9.76&&i<=-5&&Math.abs(t+3.6)<=.91,Df=(i,t)=>i>=-30&&i<=-8.17&&t>=-.03&&t<=17;function Nn(i,t){return Math.atan2(Math.sin(t-i),Math.cos(t-i))}function Xm(i){let{x:t,bank:e,crossings:n,halfWidth:s}=Ge;i=i.slice();let r=Cn.north;for(let E of[...n,Cn.south+s]){let R=E-s;i.push([t,(r+R)/2,e,(R-r)/2]),r=E+s}let o=new Map,a=E=>Math.floor(E/4),c=(E,R)=>E+256*R;for(let E of i){let[R,k,N,O=N]=E;for(let U=a(k-O-.55);U<=a(k+O+.55);U++)for(let Q=a(R-N-.55);Q<=a(R+N+.55);Q++){let B=c(Q,U);o.has(B)||o.set(B,[]),o.get(B).push(E)}}let l=[],h=(E,R)=>o.get(c(a(E),a(R)))??l,u=.25,d=-11,f=Cn.north-1,m=Math.ceil((Cn.east-d)/u)+2,g=Math.ceil((Cn.south-f)/u)+2,x=(E,R)=>Math.round((E-d)/u)+m*Math.round((R-f)/u),p=E=>[E%m*u+d,Math.floor(E/m)*u+f],_=(E,R)=>Vl(E,R)&&!h(E,R).some(([k,N,O,U])=>U===void 0?(E-k)**2+(R-N)**2<O*O:Math.abs(k-E)<O&&Math.abs(N-R)<U),v=([E,R],[k,N])=>{if(!Vl(E,R)||!Vl(k,N))return!1;let O=k-E,U=N-R,Q=O*O+U*U;if(!Q)return _(E,R);if(E<-5.27!=k<-5.27&&Math.abs(R+U*(-5.27-E)/O+3.6)>.91)return!1;for(let[B,K,nt,ct]of Q<=.3?h(E,R):i){if(B+nt<Math.min(E,k)||B-nt>Math.max(E,k)||K+(ct??nt)<Math.min(R,N)||K-(ct??nt)>Math.max(R,N))continue;let bt=B-E,Pt=K-R;if(ct===void 0){let Y=Math.min(1,Math.max(0,(bt*O+Pt*U)/Q));if((bt-O*Y)**2+(Pt-U*Y)**2<nt*nt-1e-10)return!1}else{if(!O&&Math.abs(bt)>=nt||!U&&Math.abs(Pt)>=ct)continue;let Y=O?(bt-Math.sign(O)*nt)/O:-1/0,j=U?(Pt-Math.sign(U)*ct)/U:-1/0,F=O?(bt+Math.sign(O)*nt)/O:1/0,G=U?(Pt+Math.sign(U)*ct)/U:1/0;if(Math.max(0,Y,j)<Math.min(1,F,G)-1e-10)return!1}}return!0},y=new Int8Array(g*m),b=E=>E<0||E>=y.length?!1:(y[E]||(y[E]=_(...p(E))?1:-1),y[E]===1);function M(E){if(_(...E))return E;let R=Math.max(-9.76,Math.min(Cn.east,E[0])),k=Math.max(Cn.north,Math.min(Cn.south,E[1])),N=x(R,k),O=1/0,U=null;function Q(B,K){if(N%m+B<0||N%m+B>=m)return;let nt=N+B+K*m;if(!b(nt))return;let ct=p(nt),bt=Math.hypot(ct[0]-R,ct[1]-k);bt<O&&(O=bt,U=ct)}for(let B=0;B<Math.max(g,m)&&B*u<=O+u;B++){for(let K=-B;K<=B;K++)Q(K,B),Q(K,-B);for(let K=1-B;K<B;K++)Q(B,K),Q(-B,K)}return U}let T=[1,-1,m,-m,m+1,m-1,-m-1,-m+1],A=new Uint8Array(y.length),S=new Uint8Array(y.length);function w(E,R){if(R=M(R),!R||!_(...E))return[];if(v(E,R))return[R];let k=j=>Math.hypot(j[0]-R[0],j[1]-R[1]),N=j=>{if((j[0]-Ge.x)*(R[0]-Ge.x)>=0)return k(j);let F=1/0;for(let G of Ge.crossings){let ft=_t=>Math.hypot(_t[0]-Ge.x,Math.max(0,Math.abs(_t[1]-G)-Ge.halfWidth));F=Math.min(F,ft(j)+ft(R))}return F},O=x(...E),U=new Map,Q=[];function B(j){U.set(j.h,j);let F=Q.length;for(;F;){let G=F-1>>1;if(Q[G].score<=j.score)break;Q[F]=Q[G],F=G}Q[F]=j}function K(){let j=Q[0],F=Q.pop();if(Q.length){let G=0;for(;G*2+1<Q.length;){let ft=G*2+1;if(ft+1<Q.length&&Q[ft+1].score<Q[ft].score&&ft++,Q[ft].score>=F.score)break;Q[G]=Q[ft],G=ft}Q[G]=F}return j}B({h:O,cost:0,score:0,p:E});let nt=O,ct=k(E);for(;Q.length;){let j=K(),{h:F,p:G}=j;if(U.get(F)!==j)continue;let ft=k(G);if(ft<ct&&(ct=ft,nt=F),ft<u*.75&&v(G,R)){nt=F;break}for(let _t=0;_t<8;_t++){let ht=F+T[_t],Nt=1<<_t;if(!b(ht))continue;let it=p(ht),L=j.cost+(F===O?Math.hypot(it[0]-G[0],it[1]-G[1]):u*(_t<4?1:Math.SQRT2));if(!((U.get(ht)?.cost??1/0)<=L+1e-7)){if(F===O){if(!v(G,it))continue}else if(S[F]&Nt||(S[F]|=Nt,v(G,it)&&(A[F]|=Nt)),!(A[F]&Nt))continue;B({h:ht,from:F,p:it,cost:L,score:L+1.16*N(it)})}}}let bt=[];for(let j=nt;j!==O;j=U.get(j).from)bt.unshift(U.get(j).p);v(U.get(nt).p,R)&&bt.push(R);let Pt=[],Y=E;for(;bt.length;){let j=bt.length-1;for(;j>0&&!v(Y,bt[j]);)j--;Pt.push(Y=bt[j]),bt.splice(0,j+1)}return Pt}return{free:_,route:w,clear:v,nearest:M}}var Fs=600,b0=1.64,M0=3.92,fo=[-9.32,-3.075],va=18,kf=21,ho=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),uo=(i,t)=>Math.atan2(t[0]-i[0],t[1]-i[1]),Ym=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e];function Hv(i,t,e,n,s){let r=[],o=0,a=i;for(let d of t){let f=ho(a,d);f<1e-7||(r.push({a,b:d,from:o,d:f}),o+=f,a=d)}if(!r.length)return null;e=Math.min(e,Math.sqrt(2*va*o));let c=Math.min(n,Math.sqrt((2*o+e*e/kf)/(1/kf+1/va))),l=Math.abs(c-e)/kf,h=Math.max(0,(o-(e+c)*l/2-c*c/(2*va))/c),u=l+h+c/va;return{steps:r,length:o,speed:e,peak:c,start:s,ramp:l,cruise:h,duration:u}}function qm(i,t){let e=i.find(n=>t<n.from+n.d);return e?Ym(e.a,e.b,(t-e.from)/e.d):i.at(-1).b}function Gv(i,t){let{steps:e,length:n,start:s,duration:r,peak:o,ramp:a,cruise:c}=i,l=(t-s)/1e3,h,u;if(l>=r)return{point:e.at(-1).b,speed:0,d:n,heading:uo(e.at(-1).a,e.at(-1).b)};l<a?(h=i.speed+(o-i.speed)*l/a,u=(h+i.speed)*l/2):l<a+c?(h=o,u=(o+i.speed)*a/2+o*(l-a)):(h=va*(r-l),u=n-h*h/(2*va));let d=qm(e,u);return{point:d,speed:h,d:u,heading:uo(d,qm(e,u+.11*h+.02))}}function Wv(i,t,e){let{point:n,reach:s=.94,landing:r}=e;if(r){let h=i.route(t,r);return ho(h.at(-1)??t,r)<.19?h:null}let o=uo(n,t),a=[];ho(t,n)<=s+.18&&ho(t,n)>s-.24&&a.push(t);for(let h=0;h<20;h++){let u=o+Math.ceil(h/2)*(h%2?-1:1)*Math.PI/10,d=[n[0]+s*Math.sin(u),n[1]+s*Math.cos(u)];i.free(...d)&&a.push(d)}let c=a.filter(h=>e.solid||i.clear(h,Ym(n,h,.56))),l=c.find(h=>i.clear(t,h));if(l)return[l];for(let h of c){let u=i.route(t,h);if(ho(u.at(-1)??t,h)<=.12)return u}return null}function Zm(i,t,e=[0,.29]){let n={at:0,point:e,heading:-.05,speed:0,metres:0,running:!1,route:null,action:null,focus:null},s=[],r=0,o=n;function a(d,f){if(!d.route)return{...d,at:f};let{point:m,speed:g,d:x,heading:p}=Gv(d.route,f),_=d.action?.point,v=_?Nn(p,uo(m,_)):0,y=Math.max(0,1-(d.route.length-x)/.23);return{...d,at:f,point:m,speed:g,metres:d.route.base+x,route:g===0&&f>d.route.start?null:d.route,heading:p+v*y}}function c(d,f,m,g=d.running){let x=d.speed;f.length&&(x*=Math.max(0,Math.cos(Nn(d.heading,uo(d.point,f[0])))));let p=Hv(d.point,f,x,g?M0:b0,d.at);return p&&(p.base=d.metres),{...d,action:m,running:g,route:p,speed:p?x:0,focus:m?.id??null,heading:p?uo(d.point,f[0]):m?uo(d.point,m.point):d.heading}}function l(d,f,m){switch(f.type){case"pace":{if(typeof f.running!="boolean")return null;if(!d.route)return{...d,running:f.running};let g=d.route.steps.filter(x=>x.from+x.d>d.metres-d.route.base+1e-7).map(x=>x.b);return c(d,g,d.action,f.running)}case"walk":return!Array.isArray(f.point)||f.point.length!==2||!f.point.every(Number.isFinite)?null:c(d,i.route(d.point,f.point),null);case"act":{let g=t.get(f.id);if(!g?.verbs.includes(f.verb))return null;let x={id:f.id,verb:f.verb,point:m},p=Wv(i,d.point,{...g,point:m});return p&&c(d,p,x)}case"stop":return c(d,[],null);case"release":return{...d,focus:null};default:return null}}function h(d){let f=d.type==="act"?t.get(d.id)?.point.slice():void 0,m=l(o,d,f);return m?(s.push({at:r,input:{...d,point:d.point?.slice()},observed:f}),o=m,!0):!1}function u(d){r+=d;let f=[];for(;r+1e-7>=n.at+Fs;){let m=n.at+Fs;for(let g of s)n=a(n,g.at),n=l(n,g.input,g.observed)??n;if(s=[],n=a(n,m),!n.route&&n.action){let g=n.action,x=t.get(g.id);x&&ho(x.point,g.point)<.15&&ho(n.point,x.landing??x.point)<=(x.landing?.2:(x.reach??.94)+.2)?f.push({...g,tick:m/Fs}):(n.focus=null,f.push({verb:"miss"})),n.action=null}o=n}return o=a(o,r),f}return{send:h,advance:u,respawn(d){s=[],n={...c(n,[],null),point:d.slice()},o=a(n,r)},get view(){return o},get snapshot(){return n}}}var S0=1.483,w0=2.686,jm=10,hn=(i,t,e)=>i+(t-i)*e,T0=i=>i*i*(3-2*i),Hl=i=>Qt(i,0,1),A0=(i,t,e)=>T0(Hl((i-t)/(e-t)));function Xv(i,t,e){let n=hn(.586*S0,.305*w0,t),s=n/e,r=hn(.341,.309,t),o=hn(.75,.637,t),a=hn(-.199,-.079,t),c=.551/e-.096*t*(1-t),l=8*t,h,u,d;if(i<s){let f=i/s,m=Hl((i-c)/(s-c));h=a*(1-A0(f,0,.182))+o*T0(m)-l*(s-c)*m*m*(1-m);let g=h>0?.218:-.084;d=Ei*X(h)+g*D(h),u=r-i*e+g*(1-X(h))+Ei*D(h)}else{let f=(i-s)/(1-s),m=r-n+.218*(1-X(o))+Ei*D(o),g=r-.084*(1-X(a))+Ei*D(a),x=e*(1-s);u=hn(m,g,T0(f))-x*f*(f-1)*(2*f-1);let p=(f*(1-f))**2,_=4.15*(2*f-1)+.38,v=23*f**14;u-=t*p*(_+v);let y=Ei*X(o)+.218*D(o),b=Ei*X(a)-.084*D(a);d=hn(y,b,T0(f))+hn(.041,.237,t)*D(gt*f)**2*(1.33-.97*f)+t*.078*D(gt*Hl((f-.625)/.375))**2,h=o+hn(.044,.59,t)*D(gt*Hl(f*1.81))**2,h=hn(h,a,A0(f,.21,.884));let M=l*(1-s)*f*(1-f)**8;h+=M,d+=M*(.218*X(o)-Ei*D(o)),u+=M*y}return{z:u,y:d,roll:h}}function Uf(i,t){let e=Qt(Math.hypot(i,t),.08,Ns+_r-1e-5),n=Math.acos(Qt((e*e+Ns*Ns-_r*_r)/(2*e*Ns),-1,1)),s=Math.acos(Qt((e*e-Ns*Ns-_r*_r)/(2*Ns*_r),-1,1)),r=-Math.atan2(t,i)-n;return{hip:r,knee:s,ankle:-r-s}}function Jm({pelvis:i,torso:t,head:e,eyes:n,tail:s,arms:r,legs:o,drape:a,fit:c},l){let h=n.scale.y,{phase:u=.18,blend:d=0,run:f=0,raise:m=0}=l;return function(x,p,_=0,v=!1,y=!1){let b=(x+.28*D(x*1.47)+15.6)%3.9;n.scale.y=h*(1-.97*A0(b,1.72,1.8)*(1-A0(b,1.81,1.939)));let{look:M=0,turn:T=0,manner:A=0}=l,S=p>0?_/p:0,w=1-Math.exp(-p*(S>.01?14:11));d+=(Hl(S/.84)-d)*w;let E=hn(S0,w0,f);f+=(Number(v)-f)*(1-Math.exp(-jm*p)),m+=(Number(y)-m)*(1-Math.exp(-p*8));let R=hn(S0,w0,f),k=v?w0:S0,N=(_+S*Math.log(R/E)/jm)/k,O=Math.abs(T)*(1-d);u=(u+N/c.height+O*p*1.24)%1;let U=d,Q=f*U,B=1-U,K=u*Lt,nt=D(x*2.2),ct=D(K-.162),bt=X(K-.21),Pt=hn(.078,.113,f)*bt*U,Y=hn(.029,.014,f)*ct*U+B*(.011+.004*D(x*1.17)),j=hn(.918+.0028*nt,hn(.875-.025*X(2*K-.37),.855-.027*X(2*K-1.41),f),U);for(let F of o){let{a:G}=F,ft=(u+(G===1?.5:0))%1,_t=Xv(ft,f,R),ht=hn(.032*G,_t.z,U)+D(Pt)*F.hip.position.x,Nt=hn(Ei,_t.y,U)+.081*O*Math.max(0,G*ct),it=-Y+G*(B*(.045+c.arm*.058)-U*.014),L=j-Nt,yt=Uf(Math.hypot(L,it),ht),{hip:dt,knee:pt,foot:Et}=F;dt.rotation.order="ZXY",dt.rotation.set(yt.hip,0,Math.atan2(it,L)),pt.rotation.x=yt.knee,Et.rotation.set(yt.ankle+_t.roll*U,G*(.069+.355*B)-Pt,-dt.rotation.z)}if(i.position.set(Y,j,0),i.rotation.y=Pt,t.rotation.set(.015+.061*U+.146*Q+.008*nt*B,-Pt*2.06-.041*B+.017*D(x*1.04),-.022*ct*U-.012*B),e.rotation.set(-.036-.131*B-.061*U-.109*Q+.016*X(x*1.94)*B,Pt*.945+.076*B*D(x*.8)-.094*B,.201*B+.017*ct*U),l.manner!==void 0){let F=D(x*1.27+A*3)*B;t.rotation.x+=.026*A*U,t.rotation.y+=.25*M-.032*ct*U,t.rotation.z-=.103*T*U+.027*F,e.rotation.y+=.77*M+.117*D(x*1.35+A)*U+.13*F,e.rotation.x+=.029*D(2*K+.7)*U+.047*F,e.rotation.z+=.049*T-.12*B+.025*A}s(x,U,Q,K,ct);for(let{a:F,joint:G,fore:ft,wrist:_t}of r){let ht=F*X(K-.3),Nt=.38*U+.264*Q,it=c.arm>1.3?.39:c.arm<.75?.263:.307;G.rotation.set(.162+.023*U+.316*Q-ht*Nt,F*(-.092-.13*Q),F*(it+.02*B*nt-.026*ht*U)),ft.rotation.set(-.324-.206*U-.801*Q-.149*ht*U+.026*nt*B,0,-F*(.04+.116*B)),_t.rotation.set(.037+.055*U*ht,F*.318,-F*(.057+.018*nt)),l.manner!==void 0&&(G.rotation.x-=U*(.048*A*ht+.046*F*D(K-.43)),G.rotation.z+=F*(.043*ct*U+.036*A),ft.rotation.x+=U*(.105*A+.114*F*D(K-.67)),_t.rotation.z+=.12*ct*U),F===-1&&m>.001&&(G.rotation.z=hn(G.rotation.z,-1.1,m),G.rotation.x=hn(G.rotation.x,-.42,m),ft.rotation.z=hn(ft.rotation.z,-1.42+.21*D(x*9),m))}Object.assign(l,{phase:u,blend:d,run:f,raise:m}),a(-o[0].hip.rotation.x,-o[1].hip.rotation.x)}}function Mn(i,t,e){let n=Qt((e-i)/(t-i),0,1);return n*n*(3-2*n)}var Nf=(i,t,e,n)=>Mn(0,t,i)*(1-Mn(e,n,i)),qv=wt(0,-1,0);function Qm(i,t,e,n=0){let{joint:s,wrist:r}=i,o=s.parent.worldToLocal(t.clone()).sub(s.position),a=s.scale.y,c=i.fore.position.length()*a,l=r.position.length()+n,h=Qt(o.length(),.085,c+l*a-1e-4),u=o.normalize(),d=e.clone().addScaledVector(u,-e.dot(u)).normalize(),f=1-1/(a*a),m=(c*c+h*h-l*l)/(2*h);for(let g=0;g<6;g++)m=(c*c+h*h-l*l-f*(h*m/c-c)**2)/(2*h);return u.multiplyScalar(m).addScaledVector(d,Math.sqrt(Math.max(0,c*c-m*m)))}function E0(i,t,e,n,s=0,r=!1){let{a:o,joint:a,fore:c,width:l}=i,h=Lf(o,l,n,r),u=Math.hypot(h.x,h.y),d=wt(o*(.64+.88*s),-1+1.12*s,-.49),f=Qm(i,t,d,u),m=wt(),g=wt();for(let x=0;x<3;x++){let p=a.parent.localToWorld(f.clone().add(a.position)),_=t.clone().sub(p).projectOnPlane(e);_.lengthSq()<1e-9&&_.copy(d).negate().transformDirection(a.parent.matrixWorld).projectOnPlane(e),_.normalize(),g.copy(t).addScaledVector(_,-u).addScaledVector(e,-h.z),m.crossVectors(e,_).multiplyScalar(-h.y/u).addScaledVector(_,h.x/u),f=Qm(i,g,d)}return a.quaternion.setFromUnitVectors(qv,f.normalize()),c.quaternion.identity(),c.quaternion.setFromUnitVectors(i.wrist.position.clone().normalize(),c.worldToLocal(g).normalize()),i.grip(e,n,m,r)}function $m(i,t,e,n){i.position.copy(t),i.quaternion.setFromRotationMatrix(i.matrix.makeBasis(n,e,wt().crossVectors(n,e)))}function Yv({pelvis:i,legs:t,drape:e},n,s,r,o){if(!(n<.001)){i.position.y-=n*(.047+.043*r+.023*o),i.position.z+=n*(.064*r-.024*s-.019*o);for(let{a,hip:c,knee:l,foot:h}of t){let u=.032*a+n*.134*a-i.position.z,d=Math.tan(c.rotation.z)*(.918-Ei),f=Uf(Math.hypot(i.position.y-Ei,d),u);c.rotation.x+=(f.hip-c.rotation.x)*n,l.rotation.x+=(f.knee-l.rotation.x)*n,h.rotation.x+=(f.ankle-h.rotation.x)*n,a===1&&(h.rotation.y-=.3*n)}e(-t[0].hip.rotation.x,-t[1].hip.rotation.x)}}var Zv={back:.145,wide:.047,raise:-.1,windYaw:.046,endYaw:.038,drop:.54},jv={back:-.016,wide:0,raise:-.1,windYaw:-.035,endYaw:.038,drop:.61},Jv={back:.193,wide:.12,raise:.337,windYaw:-.55,endYaw:.08,drop:1.6},Qv={back:.085,wide:.065,raise:.29,windYaw:-.55,endYaw:-.14,drop:1.6};function Km(i){let t=Object.fromEntries(so.map(e=>{let n=z(i);return n.name=e,wf(n,e),Bt(n),n.visible=!1,[e,n]}));return(e,n,s,r)=>{let{arms:o,torso:a,head:c,fit:l}=e.rig,h=n.equipment.weapon?.id,u=n.equipment.offhand?.id==="shield";for(let[it,L]of Object.entries(t))L.visible=!r.busy&&(it===h||it==="shield"&&u);if(r.busy||!h&&r.guard<.001)return;let d=ei(n).hands===2,f=!h||h==="dagger"||r.style==="Attack",m=f?d?jv:Zv:d?Qv:Jv,g=r.swing,x=d?1.36:f?.99:1.17,p=f?Nf(g,.32,.65,x):0,_=Mn(f?.35:.31,f?.61:.64,g),v=Mn(0,f?.33:.31,g)*(1-_),y=Mn(f?.65:.72,x,g),b=_*(1-y),M=4*_*(1-_),T=Nf(r.hurt,.095,.13,.42),A=Nf(r.block??10,.084,.21,.51),S=(r.incoming??0)*(1-A),w=A+.48*S,E=u?0:(A+.37*S)*(1-v-b),R=r.guard,k=1-R,N=e.motion.blend||0,O=.012*D(s*2.35)+N*(.024*D(12.56*e.motion.phase)-.035),U=-.16*R-(d?.14:.33)*v+(d?.21:.58)*b-.082*A+.115*T;a.rotation.y+=U,a.rotation.x+=.082*R-.105*v+.247*b-.158*T-.036*A,c.rotation.y-=U*.9,c.rotation.x+=.41*R-.16*b,c.rotation.z-=.16*R,Yv(e.rig,R*(1-N),v,b,A);let Q=e.root;Q.updateWorldMatrix(!0,!1);let B=it=>it.transformDirection(Q.matrixWorld),K=(it,L,yt)=>Q.localToWorld(wt(it,L,yt).multiplyScalar(l.height)),nt=l.shoulder,ct=-(d?.085:nt+.112)-m.wide*v+(d?.079:(nt+.112)*(f?.68:1.09))*b-(d?.03:.065)*M+(d?.034:-.067)*E-(u?.106*b*w:0),bt=(d?1.225:1.16)-(d?-.025:.038)*k+O+m.raise*v+(f?.01:.113)*M-(f?.225:.265)*b+.042*E-.05*T,Pt=(d?.47:.449)-k*(d?.07:.095)-m.back*v+(d?.178:.254)*b+(f?0:.062)*M+(d?-.018:.054)*E,Y=(d?1.08:1.17)+.02*k+(f?0:.84)*v-(d?.87:1)*p-m.drop*b-.09*E,j=(d?.16:.075)-k*(d?.71:.24)+m.windYaw*v+m.endYaw*b-(f?0:.39)*M+.18*E,F=h?Y:1.35-.23*b,G=B(wt(D(j)*X(F),D(F),X(j)*X(F))),ft=B(wt(X(j),0,-D(j))),_t=B(wt(0,0,1));G.applyAxisAngle(_t,-.39*E),ft.applyAxisAngle(_t,-.39*E),ft.applyAxisAngle(G,1.14-(f?.28:0)*b);let ht=.69*b+.12*M+.37*E+(f?.78*v+.16*b:0),Nt=E0(o[0],K(ct,bt,Pt),G,h?.027:.006,ht,!!h);if(h&&$m(t[h],Nt,G,ft),d)E0(o[1],Nt.clone().addScaledVector(G,-.187),G,.027,ht*(f?.47:1)-.13*E,!0);else if(u){let it=w+(1-w)*(n.style==="Defense"?.32:0)*R,L=1.13*k+.49*R-.49*it+.33*b,yt=B(wt(X(L),0,-D(L))),dt=B(wt(0,1,0)).applyAxisAngle(yt,-.12+.24*k-.115*it),pt=K(nt+.104-(nt+.043)*it+(.074+.19*it)*b,1.108-.063*k+O-.127*it+.045*b-.045*T,.438-.137*k+.047*it-.178*b+.042*S-.05*T),Et=E0(o[1],pt,dt,.023);$m(t.shield,Et,dt,yt)}else if(R&&n.equipment.offhand?.id!=="torch"){let it=o[1],L=K(nt+.035-.12*A,1.14+.08*A+O,.36-.108*b),yt=Mn(0,.86,R),dt=it.joint.quaternion.clone(),pt=it.fore.quaternion.clone();E0(it,L,B(wt(0,1,0)),.006),yt<1&&(it.joint.quaternion.slerp(dt,1-yt),it.fore.quaternion.slerp(pt,1-yt),yt<.5&&it.relax())}}}function t1(){let i=document.createElement("div");i.className="world vitality",i.innerHTML="<div><i></i></div><b hidden></b>",i.hidden=!0,document.body.append(i);let t=i.querySelector("i"),e=i.querySelector("b"),n=-10;return{hit(s,r){n=s,e.textContent=String(r),e.classList.toggle("glance",r===0)},show(s,r,o,a,c,l,h){let u=s-n;if(i.hidden=!h&&u>1,i.hidden)return;let d=o.clone();if(d.y+=a,d.project(r),Math.abs(d.z)>1){i.hidden=!0;return}i.style.left=(d.x+1)*50+"%",i.style.top=(1-d.y)*50+"%",t.style.width=c*100/l+"%",e.hidden=u>=.94,e.hidden||(e.style.transform="translate(-50%,"+(32-22*u)+"px) scale("+(1+.28*Math.exp(-12*u))+")",e.style.opacity=String(1-Mn(.58,.94,u)))}}}var Os;function $v(){if(window.AudioContext)try{Os??(Os=new AudioContext),Os.state==="suspended"&&Os.resume()}catch{}}function C0(i){if(Os?.state!=="running")return;let t=Os.currentTime,e={miss:[[610,140,.024,.13]],block:[[395,280,.09,.17],[806,610,.05,.12]],hit:[[175,50,.16,.2],[451,178,.058,.095]],grunt:[[127,58,.067,.33],[86,47,.07,.32]]};for(let[n,s,r,o]of e[i]){let a=Os.createOscillator(),c=Os.createGain();a.type=i==="grunt"?"sawtooth":"triangle",a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(s,t+o),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+.009),c.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(c).connect(Os.destination),a.start(t),a.stop(t+o+.01)}}function e1(i,t,e,n){let s=e.life,r=wm(s,t.nav),o=Km(i),a=t1(),c=new Map;for(let[y,b]of r.herd.entries()){let M=Vm(i,b.spec,y),T=M.root,A={id:b.id,kind:"beast",root:T,point:b.point,name:b.spec.name+" (Lv "+b.spec.level+")",height:b.spec.size,examine:b.spec.examine,get reach(){return vf(s,b.spec)},verb:"Attack",verbs:["attack"]};T.userData.targetId=b.id,T.position.set(b.point[0],Un(...b.point),b.point[1]),T.rotation.y=b.yaw,c.set(b.id,{...M,target:A,m:b,bar:t1(),hit:-10,bite:-10,killed:-10,rage:-10}),t.targets.set(b.id,A)}t.beasts=r.herd;let l=new me(new Oi(.82,.9,40),new Ae({color:16743478,side:we,transparent:!0,depthWrite:!1}));i.add(l),l.rotation.x=-gt/2,l.visible=!1;let h=-10,u=-10,d=-10,f=s.style,m=0,g,x,p=-10;function _(y,b,M,T,A,S){let w=n.view,E=n.snapshot,R=r.step(E.at/Fs,E.point,w.focus),k=!1,N=!1;for(let K of R){let nt=c.get(K.id);switch(K.type){case"swing":h=y,f=K.style,g=K.weapon;break;case"charge":p=y,x=K.id,nt.rage=y,nt.bite=y+1.2,l.position.set(K.aim[0],Un(...K.aim)+.038,K.aim[1]),C0("grunt");break;case"lunge":nt.bite=y;break;case"strike":C0(K.damage?"hit":"miss"),nt.bar.hit(y,K.damage),K.damage&&(nt.hit=y,k=!0);for(let ct of K.gains)ct.up&&A(ct.skill+" is now level "+ct.level+".");break;case"hurt":if(K.avoided)break;a.hit(y,K.damage),K.damage?u=y:d=y,k=!0,C0(K.damage?"hit":s.equipment.offhand?.id==="shield"?"block":"miss");break;case"heal":k=!0;break;case"slain":nt.killed=y,C0("grunt");for(let ct of K.drops){if(s.ground.length>=ss){A("Too many items on the ground. Pick some up first.");break}s.ground.push({id:ct,qty:1,point:zl(t.nav,nt.m.point,s.ground)})}N=!0,k=!0,n.send({type:"release"});break;case"defeat":n.respawn([0,.29]),T.stop(),T.close(),A("The dockhands carried you home. You kept your belongings."),h=u=d=-10,m=0,k=!0;break}}N&&t.sites.sync(s),k&&(e.save(),T.combatRefresh(N));let O=r.active;(!O||O.id!==x)&&(p=-10);let U=g===s.equipment.weapon?.id?y-h:10,Q=r.attacking||U<.94&&!w.route;m+=((Q?1:0)-m)*(1-Math.exp(-(Q?14:8)*b)),!Q&&m<.001&&(m=0);let B=O?y-c.get(O.id).bite:10;l.visible=!!O&&y-p<1.8,l.visible&&(l.material.opacity=.64+.29*D(16*y));for(let K of c.values()){let{m:nt,root:ct,target:bt}=K;if(bt.point=nt.point,bt.verbs=nt.dead?[]:["attack"],ct.visible=!nt.dead||y-K.killed<1.36,!ct.visible)continue;let[Pt,Y]=nt.point,j=wt(Pt,Un(Pt,Y),Y),F=j.distanceTo(ct.position),G=Math.min(F,b*(nt===O?1.89:.55));F>2.3?ct.position.copy(j):F>0&&ct.position.lerp(j,G/F),ct.rotation.y+=Nn(ct.rotation.y,nt.yaw)*(1-Math.exp(-9*b));let ft=y-K.bite,_t=y-K.rage,ht=y-K.hit,Nt=nt.dead?Mn(0,.48,y-K.killed):0;nt.dead&&(ct.position.y-=Mn(.83,1.36,y-K.killed)),K.pose(y,G,Math.min(1,F*7),Mn(.29,.59,ft)*(1-Mn(.61,.96,ft)),Mn(0,.24,_t)*(1-Mn(1.47,1.8,_t)),Mn(0,.08,ht)*(1-Mn(.1,.32,ht)),Nt,Math.hypot(w.point[0]-Pt,w.point[1]-Y))}o(M,s,y,{busy:S,guard:m,style:f,swing:U,hurt:y-u,block:y-d,incoming:Mn(.31,.59,B)*(1-Mn(.6,.78,B))})}function v(y,b,M,T){a.show(y,b,M,T.height+.17,s.hp,Wn(s),!!r.active);for(let{root:A,bar:S,m:w}of c.values())S.show(y,b,A.position,w.spec.size+.18,w.hp,w.spec.hp,w===r.active)}return{fight:r,unlock:$v,update:_,project:v}}function n1(i,t,e){let n=i.querySelector("#history"),s=i.querySelector("#fold"),r=Array.from(i.querySelectorAll("#channels button:not(#fold)")),o="All",a,c=!1,l=()=>{c=!n.clientHeight,c||(n.scrollTop=n.scrollHeight)};new ResizeObserver(()=>{c&&l()}).observe(n);function h(f){i.classList.toggle("folded",f),s.setAttribute("aria-expanded",!f),s.title=f?"Show chat":"Minimize chat",s.setAttribute("aria-label",s.title),f||l()}function u(f){o=f;for(let m of r)m.setAttribute("aria-pressed",m.textContent===o);for(let m of n.children)m.hidden=o!=="All"&&m.dataset.channel!==o;h(!1)}for(let f of r)f.onclick=()=>{e(),u(f.textContent)};s.onclick=()=>{e(),h(!i.classList.contains("folded"))};function d(f,m,g="Game",x){let p=n.scrollHeight-n.scrollTop-n.clientHeight<8;if(x&&a?.key===x.key&&a.channel===g)a.total+=x.quantity,a.row.textContent=x.summary(a.total);else{let _=document.createElement("div");if(_.dataset.channel=g,_.hidden=o!=="All"&&o!==g,m){let v=document.createElement("b");v.textContent=m+" \xB7 ",_.append(v)}_.append(f),n.append(_),n.children.length>100&&n.firstElementChild.remove(),a=x?{key:x.key,channel:g,row:_,total:x.quantity}:null}p&&l()}for(let f of t)d(f,null,"Local");return u("All"),d("Welcome to Portus Debitum."),{say:d,bottom:l}}var s1="The First Thing You Hear",ba=[3,7,14,12],Of=[5,8,10,1];function r1(i=0){return{stage:"offer",layout:i,bells:Of[i],pulls:0}}function o1(i){return r1((i.layout+1)%Of.length)}var Sn={sale:{bion:"There\u2019s a chair free by the stove. The one by the door\u2019s taken.",nikos:"I made nine crossings yesterday. On the tenth I sat in the boat for an hour and let the man on the other side wave.",fee:5,role:"Wine seller",text:"Petrel sold. Bion has his bar. Nikos works the skiff."},grain:{fee:0,bion:"If you want work, put your name down. If you want to know how my hand is, ask me on the way home.",nikos:"He hired six men this morning. Sent two home for being drunk and another one for calling him sir.",role:"Hiring clerk",text:"Nikos found Bion lighter work. Petrel stayed in the family."},hands:{fee:0,bion:"The lad asked for a share of the catch. Good sign. He\u2019s seen us fish.",nikos:"I still wake up early to help him with the jars. By the time I get there he\u2019s sitting on one, eating his breakfast.",role:"Fisherman",text:"The brothers hired a lad to do the lifting. They kept Petrel."},signed:{bion:"Try the olives. Nikos brings me a jar every week. I\u2019m starting to think he\u2019s buying them back off the customers.",nikos:"If Damaris writes, tell her I\u2019ve put three aside already. Four if my brother ever pays for those olives.",fee:2,role:"Wine seller",text:"You witnessed the lease. Nikos kept Petrel and pledged his skiff."},baths:{fee:0,bion:"I went to look at that counter by the baths. I\u2019d have to sell towels as well. I can sell towels.",nikos:"Doros has offered to be our witness. I\u2019ve told him which day. I\u2019ve told his mother which day, too.",role:"Quay porter",text:"The lease went to someone else. The brothers are looking by the baths."}},a1={offer:["Bion","Speak to Bion"],bells:["arch","Quiet the bells at the shrine"],ready:["arch","Wave to Bion at the arch"],public:["Nikos","Answer Nikos at the arch"],figs:["Nikos","Hear what Nikos heard"],lease:["Damaris","Meet Nikos at the wine bar"]};function ql(i){return Sn[i.stage]?["Bion",i.visited?"Quest complete":"Find Bion the next day"]:a1[i.stage]}function l1(i){let t=i?.layout,e=r1(Number.isInteger(t)&&Of[t]?t:0);return!i||![...Object.keys(a1),...Object.keys(Sn)].includes(i.stage)||(e.stage=i.stage,e.stage==="bells"&&Number.isInteger(i.bells)&&i.bells>0&&i.bells<=15?(e.pulls=Number.isSafeInteger(i.pulls)&&i.pulls>0?i.pulls:0,(i.bells!==15||e.pulls>0)&&(e.bells=i.bells)):e.stage!=="offer"&&e.stage!=="bells"&&(e.bells=0),Sn[e.stage]&&i.visited===!0&&(e.visited=!0)),e}function c1(i){let t;for(let e=1;e<=15;e++){let n=i,s=[];ba.forEach((r,o)=>{e&1<<o&&(n^=r,s.push(o))}),!n&&(!t||s.length<t.length)&&(t=s)}return t}var Kv={offer:{accept:"bells"},ready:{sell:"sale",expose:"public",listen:"figs"},public:{tell:"grain",private:"hands"},figs:{follow:"lease",decline:"baths"},lease:{witness:"signed",decline:"baths"}};function Bf({balance:i,pledge:t}){return i!==10?"Nikos taps the stack. \u201CThere\u2019s twenty there already. She only wants thirty in all.\u201D":t!=="skiff"?"\u201CPetrel\u2019s how I\u2019ll pay her back. It\u2019s the little skiff she can take if I don\u2019t.\u201D":null}function h1(i,t,e){if(t==="witness"&&(!e||Bf(e)))return i;if(i.stage==="bells"&&Number.isInteger(t)&&ba[t]){let s=i.bells^ba[t];return{...i,stage:s?"bells":"ready",bells:s,pulls:i.pulls+1}}if(Sn[i.stage]&&t==="finish"&&!i.visited)return{...i,visited:!0};let n=Kv[i.stage]?.[t];return typeof n!="string"?i:{...i,stage:n}}var Ma=(i,t,e)=>({who:i,text:t,mood:e}),ue=(i,t)=>Ma("Bion",i,t),di=(i,t)=>Ma("Nikos",i,t),Gl=(i,t)=>Ma("Damaris",i,t),fi=(i,t)=>Ma("you",i,t),tn=(i,t)=>({who:t,text:i,silent:!0}),Xn=(i,t,e)=>({label:i,to:t,mood:e}),qn=(i,t,e)=>({label:i,to:t,event:e,silent:!0}),Ie=(i,...t)=>({lines:i,choices:t}),Bs=qn("Walk away.","walk"),Xl=qn("Leave."),Ff=Xn("What do you need the money for?","hand"),i1=Xn("Could Nikos buy your half?","short"),Wl=qn("Back to the harbor.",null,"finish"),tb=qn("Leave without signing.","lost","decline"),eb={offer:Ie([ue("How loud can you shout?","wary")],Xn("HOW MUCH?","loud","shout"),Xn("What do you need shouted?","job"),qn("Pull your sleeve free.","walk")),loud:Ie([tn("A dockhand drops a crate. Bion gives him a little wave.","Bion"),ue("Lovely. That\u2019s about right.","smile"),ue("Five obols. Keep it down for a bit.","quiet")],Xn("What\u2019s the job?","job"),Bs),walk:Ie([tn("Bion steps aside. A moment later you hear him trying his luck with someone else.","Bion"),ue("How loud can you shout?"),Ma("Ione","You know damn well how loud I can shout, Bion.","dry")],Xl),job:Ie([ue("My brother Nikos is up at the shrine of Hermes. He\u2019s asking the god a question.","wary"),ue("When he walks through the bell arch and takes his fingers out of his ears, shout \u201CSell it!\u201D"),ue("Five obols if you do it.")],Xn("Why\u2019s he got his fingers in his ears?","hermes"),Xn("Sell what?","boat"),Bs),hermes:Ie([ue("You whisper a question to Hermes, stop up your ears and walk out of the market."),ue("First thing you hear outside, that\u2019s his answer."),fi("And you want it to be me."),ue("Well, he\u2019d know my voice.","dry")],Xn("What\u2019s he thinking of selling?","terms"),Bs),terms:Ie([ue("Our fishing boat, Petrel. Half his, half mine. We\u2019ve got a buyer offering sixty obols. I want my thirty."),fi("What will he do for work?"),ue("He\u2019s still got his little skiff. Says there\u2019s no money in ferrying people across the bay.")],Ff,Bs),boat:Ie([ue("Our fishing boat, Petrel. We own half each. There\u2019s a man offering sixty obols for her."),ue("I want my thirty. Nikos says he can\u2019t make a living ferrying people in his little skiff."),ue("So he\u2019s gone to ask Hermes."),fi("And if I shout, he\u2019ll take that for an answer?"),ue("That\u2019s how it works here. You ask Hermes, cover your ears and walk out. First thing you hear outside is what the god says.")],Ff,Xn("Why don\u2019t you shout it?","voice"),Bs),voice:Ie([ue("We shared a bed till I was fourteen. I can\u2019t so much as fart in the next room without him knowing it\u2019s me.","dry")],Ff,Bs),hand:Ie([tn("Bion rests his right hand on the wall. With his left he straightens two of the fingers.","Bion"),ue("Dropped a jar of oil yesterday. That\u2019s the third.","down"),ue("The woman who runs the wine bar\u2019s giving up the lease. Thirty obols and the place is mine. I can do most of it sitting down.")],i1,Xn("Does he know about your hand?","oil"),Bs),oil:Ie([ue("He knows about the oil."),fi("What did you tell him?"),ue("That I\u2019d been drinking.","down"),fi("And that\u2019s better?"),ue("I can tell him I\u2019ve stopped drinking.","quiet")],i1,Bs),short:Ie([ue("He\u2019s got twenty. My half\u2019s worth thirty. I asked the landlady if she\u2019d wait for the other ten."),ue("She\u2019s off to live with her son in Rhodes. She wants the lot before she goes."),fi("Where\u2019s my five coming from, then?"),tn("Bion counts five obols into his palm.","Bion"),ue("There goes the wine for opening night.","dry"),tn("Four faint notes carry across the water from the town.","Bion"),ue("Oh, hell. Last time those went off he took it to mean he should join the navy."),ue("Head inland to the dolphin fountain. Follow the blue banners north. I\u2019ll meet you at the arch."),ue("Tie up the bells before he comes through. Give me a wave when it\u2019s quiet.")],qn("Take the job. Quiet the bells.",null,"accept"),Bs),waiting:Ie([ue("Blue banners, north of the dolphin fountain. Give me a wave when you\u2019ve quieted the bells."),ue("Five obols to shout \u201CSell it!\u201D as soon as his hands come down.","quiet")],Xl),question:Ie([di("Give me a minute. I\u2019m trying to work out how to ask a god a question without telling him what to say.","down")],Xl),answer:Ie([tn("A boy puts two figs back. Ione opens her mouth to call after him. Nikos lowers his hands. You can speak first.","Nikos")],{...Xn("Sell it!","sold","shout"),event:"sell"},{...Xn("Bion offered me five obols to shout \u201CSell it!\u201D","public"),event:"expose"},qn("Keep quiet and listen.","figs","listen")),sold:Ie([tn("Your voice echoes off the houses. Nikos looks up at the sky.","Nikos"),di("All right, then.","down"),tn("Nikos goes to shake hands with the buyer. Bion slips you five warm coins.","Bion"),ue("Come by the wine bar tomorrow. I\u2019ll put out some olives.","smile")],qn("Let the evening pass.")),public:Ie([di("Five? I\u2019ve been buying your bloody drinks all week.","dry"),ue("Can we do this somewhere else?","wary"),di("No, I think we\u2019ve got a pretty good crowd.","dry"),tn("Bion walks off. Nikos watches him go.","Nikos")],{...Xn("He\u2019s having trouble with his hand.","told"),event:"tell"},{...Xn("Go after him. He ought to tell you himself.","alone"),event:"private"}),told:Ie([di("His hand?"),fi("He\u2019s losing his grip. He wants to take over the wine bar."),tn("Nikos looks at the oil stain down the front of Bion\u2019s tunic.","Nikos"),di("Oh, shit. I made him pay for that jar.","down")],qn("Let him catch up with Bion.")),alone:Ie([tn("Nikos follows Bion down the steps. Whatever they say to each other is lost in the noise of the market.","Nikos")],qn("Let the evening pass.")),figs:Ie([Ma("Ione","Take them, love. Your mother can pay me when she\u2019s got it.","smile"),tn("The boy takes the figs. Nikos watches him run off.","Nikos"),di("Did you hear that?"),fi("I did."),di("Come with me to the wine bar. I want the landlady to hear that word for word.")],qn("Meet him at the wine bar.",null,"follow"),qn("Repeat the words and go.","lost","decline")),lease:Ie([tn("Nikos sets twenty obols on the counter.","Nikos"),di("I\u2019m buying Bion\u2019s half of our fishing boat. Here\u2019s twenty towards his lease. I\u2019ll owe you ten."),Gl("I\u2019ve already told him. Thirty up front.","dry"),di("I asked Hermes. Go on, tell her what he said.")],Xn("Take them, love. Your mother can pay me when she\u2019s got it.","termsOfLease")),termsOfLease:Ie([Gl("That\u2019s very generous of my mother. She\u2019s been dead nine years.","dry"),di("Look, if I don\u2019t pay by spring, you can have my skiff."),tn("She runs her thumb down the little stack of coins.","Damaris"),Gl("The little one tied up at the pier?"),di("That\u2019s the one."),Gl("All right. I\u2019ll give your friend here two obols to witness it.")],{...qn("Check the wax tablet.","seal","witness"),challenge:"lease"},tb),seal:Ie([tn("You press your seal into the wax. Damaris pays you from her own purse.","Damaris"),Gl("Here\u2019s your two. You\u2019d be amazed how often a man forgets which boat he meant.","dry")],qn("Let the evening pass.")),lost:Ie([tn("By the time Nikos returns with Doros as a witness, Damaris has already let the bar.","Nikos")],qn("Let the evening pass.")),sale:Ie([tn("Bion\u2019s put a stool by the stove. There\u2019s a second one beside it.","Bion"),fi("Is Nikos coming?"),ue("He\u2019s taking people across the bay in the skiff. Said he\u2019d come when he\u2019d earned what he used to make fishing.","down"),tn("Bion stirs the pot.","Bion"),ue("Have you eaten?")],Wl),grain:Ie([tn("Bion is taking names for a crew to unload the grain boats. He holds the tablet steady with his knee.","Bion"),ue("Nikos got me this. Reckons I can tell a lazy bastard when I see one."),fi("And the boat?"),ue("Still ours."),tn("He hands you the tablet.","Bion"),ue("Next time somebody asks about my hand, send them to me.","quiet")],Wl),hands:Ie([ue("We\u2019ve taken on a lad to do my lifting. Wages come out of my half of the catch."),fi("Did you tell Nikos?"),ue("Showed him. He tried to straighten the fingers for me."),tn("He looks towards the pier.","Bion"),ue("He was always a bit thick about what he could mend.","smile")],Wl),signed:Ie([tn("Bion is behind the counter, pouring with his left hand.","Bion"),fi("I thought you couldn\u2019t afford wine."),ue("I had five obols left over, didn\u2019t I?","smile"),tn("He gives you the first cup.","Bion")],Wl),baths:Ie([ue("Nikos took Doros along to witness the lease. Too late. Somebody else got it."),fi("What will you do?"),ue("There\u2019s another counter to let by the baths. I\u2019m taking a witness with me this time.")],Wl)};function u1(i,t){return t==="afterBion"?Ie([ue(Sn[i.stage].bion)],Xl):t==="afterNikos"?Ie([di(Sn[i.stage].nikos)],Xl):eb[t]}function f1(i,t){if(Sn[i.stage]&&t==="Nikos")return"afterNikos";if(i.visited&&t==="Bion")return"afterBion";if(t==="Bion"){if(i.stage==="offer"||Sn[i.stage])return i.stage;if(i.stage==="bells"||i.stage==="ready")return"waiting"}if(t==="Nikos"){if(["public","figs","lease"].includes(i.stage))return i.stage;if(!Sn[i.stage])return"question"}if(t==="Damaris"&&i.stage==="lease")return"lease"}var d1="obol.port.player.v2";function p1(i){let t=!0;function e(c){try{return JSON.parse(i.getItem(c))}catch{return t=!1,null}}let n=e(d1),s=n?.oracle??e("obol.port.oracle.v1"),r=l1(s),o=xm(n?.life);n||Ps(o,Sn[r.stage]?.fee),o.issued||xr(o,{type:"kit"});let a={oracle:r,life:o,look:n?.look??e("obol.port.look.v1"),recent:Array.isArray(s?.recent)?s.recent.filter(c=>typeof c=="string").slice(-34):[],get saved(){return t},save(){try{i.setItem(d1,JSON.stringify({look:a.look,life:o,oracle:{...a.oracle,recent:a.recent}})),t=!0}catch{t=!1}return t}};return a}function m1(i){let t=null,e=0;function n({spot:c,dish:l,once:h=!1},u=e){let d=ro(i,c,l);return d?{error:d}:(t={spot:c,dish:l,once:h,tool:c&&Pl(i,c),start:u,ticks:ym(i,c,l)},{})}function s(){t=null}function r(){if(t)return t.spot&&Pl(i,t.spot)!==t.tool?"Fishing gear changed. Cast again.":ro(i,t.spot,t.dish)}function o(c){let l=[];for(;e<c;){if(e++,i.tick++,!t||e<t.start+t.ticks)continue;let{spot:h,dish:u,once:d}=t,f=r(),m=f?{error:f}:xr(i,h?{type:"catch",id:h}:{type:"cook",id:u}),g=m.error||r();d||g?s():t.start=e,l.push({...m,finished:!t,reason:h?g:null})}return l}function a(c){return t?Math.max(0,Math.min(1,(c-t.start)/t.ticks)):0}return{start:n,cancel:s,advance:o,progress:a,invalid:r,get job(){return t}}}var vr={skin:["#f2ba86","#cf8350","#b66a3e","#935138","#653a2a","#42291f"],hair:["#291f20","#4c2a20","#9e4c29","#da9b40","#c8b5a4","#f4e8ca"],scarf:["#ac2f20","#cf8020","#196d70","#304a83","#73335c","#282732","#698040","#f4e3ba"],cloth:["#e9c997","#d49956","#538493","#494767","#914636","#4e6047","#a97789","#403438"]},g1=[{name:"Lean",height:1.091,torso:.843,cranium:1.144,shoulder:.15,waist:.113,depth:.109,hips:.124,arm:.565,leg:.644,head:.534,neck:.077},{name:"Classic",height:1,torso:.855,cranium:1.108,shoulder:.202,waist:.149,depth:.134,hips:.168,arm:.901,leg:.881,head:.686,neck:.084},{name:"Broad",height:.858,torso:.899,cranium:1.063,shoulder:.355,waist:.239,depth:.181,hips:.244,arm:1.516,leg:1.225,head:.986,neck:.068}],x1=[{name:"Attic",jaw:1,nose:1,brow:1,smile:1},{name:"Island",jaw:.83,nose:.71,brow:.67,smile:.56},{name:"Highland",jaw:1.13,nose:.9,brow:1.2,smile:-.22},{name:"Coastal",jaw:.91,nose:1.18,brow:.86,smile:.1}],y1=[{name:"Courier",top:"linen",neck:"shawl",bag:!0},{name:"Local",top:"linen"},{name:"Traveler",top:"linen",neck:"mantle"},{name:"Artisan",top:"apron"},{name:"Steward",top:"bordered",neck:"sash"}],_1=[{name:"Sandals",part:"straps"},{name:"Buskins",part:"boots"},{name:"Low sandals",part:"low"}],pi={form:["Masculine","Feminine"],build:g1.map(i=>i.name),face:x1.map(i=>i.name),style:["Curls","Crop","Knot","Waves","Shaved","Twists"],beard:["None","Goatee","Full","Stubble"],outfit:y1.map(i=>i.name),shoes:_1.map(i=>i.name)},br={...Object.fromEntries(Object.keys({...pi,...vr}).map(i=>[i,0])),build:1,skin:1};function v1(i={}){let t={...br};for(let[s,r]of Object.entries({...pi,...vr}))Number.isInteger(i[s])&&r[i[s]]&&(t[s]=i[s]);let e=Object.fromEntries(Object.entries(vr).map(([s,r])=>[s,r[t[s]]])),n={...g1[t.build]};return t.form&&(n.height*=.963,n.shoulder*=.855,n.waist*=.905,n.arm*=.872,n.hips*=1.072),{look:t,colors:e,fit:n,features:x1[t.face],clothing:y1[t.outfit],footwear:_1[t.shoes].part}}function b1(i,{pick:t,choose:e,options:n,hover:s,drag:r,zoom:o,dismiss:a}){let c=new Map,l=!1,h,u=null;function d(){s(null),u=null}i.onwheel=g=>{g.preventDefault(),d(),a();let x=g.deltaY*(g.deltaMode===1?20:g.deltaMode===2?innerHeight:1);o(Math.exp(Math.max(-250,Math.min(250,x))*.0016))},i.oncontextmenu=g=>g.preventDefault(),i.onpointerdown=g=>{d(),a(),clearTimeout(h);let{pointerId:x,clientX:p,clientY:_}=g;i.setPointerCapture(x),c.set(x,{x:p,y:_}),l=c.size>1||g.button===1,!l&&g.pointerType!=="mouse"&&(h=setTimeout(()=>{l=!0,n(t(p,_,!0),p,_)},440))};function f(){let[g,x]=c.values();return Math.hypot(g.x-x.x,g.y-x.y)}i.onpointermove=g=>{let{clientX:x,clientY:p}=g,_=c.get(g.pointerId);if(!_){g.pointerType==="mouse"&&(u={x,y:p},s(t(x,p),x,p));return}let v=x-_.x,y=p-_.y;if(!l&&Math.hypot(v,y)<(g.pointerType==="mouse"?5:9))return;l=!0,clearTimeout(h);let b=c.size===2?f():0;_.x=x,_.y=p,c.size===1?(i.style.cursor="grabbing",r(v,y)):b&&f()&&o(b/f())},i.onpointerleave=d,i.onpointercancel=i.onlostpointercapture=g=>{c.delete(g.pointerId)&&(clearTimeout(h),l=!0,i.style.cursor="")},i.onpointerup=g=>{if(clearTimeout(h),!c.delete(g.pointerId)||(i.style.cursor="",l))return;let x=g.clientX,p=g.clientY,_=t(x,p,g.pointerType!=="mouse");g.button===2?n(_,x,p):g.button===0&&e(_[0])};let m=0;return function(x){u&&x-m>.09&&(s(t(u.x,u.y),u.x,u.y),m=x)}}function M1(i,{title:t,hint:e,primary:n,actions:s,menu:r,tip:o,confirmTouch:a}){i.setAttribute("aria-label",e),i.setAttribute("aria-haspopup","true");let c=!1,l,h,u=!1,d=()=>clearTimeout(l),f=m=>{if(d(),c)return;c=!0;let g=i.getBoundingClientRect();r(s(),m.clientX||g.left+g.width/2,m.clientY||g.top+g.height/2,t)};i.onpointerdown=m=>{d(),c=!1,u=m.pointerType!=="mouse",h=m,u&&(l=setTimeout(()=>{i.isConnected&&f(m)},440))},i.onpointerup=i.onpointercancel=d,i.onpointermove=m=>{m.pointerType==="mouse"&&!m.buttons&&o(e,m.clientX,m.clientY),h&&Math.hypot(h.clientX-m.clientX,h.clientY-m.clientY)>9&&d()},i.onpointerleave=()=>{d(),o(null)},i.oncontextmenu=m=>{m.preventDefault(),f(m)},i.onclick=m=>{m.detail||(c=!1),!c&&(o(null),n&&!(a&&u)?n():f(m))}}var Wt="#24161b",Pe="#582822",Te="#fff7ce",T1=i=>kl[i]||i==="pearl"?"url(#@"+i+")":i,jt=(i,t,e=Wt,n=2.5)=>'<path d="'+i+'" fill="'+T1(t)+'" stroke="'+e+'" stroke-width="'+n+'"/>',un=(i,t)=>jt(i,t,"none"),St=(i,t,e=1.7)=>jt(i,"none",t,e),Mr=(i,t,e,n,s,r="none",o=2)=>'<ellipse cx="'+i+'" cy="'+t+'" rx="'+e+'" ry="'+n+'" fill="'+T1(s)+'" stroke="'+r+'" stroke-width="'+o+'"/>',ce=(i,t,e,n,s,r)=>Mr(i,t,e,e,n,s,r),ze=(i,t)=>'<g transform="'+i+'">'+t+"</g>",Ta=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),wa=(i,t,e)=>ze("translate("+i+" "+t+") scale("+e+")",un("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z",Te));function nb(i){let t=Ta([0,2,4,6][i],n=>ze("translate(0 "+n*-5+")",jt("M5 43V49C6 58 41 58 41 49V43Z","bronze")+St("M10 48v3m4-2v3m5-2v3m6-2v2","#ffcd59",2)+Mr(23,43,18,6,"brass",Pe,1.6)+St("M9 43Q17 36 36 41",Te))),e=ce(0,1,20,"bronze",Wt,2.6)+ce(-1,-1,19,"brass",Pe,1.4)+ce(-1,-1,14.8,"bronze","#ffe585",1.6)+ce(-2,-2,13.6,"brass","#9a501b",1.4)+jt("M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z","#ffec91","#a6561e",1.7)+ce(-7,-3,1.15,"#864318")+St("M-11 7Q-4 10 3 8","#b46524",1.8)+St("M-18 -4Q-15 -16 -5 -18",Te,2.1)+wa(-13,-13,5);return t+ze(i?"translate(41 37) rotate(-18) scale(.91)":"translate(32 32) rotate(-16) scale(1.31)",e)}var A1=jt("M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z","#e7431d")+un("M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z","#ff9722")+un("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z","#ffdf44")+un("M19 40 24 33 27 41 24 44Z",Te)+ce(37,9,2,"#ffb33b")+ce(7,19,1.5,"#fff387"),ib=ze("rotate(40 32 32)",jt("M27 19 38 19 36 62 32 66 27 63Z","ash")+St("M30 37 30 61","#eda354",2)+Ta(4,i=>ze("translate(0 "+4*i+")",jt("M26 40 38 37 38 41 26 44Z",i%2?"bronze":"ash",Wt,1.35)))+jt("M25 56 38 53 38 58 26 61Z","brass",Pe,1.6)+jt("M20 15 44 15 40 30 36 35 27 35 23 31Z","ash")+ze("translate(18 -9) scale(.61 .7)",A1)+jt("M20 17Q30 21 44 17L43 23Q32 26 21 23Z","bronze",Wt,2)+jt("M23 26Q31 29 41 26L40 31 24 31Z","brass",Wt,2)+St("M25 20 32 21M27 28 32 29",Te)),sb=St("M19 33C33 10 55 12 54 36",Wt,5)+St("M19 33C33 10 55 12 54 36","#ffdd90",2.4)+ze("translate(26 26) rotate(37)",jt("M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z","ash")+St("M-12 -20V-16L-9 -14 M-12 20V15L-6 10","#ffcb75",2.4)+Ta(6,i=>ze("translate(0 "+(i*4.4-11)+")",jt("M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z","flax","#834621",1.3)+St("M-11 -3 -3 -2",Te,1.4)))+St("M-7 12 5 -12","#9c622e",4)+St("M-7 11 5 -12","#ffe4a4",2.3))+jt("M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z","iron",Wt,2.2)+St("M54 41Q56 56 43 57","#eefaf7",1.9)+ce(54,35,4.5,"brass",Wt,2)+ce(54,35,1.8,Wt),rb=St("M54 8 49 42",Wt,4)+St("M54 8 49 42","#ffe3a3",1.9)+jt("M5 54Q19 17 53 5L56 8Q26 24 13 60Z","brass")+St("M20 32Q34 14 53 7",Te,1.8)+St("M23 27 28 31M35 16 38 20M45 10 47 13",Pe,3.4)+jt("M4 54 15 36 23 41 13 61 5 59Z","ash")+St("M7 50 15 54M13 39 21 44M11 44 16 47","#ffcb60",2.6)+ze("rotate(10 49 44)",St("M49 29V59",Wt,5)+St("M49 29V59","#edbc59",2)+Mr(49,44,7,11,"wine",Wt,2.5)+un("M42 43Q43 33 49 33Q55 33 56 43Z","flax")+St("M43 45H55",Te,2)+ce(46,39,2,"white")),ob=jt("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z","jade")+un("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z","#1d515f")+St("M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56","#ffdb8c",2.2)+St("M7 42Q30 60 57 45",Wt,7)+St("M7 42Q30 60 57 45","#de933e",3.6)+[[8,44],[19,51],[33,54],[47,53],[56,47]].map(([i,t])=>ce(i,t,4.8,"iron",Wt,2)+ce(i-1,t-1.5,1.6,Te)).join("")+St("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18",Wt,6)+St("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18","#ffd27a",3)+jt("M26 13 39 12 40 19 26 21Z","wine",Wt,2)+St("M28 15 36 14","#ff9163"),S1=ze("rotate(36 32 32)",St("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25",Wt,5)+St("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25","#baa64d",2.9)+[[30,42,-60],[34,46,54],[36,35,18],[23,35,-42],[27,29,-4],[41,33,56],[18,30,-76],[32,23,-41],[33,19,40],[45,25,-4]].map(([i,t,e])=>ze("translate("+i+" "+t+") rotate("+e+")",jt("M0 1Q-11 -8 0 -19Q11 -10 0 1Z","pine","#1b3527",1.9)+St("M-1 -5 0 -15","#c9eb8c",1.7))).join("")+[[31,6],[15,18],[44,15]].map(([i,t])=>ze("translate("+i+" "+t+")",ce(0,0,4,"plum",Wt,1.3)+ce(-3,5,4,"plum",Wt,1.3)+ce(3,4,3,"#f7aada",Wt,1.1)+ce(-1,2,1.7,Te))).join("")+jt("M24 47 39 44 38 51 26 54Z","bronze",Pe,1.9)+St("M26 49 35 47",Te,1.8));function zf(i){return St(i,Wt,10)+St(i,"#b83c3e",7)+ze("translate(-.65 -1)",St(i,"#ff895e",5))+'<g stroke-dasharray="1 4">'+St(i,"#a64031",6)+"</g>"+ze("translate(-1 -2)",St(i,"#ffc787",1.6))}var ab=jt("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z","bronze")+un("M13 32Q21 56 44 53L40 56Q9 62 10 33Z","#873025")+St("M10 40Q28 47 53 40","#663224",6)+St("M10 40Q28 47 53 40","#ffe598",2.3)+Mr(31,26,24,10,"bronze",Wt,2.5)+Mr(31,24,22,8,Wt,"#ffbf6f",2)+zf("M13 24C18 4 38 8 40 23")+zf("M24 24C39 8 58 21 51 36Q48 41 44 37")+zf("M8 46C-1 18 22 14 28 26");function Yl(i,t){let e=t?"bronze":i?"reef":"sea",n=t?"roast":i?"reef":"iron";return ze("translate(32 32) rotate(-39)",jt(i?"M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8":"M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",e,Wt,2.2)+jt("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z",e,Wt,2.4)+St("M-31 -6 -23 0 -31 6",i?"#ffca62":"#b2dbe1",1.5)+jt(i?"M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z":"M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",n)+un(i?"M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z":"M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",t?"#a54524":i?"#c23c30":"sea")+un(i?"M-18 3Q13 10 30 2Q14 20 -18 3":"M-14 3Q13 6 29 3Q13 14 -14 3",t?"#ffd676":"#ffefd0")+(t?St("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6","#72301f",3.3)+St("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4","#ffe692",1.5):i?St("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1","#ffdf63",2.1)+St("M30 5q-2 10 -12 11M31 5q0 9 -6 12","#f5aa52",1.9):St("M-16 -2Q0 -9 14 -7","#79ecff",2.8)+St("M-12 0 10 -3","#fffde8",2.1)+Ta(5,s=>ce(-10+s*5,1.9,1.1,"#578189")))+jt("M13 -8Q9 0 16 8L20 7Q13 2 15 -7",t?"#ffc76d":Te,i||t?Pe:"#294556",1.3)+jt("M11 1 -1 9 3 3Z",e,i||t?Pe:"#284763",1.5)+ce(23,-2,5.3,t?"#ffc15a":Te,Wt,1.4)+ce(23.5,-2,3.4,"#17202c")+ce(22,-3.2,1.3,"white")+St("M29 2 33 1",Wt,1.6)+St("M-5 "+(i?"-10Q6 -15 16 -13":"-8Q5 -12 14 -9"),Te,1.6))}var lb=["M24 30C3 22 1 40 12 37","M40 31C59 23 62 41 52 37","M26 33C-3 42 14 60 19 49","M39 33C65 46 49 55 46 48","M30 33C17 55 30 62 31 53","M34 33C35 53 48 60 51 56"].map((i,t)=>St(i,Wt,10)+St(i,t<2?"#b84056":"#e16464",6.4)+ze("translate(-.5 -1.3)",St(i,"#ffad81",2))).join("")+jt("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z","rose")+un("M18 25Q15 9 32 7Q19 16 22 26Z","#ffa473")+St("M21 16Q25 9 32 10","#ffdfb6",3)+[23,39].map(i=>ce(i,29,5.3,"brass","#662438",2)+Mr(i,29,3.6,1.9,Wt)+ce(i-1,28,1,Te)).join("")+[[28,14],[33,13],[19,21],[43,19],[16,42],[12,46],[41,46],[26,50],[53,44]].map(([i,t])=>ce(i,t,1.6,"#ffc399")).join(""),cb=ce(31,34,22,"pearl",Wt,3)+St("M12 36Q11 21 25 16","#fff6da",2.6)+un("M17 44Q30 58 48 42Q34 62 17 44","#ffc49b")+Mr(24,25,6,5,"white")+ce(18,34,2,Te)+wa(48,12,10)+wa(56,22,4),hb=ze("translate(32 32) rotate(42)",jt("M-3 36V-28L0 -38 3 -28 3 36Z","flax")+Ta(3,i=>ze("translate(0 "+(i*17-19)+") rotate("+(i%2?-9:6)+")",jt("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z","wine")+un("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z","roast")+St("M-10 -4 -5 -5 2 -4",Te,1.8)+St("M-7 5 -5 8M1 4 3 8M8 2 10 5","#72232a",2.3)+ce(-9,0,2,"#ffbea1",Pe,1)+ce(-3,0,1.7,"#ffc994",Pe,.9)+(i<2?un("M-6 9 -13 5 0 7 13 3 9 10Z","pine"):"")))),E1=[0,1,2,3].map(nb);function Sa(i,t=!1){let e=i==="dagger",n=i==="longSword",s=e?35:n?43:40,r=e?13:2;return ze("rotate(43 32 32)",jt("M28 "+s+"h8v"+(58-s)+"h-8Z","ash")+St("M29 "+(s+5)+"l6 -2 m-6 7 6 -2 m-6 7 6 -2","#ffcd7d",1.6)+ce(32,58,4.1,"brass",Wt,2)+jt("M26 "+s+" L"+(e?23:26)+" "+(r+12)+" 32 "+r+" "+(e?41:38)+" "+(r+12)+" 38 "+s+"Z",t?"iron":"ash")+un("M27 "+(s-1)+"L"+(e?25:27)+" "+(r+12)+" 32 "+(r+3)+" 31 "+(s-1)+"Z",t?Te:"#ffe4a5")+St("M34 "+(r+15)+"l1 "+(s-r-18),t?"#526880":"#71301a",1.35)+ze("translate(32 "+s+")",jt(n?"M-16 4l2-8 14 2 14-2 2 8L0 2Z":"M-12 2v-6l12 2 12-2v6Z","bronze")+ce(0,0,3.6,n?"wine":"jade",Wt,1.5)))}var C1=ce(32,32,26,"bronze",Wt,3)+ce(32,32,21,"ash",Pe,2)+St("M22 14v36 M32 11v42 M42 14v36",Pe,1.5)+St("M24 15v34 M44 16v32","#f6b96b",1.3)+Ta(8,i=>ze("rotate("+i*45+" 32 32)",ce(32,8,1.45,Te,Pe,.8)))+ce(32,32,11,"bronze",Wt,2)+ce(32,32,7,"brass",Pe,1.3)+wa(29,28,3),ub=jt("M32 56C22 48 4 34 5 21Q6 8 18 8Q27 8 32 17Q37 7 46 8Q60 10 59 23Q58 36 32 56Z","wine",Wt,3)+un("M10 23Q13 10 21 13L16 17L13 26Z","#ffcd9c")+wa(15,18,4);function w1(i){let t=i?"#f7ce8d":"#ffedc6";return jt("M32 20Q45 16 49 9C52 2 60 6 58 12Q62 17 55 19L38 26Z","flax",Wt,2.6)+St("M43 18L53 11",Te,2.8)+jt("M6 36Q6 21 24 16L40 15Q53 15 52 31Q50 47 36 55C24 62 5 54 6 43Z",i?"roast":"wine",Wt,3)+jt("M6 36C5 23 20 14 34 14C46 12 54 17 51 29Q46 45 33 50C19 54 7 48 6 36Z",t,Pe,1.8)+jt("M12 34Q12 24 28 20Q46 15 46 25Q44 37 33 43C23 48 11 43 12 34Z",i?"roast":"wine",Pe,1.6)+(i?St("M18 31L23 40M24 25L31 38M32 22L38 33","#68261b",3.5)+St("M15 46Q23 50 30 47",Te,1.7):St("M12 34Q17 30 23 34Q32 40 45 26M22 34L26 27","#ffb697",2.1)+St("M16 34Q16 40 25 41","#ff897a",1.9)+St("M21 22Q27 18 36 17",Te,2.5))+St("M17 51L18 53M23 53L24 55",Pe,1.4)}var fb={dagger:Sa("dagger"),shortSword:Sa("shortSword"),longSword:Sa("longSword"),shield:C1,pork:w1(!1),chop:w1(!0),tusk:jt("M13 6L34 13Q32 44 56 49Q36 61 19 43Q6 31 13 6Z","flax",Wt,3)+un("M16 16Q13 39 38 48Q22 38 23 18Z",Te)+un("M12 11L33 17L31 24L11 18Z","#c08c50")+St("M12 18L31 24M12 13L32 19",Pe,1.5)+jt("M12 8Q13 3 25 7Q37 11 34 15Q32 18 21 14Q11 11 12 8Z","#dda663",Wt,2.4)+ze("rotate(18 23 11)",Mr(23,10.7,5,1.45,Pe))+St("M26 28Q28 45 46 49","#b58053",1.45),coin:E1[2],torch:ib,line:sb,rod:rb,net:ob,bait:ab,thyme:S1,fish:Yl(!1,!1),mullet:Yl(!0,!1),octopus:lb,pearl:cb,grilled:Yl(!1,!0),roast:Yl(!0,!0)+ze("translate(25 30) scale(.51)",S1),skewer:hb},R1=Object.fromEntries(Object.entries(kl).map(([i,t])=>[i,'<linearGradient id="@'+i+'" x1=".18" y1="0" x2=".61" y2="1">'+t.map((e,n)=>'<stop offset="'+[0,.31,.72,1][n]+'" stop-color="'+e+'"/>').join("")+"</linearGradient>"]));R1.pearl='<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';var db=St("M19 24V13Q19 5 32 5T45 13V24",Wt,10)+St("M19 24V13Q19 5 32 5T45 13V24","#ce7e3f",5)+St("M22 8Q27 4 39 7",Te,2)+jt("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z","ash",Wt,3)+jt("M11 25H51L50 53Q36 58 13 54Z","bronze",Pe,2)+St("M16 41V51L44 50","#f9ae5a",2)+jt("M6 18Q25 11 55 17L52 35Q30 46 7 34Z","bronze",Wt,3)+St("M11 20Q25 16 49 19","#ffe299",2.4)+jt("M26 15H37L36 47 31 52 26 47Z","ash",Pe,2)+jt("M21 29H41V42H21Z","brass",Wt,2.6)+St("M27 35H35",Pe,4)+ce(13,29,2.2,Te)+ce(46,29,2.2,Te),pb=jt("M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z","bronze",Wt,3)+jt("M18 6Q32 20 46 6L44 18 32 26 20 18Z",Wt,Pe,2)+jt("M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z","brass")+un("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z","#924423")+St("M12 25 18 19 25 23M37 22 45 19 48 22",Te,2.7)+St("M16 37 32 42 48 37M16 45 32 50 48 45",Pe,5)+St("M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52","#ffcf72",2.8),mb=jt("M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z","ash",Wt,3)+jt("M7 46Q31 51 57 47L56 54 48 58 7 56Z","bronze")+St("M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",Pe,7)+St("M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48","#eca052",4)+ce(21,36,4,"brass",Pe,1.8)+St("M9 50Q31 55 54 51","#ffda89",2),gb=jt("M13 6H53Q60 7 59 20H9Q5 8 13 6Z","ash",Wt,3)+jt("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z","flax",Wt,3)+jt("M6 44H37Q35 53 42 57H10Q3 57 6 44Z","bronze",Wt,2.6)+St("M21 16H40M22 23H41M23 30H33","#9b4d2b",3)+jt("M40 40 35 61 45 57 53 61 52 42Z","wine")+ce(46,41,11,"wine",Wt,2.3)+ce(46,41,7,"#98282b","#ff9b46",2.4)+wa(46,41,5),xb=jt("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z","flax",Wt,3)+un("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z","jade")+St("M23 7 24 52M40 13 42 57","#66492d",2.6)+St("M8 35 16 26 27 29 38 36 48 30","#fff9ce",2.2)+St("M14 21 22 24 33 18 46 33","#833d27",2.5)+St("M39 28 53 42M39 42 53 28","#8a2422",7)+St("M39 27 53 41M39 41 53 27","#f56037",3),yb=["wine","jade","brass"].map((i,t)=>ze("translate("+(6+t*18)+" 0)",jt("M0 54V"+(33-t*13)+"h14V54Z",i,Wt,2.8)+St("M3 50V"+(36-t*13)+"h8",Te,1.9))).join("")+jt("M4 53H60L56 59H6Z","bronze",Wt,2),_b=ce(32,32,27,"brass",Wt,3)+ce(32,32,22,"jade",Pe,2.5)+St("M23 24C23 11 42 11 42 23C42 31 31 30 31 37",Wt,10)+St("M23 23C23 10 42 10 42 22C42 30 31 29 31 36",Te,6)+ce(31,46,4.6,Te,Wt,1.9),vb=ze("translate(-1 9) scale(1 .83)",Yl(!1,!1))+St("M6 50Q11 45 18 50T30 50T42 50T55 50",Wt,7)+St("M6 49Q11 44 18 49T30 49T42 49T55 49","#70ded7",4),bb=ze("translate(5 1) scale(1.12 1.11)",A1)+St("M10 46 54 56M54 46 10 56",Wt,10)+St("M10 46 54 56M54 46 10 56","#c17939",5)+ce(10,55,4,"brass",Pe,1.6)+ce(54,55,4,"brass",Pe,1.6),Mb={...fb,Attack:Sa("shortSword",!0),Strength:jt("M6 34L14 23L24 28L28 36Q35 26 46 33L41 21L31 21L30 11L43 6L51 10L59 39Q52 56 29 56L9 48Z","bronze",Wt,3)+St("M27 36Q30 46 43 40M42 21L49 18M34 11L37 16",Pe,2)+un("M29 37Q39 29 44 36L37 35Z",Te),Defense:C1,Vitality:ub,combat:ze("translate(64 0) scale(-1 1)",Sa("shortSword",!0))+Sa("longSword",!0),hunt:jt("M5 33L13 32L22 22L18 11L32 17L42 15L55 23L59 39L43 48L19 46L7 41Z","ash",Wt,3)+jt("M4 32L16 30L18 41L6 43Z","rose")+ce(24,28,3,Te,Wt,1.6)+jt("M20 40L14 36L13 28Q8 42 20 46Z","flax",Wt,1.6)+St("M35 20L46 27M39 18L50 25",Pe,2),bag:db,gear:pb,sandals:mb,journalOpen:gb,places:xb,skills:yb,info:_b,Fishing:vb,Cooking:bb},Sb=0;function R0(i,t){let e=i==="coin"&&t!=null?E1[p0(t)]:Mb[i];if(typeof e!="string")throw Error("Missing icon "+i);let n=new Set(Array.from(e.matchAll(/#@(\w+)/g),r=>r[1]));return('<svg aria-hidden="true" viewBox="0 0 64 64"><defs>'+Array.from(n,r=>R1[r]).join("")+'</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">'+e+"</g></svg>").replaceAll("@","obol"+ ++Sb+"-")}var ii=i=>document.getElementById(i);function Ze(i,t,e,n){let s=document.createElement(t);return s.className=e,n&&(s.textContent=n),i.append(s),s}function I0(i,t,e,n=""){let s=Ze(i,"button",n,t);return s.onclick=e,s}function Ci(i,t,e){let n=Ze(i,"span","mini");n.innerHTML=R0(t,e)}function I1({fight:i,account:t,world:e,player:n,travel:s,choose:r,say:o,away:a,clear:c,journal:l,menu:h,tip:u}){let d=t.life,f=ii("ledger"),m=ii("pages"),g=ii("exchange"),x=ii("stock"),p=ii("receipt"),_=m1(d),v=null,y=null,b=null,M=Array.from(ii("tabs").children),T={info:ii("help"),journalOpen:ii("journal"),gear:ii("equipment")},A=window.matchMedia("(max-width: 720px), (max-height: 500px)"),S=[];for(let tt of d.ground){let et=e.nav.nearest(tt.point)??[0,.29];tt.point=S.some(({point:[It,Dt]})=>Math.hypot(It-et[0],Dt-et[1])<.14)?zl(e.nav,et,S):et,S.push(tt)}e.sites.sync(d);function w(){return y?(c(),g.hidden=!0,y=null,v==="bag"&&pt(),u(null),!0):!1}function E(tt){c(),A.matches&&tt!=="bag"&&w(),v=tt,b=null,f.hidden=!v,f.dataset.tab=tt||"";for(let et of M)et.setAttribute("aria-expanded",et.id===v);for(let[et,It]of Object.entries(T))It.hidden=et!==v;m.hidden=!!T[v],f.scrollTop=0,pt()}function R(){return v?b!==null?(b=null,pt(),!0):(E(null),!0):!1}for(let tt of M)tt.innerHTML=R0(tt.id),tt.title=tt.getAttribute("aria-label"),tt.setAttribute("aria-controls","ledger"),tt.onclick=()=>E(v===tt.id?null:tt.id);function k(tt){y=tt,E("bag"),g.hidden=!1,p.textContent="",x.scrollTop=0,dt()}ii("putAway").onclick=w;function N(tt){if(tt.type==="eat"&&!i.canEat){o("Finish chewing first.");return}let et=xr(d,tt);if(tt.type==="eat"&&!et.error&&i.eat(),!et.error){let Dt=_.invalid();Dt&&(O(),o(Dt)),t.save(),e.sites.sync(d)}let It=!!tt.shop;return et.error&&It?p.textContent=et.error:(p.textContent="",(et.error||et.text)&&o(et.error||et.text,null,It?"Trade":"Game")),ae(),et}function O(){return _.job?(_.cancel(),v==="skills"&&pt(),!0):!1}function U(tt,et,It=!1){let{error:Dt}=_.start({spot:tt,dish:et,once:It},s.snapshot.at/Fs);if(Dt){et?p.textContent=Dt:o(Dt);return}w(),v==="skills"&&pt()}function Q({id:tt,verb:et}){et==="fish"&&U(tt),et==="trade"&&k(tt),et==="cook"&&k("hearth"),et==="pickup"&&N({type:"pickup",index:e.targets.get(tt).index})}function B(tt){if(tt.error)o(tt.error);else{t.save();let et=tt.caught||tt.cooked,It=tt.quantity??1,Dt=Fe[et],P=Dt.name.toLowerCase(),C=tt.caught?"catch":"cook",q=rt=>{let mt=/^[aeiou]/.test(P)?"an":"a",lt=rt===1?mt+" "+P:rt+" "+(Dt.plural||P+"s");return"You "+C+" "+lt+"."};o(q(It),null,"Game",{key:et,quantity:It,summary:q}),tt.pearl&&o("You find a rose pearl."),tt.up&&o(tt.skill+" is now level "+tt.level+"."),tt.reason&&o(tt.reason)}pt()}function K(tt){for(let et of _.advance(s.snapshot.at/Fs))B(et);e.sites.update(tt,d,n(),_.job,_.progress(s.view.at/Fs))}function nt(tt,et){if(a()){o("Return to the dock first.");return}r({id:tt,verb:et}),A.matches&&E(null)}function ct(tt,et,It,Dt,P,C=!1){M1(tt,{title:et,hint:It,actions:Dt,primary:P,confirmTouch:C,menu:h,tip:u})}function bt(tt,et){A.matches&&E(null),o(tt,et)}function Pt(tt){let et=Fe[tt];return{label:"Examine",run:()=>{let It=et.about+(et.food?" Heals "+et.food+". +25% Fishing XP for "+et.food+" catches.":"");y?p.textContent=It:bt(It,et.name)}}}function Y(tt){return Object.entries(sn).filter(([,et])=>!tt||et.gear.includes(tt)).map(([et,It])=>({label:"Fish",name:It.name,run:()=>nt(et,"fish")}))}function j(){let tt=Ze(m,"div","pack");function et(It,Dt){b=null,N({type:"move",index:It,to:Dt})}d.bag.forEach((It,Dt)=>{let P=Ze(tt,"button","slot");if(P.setAttribute("aria-pressed",b===Dt),P.ondragover=vt=>vt.preventDefault(),P.ondrop=vt=>{vt.preventDefault();let Kt=vt.dataTransfer.getData("application/x-obol");Kt!==""&&d.bag[+Kt]&&et(+Kt,Dt)},It&&(Ci(P,It.id,It.qty),It.qty>1&&Ze(P,"b","",It.qty)),b!==null){P.onclick=()=>et(b,Dt),P.setAttribute("aria-label","Move to slot "+(Dt+1));return}if(!It){P.setAttribute("aria-label","Empty slot "+(Dt+1));return}let{id:C,qty:q}=It,rt=Fe[C];P.draggable=!0,P.ondragstart=vt=>{u(null),vt.dataTransfer.setData("application/x-obol",String(Dt))};let mt=vt=>()=>{d.bag[Dt]?.id===C&&N({type:vt,index:Dt,point:vt==="drop"?zl(e.nav,s.view.point,d.ground):void 0})},lt=pa[y],Ht=lt?.buys[C]!=null,Ct=!a()&&rt.food,Xt=!a()&&Object.values(mr).some(vt=>Object.hasOwn(vt.cost,C))&&C!=="thyme",qt=()=>{let vt=[];return lt?[...Ht?it(C,!0):[],Pt(C)]:(rt.slot&&vt.push({label:"Equip",run:mt("equip")}),a()||(Ct&&vt.push({label:"Eat",run:mt("eat")}),vt.push(...Y(C)),Xt&&vt.push({label:"Go to grill",run:()=>nt("hearth","cook")})),vt.push({label:"Move",run:()=>{b=Dt,pt()}}),a()||vt.push({label:"Drop",run:mt("drop")}),vt.push(Pt(C)),vt)},Mt=rt.name+(q>1?" \xD7 "+q:"");if(lt){let vt=Mt+" \xB7 "+(Ht?it(C,!0)[0].name:"Not traded here");ct(P,Mt,vt,qt,()=>{let Kt=P.getBoundingClientRect();u(vt,Kt.left,Kt.top)})}else{let vt=rt.slot||Ct||Xt?qt()[0]:null;ct(P,Mt,vt?vt.label+" \xB7 "+Mt:Mt,qt,vt?.run)}})}function F(){let tt=ii("worn");tt.replaceChildren();let et=t.look||br;for(let[Dt,P]of[["outfit","gear"],["shoes","sandals"]]){let C=Ze(tt,"div","trip");Ci(C,P),Ze(C,"span","label",pi[Dt][et[Dt]??br[Dt]])}let It=Ze(tt,"div","tools");for(let Dt of Object.values(d.equipment)){if(!Dt)continue;let{id:P}=Dt,C=Fe[P].name,q=Ze(It,"button","slot");Ci(q,P);let rt=()=>N({type:"unequip",id:P});ct(q,C,"Remove \xB7 "+C,()=>[{label:"Remove",run:rt},Pt(P)],rt)}for(let Dt of["line","rod","net"]){if(!ui(d,Dt))continue;let P=Ze(It,"button","slot");Ci(P,Dt);let C=Fe[Dt].name;ct(P,C,C,()=>[...a()?[]:Y(Dt),Pt(Dt)])}}function G(){a()||(r({verb:"walk",point:Mm}),A.matches&&E(null))}function ft(){let tt=I0(m,"",G,"trip trail");tt.disabled=a(),Ci(tt,"hunt"),Ze(tt,"span","label","Boar pasture")}function _t(){let tt=ei(d),et=u0(d),It=Ze(m,"div","armName");Ci(It,d.equipment.weapon?.id??"Strength"),Ze(It,"h2","",tt.name);let Dt=(et.ticks*.6).toFixed(1)+"s \xB7 Max hit "+et.max+" \xB7 Guard "+et.guard;ct(It,tt.name,Dt,()=>[{label:"Check stats",run:()=>bt(Dt,tt.name)}]);let P=Ze(m,"div","pulse");Ci(P,"Vitality"),Ze(P,"span","",d.hp+" / "+Wn(d)).style.setProperty("--health",d.hp*100/Wn(d)+"%");let q=Ze(m,"div","stances");for(let[rt,mt]of Object.entries(pr)){let lt=rt===d.style,Ht=I0(q,"",()=>N({type:"stance",id:rt}),"stance");Ht.setAttribute("aria-pressed",lt),Ci(Ht,rt),Ze(Ht,"span","",mt.name);let Ct="Trains "+rt+" and Vitality \xB7 +"+mt.bonus+" "+rt;ct(Ht,mt.name,mt.name+" \xB7 "+Ct,()=>[{label:"Select",name:mt.name,run:()=>N({type:"stance",id:rt})},{label:"Check style",run:()=>bt(Ct,mt.name)}],()=>N({type:"stance",id:rt}))}d.issued?ft():I0(m,"Claim practice set",()=>N({type:"kit"}),"goldButton")}function ht(){let tt=Ze(m,"div","levels");for(let et of h0){let It=d.xp[et],Dt=gr(It),P=Ze(tt,"button","level");Ci(P,et),Ze(P,"span","",String(Dt));let C=et+" \xB7 "+Dt,q=C+" \xB7 "+It+" / "+gm(Dt+1)+" XP";ct(P,C,q,()=>{let rt=[];return a()||(_.job&&(_.job.spot?"Fishing":"Cooking")===et&&rt.push({label:Et(),run:O}),et==="Fishing"&&rt.push(...Y()),et==="Cooking"&&rt.push({label:"Go to grill",run:()=>nt("hearth","cook")})),rt.push({label:"Check XP",run:()=>bt(q+(et==="Fishing"&&d.fed?" \xB7 +25% for "+d.fed+" catches":""))}),rt})}}function Nt(){function tt(et,It,Dt,P){let C=I0(m,"",()=>nt(et,It),"trip");C.disabled=a(),C.dataset.place=et,Ci(C,P),Ze(C,"span","label",Dt)}ft(),d.shrine&&tt("arch","inspect","Bell arch","places"),tt("hearth","cook","Quayside grill","grilled");for(let[et,It]of Object.entries(sn))tt(et,"fish",It.name,It.catch);for(let[et,It]of Object.entries(pa))tt(et,"trade",It.name,{fish:"rod",fruit:"thyme",counter:"skewer"}[et]);d.ground.forEach((et,It)=>tt("drop"+It,"pickup",Fe[et.id].name+" \xD7 "+et.qty,et.id))}function it(tt,et){let It=y,Dt=yf(d,It,tt,et),P=et?ui(d,tt):Fe[tt].stack?5:1;return(P>1?[1,P]:[1]).map(C=>{let q=C*Dt;return{label:(et?"Sell ":"Buy ")+(et&&C>1?"all":C),name:q?q+" obol"+(q===1?"":"s"):"Free",run:()=>{It===y&&N({type:et?"sell":"buy",shop:It,id:tt,qty:C})}}})}function L(){let tt=pa[y],et=Ze(x,"div","wares");for(let It of Object.keys(tt.stock)){let Dt=Ze(et,"button","slot");Ci(Dt,It);let P=Fe[It].name,C=it(It,!1)[0],q="Buy "+P+" \xB7 "+C.name;ct(Dt,P,q,()=>[...it(It,!1),Pt(It)],C.run,!0)}}function yt(){let tt=Ze(x,"div","wares");for(let[et,It]of Object.entries(mr)){let Dt=Fe[et].name,P=ro(d,null,et),C=Ze(tt,"button","slot");P&&C.classList.add("unavailable"),Ci(C,et);let q=()=>U(null,et,!0),rt="Cook "+Dt+(P?" \xB7 "+P:"");ct(C,Dt,rt,()=>[{label:"Cook one",run:q},{label:"Cook all",run:()=>U(null,et)},{label:"Recipe",run:()=>{p.textContent="Level "+It.level+" \xB7 "+Object.keys(It.cost).map(mt=>Fe[mt].name).join(" + ")}},Pt(et)],q,!0)}}function dt(){if(!y)return;let tt=x.scrollTop;x.replaceChildren(),ii("ledgerTitle").textContent=y==="hearth"?"Quayside grill":pa[y].name,ii("pocket").hidden=y==="hearth",ii("pocket").innerHTML=R0("coin",ui(d,"coin"))+ui(d,"coin"),y==="hearth"?yt():L(),x.scrollTop=tt}function pt(){if(!v)return;u(null);let tt=f.scrollTop;b!==null&&!d.bag[b]&&(b=null),m.replaceChildren(),v==="bag"&&j(),v==="gear"&&F(),v==="combat"&&_t(),v==="skills"&&ht(),v==="places"&&Nt(),v==="journalOpen"&&l(a()),f.scrollTop=tt}function Et(){return _.job?_.job.spot?"Stop fishing":"Stop cooking":null}function ae(){pt(),dt()}return E(A.matches?null:"bag"),{update:K,stop:O,arrive:Q,close:w,collapse:R,refresh:ae,combatRefresh(tt){if((v==="skills"||tt&&v==="places")&&pt(),v==="combat"){let et=m.querySelector(".pulse>span:last-child");et.textContent=d.hp+" / "+Wn(d),et.style.setProperty("--health",d.hp*100/Wn(d)+"%")}},get fishing(){return!!_.job?.spot},get working(){return Et()}}}var Fn="#68412b",zs="#e4ac51",Sr="#ffe3b7",P0="#275f62",wb="#ad4932";var rn=De(422),mi=i=>i[Math.floor(rn()*i.length)];function D0(i){let t=new Map;return{leaf(e,n,s,r,o,a,c,l){t.has(l)||t.set(l,[]);let h=[e,n,s],u=[e+o*X(r),n+c,s+o*D(r)],d=[e+.45*o*X(r),n+c*.48+a*.48,s+.45*o*D(r)];for(let f of[-1,1]){let m=[d[0]-f*a*D(r),d[1]-a*.65,d[2]+f*a*X(r)];t.get(l).push(h,d,m,d,u,m)}},finish(){for(let[e,n]of t)Jt(i,e,n)}}}function L0(i,t,e,n,s=1){let r=D0(i);for(let o=0;o<15;o++){let a=o*2.4,c=(.16+rn()*.46)*s,l=(.17+rn()*.44)*s,h=t+l*D(a),u=n+l*X(a);ut(i,"#585c20",[t,e-.1*s,n],[h,e+c,u],s*.021,s*.009,4);for(let d=0;d<9;d++){let f=.32+rn()*.7;r.leaf(t+f*(h-t),e+f*c,n+f*(u-n),a+d*2.4,.24*s,.072*s,s*(rn()-.34)*.29,mi(["#788035","#99a349","#405a29"]))}for(let d=0;d<4;d++){let f=d*1.57+a,m=mi(["#b62c54","#e34667","#ef6984","#c93979"]);for(let g=0;g<3;g++)r.leaf(h+D(f)*s*.1,e+c,u+X(f)*s*.1,g*2.094+f,.117*s,.062*s,.1*s,m)}}r.finish()}function k0(i,t,e,n,s=.65){let r=z(i,t,0,e);r.scale.setScalar(n);let o=D0(r),a="#715038";Ke(r,a,[[0,.36,.31],[.3,.22,.21,.055],[1.07,.168,.19,.24,.09],[1.7,.19,.15,-.03,.04],[2.48,.1,.09,.12,.1]],8);for(let c=0;c<7;c++){let l=c*2.4,h=D(l),u=X(l),d=1+rn()*.49;Ee(r,c%2?a:"#886043",[[s*h,.01,s*u],[.19*h,.24,.18*u],[.24+.129*h,1.1,.075+.14*u],[.11*h,1.57,.09*u]],.09,.046,5);let f=[d*h,2.3+rn()*.71,d*u];Ee(r,a,[[0,1.58,.04],[h*.52,1.87,u*.54],[h*1.03,2.02+rn()*.14,u*.96],f],.145,.055,6);for(let m=0;m<4;m++){let g=l+1.75*m,x=m?.48:0,p=f[0]+x*D(g),_=f[2]+x*X(g),v=f[1]+rn()*.45;$(r,mi(["#576636","#66743b","#788443"]),p,v,_,.64,.43,.58).rotation.set(g,.4*m,l*.17),$(r,mi(["#8b984d","#98a454","#b0af65"]),p-.1,v+.275,_,.59,.347,.56).rotation.y=g;for(let b=0;b<35;b++){let M=b*2.4+g,T=rn()*1.9-1,A=Math.sqrt(1-T*T),S=p+.42*A*X(M),w=v+.11+T*.4,E=_+.42*A*D(M);o.leaf(S,w,E,M,.21+rn()*.22,.076,(T-.16)*.32,T>0?mi(["#a2ad64","#b7bb71","#859452"]):mi(["#68773c","#819047","#485d37"]))}}}for(let c=0;c<4;c++){let l=.61*X(c*1.57),h=3.22+rn()*.33,u=.61*D(c*1.57);$(r,"#91a053",l,h,u,.8,.56,.71);for(let d=0;d<62;d++){let f=d*2.4,m=Math.sqrt(rn());o.leaf(l+.63*m*X(f),h+.44*Math.sqrt(1-m*m),u+.55*m*D(f),f,.27,.091,.18-.21*m,mi(["#869447","#aec16b","#abb763"]))}}o.finish()}function U0(i,t){Ke(i,"#5a3928",[[-.18,.17],[.04,.15],[.32,.106],[1.33,.068]],9);let e=D0(i);for(let r=0;r<6;r++){let o=r*Lt/6;ut(i,r%2?"#644129":Fn,[.21*X(o),.01,.21*D(o)],[.064*X(o),.47,.064*D(o)],.048,.027)}let n=r=>.48*Math.sqrt(Math.min(1,r*6+.04))*(1-.971*r*r),s=r=>.52+(t-.52)*r;Ke(i,"#324d32",Array.from({length:13},(r,o)=>[s(o/12),.85*n(o/12)]),9);for(let r=0;r<23;r++){let o=r*2.4,a=.48+.083*X(5*o),c=X(o),l=D(o),h=["#4e6635","#566e38","#395632"][r%3],u=z(i,0,a,0,gt/2-o);Ke(u,h,[[0,.036,.046,0,.078],[.205,.093,.106,0,.229],[.432,.105,.1,0,.342],[.66+.09*c,.009,.012,0,.47]],5),e.leaf(.19*c,a+.142,.19*l,o,.32,.116,.51+.08*l,h)}for(let r=0;r<10;r++)for(let o=0;o<18;o++){let a=o*2.4+r,c=(r+.38+.32*X(a*4))/10,l=n(c),h=X(a),u=D(a),d=s(c),f=mi(r<3?["#425d32","#4d683a","#354e31"]:["#698348","#536e3a","#405b32"]),m=(t-.52)*Math.min(.154+.03*D(a*3),(1-c)*(.64+.23*D(a*5)));if(o%3===0){let g=l*.78,x=.39*l,p=z(i,g*h,d,g*u,gt/2-a);Ke(p,f,[[0,.042],[m*.38,x,x,0,0,l*.11],[m,.02,.025,0,0,l*.11]],5)}e.leaf(l*.78*h,d,l*.78*u,a,l*(.32+.16*D(a*8)),.29*l,m*.79,f)}e.finish()}function P1(i,t,e,n,s,r){let o=mi([P0,"#406866","#82412c","#4b6c75"]);for(let c=0;c<4;c++){let l=c%2?n:t,h=z(i,0,0,0,c*gt/2),u=z(h,0,0,(c%2?t:n)/2),d=Math.max(1,Math.floor(l/2.8));for(let f=0;f<d;f++){let m=c?(f+.5)*l/d-l/2:t*.225;if(!c&&(f||s%4===0||t<4.7))continue;let g=z(u,m,e>4.8?3.55:2.32,.015);(s+f*2+c)%3!==1&&r.windowAt(g),V(g,"#392923",0,0,0,1.03,1.22,.07);for(let x of[-1,1]){V(g,Sr,x*.555,0,.024,.098,1.3,.159),V(g,Fn,x*.22,0,.049,.051,1.21,.05);let p=z(g,x*.59,0,.123,x*(-.19-rn()*.49));for(let _=0;_<4;_++)V(p,o,x*(.063+_*.115),0,0,.108,1.15,.07);for(let _ of[-1,1])V(p,Fn,x*.244,.388*_,.04,.475,.065,.056)}V(g,"#c9a57c",0,.635,.08,1.32,.11,.27),V(g,Sr,0,-.63,.091,1.36,.131,.36),(s+f+c)%3===0&&(V(g,wb,0,-.444,.195,.93,.278,.25),L0(g,0,-.315,.202,.52))}if(c%2===0){for(let f=-t/2+.2;f<t/2;f+=.58)V(u,Fn,f,e-.195,.145,.128,.175,.41);V(u,Fn,0,e-.088,.095,t+.23,.113,.258)}for(let f=0;f<l*1.9;f++){let m=(rn()-.5)*(l-.5),g=.38+rn()*.53;V(u,mi(["#a75037","#bb6744","#be7551"]),m,g,.025,.09+rn()*.27,.043+rn()*.117,.005+f*42e-5)}}let a=z(i,-Math.min(.195*t,t/2-1.36),0,n/2);for(let c of[-1,1]){for(let l of[.83,2.46]){V(a,"#493932",.602*c,l,.171,.544,.069,.03);for(let h of[.43,.79])$(a,zs,h*c,l,.193,.034)}st(a,"#4e3120",c*.196,1.552,.162,.128,.028,.128,12).rotation.x=gt/2;for(let l=0;l<9;l++){let h=u=>[c*.196+.082*D(u*Lt/9),1.47+.101*X(u*Lt/9),.241];ut(a,zs,h(l),h(l+1),.016,.016,4)}}if(V(a,o,0,3.08,.36,2.12,.113,.042),V(a,zs,0,3.08,.397,.173,.173,.04).rotation.z=gt/4,s%3===1){let c=z(i,t*.41,0,n*.5+.27);Ee(c,Fn,[[0,0,0],[-.17,1.6,0],[0,2.8,0],[-.48,e-.36,0],[-2.35,e-.42,0]],.056,.018,5);for(let l=0;l<7;l++)L0(c,-.41*l,e-.75-.42*D(l*.8),0,.61)}}function L1(i,t){let e=z(i);for(let n=-5;n<=5;n++){let s=n*.311,r=n%2?t:"#ffe3b8",o=[],a=(l,h)=>[s+l*.1555,2.74-Math.abs(h)*.082-.084*D(Math.abs(h)*gt/5),h*.2],c=(l,h,u,d)=>o.push(l,h,u,l,u,d);for(let l=-5;l<5;l++)c(a(-1,l),a(1,l),a(1,l+1),a(-1,l+1));for(let l=0;l<6;l++){let h=d=>[s+.1555*(d/3-1),2.123-.109*D(d*gt/6),1.016],u=d=>[s+.1555*(d/3-1),2.33,1];c(u(l),u(l+1),h(l+1),h(l)),ut(e,"#efb767",h(l),h(l+1),.009,.009,4)}Jt(e,r,o)}rs(e,2.33,1.25),ut(i,Fn,[-1.68,2.672,0],[1.68,2.672,0],.046);for(let n of[-1,1]){let s=n*1.43;V(i,Fn,s,2.218,0,.089,.088,1.92),st(i,Fn,s,2.45,0,.044,.444),V(i,Fn,0,2.216,.658*n,3.14,.094,.09),ut(i,Fn,[-1.688,2.279,n*.94],[1.688,2.279,n*.94],.04);for(let r of[-1,1]){let o=r*.658;st(i,Fn,s,1.1,o,.053,2.2),ut(i,Fn,[s,1.845,o],[n*1.058,2.198,o],.038),Ee(i,Fn,[[s,2.652,0],[s,2.356,r*.6],[s,2.278,r*.936]],.035);for(let a=0;a<3;a++)st(i,"#d6a367",s,2.085+a*.032,o,.062,.028,.062,9);$(i,zs,s,2.218,o+r*.046,.027)}}}function wr(i,t,e,n=1){let s=z(i,t,0,e);s.scale.setScalar(n);let r=(a,c,l)=>[c*D(a),l,c*X(a)];for(let a=0;a<14;a++){let c=a*Lt/14,l=c+.438,h=(u,d,f,m)=>[r(c,u,d),r(l,u,d),r(l,f,m),r(l,f,m),r(c,f,m),r(c,u,d)];Jt(s,mi(["#97572c","#b37239","#c8884e"]),[...h(.365,0,.43,.52),...h(.43,.52,.365,1.04)])}st(s,Fn,0,.52,0,.354,1.024,.354,14),st(s,"#562f1e",0,1.026,0,.348,.02,.348,14);let o=a=>Math.sqrt(Math.max(0,.335**2-a*a));for(let a=-3;a<=3;a++){let c=[];for(let l=0;l<5;l++){let h=a*.095-.045+l*.018,u=h+.018,d=[-o(h),1.043,h],f=[o(h),1.043,h],m=[-o(u),1.043,u],g=[o(u),1.043,u];c.push(d,m,f,m,g,f)}Jt(s,["#be8046","#b57b44","#ac6b37"][(a+3)%3],c)}st(s,"#764329",.06,1.05,0,.046,.018,.044,10),st(s,"#c28b51",.06,1.061,0,.034,.008,.034,9);for(let a=0;a<7;a++){let c=z(s,0,0,0,(a+.25)*Lt/7);for(let l of[.31,.77])V(c,"#a07c55",0,l,.414,.037,.034,.018)}for(let a of[.093,.31,.77,.967])st(s,"#484345",0,a,0,.384+.124*Math.min(a,1.04-a),.065,void 0,14);for(let a=0;a<14;a++){let c=a*Lt/14,l=c+.438,h=r(c,.365,1.04),u=r(l,.365,1.04),d=r(c,.337,1.047),f=r(l,.337,1.047);Jt(s,"#d89855",[h,u,d,d,u,f])}}function Vs(i,t,e,n,s){let r=z(i,t,e,n,(t+e+n)*3.7);k1(r,c=>{let l=c*Lt,h=s*(.458+.206*c+.038*D(2*l)+.026*X(3*l)+2.43*Math.max(0,c-2.88)**2);return[D(l)*h*1.036,.002*D(l*3),X(l)*h*.94]},3.19,148,.092*s)}function D1(i){k1(i,e=>[D(e*Lt)*.17,.043*e,X(e*Lt)*.17],3.68,111,.021),Ee(i,"#b8834b",[[0,0,.17],[.039,.02,.185],[.083,.13,.16],[.089,.17,.135]],.018)}function k1(i,t,e,n,s){let r=[[],[],[]],o;for(let a=0;a<=n;a++){let c=e*a/n,[l,h,u]=t(c),d=t(c-.001),f=t(c+.001),m=Math.atan2(d[2]-f[2],f[0]-d[0]),g=Array.from({length:9},(x,p)=>{let _=p*Lt/9+a*.34,v=s*(p%3===0?.78:1.05);return[l+v*X(_)*D(m),h+v*D(_),u+v*X(_)*X(m)]});for(let x=0;x<9;x++){let p=(x+1)%9;o&&r[x%3].push(o[x],g[x],g[p],o[x],g[p],o[p]),(a===0||a===n)&&r[0].push([l,h,u],g[x],g[p])}o=g}r.forEach((a,c)=>Jt(i,["#b57f45","#e4b879","#cf9859"][c],a))}function Tr(i,t,e,n=3.31){let s=z(i,t,0,e);for(let[r,o,a,c]of[[.12,.419,.24,"#d6ad7c"],[.29,.363,.104,Sr],[.393,.315,.12,P0],[n-.31,.299,.144,P0],[n-.18,.371,.096,Sr],[n-.067,.424,.127,"#d2a46c"]])V(s,c,0,r,0,o*2,a,o*2);st(s,"#d7bc93",0,n/2,0,.273,n-.544,.231,14);for(let r=0;r<12;r++){let o=r*Lt/12;ut(s,Sr,[.264*D(o),.45,.264*X(o)],[.233*D(o),n-.39,.233*X(o)],.037,.031,5)}for(let r of[.49,n-.456])st(s,zs,0,r,0,.313,.043)}function U1(i,t){let e=z(i,0,0,0,-t*.36);st(e,"#ad8d65",0,.15,0,.265,.3,.205,8),st(e,Fn,0,1.745,0,.052,3.46,.044,8),$(e,zs,0,3.527,0,.093,.158,.093),ut(e,zs,[-.077*t,3.29,0],[1.08*t,3.29,0],.039);let n=z(e),s=(r,o)=>[t*(.119+.111*r),3.29-o,(.014+.029*Math.min(o*3,1))*X(r*gt/2)+.045*o];for(let r=0;r<8;r++){let o=h=>1.61-Math.abs(4-h)*.082,a=h=>[0,.065,.096,.245,.395,.52,.64,.76,.88,1,1.17,o(h)-.092,o(h)-.058,o(h)],c=a(r),l=a(r+1);for(let h=1;h<c.length;h++){let u=s(r,c[h-1]),d=s(r+1,l[h-1]),f=s(r,c[h]),m=s(r+1,l[h]),g=r%2?"#235985":"#21547f",x=(v,y)=>Math.abs(v-4)+Math.abs(y-7)<=2||Math.abs(v-4)>2.7&&Math.abs(y-7)<.7,p=(v,y)=>h===2||h===12||x(v,y)?"#efbe61":g,_=r<4==h<=7;Jt(n,p(r+.33,h-(_?.67:.33)),_?[u,d,f]:[u,m,f]),Jt(n,p(r+.67,h-(_?.33:.67)),_?[f,d,m]:[u,d,m])}ut(n,zs,s(r,o(r)),s(r+1,o(r+1)),.013,.013,5),r%2===0&&ut(e,"#154269",s(r,0),s(r+1,0),.048,.048,8)}rs(n,3.29,.82)}function N1(i,t,e){let n=D0(i);for(let s=0;s<110;s++){let r=rn()*Lt,o=Math.sqrt(rn()),a=t*o*D(r),c=e*o*X(r);if(s%3===0)$(i,mi(["#b29b77","#ccb994","#bda983"]),a,.032,c,.096,.082,.15);else for(let l=0;l<8;l++)n.leaf(a,0,c,l*2.4,.087+rn()*.18,.046,.128+rn()*.25,mi(["#9da043","#997f2c","#c6b448","#758031"]))}n.finish()}function F1(i){for(let t of[-3.33,-1.995,-.663,.663,1.995,3.33])Tr(i,t,0,4.07);V(i,P0,0,4.19,0,7.97,.239,.88);for(let t=-11;t<=11;t++)V(i,Sr,.34*t,4.19,.464,.089,.248,.12);V(i,Sr,0,4.426,0,8.24,.23,.99);for(let t of[-1,1]){Jt(i,"#b6593c",[[-4,4.53,.39*t],[4,4.53,.39*t],[0,5.76,.39*t]]);for(let e of[-1,1])ut(i,Sr,[0,5.78,t*.425],[4.14*e,4.487,t*.425],.138,.133,8)}for(let t=-2;t<=2;t++)$(i,zs,t*.85,4.882,.404,.214,t===0?.286:.163,.065,!0)}var Aa=class i extends me{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new dn;let n=this,s=e.color!==void 0?new Vt(e.color):new Vt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new Qn,u=new H,d=new H,f=new H,m=new ge,g=new H(0,0,-1),x=new _e,p=new H,_=new H,v=new _e,y=new ge,b=this.camera,M=new Si(r,o,{samples:l,type:dr}),T=new _n({name:c.name!==void 0?c.name:"unspecified",uniforms:i0.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(A,S,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(w.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),_.subVectors(d,g),_.reflect(u).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(u),b.lookAt(_),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=b.projectionMatrix;v.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],v.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],v.z=-1,v.w=(1+R.elements[10])/R.elements[14],x.multiplyScalar(2/x.dot(v)),R.elements[2]=x.x,R.elements[6]=x.y,R.elements[10]=x.z+1-a,R.elements[14]=x.w,n.visible=!1;let k=A.getRenderTarget(),N=A.xr.enabled,O=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(M),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(S,b),A.xr.enabled=N,A.shadowMap.autoUpdate=O,A.setRenderTarget(k);let U=w.viewport;U!==void 0&&A.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};Aa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var po=-.68;function Ql(i,t,e){return po+.056*D(1.45*i+.66*t-e*1.6)+.034*D(2.5*t-.75*i-e*1.95)+.016*X(4.1*i+2.9*t+e*2.3)}var Vf=13.5,Hf=-4.35,B1={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},reflection:{value:1},night:{value:0},stream:{value:0},wake:{value:new _e}},vertexShader:`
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
    float i=floor((p.y+${-Hf})/${Vf}+.5);
    vec2 rock=vec2(75.+1.34*sin(i*4.+.3),i*${Vf}-${-Hf});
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
 }`};function Tb(){let i=new ln(2,2,168,168),t=i.attributes.position,e=n=>24*n+52*n**7;for(let n=0;n<t.count;n++)t.setXY(n,Math.min(11.42,e(t.getX(n))),1.7*e(t.getY(n)));return i}function z1(i){let t=i.onBeforeRender;i.onBeforeRender=function(...e){this.material.uniforms.reflection.value>0&&t.apply(this,e)}}function V1(i,t){let e=z(i);for(let s=-4;s<=4;s++){let r=75+1.34*D(s*4+.3),o=s*Vf+Hf,a=.44+.105*X(s*3.72),c=z(e,r,-.53,o,s*2.17);$(c,"#665e53",0,-.119,0,a*1.13,a*.91,a*.94,!0),$(c,"#998770",-.032,.016,.014,a*.89,a*.79,a*.73).rotation.z=.21;for(let l=1;l<=3;l++){let h=l*2.38;$(c,l%2?"#635a4d":"#807061",X(h)*a*1.31,-.026,D(h)*a*1.31,a*.48,a*.39,a*.33)}}Bt(e);let n=new Aa(new ln(10,152,23,336),{textureWidth:576,textureHeight:336,shader:B1,clipBias:.001,multisample:0});return z1(n),n.material.uniforms.stream.value=1,n.material.uniforms.night=t,n.rotation.x=-gt/2,n.position.set(75,-.53,0),i.add(n),n}function H1(i,t){let e=new Aa(Tb(),{textureWidth:640,textureHeight:384,shader:B1,clipBias:.001,multisample:0});return z1(e),e.material.uniforms.night=t,e.rotation.x=-gt/2,e.position.set(-16,po,0),e.raycast=()=>{},e.geometry.computeBoundingSphere(),i.add(e),(n,s,r,o)=>{e.material.uniforms.reflection.value=Qt((41-o.x)/11,0,1);let{clock:a,wake:c}=e.material.uniforms;a.value=n;let l=s.rotation.y;c.value.set(s.position.x,s.position.z,D(l)*r,X(l)*r)}}var as="#744128",Ca="#c88243",Zl="#874420",Ea="#e8ae5b",O1="#22435a",Jl="#aa3524",jl="#ffedbd";function Ra(i,t,e,n,s=1,r=!1){let o=z(i,t,po,e,n),a=z(o);o.scale.setScalar(s);let c=[[-2.19,.018,.81],[-1.86,.374,.55],[-1.36,.628,.446],[-.65,.739,.407],[.27,.749,.401],[1.09,.69,.424],[1.68,.47,.487],[2.19,.095,.691],[2.35,.025,.93]];for(let l=1;l<c.length;l++){let[h,u,d]=c[l-1],[f,m,g]=c[l];for(let x of[-1,1]){let p=[0,-.393,h*.84],_=[0,-.393,f*.84];for(let[b,M,T]of[[.68,.41,as],[.87,.63,Zl],[.94,.73,Ca],[.97,.8,O1],[1,.93,Jl],[1,1,Ea]]){let A=[u*b*x,-.393+(d+.393)*M,h*(.84+.16*M)],S=[m*b*x,-.393+(g+.393)*M,f*(.84+.16*M)];Jt(a,T,[p,_,A,A,_,S]),p=A,_=S}ut(a,Ca,p,_,.048);let v=[u*.94*x,.22,h*.954],y=[m*.94*x,.22,f*.954];Jt(a,as,[p,_,y,y,v,p]),Jt(a,"#be804c",[v,y,[0,.22,f*.954],[0,.22,h*.954],v,[0,.22,f*.954]]),ut(a,as,[0,.223,h*.954],v,.009)}}for(let l of[-1,1])V(a,Ca,0,.344,l*1.19,1.24,.086,.32),$(a,jl,l*.325,.285,1.855,.056,.089,.133,!0),$(a,O1,l*.357,.287,1.864,.047,.068,.071);Ee(a,Zl,[[0,.57,-2.085],[0,1.176,-2.235],[0,1.304,-2.08],[0,1.235,-1.93]],.113,.041),Vs(a,0,.242,-.735,.213);for(let l of[-1,1]){for(let h of[-1.19,1.19])st(a,Ea,l*.49,.391,h,.032,.017,.032,7),ut(a,as,[l*.508,.241,h],[l*.554,.324,h],.036);for(let[h,u,d]of c.slice(2,-2))$(a,Ea,l*(u+.01),d-.078,h*.98,.023)}if(r){for(let u=0;u<4;u++)st(a,Ca,0,.48+.041*u,0,.11,.031);for(let u=0;u<=9;u++){let d=f=>[(u/9-.5)*(2.9-f*.062),3.4-f*.269,.408*D(f*gt/8)+.05*f+.011];ut(a,as,d(0),[d(0)[0],3.486,0],.019);for(let f=0;f<8;f++)ut(a,"#d59c61",d(f),d(f+1),.009,.009,4)}st(a,Zl,0,2,0,.083,3.8,.047),st(a,Ea,0,3.85,0,.104,.114),ut(a,Zl,[-1.75,3.42,0],[1.75,3.42,0],.045);for(let u=0;u<9;u++)for(let d=0;d<8;d++){let f=(m,g)=>[(m/9-.5)*(2.9-g*.062),3.4-g*.269,.408*D(g*gt/8)+.05*g];Jt(a,[Jl,jl,jl][u%3],[f(u,d),f(u+1,d),f(u,d+1),f(u,d+1),f(u+1,d),f(u+1,d+1)])}for(let u of[-1,1])u<0&&ut(a,as,[0,3.74,0],[0,.651,u*2.11],.014),ut(a,as,[1.45*u,3.42,0],[.64*u,.41,-.98],.014),ut(a,as,[1.203*u,1.248,.4],[.56*u,.41,1.24],.014);let l=z(a),h=(u,d)=>[0,3.61+d*(1-u),-.89*u];for(let u=0;u<10;u++){let d=u/10,f=(u+1)/10;Jt(l,u===1?jl:Jl,[h(d,.1),h(f,.1),h(d,-.13),h(d,-.13),h(f,.1),h(f,-.13)])}rs(l,u=>u.z*1.6)}else for(let l of[-1,1])ut(a,as,[.48*l,.39,-1.55],[.49*l,.394,.87],.024),V(a,Ea,.49*l,.395,1.09,.122,.045,.58);return Bt(a),o}function G1(i,t){let{x:e,z:n}=i.position,s=i.rotation.y,r=(o,a)=>Ql(e+o*X(s)+a*D(s),n-o*D(s)+a*X(s),t);i.position.y=(r(0,0)*2+r(0,-1)+r(0,1))/4,i.rotation.order="YXZ",i.rotation.z=(r(.5,0)-r(-.5,0))*.59,i.rotation.x=(r(0,-1)-r(0,1))*.43}function W1(i){let t=z(i,0,.22,1.06),e=z(t);st(e,as,0,1.42,0,.052,2.84,.031),st(e,Ea,0,2.84,0,.065,.094);for(let a=0;a<3;a++)st(e,Ca,0,.2+a*.054,0,.066,.035);Bt(e);let n=z(t,0,0,.029);ut(n,Zl,[-1.13,1.49,0],[.872,3.266,0],.032);for(let a=0;a<10;a++){let c=(l,h)=>{let u=l/10;return[-1.023+u*1.831,1.591+1.596*u*h,.232*D(h*gt)*D(gt*u*.76)]};for(let l=0;l<6;l++){let h=l/6,u=(l+1)/6;Jt(n,a%3?jl:Jl,[c(a,h),c(a+1,h),c(a+1,u),c(a+1,u),c(a,u),c(a,h)])}}ut(n,Ca,[-1.03,1.588,0],[.818,1.588,0],.023);let s=z(n),r=(a,c)=>[.803+.559*a,3.122+(1-a)*c,.036*a];for(let a=0;a<8;a++){let c=a/8,l=(a+1)/8;Jt(s,Jl,[r(c,.091),r(l,.091),r(c,-.082),r(c,-.082),r(l,.091),r(l,-.082)])}rs(s,a=>Math.max(0,a.x-.803)*1.9),Bt(n);let o=0;return(a,c,l)=>{o=Qt(o+(l?c:-c)*1.8,0,1),t.visible=o>0,t.scale.y=Math.max(.001,o*o*(3-2*o)),n.rotation.y=.423+.081*D(a*2)}}function X1(i,t,e){let n=new _l,s=new Qn(wt(0,1,0),0),r=[...i.targets.values()].filter(h=>["pickup","beast"].includes(h.kind)),o=[...i.talk,...r],a=[...i.targets.values()].map(h=>h.root);a.push(t);function c(h,u){n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e);let d=n.intersectObjects(a,!0);for(let f of d){let m=f.object;if(!m.visible||m.material.transparent&&!m.userData.targetId)continue;for(;m&&m!==t&&!m.userData.targetId;)m=m.parent;if(!m)continue;if(m===t)return{id:"self"};let g=i.targets.get(m.userData.targetId);if(g.root.visible&&(g.kind!=="beast"||g.verbs.length))return g}}function l(h,u,d){if(n.setFromCamera({x:h/innerWidth*2-1,y:1-u/innerHeight*2},e),!d){let m=n.intersectObjects(i.ground,!1)[0]?.point;if(m)return[m.x,m.z]}s.constant=d?-po:0;let f=n.ray.intersectPlane(s,wt());return f?[f.x,f.z]:null}return(h,u,d,f)=>{let m=l(h,u,f);if(!m)return[];if(f)return[{verb:"sail",label:"Sail here",point:m},{verb:"board",label:"Return to dock"}];let g=c(h,u);if(!g||g.kind==="mosaic"){let y=d?23:10;for(let b of o){if(!b.root.visible)continue;let M=wt(b.point[0],b.root.position.y+(b.kind==="pickup"?.08:b.height*.53),b.point[1]).project(e),T=(M.x+1)*innerWidth/2,A=(1-M.y)*innerHeight/2,S=Math.hypot(T-h,A-u);S<y&&M.z<1&&c(T,A)===b&&(y=S,g=b)}}let x={verb:"walk",label:"Walk here",point:m};if(!g)return m[0]<-5.6&&!Vl(...m)?[{verb:"board",label:"Board",name:"Nikos\u2019s skiff"}]:[x];if(g.id==="self")return[{verb:"edit",label:"Edit character"},x];let p=(y,b)=>({verb:y,label:b,id:g.id,name:g.name}),_=g.verbs.map(y=>p(y,{talk:"Talk to",pet:"Pet",trade:"Trade at"}[y]??g.verb));if(g.kind==="pickup")for(let y of r)y.kind==="pickup"&&y!==g&&y.root.visible&&y.root.position.distanceTo(g.root.position)<.36&&_.push({verb:"pickup",label:"Take",id:y.id,name:y.name});g.kind&&g.kind!=="mosaic"&&(x.point=g.point.slice()),g.height&&(x.point=g.point.slice());let v=p("examine","Examine");return!_.length&&g.kind!=="mosaic"?_.push(v,x):_.push(x,v),_}}function Ab(i,t,e,n,s){let r=Math.cos(e),o=Math.sin(e);return[n[0]+(i*r+t*o)/s,n[1]+(t*r-i*o)/s]}function Gf(i){return{line:(n,s,r)=>{i.beginPath();for(let o of n)i.lineTo(...o);i.strokeStyle=s,i.lineWidth=r,i.stroke()},circle:(n,s,r,o,a,c=1)=>{i.beginPath(),i.arc(n,s,r,0,2*Math.PI),i.fillStyle=o,i.fill(),a&&(i.lineWidth=c,i.strokeStyle=a,i.stroke())}}}function q1(i,t){let e=i.getContext("2d"),n=i.width/2,{circle:s,line:r}=Gf(e),o,a,c,l=Eb(t),h=document.createElement("canvas");h.width=h.height=i.width;let u=h.getContext("2d");u.translate(n,n),Gf(u).circle(0,0,n,"#15292b");for(let m=0;m<72;m++)u.rotate(Math.PI/36),u.fillStyle=m%3?"#aa8653":"#ffe0a0",u.fillRect(-1.5,190,3,m%3?6:11);function d(m,g,x,p,_,v){if(o=[m.x,m.z],a=g,c=_?6:8.4,e.save(),e.translate(n,n),e.rotate(g),e.drawImage(h,-n,-n),e.save(),s(0,0,182,"#569e9a","#eac17d",4),e.clip(),e.scale(c,c),e.translate(-m.x,-m.z),e.drawImage(l,-16,-80,144,160),e.save(),e.translate(t.boat.position.x,t.boat.position.z),e.rotate(-t.boat.rotation.y),e.beginPath(),e.ellipse(0,0,.72,1.94,0,0,Math.PI*2),e.fillStyle="#8a5031",e.fill(),e.strokeStyle="#ffe7a2",e.lineWidth=.16,e.stroke(),e.restore(),!_)for(let[y,b]of Object.entries(sn)){e.save(),e.translate(...b.point),e.rotate(-g-.42);let M=y===Il(v)?"#ffe180":"#f2ffef";e.fillStyle=M,e.strokeStyle="#16474a",e.lineWidth=.14,e.beginPath(),e.moveTo(-.56,-.32),e.lineTo(-.56,.32),e.lineTo(-.25,.1),e.quadraticCurveTo(.15,.48,.61,0),e.quadraticCurveTo(.15,-.48,-.25,-.1),e.closePath(),e.stroke(),e.fill(),e.restore()}for(let y of t.beasts??[])y.dead||s(...y.point,4.8/c,"#ee6d49","#531a12",2.3/c);for(let y of t.talk)s(...y.point,4.6/c,"#ffdc52","#492d1f",2.8/c);p.length&&(e.setLineDash([5/c,6/c]),r([o,...p],"#a03223",3.6/c),e.setLineDash([]),s(...p.at(-1),7/c,"#ba3924","#fff6cd",3/c)),e.restore(),e.save(),e.translate(0,-169),e.rotate(-g),s(0,0,21,"#8e3927","#efd294",2.5),e.fillStyle="#fff3c0",e.font="26px Cinzel",e.textAlign="center",e.fillText("N",0,9),e.restore(),e.rotate(-x),e.beginPath(),e.moveTo(0,18),e.lineTo(-12,-11),e.lineTo(0,-6),e.lineTo(12,-11),e.closePath(),e.lineWidth=4,e.strokeStyle="#162629",e.stroke(),e.fillStyle="#fffbe0",e.fill(),e.restore()}function f(m){let g=i.getBoundingClientRect(),x=(m.clientX-g.left)/g.width*i.width-n,p=(m.clientY-g.top)/g.height*i.height-n;return Math.hypot(x,p)>182?null:Ab(x,p,a,o,c)}return{draw:d,pick:f}}function Eb(i){let t=document.createElement("canvas");t.width=1440,t.height=1600;let e=t.getContext("2d"),{circle:n,line:s}=Gf(e);e.scale(10,10),e.translate(16,80),e.fillStyle="#98a361",e.fillRect(Cn.west,-80,134,160),e.fillStyle="#747849",e.fillRect(Cn.east,-80,18,160),e.fillRect(Cn.west,-80,116,12),e.fillRect(Cn.west,68,116,12),e.lineJoin=e.lineCap="round";for(let[f,m]of Nl.entries())s(m,"#e5c58b",f<4?2.87:1.98);for(let[f,m,g,x]of Fl)e.fillStyle="#d9a33c",e.fillRect(f-g/2,m-x/2,g,x);for(let[f,m,g]of ya)s([[f,m-g/2],[f,m+g/2]],"#5d7638",1.13);let r=Array.from({length:161},(f,m)=>[Ge.x+.45*Math.sin((m-80)*.36)+.32*Math.cos((m-80)*.68),m-80]);s(r,"#799853",7),s(r,"#4a9e9e",5.64);for(let f of Ge.crossings)s([[70.5,f],[79.5,f]],"#864728",4.05),s([[70.5,f],[79.5,f]],"#dfac69",3.54);for(let[f,m,g,x]of i.landmarks??[])n(f,m,g,x,"#65482d",.1);let{west:o,east:a,north:c,south:l}=Ye,h=a-o,u=l-c;e.lineJoin="round";for(let f=1;f<5;f++)s([[o-f*.43,-80],[o-f*.43,80]],"#a3d9b788",.093);e.fillStyle="#edd1a1",e.fillRect(o,c,h,u),e.strokeStyle="#734f3a",e.lineWidth=.15,e.strokeRect(o,c,h,u);for(let f=0;f<13;f++)e.fillStyle=f%2?"#bc8755":"#ce9962",e.fillRect(-10+f*.35,-4.72,.35,2.24);e.strokeRect(-10,-4.72,4.55,2.24);let d=[[o,c],[a,c],[a,l],[o,l]];s(d,"#936844",.77),s(d,"#d3ac7b",.47);for(let[f,m]of Ul){let g=f===a;e.fillStyle="#e8c790",e.fillRect(f-(g?.59:1.97),m-(g?1.97:.59),g?1.18:3.94,g?3.94:1.18);for(let x of[-1,1])n(f+(g?0:x*2.14),m+(g?x*2.57:0),.49,"#e9c094","#a46949",.19)}for(let f of g0)s(f,"#fff0c4",2.09);n(41,8.5,4,"#d79956","#926640",.26);for(let f of i.targets.values()){let[m,g]=f.point;if(e.save(),e.translate(m,g),f.kind==="house"||f.kind==="fruit"||f.kind==="fish"){let x=f.w-.17,p=f.d-.17;if(e.fillStyle="#ad5436",e.fillRect(-x,-p,x*2,p*2),e.strokeStyle="#753f2e",e.lineWidth=.13,e.strokeRect(-x,-p,x*2,p*2),e.fillStyle="#da8450",e.fillRect(-x+.08,-p+.08,x*2-.16,p-.08),f.kind==="house")s([[-x,-p],[0,0],[x,-p]],"#e8a062",.09);else for(let _=-x+.19;_<x;_+=.5)e.fillStyle="#ffe7b5",e.fillRect(_,-p,.22,p*2)}if(f.kind==="temple"){e.fillStyle="#cda876",e.fillRect(-4,-.68,8,1.36);for(let x=0;x<6;x++)n(x*1.33-3.33,0,.38,"#fff2c5","#9c7d5a",.1)}if(f.kind==="cypress"&&n(0,0,.62,"#596d3a"),f.kind==="banner"&&n(0,0,.25,"#235985","#f5d295",.083),f.id==="arch"){s([[-1.81,0],[1.81,0]],"#cc9560",.54);for(let x of[-1,1])n(x*1.8,0,.46,"#f8e5bd","#8d6032",.13)}f.id==="counter"&&(e.fillStyle="#397367",e.fillRect(-1.58,-.96,3.16,1.48)),f.kind==="tree"&&n(0,0,.93,"#889451","#626637",.13),f.kind==="fountain"&&(n(0,0,1.49,"#52a5a4","#976941",.16),n(0,0,1.22,"#61b6b5","#f6e0ae",.16),n(0,0,.45,"#ffeab0")),f.kind==="mosaic"&&n(0,0,1.44,"#ecd09d","#b8794e",.15),f.kind==="crate"&&(e.fillStyle="#ab784f",e.fillRect(-.42,-.42,.84,.84)),e.restore()}return t}function Cb(i,t){let e=[],n=.08;for(let s of i.toLowerCase().match(/[a-z’]+|[.,!?…—]/g)??[]){if(!/[a-z]/.test(s)){n+=s===","?.14:.24;continue}let r=s.match(/[aeiouy]+/g)??["a"];for(let o of r){let a=t==="shout"?.29:.143+Math.min(2,s.length/5)*.056;e.push({at:n,length:a,round:/[ou]/.test(o),size:/[aou]/.test(o)?1:.67}),n+=a}n+=/^[bmp]/.test(s)?.075:.023}return s=>{let r=e.find(a=>a.at<=s&&s<a.at+a.length);if(!r)return[0,0];let o=D(Math.PI*(s-r.at)/r.length);return[o*r.size*(t==="quiet"?.44:t==="shout"?1.36:1),r.round?o:0]}}var Yi=i=>Qt(i,0,1);function Rb(i){let t=i.getObjectByName("Portrait"),e=t.children[0],n=e.geometry=e.geometry.clone(),s=n.attributes.position,r=i.userData.unit,o=t.userData.lips,a=[],c=[],l=new ve,h=new ne(new Float32Array(o.length*6),3);l.setAttribute("position",h);for(let d=0;d<o.length-1;d++){let f=d*2;a.push(f,f+1,f+2,f+2,f+1,f+3)}l.setIndex(a);let u=new me(l,new Ae({color:"#471e1c",side:we}));u.frustumCulled=!1,i.add(u);for(let d=0;d<s.count;d++){let f=s.getX(d),m=s.getY(d),g=s.getZ(d),x=m/r,p=Math.abs(f)/r,_=g/r,v=Yi((-x-86)/25)*Yi((_+12)/98),y=Yi((61-p)/31)*Yi((_-138)/11)*Yi((36-Math.abs(x+98))/15),b=Yi((_-119)/9)*Yi((x-17)/11)*Yi((70-x)/15)*Yi((p-15)/12);(v||y||b)&&c.push({i:d,x:f,y:m,z:g,jaw:v,lip:y,brow:b})}return{dispose(){n.dispose(),l.dispose(),u.material.dispose()},set(d,f,m,g){for(let x of c){let p=d*(x.jaw*14+x.lip*4);s.setXYZ(x.i,x.x*(1-x.lip*f*.24),x.y+r*(x.brow*(g*(x.x<0?1:.52)+6*Yi((78-Math.abs(x.x)/r)/46))+m*x.lip*(Math.abs(x.x)/r)*.22-p),x.z+r*(x.lip*f*5-x.jaw*d*1.5))}s.needsUpdate=!0,o.forEach(([x,p,_],v)=>{let y=D(Math.PI*v/(o.length-1)),b=x*(1-f*.26*y),M=p+r*(2+m*Math.abs(x)/r*.2);h.setXYZ(v*2,b,M,_+r*(4+f*6)),h.setXYZ(v*2+1,b,M-r*(d*22+3)*y,_+r*(5+f*6))}),h.needsUpdate=!0}}}function Y1(i){let t=new ws,e=new As(-1,1,1,-1,.01,10),n=new Bi("#fff3d6",2.56);n.position.set(-3,4,5);let s=new Bi("#ffcd7f",3);s.position.set(2,1,-3),t.add(n,s,new Ts("#fff8f2","#e2a080",1.72));let r=matchMedia("(prefers-reduced-motion: reduce)"),o,a,c,l,h,u,d,f,m,g,x;function p(){c?.dispose(),a?.removeFromParent(),l=c=a=u=null}function _(y,b,M){if(o||(o=new ha({canvas:i,antialias:!0,alpha:!0}),o.setSize(256,256,!1)),u!==y){p(),u=y,a=y.root.clone(),t.add(a),a.position.set(0,0,0),a.rotation.set(0,b.who==="you"?-.245:.245,0),l=a.getObjectByName("Head"),l&&(c=Rb(l),h=l.getObjectByName("Lids"),x=l.userData.unit);let T=l?l.getWorldPosition(wt()):wt(0,.28,0),A=l?303*l.userData.unit*l.getWorldScale(wt()).y:.302;Object.assign(e,{left:-A,right:A,top:A,bottom:-A}),e.position.set(T.x,T.y+.068,3),e.lookAt(T.x,T.y-(l?.075*A:0),0),e.updateProjectionMatrix()}g=b.mood,d=Cb(b.silent?"":b.text,g),f=M,m=-1/0,v(M)}function v(y){if(!a||y-m<1/40||r.matches&&m>=f)return;m=y;let b=r.matches?0:y-f,[M,T]=d(b);if(l){let A=Math.max(0,1-Math.abs(y%3.77-.92)/.105);h.scale.y=x*(1-(r.matches?0:.968*A));let S=D(Yi(b*1.38)*Math.PI),w=g==="wary"||g==="smile";l.rotation.set(-.04+.025*D(b*3)+M*.047+(g==="down"?.23:g==="quiet"?.107:g==="shout"?-.16:0),.04*D(1.9*b)+(w?-.46*S:0),-.036+(g==="dry"?.13:0)),c.set(M,T,g==="smile"?1:g==="down"?-.45:0,(g==="dry"?-7:2)+S*(w?13:6))}else a.rotation.z=.055*D(b*2);o.render(t,e)}return{begin:_,update:v,release:p}}var Ib={new:["Nikos","Speak to Nikos about the cat"],errand:["Thaleia","Take the coin to Thaleia"],story:["Thaleia","Tell Thaleia about Myrto"],refund:["Nikos","Return the coin to Nikos"],bowl:["bowl","Put a sardine in the cat\u2019s bowl"],watch:["bowl","Feed the cat before the first shift"],jar:[null,"The cat\u2019s meals are paid for till summer."],regulars:[null,"Nikos buys his own dinner here now."],hired:[null,"There\u2019s a stool for the new gull keeper."]};function N0(i){let[t,e]=Ib[i.breakfast];return{id:t,label:e,verb:t==="bowl"?"feed":"talk"}}var Z1=(i,t)=>({who:i,text:t}),Zi=i=>Z1("you",i),$l=(i,t)=>({who:i,text:t,silent:!0}),fn=(i,t)=>({label:i,run:t,silent:!0});function j1({account:i,sequence:t,choose:e,say:n,leave:s,save:r,world:o}){let a=i.life,c=fn("Leave.",s),l=(d,f=!1)=>{let m=xr(a,{type:"breakfast",choice:d,stall:f});o.sites.sync(a),r(),s(),n(m.error??m.text??N0(a).label,a.credit?"Breakfast for One \xB7 Complete":"Breakfast for One")};function h(d,f){let m=fn("Ask about something else.",f),g=x=>Z1(d,x);if(d==="Nikos"&&a.breakfast==="new")return t([g("Here. Pay for the cat\u2019s breakfast tomorrow, would you? Don\u2019t say who sent it.")],[fn("Why can\u2019t you do it?",()=>t([Zi("Why can\u2019t you do it?"),g("I tried. Bought a mullet, left an extra coin on the scales. Got halfway down the pier and there it was, tucked up under the gills."),g("She\u2019ll take it from you. Tell Thaleia you\u2019re fond of the cat.")],[fn("Take the coin.",()=>l("take")),c])),fn("Take the coin to Thaleia.",()=>l("take")),m,c]),!0;if(d==="Myrto"&&a.breakfast==="errand")return t([g("You\u2019re going to the fish stall? Take this along. It\u2019s for the cat.")],[fn("Somebody\u2019s paid for tomorrow.",()=>t([Zi("Somebody\u2019s paid for tomorrow."),g("Friday, then."),Zi("Is everybody doing this?"),g("Oh, I hope so."),g("When I came here, I slept under the baths. Thaleia\u2019s father paid me a fish a day to keep the gulls off his stall."),Zi("Did it work?"),g("He gave me a stool. An hour in, I\u2019d be asleep."),$l(d,"She wipes the wet coin on her skirt."),g("He\u2019d wake me up to pay me.")],[fn("I\u2019ll tell her about the stool. Keep your coin.",()=>l("hear"))])),m,c]),!0;if(d==="Thaleia"){let x=fn("Trade at the stall.",()=>e({verb:"trade",id:"fish"}));if(["errand","story"].includes(a.breakfast)){let _=[fn("Put it in the jar.",()=>t([g("I\u2019ll need a bigger jar. Here, would you put a sardine in his bowl while I finish this order?")],[fn("I\u2019ll feed him.",()=>l("pool"))])),fn("Would you like me to give it back?",()=>t([g("Please. Tell him the stall\u2019s doing all right."),Zi("Is it?"),g("It will be if I can get them to buy their own bloody dinners.")],[fn("Take the coin back.",()=>l("return"))])),fn("Let me think.",s)];return a.breakfast==="story"&&_.unshift(fn("Myrto told me about her first job.",()=>t([Zi("Your father used to pay Myrto in fish. Could you do that for somebody?"),g("Pay them to do what?"),Zi("Keep the gulls off tomorrow."),$l(d,"Thaleia turns the jar over. She counts the coins into little piles of three."),g("There\u2019s a lad who comes round at closing time for the heads. Says he\u2019s got six cats at home."),g("I\u2019ll ask him. Here, give ours his fish. I\u2019m going to see if we\u2019ve still got that stool.")],[fn("I\u2019ll feed him.",()=>l("hire"))]))),t([g("Can I get you something?")],[fn("Somebody\u2019s paid for the cat\u2019s breakfast.",()=>t([Zi("Somebody\u2019s paid for the cat\u2019s breakfast."),g("Was it Nikos?"),Zi("I\u2019d rather keep that to myself."),$l(d,"She lifts the lid of a jar. There are eleven coins inside."),g("That\u2019s just this week.")],_)),x,m,c]),!0}let p={jar:"He\u2019s paid up till the middle of summer.",hired:"Don\u2019t sit there. That\u2019s somebody\u2019s job.",regulars:"Nikos bought a whole mullet yesterday. I gave him his change in front of witnesses.",bowl:"His bowl\u2019s beside the stall. Mind your fingers.",watch:"There\u2019s his bowl. You can use one of mine."}[a.breakfast];if(p)return t([g(p)],[x,m,c]),!0}return d==="Nikos"&&a.breakfast==="refund"?(t([Zi("Thaleia says the stall\u2019s doing all right. She\u2019d like you to buy your own dinner."),g("Well. In that case, I\u2019ll have a mullet."),$l(d,"He holds out the coin again."),Zi("You can do that bit yourself.")],[fn("Leave him to it.",()=>l("return"))]),!0):!1}function u(){let d=[];ui(a,"fish")&&d.push(fn("Give him one of your sardines.",()=>l("feed"))),d.push(fn("Use the fish Thaleia set aside.",()=>l("feed",!0)),fn("Catch a fresh one at the inner pier.",()=>e({verb:"fish",id:"shallows"})),c),t([$l("cat","You tap the rim of the bowl. A paw comes down on your hand to keep it there.")],d)}return{speak:h,bowl:u}}var oe=i=>document.getElementById(i),mo=(i,t,e)=>{let n=document.createElement("button");return n.textContent=i,n.onclick=t,e.append(n),n},Kl=["I","II","III","IV"],Ar;function J1(i,t=!1){if(window.AudioContext)try{Ar??(Ar=new AudioContext),Ar.state==="suspended"&&Ar.resume();for(let e=0;e<4;e++){if(!(i&1<<e))continue;let n=Ar.currentTime+.058*e;for(let[s,r,o]of[[1,.07,1.4],[2.014,.025,.61],[3.8,.012,.24]]){let a=Ar.createOscillator(),c=Ar.createGain();a.frequency.value=[392,493.88,587.33,783.99][e]*s,a.connect(c).connect(Ar.destination);let l=c.gain;l.setValueAtTime(1e-4,n),l.exponentialRampToValueAtTime(t?r*.32:r,n+.007),l.exponentialRampToValueAtTime(1e-4,n+(t?.1:o)),a.start(n),a.stop(n+o+.03)}}}catch{}}var Pb={offer:"A porter on the quay is looking for a stranger with a good pair of lungs.",bells:"Bion offered me five obols to shout \u201CSell it!\u201D when Nikos lowers his hands. Nikos is praying at the shrine. Follow the blue banners north from the dolphin fountain and quiet the four bells.",ready:"The bells are quiet. I can signal Bion at the arch. The first words Nikos hears will be Hermes\u2019s answer about selling Petrel.",public:"I told Nikos about Bion\u2019s offer. Do I tell him about his brother\u2019s hand too?",figs:"I kept quiet. Nikos heard Ione offer a boy two figs on credit.",lease:"Ione said \u201CTake them, love. Your mother can pay me when she\u2019s got it.\u201D Meet Nikos at the green awning beyond the fruit stall."};function Q1({account:i,world:t,view:e,anchor:n,camera:s,choose:r,say:o,player:a,clock:c,release:l,closeJournal:h,clear:u}){let d=Y1(oe("portrait")),f=oe("conversation"),m=oe("ritual"),g=t.ritual,x=it=>t.targets.get(it),p=i.oracle,_=i.recent,v=0,y=null,b=0,M=!1,T,A,S;function w(){i.oracle=p,i.recent=_,i.save()}let E=j1({sequence:nt,choose:r,say:o,leave:Q,save:w,world:t,account:i});function R(it){_.push(it),_=_.slice(-34)}function k(it,L){let yt=h1(p,it,L);if(yt===p)return!1;p=yt;let dt=Sn[p.stage];return dt&&it!=="finish"&&(v=i.life.paid?0:dt.fee,Ps(i.life,v),R(dt.text+(v?" +"+v+" obols.":""))),w(),!0}function N(){let[,it]=ql(p);oe("beacon").title=it,oe("beacon").setAttribute("aria-label",it),oe("beacon").hidden=!!p.visited,g.arrange(p,i.life.shrine),M=!1}N();function O(){if(p.visited)return U();let[it]=ql(p);r({verb:it==="arch"?"inspect":"talk",id:it})}oe("beacon").onclick=O;function U(it=!1){let L=Sn[p.stage];oe("recap").textContent=L?.text??Pb[p.stage],oe("purse").textContent="Purse \xB7 "+ui(i.life,"coin")+" obols"+(i.life.pending?" \xB7 "+i.life.pending+" held for a free slot":"")+(i.saved?"":" \xB7 Saving unavailable on this device");let yt=N0(i.life),dt=!i.life.shrine&&yt.id==="Nikos"&&["offer","bells"].includes(p.stage);oe("errand").textContent=dt?"Find Nikos at the shrine of Hermes":yt.label,oe("errand").disabled=it||dt||!yt.id||!f.hidden,oe("errand").onclick=()=>{h(),r(yt)};let pt=!f.hidden||!!p.visited;oe("follow").hidden=!pt&&p.stage==="bells"&&!i.life.shrine,oe("follow").disabled=it&&!pt,oe("follow").textContent=pt?"Return":ql(p)[1],oe("follow").onclick=()=>{h(),pt||O()},oe("replay").hidden=!p.visited||!f.hidden,oe("replay").textContent="Replay quest",oe("replay").onclick=()=>{oe("replay").textContent="Replay? Fees are paid once.",oe("replay").onclick=()=>{h(),p=o1(p),_=[],w(),N()}}}function Q(){if(f.hidden&&!y)return;d.release(),x("Kore").root.visible=!0,x("counter").root.visible=!0,T=null,A=null,oe("tablet").open&&oe("tablet").close(),f.hidden=m.hidden=!0,y=null,document.body.classList.remove("inScene"),w();let it=Sn[p.stage];M&&it&&!p.visited&&o("The next day \xB7 "+(v?"+"+v+" obols \xB7 ":"")+"Find Bion to see how things turned out.",s1),N(),l()}oe("leave").onclick=oe("breakOff").onclick=Q;function B(it){u(),T=it,e.framePair(n.position,it.root.position),f.hidden=!1,U()}function K(it,L){let yt=it.who==="you"?a():x(it.who),dt=it.who==="you"?"You":yt.name;A=it,oe("speaker").textContent=it.silent?"Portus Debitum":dt,oe("role").textContent=it.silent?"":yt.role??"",oe("line").textContent=it.text,f.classList.toggle("aside",!!it.silent),f.classList.toggle("player",it.who==="you");let pt=oe("replies");pt.replaceChildren();for(let Et of L){let ae=mo(Et.label,()=>{A===it&&ae.isConnected&&Et.run()},pt);Et.silent&&(ae.className="action"),Et.next&&(ae.className="next")}f.scrollTop=0,R((it.silent?"":dt+" \xB7 ")+it.text),o(it.text,it.silent?null:dt,"Local"),d.begin(yt,it,c())}f.querySelector(".speech").onclick=()=>f.querySelector(".next")?.click();function nt(it,L,yt=0){yt+1<it.length?K(it[yt],[{label:"Continue",next:!0,run:()=>nt(it,L,yt+1)}]):K(it[yt],L)}function ct(it){let L=oe("tablet"),yt=oe("sign"),dt={},pt="Nikos has paid 20 of the 30 obols. Fill in the two blank lines before you seal the tablet.",Et=oe("waxHint");Et.textContent=pt,yt.disabled=!0;for(let[ae,tt,et]of[["debt","balance",[[5,"5"],[10,"10"],[20,"20"],[30,"30"]]],["pledge","pledge",[["Petrel","Petrel"],["skiff","The skiff"]]]]){let It=oe(ae);It.replaceChildren();for(let[Dt,P]of et){let C=mo(P,()=>{dt[tt]=Dt;for(let q of It.children)q.setAttribute("aria-pressed",C===q);yt.disabled=!(dt.balance&&dt.pledge),Et.textContent=pt},It);C.setAttribute("aria-pressed",!1)}}oe("putBack").onclick=()=>L.close(),yt.onclick=()=>{let ae=Bf(dt);if(ae){Et.textContent=ae;return}k(it.event,dt)&&(L.close(),R("\u203A Sealed for 10 obols against the skiff."),bt(it.to))},L.showModal()}function bt(it,L){let yt=u1(p,it),dt=yt.choices.map(pt=>({...pt,run(){if(pt.challenge==="lease")return ct(pt);if(pt.event&&!k(pt.event)||(pt.silent&&R("\u203A "+pt.label),!pt.to))return Q();pt.to==="loud"&&(x("Bion").greet=c()+1.75,x("Doros").glance=c()+2.1),bt(pt.to,pt.silent?null:{who:"you",text:pt.label,mood:pt.mood})}}));nt(L?[L,...yt.lines]:yt.lines,dt)}function Pt(it){B(it);let L=f1(p,it.id);!["lease","public","figs"].includes(L)&&E.speak(it.id,()=>Y(it,L))||Y(it,L)}function Y(it,L){if(L){M=!Sn[p.stage],bt(L);return}let yt=new Set;function dt(){let pt=[],Et={Thaleia:"fish",Ione:"fruit"}[it.id];return Et&&pt.push({label:"Trade at the stall.",silent:!0,run:()=>r({id:Et,verb:"trade"})}),it.replies.forEach(([ae,tt],et)=>{yt.has(et)||pt.push({label:ae,run(){yt.add(et),nt([{who:"you",text:ae},{who:it.id,text:it.id==="cat"&&et===0&&t.sites.fed?"One paw slides over the rim of the bowl. You take the hint.":tt,silent:it.id==="cat"}],dt())}})}),pt.push({label:it.id==="cat"?"Leave him to it.":"Goodbye.",silent:!0,run:Q}),pt}K({who:it.id,text:it.opening,silent:it.id==="cat"},dt())}let j=Kl.map((it,L)=>mo(it,()=>{if(y!=="cords"||!k(L))return;let yt=p.bells&ba[L];J1(yt||ba[L],!yt),F()},oe("cords")));m.addEventListener("click",it=>{if(y!=="cords"||p.stage!=="bells"||it.target!==m)return;let L=j.map(dt=>dt.getBoundingClientRect()),yt=L[1].x-L[0].x;L.forEach(({x:dt,y:pt,width:Et},ae)=>{Math.abs(it.clientX-dt-Et/2)<yt*.49&&it.clientY>=pt-yt&&it.clientY<pt+65&&j[ae].click()})});function F(){let it=p.stage==="ready",L=Kl.filter((dt,pt)=>p.bells&1<<pt);oe("chapter").textContent=it?"Bell arch \xB7 All quiet":"Bell arch \xB7 "+(4-L.length)+" of 4 quiet",oe("task").textContent=it?"Nikos is waiting at the shrine. Wave when you\u2019re ready.":"Quiet all four bells. Each cord switches its own bell and its immediate neighbours between ringing and tied.",j.forEach((dt,pt)=>{let Et=!!(p.bells&1<<pt);dt.textContent=Kl[pt],dt.classList.toggle("tied",!Et),dt.dataset.state=Et?"Rings":"Tied",dt.setAttribute("aria-label","Pull cord "+Kl[pt]+", "+dt.dataset.state),dt.hidden=it});let yt=oe("ritualActions");yt.replaceChildren(),it?mo("Wave to Bion",()=>{if(y="walk",b=c(),matchMedia("(prefers-reduced-motion: reduce)").matches)return _t();oe("chapter").textContent="The first thing you hear",oe("task").textContent="Nikos whispers to Hermes and covers his ears.",yt.replaceChildren(),mo("Skip scene",_t,yt)},yt):(mo("Hear loose bells",()=>J1(p.bells),yt),mo("Hint",()=>{let dt=c1(p.bells);oe("task").textContent="Try cord "+Kl[dt[0]]+" first. "+(dt.length===1?"That\u2019s the last one.":"You\u2019ll need "+(dt.length-1)+" more pull"+(dt.length===2?"":"s")+" after that.")},yt))}function G(){if(p.stage==="lease")Pt(x("Damaris"));else if(["signed","sale"].includes(p.stage))Pt(x("Bion"));else return!1;return!0}function ft(){return["bells","ready"].includes(p.stage)?(u(),y="cords",document.body.classList.add("inScene"),m.hidden=!1,F(),!0):!1}function _t(){y==="walk"&&(g.procession(4.5,.03),y="answer",M=!0,m.hidden=!0,B(x("Nikos")),bt("answer"))}function ht(it,L,yt){if(!yt&&!i.life.shrine&&Math.hypot(n.position.x-Wi[0],n.position.z-Wi[1])<5.7&&(i.life.shrine=!0,w(),g.arrange(p,!0),oe("journal").hidden||U()),S=yt||!f.hidden||!!y||!oe("help").hidden,g.animate(it,L,p.bells),d.update(it),x("Doros").glance>it&&T?.id==="Bion"&&(x("Doros").root.rotation.y=-1.72),!y){if(T&&Math.hypot(T.point[0]-Xi[0],T.point[1]-Xi[1])<2.2&&["Damaris","Nikos","Bion"].includes(T.id)){x("Kore").root.visible=!1;let et=innerHeight<=500&&innerWidth>innerHeight;return{center:[Xi[0]+(et?1.06:.05),1.18,Xi[1]-.15],yaw:2.74,pitch:.141,range:Math.max(6.1,4.65/s.aspect),shift:et?0:Math.min(innerHeight*.19,f.offsetHeight*.46)}}return}x("counter").root.visible=!1;let dt=it-b,pt=s.aspect;if(y==="cords")return x("Doros").root.visible=!1,{center:[Wi[0],2.42,Wi[1]],yaw:0,pitch:.048,range:Math.max(5.32,5.47/pt),shift:Math.min(innerHeight*.175,oe("prompt").offsetHeight*.6)};y==="walk"?(g.procession(dt,L),dt<1&&a().animate(it,L,0,!1,!0),dt>=2&&!oe("task").textContent.startsWith("A boy")&&(oe("task").textContent="A boy puts two figs back in Ione\u2019s basket. She holds them out to him."),dt>=4.56&&_t()):g.procession(Math.max(4.56,dt),L);let Et=innerHeight<=500&&innerWidth>innerHeight,ae=y==="walk"?Math.min(innerHeight*.16,85):Et?0:Math.min(innerHeight*.2,f.offsetHeight*.47),tt=y==="walk"?Qt(dt/4.5,0,1):1;return{center:[Wi[0]+(Et&&y==="answer"?-.4:1.16),1.25,Wi[1]-.4+1.53*tt],yaw:-.12+.24*tt,pitch:.26,range:Math.max(7.9-1.25*tt,7.61/pt),shift:ae}}function Nt(){let it=(yt,dt)=>(dt.project(s),yt.style.left=(dt.x+1)*50+"%",yt.style.top=(1-dt.y)*50+"%",dt),L=oe("beacon");if(y==="cords"&&g.bells.forEach(({pendulum:yt},dt)=>{let pt=yt.getWorldPosition(wt());pt.y-=.88,it(j[dt],pt)}),L.hidden=!!(S||p.visited||p.stage==="bells"&&!i.life.shrine),!L.hidden){let yt=x(ql(p)[0]),dt=it(L,wt(yt.point[0],yt.height?yt.height+.42:3.56,yt.point[1]));L.hidden=dt.z>1||Math.abs(dt.x)>.93||Math.abs(dt.y)>.9}}return{speak:Pt,showJournal:U,bowl(){N0(i.life).id==="bowl"?(B(x("cat")),E.bowl()):(l(),o(i.life.credit?"The cat is asleep. His ears are keeping watch.":"Nikos has been asking who pays for his breakfast.","The cat\u2019s bowl"))},leave:Q,update:ht,project:Nt,atArch:ft,atCounter:G,get locked(){return!!y}}}function Lb(i,t,e){let n=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan(Math.tan(i-n));return Math.sign(s||1)*Math.max(0,.72-Math.abs(s))}function $1(i,t){let e=wt(0,.74,.29),n={yaw:.32,pitch:.759,zoom:1.033},s={...n},r={...n},o=[...t.targets.values()].filter(m=>m.kind==="house"),a=document.getElementById("conversation"),c=document.querySelector("#north svg"),l=0,h=0,u=0,d=0;function f(m,g,x,p){for(let E in r){let R=E==="yaw"?Nn(r[E],s[E]):s[E]-r[E];r[E]+=Math.abs(R)<1e-5?R:R*(1-Math.exp(-(E==="zoom"?15:22)*m))}a.hidden&&(l=0),h+=(l-h)*(1-Math.exp(-6*m)),Math.abs(h-l)<1e-5&&(h=l);let _=r.yaw+h,{pitch:v,zoom:y}=r,b=g.clone();b.y+=.83,e.lerp(b,1-Math.exp(-14*m));let M=(x?16.8:15.28)*y*Qt(1/Math.sqrt(i.aspect),1,1.34);if(p&&(e.set(...p.center),_=p.yaw,v=p.pitch,M=p.range),i.position.copy(e).addScaledVector(wt(D(_)*X(v),D(v),X(_)*X(v)),M),!p){let E=i.position;E.y=Math.max(E.y,Oe(E.x,E.z)+.48);for(let{bounds:R}of o){let k=Math.max(0,R.min.x-E.x,E.x-R.max.x,R.min.z-E.z,E.z-R.max.z),N=Qt(1-k/2,0,1);E.y+=Math.max(0,R.max.y+.44-E.y)*N*N*(3-2*N)}}i.lookAt(e);let T=innerHeight<=500&&innerWidth>innerHeight,A=p?0:T&&!a.hidden?-Math.min(innerWidth*.22,a.offsetWidth*.52):0,S=p?p.shift:!T&&!a.hidden&&innerWidth<=940?Math.min(innerHeight*.155,a.offsetHeight*.46):0,w=1-Math.exp(-9*m);u+=(A-u)*w,d+=(S-d)*w,Math.abs(u)+Math.abs(d)>.05?i.setViewOffset(innerWidth,innerHeight,u,d,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset(),i.updateMatrixWorld(),c.style.transform="rotate("+_+"rad)"}return{update:f,get yaw(){return r.yaw+h},framePair(m,g){l=Lb(s.yaw,m,g)},reset(){l=0,Object.assign(s,n)},zoomBy(m){s.zoom=Qt(s.zoom*m,.37,1.62)},drag(m,g){s.yaw+=h,r.yaw+=h,l=h=0,s.yaw-=m*.007,s.pitch=Qt(s.pitch+g*.005,.23,1.34)}}}function Db(i,t,e){let n=Qt((i-t)/(e-t),0,1);return n*n*(3-2*n)}function K1(i,t,e){let n=(M,T)=>Db(t,M,T),s=(M,T,A,S)=>n(M,T)*(1-n(A,S)),r=s(0,.102,.105,.196),o=s(.096,.214,.235,.385),a=Qt((t-.17)/.192,0,1),c=s(.596,.631,.636,.67)+.45*s(.51,.532,.54,.56),l=s(.627,.702,.718,.829),h=n(.713,.966),u=s(.782,.909,.921,1),d=n(.175,.356)*(1-h),f=1-n(0,.14)+n(.903,1),m=.029*D(e*3.44),g=i==="net",x=i==="rod",p=D(gt*h),_=.105+.164*o+.076*d-.084*r-.155*l-.09*u+m*.42,v=(g?.52:.245)*(r-o*.84)+.23*l-.21*p,y=x?[.54+.37*r+.47*o+.23*d+.2*l,.77+.84*r-.33*o+.57*l+.28*u,.22,.13]:[.29-.54*r+.91*o+.48*d-.32*l+.52*p,1.04+.15*r-.72*o-.47*d+.96*l+.62*u,.32+.35*o-.49*r,.16+(g?.57:.27)*r],b=x?[.36+.34*d+.21*o-.32*l,.96-.45*d+.82*l+.41*p,-.56,.085]:[.32+.33*r+.48*o+.44*l-.19*p,.95-.4*o+.52*p+.16*u,-.34-.21*l,.15];return{right:y,left:b,lean:_,turn:v,breath:m,out:d,ready:f,windup:r,cast:o,bite:c,strike:l,lift:u,flight:a,haul:h,pull:p,pitch:.71+.96*r-.52*o-.35*d-.14*c+.48*l+.17*u+m}}function tg({arms:i,torso:t,head:e},n){t.rotation.set(n.lean,n.turn,-.046-.094*n.windup+.057*n.strike),e.rotation.set(.32-n.lean*.63+.1*n.lift-.16*n.windup,-n.turn*.81,.034);for(let s of i){let[r,o,a,c]=s.a<0?n.right:n.left;s.joint.rotation.set(-r+n.breath,a,c*s.a),s.fore.rotation.set(-o,a*.38,-s.a*.046)}}function eg(i,{look:t,colors:e,features:n,fit:s},r){let o=z(i),{form:a,build:c,beard:l}=t,{skin:h,hair:u}=e,d=s.head*.001;o.scale.set(d*[.934,1,1.098][c],d,d),r.scale.copy(o.scale);let f=n.jaw*(a?.814:1)*[.999,1.075,1.139][c],m=oo(h,"#a63122",a?.56:.225),g=oo(h,"#b13517",.19),x=(a?-155:-183)+(1-n.jaw)*24,p=n.smile,v=[[x,81*f,148,129,99,23,.66],[x+14,96*f,160,145,107,13,.82],[-119,109*f,154,141,98,-21,.94],[-99,113*f,155,139,96,-55,1],[-72,120*f**.5,151,134,111,-91,.94],[-35,141,146,132,115,-121,.91],[-12,145,136,119,105,-140,.82],[7,145,137,112,95,-147,.63],[33,147,151,136,117,-147,.95],[71,148,145,131,102,-137,.99],[115,130,121,102,78,-115,.87],[143,91,88,70,56,-90,.83],[166,38,34,27,17,-35,.9]].map(([S,w,E,R,k,N,O],U)=>{let Q=U<3&&!a?l===3?.62:.89:1,K=[[0,U===4?S+3:S,E,1],[w*.287,S,E-3,.99],[w*.6,U===5?S+5:S,R,.965],[w*.845,U===5?S+8:S,k,.96],[w,U<5?S+(5-U)*4:S,k*.61,.9],[w*.994,S+Math.max(0,5-U)*5,N*.21,.81],[w*.8,S,N*.725,.84],[w*.473,S,N*.953,.9],[0,S,N,.87]];return[...K,...K.slice(1,-1).reverse().map(([nt,ct,bt,Pt])=>[-nt,ct,bt,Pt])].map(([nt,ct,bt,Pt])=>[nt,ct,bt,O*Pt*Q])});Gi(o,h,v);let y=oo(u,"#170f12",.68),b=Re(y,.47);for(let S of[-1,1]){let w=z(o,153*S,-18,29,.41*S);$(w,g,S*6,0,0,38,47,26,!0),$(w,Re(g,.51),S*13,3,22,17,27,7,!0),Me(w,h,[[4*S,-10,24,5],[S*17,6,24,6],[S*6,15,22,4],[S,10,22,1]],5),a&&($(w,bn,11*S,-39,13,10),$(w,Ls,11*S,-53,13,7,15,7));let E=z(r,S*64,0,128,S*.393),R=S===1?7*p:-4,k=a?1.105:1,N=(bt,Pt,Y)=>[bt*S,Pt*k,Y],O=N(42,2,1),U=N(-38,-3,1),Q=[U,N(-14,11+R*.34,9),N(9,13+R*.43,11),N(26,10,6),O],B=[U,N(-14,-12,9),N(10,-12,10),N(27,-5,6),O];Ds(E,"#ffebc9",[B,Q]);let K=z(E,9-4*S,1,12);$(K,"#361c12",0,0,0,13,13,4,!0),$(K,"#150f12",0,1,2,8.4,11,3,!0),$(K,"#fff9df",-3,6,5.2,2.5,2.7,1.4),Me(E,b,Q.map(([bt,Pt,Y],j)=>[bt,Pt,Y+3,[1,3,4,4,a?3:1][j]]),5),Me(E,Re(g,.581),B.map(([bt,Pt,Y],j)=>[bt,Pt-1,Y+1,j&&j<4?1.6:.3]),4),Ds(E,Re(h,.755),[Q,Q.map(([bt,Pt,Y],j)=>[bt,Pt+[4,11,11,10,3][j],Y+1])]);let nt=(a?.74:1)*n.brow,ct=[[-55,42,13,2],[-37,28,15,12],[-23,28,17,14],[7,37+R,14,15],[27,39+R,10,10],[55,19,-9,1]];Me(z(o,S*64,0,128,S*.393),y,ct.map(([bt,Pt,Y,j])=>[bt*S,Pt+(S===1?1:-2),Y+5,j*nt,j*1.17]),6)}kb(o,h,n.nose*(a?.77:1));for(let S of[-1,1]){let w=z(o,S*64,0,128,S*.393);Me(w,Re(h,.65),[[-21*S,-18,5,.7],[4*S,-23,10,1.8],[27*S,-18,7,1.3],[40*S,-11,3,.25]],5)}let M=-94+21*p,T=[[-62,-99,146],[-38,-99,154],[0,-96,157],[36,-94+p*4,155],[63,M-3,147],[79,M+7,140]],A=T.map(([S,w,E],R)=>[S,w-[0,5,8,6,2,0][R],E-[0,1,0,0,1,0][R]]);if(i.userData.lips=T.map(([S,w,E])=>[S*o.scale.x,w*d,E*d]),Ds(o,m,[A,T]),Me(o,Re(m,.256),T.map(([S,w,E],R)=>[S,w,E+1,[1.5,3.45,3.6,3.5,3.15,.55][R]]),6),Me(o,Re(h,.65),[[-21,-113,151,.2],[0,-115,153,2.1],[25,-111,151,.45]],5),Me(o,Re(g,.64),[[52,M+11,148,.3],[72,M+12,144,2],[89,M,132,.3]],5),l===1||l===2)Ub(o,u,f,l);else if(!a||l===3){let S=De(371),w=[];for(let E=0;E<(l===3?1060:795);E++){let R=Math.floor(S()*4),k=Math.floor(S()*4),N=S(),O=S(),U=S()<.5?-1:1,Q=(bt,Pt)=>bt[k][Pt]*(1-N)+bt[k+1][Pt]*N,B=bt=>Q(v[R],bt)*(1-O)+Q(v[R+1],bt)*O,K=B(0)*U,nt=B(1),ct=B(2)+1.41;nt>-112+Math.max(0,Math.abs(K)-66)*.63||nt<x+2||Math.abs(K)<31&&nt>-119||w.push([K-1.95,nt-2,ct],[K+2,nt-1.9,ct],[K+S()*2-1,nt+3.4,ct])}Jt(o,Re(h,l===3?.22:.38),w)}}function kb(i,t,e){let n=[[-66.9,13,153,.64],[-65,16,161+22*e,.72],[-62,24,158+38*e,.78],[-57,27,155+45*e,.99],[-51,25,155+48*e,1.025],[-43,22,155+45*e,1.01],[-17,18,151+29*e,.99],[7,15,151+15*e,.93],[28,19,155,.91],[41,17,142,.86]],s=oo(t,"#b73e26",.27);ke(i,s,n.map(([r,o,a,c])=>[r,o,(a-108)*.5,0,(a+108)*.5,c]),12,([r,o,a,c],l,h)=>[r,o,a-(h===2||h===3?7:0)*Math.sin(2*l)**2,c]);for(let r of[-1,1])$(i,Re(s,.88),r*19,-56,155,11,8,12,!0)}function Ub(i,t,e,n){let s=n===2,r=z(i);r.scale.x=s?e:.46,r.position.z=s?0:4,ke(r,t,[[-211,39,34,0,90,.65],[-176,s?98:79,65,0,94,.87],[-146,119,90,0,72],[-115,119,94,0,64,1.2]],13);for(let o of[-1,1])Me(i,t,[[0,-82,159,6],[o*23,-81,158,10],[o*45,-87,149,9],[o*65,-104,134,3]]),s&&Me(i,t,[[o*132,36,56,21],[o*136,-52,62,24],[o*109*e,-117,81,40],[o*74*e,-151,123,34],[o*31,-171,147,15]])}function ng(i,{look:t,colors:e,fit:n}){let{style:s,build:r}=t;if(s===4)return;let o=z(i),a=n.head*.001;o.scale.set(a*[.934,1,1.098][r],a,a),s===0&&(o.scale.x*=1.061,o.scale.z*=1.022);let c=e.hair,l=De(237),h=(p,_=c,v=[0,0,1])=>Me(o,_,p,7,v),u=oo(c,"#d8aa87",.036);ke(o,Re(c,.78),[[-114,74,39,0,-62],[-51,138,86,0,-65],[21,148,109,0,-45],[93,149,148,0,-9],[148,125,135],[175,65,66]],15);let d=s===1,f=s===2,m=s===3,g=s===5;for(let p of[-1,1])h([[p*115,123,87,29],[p*137,64,73,30],[p*132,20,82,23],[p*128,-28,90,8]],Re(c,.73));let x=g?25:16;for(let p=0;p<x;p++){let _=(p+.11)*Lt/x,v=X(_),y=D(_),b=v*78+34+13*D(p*3.3),M=(A,S,w,E,R=E)=>[D(_+w)*A,S,X(_+w)*A-8,E,R],T=Re(p%4?c:u,.97+.46*l());if(f||g){let A=g&&v<.54,S=[M(84,159,.16,29),M(142,106,.04,30),M(146,b,0,20)];if(A){for(let w=1;w<6;w++)S.push(M(167+8*D(w*2),b-w*(39+p%3*5),-.05+.05*D(w*1.6),w===5?8:17));p%3===0&&$(o,bn,...S[6].slice(0,3),18,10,17)}h(S,T,[y,0,v])}else if(d)h([M(16,156+D(5*_)*7,.18,31),M(111,132+X(_*3)*11,.09,39),M(144,b+17,0,30),M(125,b-34,-.04,6)],T,[y,0,v]);else if(v<.65){let A=m?-169:-63,S=38+l()*21;h([M(99,138,-.14,45),M(142,119,.03,S),M(175,b+60,.088,S*.94),M(m?172:166,b+22,-.036,S*.76),M(m?154:153,b+A+(m?0:19*D(p*4.9)),-.192,24),M(m?181:171,b+A-19,-.33,5)],T,[y,0,v])}}if(f){$(o,c,0,165,-128,101,92,96,!0);for(let p=0;p<7;p++){let _=p*Lt/7;h([[28*D(_),133,-96+35*X(_),30],[74*D(_),157,-121+72*X(_),37],[57*D(_+.5),224,-147+62*X(_+.5),33],[0,237,-139,15]],Re(c,1+.28*(p%2)))}ke(o,bn,[[118,91,79,0,-106],[135,87,77,0,-116]])}if(s===0||m){let p=[[[33,94,56,53],[-19,167,89,58],[-84,162,134,39],[-104,120,138,34],[-134,98,141,26],[-159,120,129,6]],[[-33,122,87,39],[16,134,98,29],[60,149,114,33],[112,182,84,39],[157,164,60,29],[144,126,59,10]],[[43,139,67,39],[81,132,120,32],[117,109,122,33],[135,64,92,21],[130,32,83,3]],[[9,128,13,45],[1,195,64,46],[-51,218,49,37],[-97,175,-16,21]],[[42,142,-4,37],[95,178,-19,46],[132,149,-63,40],[163,114,-61,8]],[[-35,149,-51,30],[-88,174,24,52],[-140,150,40,38],[-164,100,69,29],[-154,71,83,5]],[[-48,138,139,25],[-85,115,161,31],[-87,68,182,19],[-128,39,174,14],[-157,-22,178,11],[-138,-63,172,8],[-106,-51,171,3]],[[-132,93,73,15],[-210,99,130,26],[-232,42,139,16],[-209,22,148,11],[-189,43,142,4]]];for(let[_,v]of p.entries())h(v,Re(_===1||_===5?u:c,_===6?.78:1.26));if(m||(h([[105,83,33,33],[159,87,65,34],[193,114,69,36],[237,100,57,24],[259,55,59,3]],Re(c,1.12)),h([[112,30,-62,29],[182,20,-41,35],[206,57,-8,24],[191,81,7,4]],c),h([[-83,159,62,43],[-170,185,111,36],[-196,146,140,31],[-136,97,169,20],[-143,66,185,6]],Re(c,1.32))),m)for(let _ of[-1,1])h([[_*148,57,47,26],[_*158,-12,91,31],[_*145,-95,109,23],[_*158,-152,73,14],[_*181,-164,67,3]],u)}}var Wf=new Map;function Xf(i,t,e){let n=[i,t,e].join("/");if(Wf.has(n))return Wf.get(n);let s=64,r=384,o=De(842),a=[i,t].map(u=>new Vt(u).getRGB({},je)),c=new Uint8Array(s*r*4);for(let u=0;u<r;u++)for(let d=0;d<s;d++){let f=d/s,m=(u-309)/48,g=Math.abs(f-.5)+Math.abs(m-.5),x=0;m>=0&&m<1?e==="diamonds"?x=g<.38?1:0:e==="borderedDiamonds"?x=m<.14||m>.86||g<.36?1:0:x=m>.82||f<.13||f<.77&&m<.18||f>.64&&f<.77&&m<.64||f>.28&&f<.7&&m>.45&&m<.64||f>.28&&f<.41&&m>.29&&m<.61?1:0:e==="band"&&(m<-.22&&m>-.43||m>1.17&&m<1.26)&&(x=1);let{r:p,g:_,b:v}=a[x],y=e==="borderedDiamonds"?255:255-o()*34-(u+d)%2*14;c.set([p*y,_*y,v*y,255],4*(u*s+d))}let l=new es(c,s,r);l.colorSpace=je,l.wrapS=ts,l.generateMipmaps=!0,l.magFilter=Tn,l.minFilter=wi,l.needsUpdate=!0;let h=new ti({map:l,vertexColors:!0,roughness:.98,flatShading:e==="key"||e==="band",side:we});return Wf.set(n,h),h}function sg(i,t,e,n,s,r,o){let a=[],c=[],l=[],h=[];n.forEach((g,x)=>{for(let p=0;p<=e;p++){let[_,v,y,b]=o(p/e,g);if(a.push(_,v,y),c.push(b,b,b),l.push(p/e*r,g),x&&p){let M=x*(e+1)+p;h.push(M-e-2,M-1,M,M-e-2,M,M-e-1)}}});let u=new ve;u.setIndex(h);let d=new ne(a,3);d.setUsage(El),u.setAttribute("position",d),u.setAttribute("color",new ne(c,3)),u.setAttribute("uv",new ne(l,2));let f=vn(i,u,s);f.name=t;let m=d.array.slice();return u.computeBoundingSphere(),u.boundingSphere.radius+=.39,{pos:d,rest:m,refresh(){d.needsUpdate=!0,(!s.flatShading||!u.attributes.normal)&&u.computeVertexNormals()}}}var F0=i=>i*i*(3-2*i),ig=i=>Math.sign(i)*Math.abs(i)**.79;function rg(i,{fit:t,colors:e,clothing:n}){let{hips:s,depth:r,waist:o,leg:a}=t,c=n.top==="bordered",l=c?.27:.216,h=[0,.095,.21,.33,.475,.62,.76,.88,1],{cloth:u,scarf:d}=e,f=c?"band":"key",m=[];function g(_){let v=_?Xf("#834326","#c08148","diamonds"):Xf(u,d,f),y=sg(i,_?"Apron":"Tunic hem",_?13:38,h,v,_?6:22,(b,M)=>{let T=_?(b-.5)*1.71:b*Lt,A=.052*D(9*T+2.31*M)+.028*X(6*T-M)+.024*D(15*T-M*3),S=1+A*(.62+.38*M),w=F0(ao((M-.09)*1.83)),E=o*1.035+(s*.53+a*.111+.016-o*1.035)*w+.013*M,R=r*(.946+.352*M),k=S*(_?1.086:1);return[ig(D(T))*E*k,.08-(l+.08)*M+.009*D(3*T+1)*M,ig(X(T))*R*k,.53+.48*M+A*3.71]});m.push(y)}g(!1),n.top==="apron"&&g(!0);let x=NaN,p=NaN;return(_,v)=>{if(!(Math.abs(_-x)+Math.abs(v-p)<25e-5)){x=_,p=v;for(let y of m){let{rest:b,pos:M}=y;for(let T=0;T<b.length;T+=3){let A=b[T],S=b[T+1],w=b[T+2],E=w<0?-1:1,R=Math.max(0,E*_),k=Math.max(0,E*v),N=Math.max(R*F0(ao(.84-A/(s*1.27))),k*F0(ao(.84+A/(s*1.27)))),O=ao((.056-S)/(.056+l)),U=D(N),Q=ao(Math.abs(w)/r),B=U*O;M.array[T]=A*(1+.05*B),M.array[T+1]=S+B*Q*(.63*Math.abs(w)+.343*l*U),M.array[T+2]=w+E*(B*(.079+l*.73)+.089*Math.max(0,a-1)*U*F0(ao((.069-S)/.057)))*Math.min(1,Math.abs(w)/(.54*r))}y.refresh()}}}}function og(i,{fit:t,colors:e}){let{shoulder:n,depth:s}=t,r=Array.from({length:16},(c,l)=>l/15),o=Xf(e.scarf,e.cloth,"borderedDiamonds"),a=sg(i,"Mantle",36,r,o,16,(c,l)=>{let h=c*2-1,u=X(h*14+.48*D(l*3+h))+.34*D(24*h+l),d=1-Math.exp(-l*19),f=n*(.66+.18*d+.17*l)+.092*l;return[h*f,.639-l*(.834-.072*h*h)+.009*u*l,-s*(1.056+.234*d-.179*h*h)-.052*l-.019*u*d,.8+.16*u+.086*l]});return(c,l,h,u)=>{let{pos:d,rest:f}=a;for(let m=0;m<r.length;m++){let g=r[m],x=g*g,p=.085+.23*l+.21*h+.048*D(2.6*c-4*g)+.061*l*X(u*2-4*g);for(let _=0;_<=36;_++){let v=(m*37+_)*3,y=D(c*3+_*.34-g*4);d.array[v]=f[v]+x*(.031*D(c*1.77-g*4)+l*.056*D(u-3*g)),d.array[v+1]=f[v+1]+x*(p*p*.56+.012*y),d.array[v+2]=f[v+2]-x*(p+.039*y)}}a.refresh()}}function Nb(i,{fit:t}){let{waist:e,depth:n}=t;ke(i,Hi,[[.066,e*1.108,n*1.031,0,0,.7],[.078,e*1.124,n*1.05],[.125,e*1.114,n*1.041],[.134,e*1.095,n*1.041,0,0,1.3]],18);let s=z(i,-.012,.099,n*1.066,-.054);s.scale.setScalar(.834);for(let r of[-1,1])V(s,bn,0,r*.029,0,.092,.011,.012),V(s,bn,r*.042,0,0,.012,.059,.012),V(s,r>0?Ls:kn,r*.071,0,-.009,.01,.062,.019);V(s,Ls,.024,0,.009,.044,.007,.008);for(let r=0;r<3;r++){let o=.46+.122*r;$(i,bn,D(o)*e*1.124,.106,X(o)*n*1.055,.0058)}}function Fb(i,{fit:t,look:e}){let{waist:n,shoulder:s,depth:r}=t,o=n+.054,a=r*.741;for(let l of[-1,1]){let h=e.form&&l>0?.035:0,u=[[-s*.679,.59,r*.756],[-s*.51,.452,r*.994+h],[-s*.21,.361,r*1.14+h],[-.003,.298,r*1.15+h*.48],[n*.41,.223,r*1.126],[n*.748,.163,r*1.055],...l>0?[[o-.026,.122,a+.019],[o+.009,.087,a+.014]]:[[n*.952,.128,r*.58],[n*1.104,.108,r*.29],[n*1.122,.097,-r*.17],[o-.012,.074,-a+.032]]];Ds(i,kn,u.map(([d,f,m],g)=>[-1,-.84,.84,1].map((x,p)=>[d+x*(g>5?.009:.021)*t.arm**.32,f+x*(g>5?.021:.014)*t.arm**.32,(m+(p===1||p===2?.017:.014)-(l<0?.019:0))*l,[.41,.94,.76,.35][p]])))}let c=z(i,o,-.007,a,1.196);c.rotation.z=.19,c.scale.set(.744*t.arm**.37,1.072,.75*t.arm**.44);for(let l=-4;l<=4;l++)V(c,Re(kn,1.71),l*.021,.011,.077-.017*Math.abs(l/4)**1.7,.009,.003,.004);for(let l of[-.024,.024])V(c,bn,l,.119,.034,.005,.055,.008);for(let l of[.092,.147])V(c,Ls,0,l,.034,.051,.006,.008);V(c,kn,0,.12,.027,.043,.062,.014),c.rotation.x=-.066,ke(c,Hi,[[-.104,.086,.038],[-.087,.121,.057],[.058,.117,.057],[.089,.105,.041]],10),ke(c,kn,[[-.013,.106,.048,0,.021,.7],[.012,.125,.057,0,.019],[.084,.121,.055,0,.016,1.12],[.101,.104,.044,0,.004]],10),V(c,Hi,0,-.019,.076,.041,.11,.014),V(c,bn,0,-.026,.084,.038,.031,.009),V(c,Ls,0,-.023,.088,.025,.014,.006);for(let l of[-1,1])$(c,bn,l*.089,.017,.058,.006)}function Ob(i,{colors:t,fit:e,look:n,clothing:s}){let{cloth:r,skin:o}=t,{arm:a,waist:c,shoulder:l,depth:h,neck:u}=e;if(ke(i,r,[[.081,c*.98,h*.964,0,0,.64],[.125,c*1.072,h*1.032,0,0,.66],[.158,c*1.18,h*1.11,0,0,1.045],[.198,c*1.092,h*1.074],[.248,c*1.039,h*1.035],[.341,l*.918,h*1.099,0,.01],[.424,l,h*1.126,0,n.form?.028:.008],[.512,l*1.036,h],[.572,l*.886,h*.836,0,-.003,.9],s.neck?[.612,.107,.101,0,-.002,.74]:[.608,.104*e.head,.09*e.head,0,-.006,.8]],18,([d,f,m,g],x,p,_)=>{let v=[0,0,1,.882,.81,.54,.36,.23,.3,0][p],y=D(7*x+p*1.12)*.084+D(5*x-p*.42)*.066;return[d*(1+v*y),f+v*(D(x*3+p)*.026+X(x*5)*.016),m*(1+v*y),g*(1+v*y*2.82)*(p===7?.7:p===6?.86:1)]}),ke(i,o,[[.537,.102,.098,0,0,.71],[.608,.106*e.head,.092*e.head,0,-.006,.86],[.65+u,.085*e.head,.085*e.head,-.014,.013,.56],[.705+u,.08*e.head,.085*e.head,-.014,.014,.51]],12,([d,f,m,g],x,p)=>[d,f,m,g*(.91+.14*X(4*x+p*.65))]),s.top==="apron"){let d=[[.086,c*.854,h*1.047],[.154,c*.921,h*1.117],[.251,c*.866,h*1.183],[.435,l*.55,h*1.157],[.473,l*.49,h*1.136]];Ds(i,kn,d.map(([f,m,g])=>[-1,-.54,0,.54,1].map(x=>[x*m,f,g*(1-.285*x*x)+(f<.2?.006:n.form?.042:.014)])));for(let f of[-1,1])Me(i,Hi,[[f*l*.475,.426,h*1.022+(n.form?.044:.018),.021,.009],[f*l*.52,.515,h*.935,.021,.008],[f*l*.55,.573,h*.71,.021,.008],[f*l*.56,.604,0,.021,.009],[f*l*.55,.573,-h*.75,.021,.009],[f*l*.52,.51,-h*.93,.021,.009],[f*l*.503,.404,-h*1.026,.021,.009],[f*c*.651,.251,-h*.91,.021,.009],[f*c*.722,.108,-h*.847,.021,.009]]),$(i,bn,f*l*.375,.447,h*.977+(n.form?.048:.029),.009)}}function Bb(i,{fit:t,colors:e,clothing:n}){let{shoulder:s,depth:r}=t,{scarf:o}=e;ke(i,Re(o,.92),[[.518,s*.79,r*1.07,0,-.015,.52],[.565,s*.941,r*1.194,0,-.012,.87],[.617,s*.901,r*1.183,0,-.015,.93],[.641,s*.74,r*1.052,0,-.006,1.06],[.642,.089*t.head,.094*t.head,0,-.002,.81]],20,([u,d,f,m],g,x)=>[u,d-.021*X(g)+.009*D(3*g+x*.5),f,m]);let a=n.neck==="sash"?.62:1,c=[[.63,.063,.01,.5],[.88,.153,.022,.61],[1,.169,.018,.74],[1.04,.133,.02,1.11],[.989,.109,.003,.86],[.968,.116,-.031,.52],[1.017,.079,-.04,.93],[.936,.049,-.04,1.16],[.834,.045,-.023,.82],[.821,.023,.018,.92],[.776,.005,.018,1.17],[.69,.003,.01,.79],[0,.032,0,.49],[0,.086,0,.47]].map(([u,d,f,m],g)=>Array.from({length:24},(x,p)=>{let _=p*Lt/24,v=D(_),y=X(_),b=Math.max(0,y),M=Math.max(0,-y),T=D(5*_+g*.31)*.029+.032*X(3*_+g*.5),A=u*(1+T),w=.642+.041*v**6+.046*M+.014*D(3*_+.25)+.009*X(6*_)+f*v*b*1.43-d*a*(.376+.82*b**3),E=u?s*A*1.067:t.head*.078,R=u?r*A*(1.364+.063*b):t.head*.079;return[v*E,w,y*R,m*(.938+T*2)]}));if(Gi(i,o,[...c,c[0]],{cap:!1}),n.neck==="shawl")for(let u of[-1,1])Ds(i,Re(o,u===1?.96:.68),[0,.17,.45,.78,1].map(d=>[-1,-.64,-.21,.25,.74,1].map((f,m)=>[s*(.731+d*.209)+(.009+.056*d)*f+u*.022*d,.563-d*(u===1?.185:.231)+.008*f,r*(1.024-.134*d)+.003+.063*Math.min(1,3*d)+d*(u*.018+.025*X(6*f+.91*d)),[.73,1.09,.9,.64,.96,.77][m]])));let l=z(i,s*.754,.563,r*1.082+.037,.747);$(i,Re(o,.844),s*.674,.567,r*.924,.053,.045,.039,!0);let h=Qt(s/.29,.78,1.17);l.scale.set(h,h,h*.72),l.rotation.x=-.245,$(l,Hi,0,0,0,.054,.057,.024,!0),$(l,bn,0,0,.008,.049,.052,.025,!0),$(l,Ls,-.004,.004,.018,.039,.041,.022,!0),$(l,bn,-.004,.002,.021,.033,.035,.022,!0);for(let u=0;u<10;u++)$(l,Ls,.024*D(u*Lt/10),.024*X(u*Lt/10),.037,.003)}function ag(i,t){let{clothing:e,colors:n,fit:s}=t;if(ni(i,e.top,o=>{Ob(o,t),Nb(o,t),e.bag&&Fb(o,t),e.neck&&Bb(o,t)}),e.neck==="mantle")return og(i,t);if(!e.neck)return()=>{};let r=z(i,s.shoulder*.55,.617,-s.depth*.99);return ni(r,"Scarf ends",o=>{for(let a of[1,-1]){let c=[0,.22,.63,.87,1].map(l=>[-1,-.64,-.18,.27,.74,1].map((h,u)=>[(.045+.013*l)*h-.057*l+a*.017*l,-l*(a===1?.224:.183)-.022*h*l,-.008-.082*l+.019*X(h*6+l)+a*.012,u%2?.81:1]));Ds(o,Re(n.scarf,a>0?.71:1.04),c)}}),(o,a,c,l,h)=>{r.rotation.x=.068+.159*a+.241*c+.044*D(o*3.2+l)*(.45+.55*a),r.rotation.z=.044*h*a}}function Hs(i,t={},{ground:e=!0,motion:n={}}={}){let s=v1(t),{fit:r}=s,o=z(i),a=z(o),c=z(a),l=z(c);a.scale.setScalar(r.height),l.scale.y=r.torso;let h=z(l,-.014,.626+r.neck+.148*r.head,.031);h.scale.y=r.cranium;let u=z(h);u.name="Lids",h.name="Head",h.userData.unit=r.head*.001,ni(h,"Portrait",p=>{eg(p,s,u),ng(p,s)}),Bt(u);let d=ag(l,s),f=rg(c,s),m=[-1,1].map(p=>Gm(l,p,s)),g=[-1,1].map(p=>Wm(c,p,s));e&&os(o,0,.018,0,1.032,.559);let x=Jm({pelvis:c,torso:l,head:h,eyes:u,arms:m,legs:g,drape:f,tail:d,fit:r},n);return x(0,0),{root:o,motion:n,rig:{arms:m,legs:g,drape:f,torso:l,head:h,pelvis:c,fit:r},animate(...p){for(let _ of m)_.relax();x(...p)},angle(p){tg({arms:m,torso:l,head:h},p)},grip(p,_,v){return m[p==="left"?1:0].grip(_,v)},carryTorch(p,_=wt(0,1,0)){let{joint:v,fore:y}=m[1];return v.rotation.set(-.37+.025*Math.sin(p*3.12),-.23,.44),y.rotation.set(-1.72+.032*Math.cos(p*2.71),.07,.05),m[1].grip(_,.043)},reachForward(p){for(let{a:_,joint:v,fore:y,wrist:b}of m)v.rotation.x=-.5*p,v.rotation.z=_*(.12-.36*p),y.rotation.x=-.32-.87*p,b.rotation.z=_*1.3*p},coverEars(p){for(let{a:_,joint:v,fore:y,wrist:b}of m){let M=wt(0,-1,0),T=v.quaternion.clone(),A=T.clone().setFromUnitVectors(M,wt(.165*_,-.022,.27).normalize()),S=T.clone().setFromUnitVectors(M,wt(-.174*_,.174,-.173).normalize()),w=T.clone().setFromUnitVectors(M,wt(-.29*_,.87,-.36).normalize());v.quaternion.slerp(A,p),y.quaternion.slerp(A.invert().multiply(S),p),b.quaternion.slerp(S.invert().multiply(w),p)}},height:r.height*(.92+l.scale.y*(h.position.y+r.head*.239)),sockets:{head:h,torso:l,pelvis:c,rightHand:m[0].wrist,leftHand:m[1].wrist,rightFoot:g[0].foot,leftFoot:g[1].foot}}}function lg(){let i=new ws,t=new As(-1,1,1,-1,.1,25),e=document.createElement("canvas");e.width=e.height=768;let n=e.getContext("2d"),s=n.createRadialGradient(301,270,19,330,328,612);s.addColorStop(0,"#f6e2d1"),s.addColorStop(.67,"#e5cab6"),s.addColorStop(1,"#c59e89"),n.fillStyle=s,n.fillRect(0,0,768,768),i.background=new An(e),i.background.colorSpace=je;let r=new Bi("#fff0da",2.84);r.position.set(2.37,5.3,5.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.6,bottom:-2,near:1,far:15}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-26e-5,r.shadow.normalBias=.0045;let o=new Bi("#ffd39e",2.41);o.position.set(-3,4,-4),i.add(r,o,new Ts("#f8f5ff","#f1b891",1.61));let a=new me(new ln(16,16),new xl({opacity:.222,color:"#744b32",depthWrite:!1}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a);let c=1,l=new me(new Oi(.439,.467,64),new Ae({color:11032366,side:we}));l.rotation.x=-Math.PI/2,l.scale.y=1.36,i.add(l);let h=1.29;function u(f){let m=t.left+f/innerWidth*(t.right-t.left),g=1+Math.round(m/h);if(g>=0&&g<=2)return g}function d(f,m,g,x,p){l.visible=p!==void 0,l.visible&&l.position.set((p-1)*h,.009,0);let _=innerWidth,v=innerHeight,y=document.getElementById("editor").getBoundingClientRect(),b=y.width>_*.74?_:y.left,M=document.getElementById("preview").getBoundingClientRect().top;c+=(1-Math.exp(-18*x))*(g-c);let T=Math.min(M/(m+.263),b/(l.visible?4.05:1.84))/c,A=Qt(1-c,0,.74)*m*.522,S=m*.5+A;t.left=-.5*b/T,t.right=t.left+_/T,t.top=M*.5/T,t.bottom=t.top-v/T,t.position.set(0,S+.478,6),t.lookAt(wt(0,S,0)),t.updateProjectionMatrix(),f.render(i,t)}return{scene:i,render:d,spacing:h,pickBuild:u}}function zb(i){let t=z(i);$(t,"#efefdb",0,0,0,.09,.085,.256),$(t,"#fff7da",0,.072,.18,.068),ut(t,"#f8b643",[0,.053,.215],[0,.045,.339],.036,.005,5),Jt(t,"#e5eee8",[[0,0,-.12],[-.11,.024,-.374],[.106,.035,-.374]]),Bt(t);let e=[-1,1].map(n=>{let s=z(t);return Jt(s,"#e9e4ce",[[0,0,.141],[n*.35,.095,.06],[0,0,-.107],[n*.35,.095,.06],[n*.32,.057,-.123],[0,0,-.107]]),Jt(s,"#37464a",[[n*.35,.095,.06],[n*.65,.036,-.237],[n*.32,.057,-.123]]),Bt(s),s});return(n,s,r,o,a,c)=>{t.position.set(s,r,o),t.rotation.set(0,a,c,"YXZ");let l=.54*D(n*8.83)*Math.max(0,D(n*1.48))**2;e[0].rotation.z=-l,e[1].rotation.z=l}}function Vb(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,1,32,32,31);s.addColorStop(0,"#fff"),s.addColorStop(1,"#fff0"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new ve,o=[[41,3,-11.92],[44.12,1.38,-5.76],[95,Oe(95,35.81)+.46,35.81],[3,Oe(3,-50)+10.22,-50]],a=new Je(new Float32Array(o.length*12*3),3);r.setAttribute("position",a);let c=new Je(new Float32Array(a.count),1);r.setAttribute("density",c);let l=new Yr({color:"#e5dfd1",map:new An(e),transparent:!0,size:1.69,depthWrite:!1});l.onBeforeCompile=u=>{u.vertexShader=`attribute float density; varying float fade;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 fade=density;`),u.fragmentShader=`varying float fade;
`+u.fragmentShader.replace("#include <map_particle_fragment>",`#include <map_particle_fragment>
 diffuseColor.a*=fade;`)};let h=new lr(r,l);return h.frustumCulled=!1,i.add(h),u=>{l.opacity=1-t.value*.73;for(let[d,[f,m,g]]of o.entries())for(let x=0;x<12;x++){let p=(x/12+u*.257)%1;a.setXYZ(d*12+x,f+p*p*2.89+.22*D(x+u*2)*p,m+p*3.19,g+.54*p+.19*X(x+u*1.43)*p),c.setX(d*12+x,.29*D(p*3.14)*(1-p))}a.needsUpdate=c.needsUpdate=!0}}function cg(i,t){let e=Vb(i,t),n=Array.from({length:9},()=>zb(i)),s=De(445),r=new ve,o=[];for(let h=0;h<210;h++)o.push(s()*25,s()*4,s()*25);r.setAttribute("position",new ne(o,3));let a=new lr(r,new Yr({color:"#ffeb97",onBeforeCompile(h){h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));`)},size:.038,transparent:!0,opacity:.68,depthWrite:!1}));i.add(a);let c=new _n({uniforms:{night:t},side:En,depthWrite:!1,vertexShader:`varying vec3 direction;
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
     }`}),l=vn(i,new jr(66,32,16),c);return l.castShadow=l.receiveShadow=!1,l.renderOrder=100,l.frustumCulled=!1,(h,u)=>{Ll.value=h,l.position.copy(u),e(h),a.material.opacity=.68+.28*t.value,a.material.size=.052+.036*t.value;let d=r.attributes.position;for(let f=0;f<d.count;f++){let m=f*3,g=(v,y)=>v-25*Math.round((v-y)/25),x=g(o[m]+.64*h+.27*D(h+f),u.x),p=g(o[m+2]+.17*h+.23*X(f*.48+h),u.z),_=Oe(x,p)+o[m+1]+D(f+h)*.24;d.setXYZ(f,x,x>46||Math.abs(p)>22?_:-4,p)}d.needsUpdate=!0,a.frustumCulled=!1;for(let f=0;f<n.length;f++){let m=h*(.22+.014*f)+f*1.8,g=-6+X(m)*(9+f%3),x=(f<4?0:f<7?-39:39)+D(m)*13;n[f](h+4*f,g,4.51+t.value*18+.61*(f%4)+1.26*X(m*2),x,Math.atan2(-D(m)*(9+f%3),X(m)*13),.24+.09*D(m*3))}}}var tc={Kore:{speed:1.24,stops:[[1.82,8.97,.3,1.55],[-2.62,8.93,3.2,-1.38],[-1.34,5.62,2.2,-2.69],[2.17,4.11,1.2,0],[5.97,9.31,3.7,0]]},Doros:{speed:1.31,stops:[[4.11,-2.38,2.1,-1.94],[.88,-.63,1,-1.37],[-1.43,.16,4.1,-.96],[.68,-1.53,1.54,.78]]},Phaon:{speed:1.47,stops:[[9.21,1.28,.2,1.57],[13.34,2.36,.46,1.31],[19.73,1.74,2.23,2.67],[24.58,5.23,.4,0],[21.7,10.39,5,0],[22.79,1.02,.7,-1.56],[15.42,2.41,.4,-1.6]]},Cleo:{speed:1.21,stops:[[41.26,-8.62,3.4,Math.PI],[41.89,-5.69,2.7,1.5],[37.08,-3.44,1,-1.2],[37.63,-8.31,3.1,2.71]]},Simo:{speed:1.54,stops:[[36.1,5.32,.8,Math.PI],[36.54,-1.07,1,1.54],[44.43,1.5,3.17,1.4],[37.18,2.24,.8,0],[38.74,9.91,5.8,.82]]},Lydos:{speed:1.28,stops:[[11,-32,1.23,.62],[16.2,-30.58,4.7,0],[21,-34.92,.5,1.24],[30,-36.52,3.14,1.57],[19.3,-33.47,1.07,-1.67]]},Thessa:{speed:1.16,stops:[[47.61,13.6,2.51,1.52],[48.62,6.27,.88,1.46],[57.71,6.17,.4,0],[58.66,14.32,4.19,-1.67],[57.31,24.08,2.95,-1.34],[50.07,23.17,1.33,Math.PI]]},Melas:{speed:1.42,stops:[[66.7,-28,1.48,1.48],[82.32,-27.96,3.1,1.91],[87.56,-31.69,2.91,Math.PI],[82.53,-27.63,.35,-1.58]]},Tima:{speed:1.39,stops:[[33.67,32,.41,-1.57],[22.3,33.01,2.7,0],[17.57,36.16,2.3,-1],[24.12,42.26,.62,1.57],[38.14,43.71,4.9,.22]]}},ls=([i,t],[e,n])=>Math.hypot(e-i,n-t),Ia=([i,t],[e,n],s)=>[i+s*(e-i),t+s*(n-t)];function hg(i,t){let e=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],o=t[s],a=t[s+1],c=ls(r,o),l=ls(o,a),h=Math.min(.78,.41*c,.41*l);if(h<.05){e.push(o);continue}let u=Ia(o,r,h/c),d=Ia(o,a,h/l),f=[u];for(let m=1;m<=6;m++){let g=m/6;f.push(Ia(Ia(u,o,g),Ia(o,d,g),g))}f.every((m,g)=>i.clear(g?f[g-1]:e.at(-1),m))&&i.clear(d,a)?e.push(...f):e.push(o)}e.push(t.at(-1));let n=[0];for(let s=1;s<e.length;s++)n.push(n[s-1]+ls(e[s-1],e[s]));return{length:n.at(-1),at(s){for(let r=1;r<e.length;r++)if(n[r]>s)return Ia(e[r-1],e[r],(s-n[r-1])/(n[r]-n[r-1]));return e.at(-1)}}}function Hb(i,t,e,n){let s=ls(t,e);if(s<.86||s>2.32||ls(n,e)<1.3)return;let r=(e[0]-t[0])/s,o=(e[1]-t[1])/s,c=(n[0]-t[0])*o-(n[1]-t[1])*r<0?-1:1;for(let l of[c,-c]){let h=g=>[e[0]+r*g+l*o*1.04,e[1]+o*g-l*r*1.04],u=h(-.54),d=h(.62);if(!i.clear(t,u)||!i.clear(u,d)||!i.clear(d,n))continue;let f=hg(i,[t.slice(),u,d,n]),m=!0;for(let g=0;g<=f.length;g+=.071)if(ls(f.at(g),e)<.88){m=!1;break}if(m)return f}}function ug(i,{stops:t,speed:e}){let n=t.map(([l,h],u)=>{let[d,f]=t[(u+1)%t.length];return hg(i,[[l,h],...i.route([l,h],[d,f])])}),s=0,r=0,o=t[0][2],a=0,c=null;return(l,h,u,d)=>{let f=l.point,m=l.root.rotation.y;if(d)return a=0,[0,m];let g=c??n[s],x=[u.x,u.z],p=ls(x,f);!c&&o<=0&&p<2.32&&ls(x,g.at(r+p))<.82&&(c=Hb(i,f,x,g.at(g.length)),c&&(g=c,r=0));let v=(A=>{let[S,w]=g.at(r+A);return Math.atan2(S-f[0],w-f[1])})(.42);if(o>0)return o-=h,[0,o<.235?v:t[s][3]];let y=g.length-r,b=Nn(m,v);a=Math.min(e,a+h*2.83,Math.sqrt(4.2*y));let M=Math.min(y,a*h*Math.max(0,Math.cos(b))),T=g.at(r+M);return ls(x,T)<.805&&ls(x,T)<p?(a=0,[0,Math.atan2(u.x-f[0],u.z-f[1])]):(r+=M,f[0]=T[0],f[1]=T[1],y-M<1e-6&&(c=null,r=a=0,s=(s+1)%t.length,o=t[s][2]),[M,v])}}var fg="#32303a",O0="#9e422d",go="#f0d19b";function dg(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s);let r=new An(n);return r.colorSpace=je,r.anisotropy=4,new ti({map:r,transparent:!0,roughness:1,depthWrite:!1})}function Gb(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,1),i.fillStyle=fg,i.strokeStyle=fg,i.lineWidth=10,i.lineCap="round";let s=new Path2D("M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z");i.fill(s),i.stroke(new Path2D("M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50")),i.fill(new Path2D("M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z")),i.strokeStyle=go,i.lineWidth=2,i.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75")),i.restore()}function pg(i,t,e,n,s){let r=dg(1024,256,o=>{o.fillStyle=O0,o.fillRect(0,208,1024,46),o.fillStyle=go;for(let a=0;a<20;a++)o.save(),o.translate(a*52,212),o.fill(new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z")),o.restore();for(let a=0;a<7;a++)Gb(o,64+a*146,123,a<4?1:-1)});vn(i,new ln(s,s/4),r,t,e,n).castShadow=!1}function mg(i,t,e){let n=dg(768,768,r=>{r.translate(384,384);let o=(c,l)=>{r.fillStyle=l,r.beginPath(),r.arc(0,0,c,0,Lt),r.fill()};o(382,O0),o(373,go),o(364,O0),o(293,go),o(281,O0),o(274,go),r.fillStyle=go;for(let c=0;c<28;c++)r.rotate(Lt/28),r.fill(new Path2D("M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z"));for(let c=0;c<2;c++)r.rotate(gt),r.fillStyle="#344256",r.fill(new Path2D("M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z")),r.fillStyle=go,r.fillRect(-137,-18,9,8),r.translate(0,116);r.resetTransform();let a=De(53);for(let c=0;c<768;c+=8)for(let l=0;l<768;l+=8)r.fillStyle=a()>.5?"#ffffff14":"#602b0619",r.fillRect(c,l,8,8),r.fillStyle="#9e83665c",r.fillRect(c,l,1,8),r.fillRect(c,l,8,1)}),s=vn(i,new Zr(1.88,72),n,t,.011,e);return s.rotation.x=-gt/2,s.castShadow=!1,s}function ec(i){let t=De(),e=new Uint8Array(256*256);for(let s=0;s<e.length;s++)e[s]=t()*255;let n=new es(e,256,256,oa);n.magFilter=Tn,n.minFilter=Bu,n.generateMipmaps=!0,n.wrapS=n.wrapT=ts,n.needsUpdate=!0,i.onBeforeCompile=s=>{s.uniforms.sand={value:n},s.uniforms.weather=Ll,s.vertexShader=`varying vec3 local; varying vec3 worldAt; varying vec3 facet;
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
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`)}}var gg=Nl.flatMap((i,t)=>i.slice(1).map(([e,n],s)=>{let[r,o]=i[s],a=e-r,c=n-o;return{x:r,z:o,a,b:c,len:a*a+c*c,r:t<4?1.47:1}}));function _o(i,t){let e=20;for(let n of gg){let s=i-n.x,r=t-n.z;if(Math.abs(s)>Math.abs(n.a)+e+2||Math.abs(r)>Math.abs(n.b)+e+2)continue;let o=Qt((s*n.a+r*n.b)/n.len,0,1);e=Math.min(e,Math.hypot(s-o*n.a,r-o*n.b)-n.r)}return e}var nc=(i,t,e)=>Object.values(Tf).some(([n,s,r])=>Math.hypot(n-i,s-t)<r+e),xo=-10,yo=-80,Pa=136,La=160;function Wb(i){let t=document.createElement("canvas"),e=16;t.width=Pa*e,t.height=La*e;let n=t.getContext("2d",{willReadFrequently:!0}),s=De(3929);n.scale(e,e),n.translate(-xo,-yo);function r(c,l,h,u){let d=n.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,u),d.addColorStop(.44,u+"aa"),d.addColorStop(1,u+"00"),n.fillStyle=d,n.fillRect(c-h,l-h,2*h,2*h)}n.fillStyle="#afaa5d",n.fillRect(xo,yo,Pa,La);for(let c=0;c<5200;c++){let l=xo+Pa*s(),h=yo+La*s(),u=s()+.16*X(l*.31)+.19*D(h*.24+l*.32),d=l<3?"#d6b175":l>87&&h>-17&&h<25?"#b9a07b":h<-36&&l>25&&l<71?"#76844c":Math.abs(l-75)<8?"#899c49":u<.36?"#9da355":u<.73?"#b9af60":"#cbaf67";r(l,h,.7+4*s(),d)}for(let[c,l,h]of Object.values(Tf))r(c,l,h+1.3,"#c5a265");for(let[c,l,h,u]of Fl){n.fillStyle="#bc8f48",n.fillRect(c-h/2,l-u/2,h,u),n.fillStyle="#977039";for(let d=0;d<h;d+=.32)n.fillRect(c-h/2+d,l-u/2,.064,u)}for(let[c,l,h]of ya)n.fillStyle="#a57b44",n.fillRect(c-.48,l-h/2,.96,h),n.fillStyle="#98713d",n.fillRect(c-.22,l-h/2,.44,h);n.lineCap=n.lineJoin="round";for(let[c,l]of[[1.25,"#b6985f55"],[.68,"#caa86abf"],[.16,"#d5b278"],[-.42,"#dec08b"]])for(let[h,[u,...d]]of Nl.entries()){n.strokeStyle=l,n.lineWidth=(h<4?2.94:2)+c,n.beginPath(),n.moveTo(...u);for(let f of d)n.lineTo(...f);n.stroke()}for(let{x:c,z:l,a:h,b:u,r:d,len:f}of gg){n.save(),n.translate(c,l),n.rotate(Math.atan2(u,h));for(let m=0;m<Math.sqrt(f)*29;m++){let g=s()*Math.sqrt(f),x=(s()-.5)*2*d;n.fillStyle=m%3?"#8a5e363b":"#f8dfb78d",n.fillRect(g,x,.046+s()**3*.283,.045+s()*.05)}n.restore()}for(let c=0;c<52500;c++){let l=xo+Pa*s(),h=yo+La*s();n.fillStyle=c%3?"#77522c27":"#ffedb74a",n.beginPath(),n.ellipse(l,h,.042+.137*s(),.03+.07*s(),s()*Lt,0,Lt),n.fill()}for(let[c,l,h,u]of i){n.save(),n.translate(c,l),n.scale(h,u);let d=n.createRadialGradient(0,0,0,0,0,1.56);d.addColorStop(0,"#442814c9"),d.addColorStop(.5,"#52352073"),d.addColorStop(1,"#52352000"),n.fillStyle=d,n.fillRect(-1.56,-1.56,3.12,3.12),n.restore()}let o=new An(t);o.colorSpace=je,o.anisotropy=4;let a=new ti({map:o,roughness:1});return ec(a),a}function Xb(i,t){let e=Wb(t),n=[];for(let s=xo;s<xo+Pa;s+=16)for(let r=yo;r<yo+La;r+=16){let o=[],a=[],c=[];for(let u=0;u<=32;u++)for(let d=0;d<=32;d++){let f=s+d*.5,m=r+u*.5,g=Oe(f,m);if(f<Ye.west&&(g-=Math.min(2,(Ye.west-f)*(m>=Ye.north&&m<=Ye.south?3.2:1.5))),Af(f,m)&&(g=Math.min(-.061,g)),o.push(f,g,m),a.push((f-xo)/Pa,1-(m-yo)/La),!d||!u||Ol(f-.25,m-.25))continue;let x=u*33+d;c.push(x-34,x-1,x-33,x-1,x,x-33)}if(!c.length)continue;let l=new ve;l.setAttribute("position",new ne(o,3)),l.setAttribute("uv",new ne(a,2)),l.setIndex(c),l.computeVertexNormals();let h=vn(i,l,e);h.castShadow=!1,n.push(h)}return n}function qb(i,t){let e=De(107),n=new Map,s=new ti({vertexColors:!0,side:we,roughness:.98});s.onBeforeCompile=a=>{a.uniforms.breeze=t,a.vertexShader=`uniform float breeze; attribute float tip;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     float gust=sin(position.x*.93+position.z*.57-breeze*1.76)+.47*sin(position.z*2.3-breeze*2.8);
     transformed.xz+=tip*vec2(.19,.07)*gust;
   `)};let r=["#7a8935","#a2aa45","#b9ba54","#d4be60","#cc9d44","#89934a","#fff1c1","#c74624","#cf924a","#869b49","#738038","#e8cc71","#ae8241"].map(a=>new Vt(a));function o(a,c,l,h,u,d=!1){let f=Math.floor(a/12)+32*Math.floor(c/12);n.has(f)||n.set(f,{p:[],c:[],t:[]});let{p:m,c:g,t:x}=n.get(f);function p(_,v,y,b,M,T){m.push(_,v,y),g.push(b.r*M,b.g*M,b.b*M),x.push(T)}for(let _=0;_<u;_++){let v=e()*Lt,y=l*e()*.86,b=l*(.53+e()*.67),M=.033+b*.079,T=a+y*X(v),A=c+y*D(v),S=Oe(T,A)-.021;if(Math.abs(T-Ge.x)<4.93&&Ge.crossings.some(O=>Math.abs(A-O)<2.31))continue;let w=M*X(v),E=M*D(v),R=r[h],k=T+.36*b*D(v),N=A-.36*b*X(v);if(p(T-w,S,A-E,R,.44,0),p(T+w,S,A+E,R,.55,0),p(k,S+b,N,R,1.29,b),d&&_%3===0){let O=r[d];for(let U of[-1,1])p(k,S+b-.02,N,O,.7,b),p(k+U*w*1.13,S+b+.045,N+U*E*1.13,O,1.2,b),p(k-E,S+b+.042,N+w,O,1,b)}}}for(let a=0;a<24700;a++){let c=-4+117*e(),l=-69+138*e();if(c<47&&l>-22.52&&l<20.54||yr(c,l)<3.1||_o(c,l)<-.12||nc(c,l,-.57))continue;let h=Math.abs(c-Ge.x)<6,u=h||l<-36&&c>29,d=D(c*.63+l*.14)+D(l*.77-c*.39),f=(.14+.23*e())*(h?1.68:1),m=u?9+a%2:d<0?a%3:2+a%4;if(o(c,l,f,m,6+Math.floor(e()*5),a%7===0?6+a%3:!1),a%15===0&&_o(c,l)>1)for(let g=0;g<6;g++){let x=Lt*e(),p=e()*.86;o(c+p*D(x),l+p*X(x),f*1.19,m,7,a%2?6:7)}}for(let[a,c,l,h]of Fl)for(let u=0;u<l*h*21;u++)o(a+(e()-.5)*l,c+(e()-.5)*h,.73+e()*.29,u%3?11:12,5);for(let{p:a,c,t:l}of n.values()){let h=new ve;h.setAttribute("position",new ne(a,3)),h.setAttribute("color",new ne(c,3)),h.setAttribute("tip",new ne(l,1)),h.computeVertexNormals();let u=vn(i,h,s);u.castShadow=!1}}function xg(i,t,e){let n={value:0},s=Xb(i,t);qb(i,n);let r=V1(i,e);s.push(r);for(let o of Ge.crossings){let a=vn(i,new ln(9.12,3.7),new Ae({visible:!1}),Ge.x,0,o);a.rotation.x=-Math.PI/2,a.castShadow=!1,s.push(a)}return{ground:s,update(o,a){n.value=o,r.material.uniforms.reflection.value=Math.min(1,Math.max(0,(a.x-41)/10)),r.material.uniforms.clock.value=o}}}function yg(i,t){let e=De(82);function n(a,c){let l=[],h=[],u=[];for(let d=0;d<13;d++){let f=d*2.4,m=.15+e()*.51,g=m*D(f),x=m*X(f),p=.75-.72*m+e()*.14;$(a,d%2?"#637536":"#7a893c",g,p-.123,x,.39,.247,.364).rotation.y=f;for(let _=0;_<10;_++){let v=_*2.4+f,y=.38*e(),b=g+y*X(v),M=x+y*D(v),T=p+.074-y*.46,A=_%3?l:h,S=.12*D(v),w=.12*X(v);if(A.push([b,T-.08,M],[b+S,T+.129,M+w],[b-w,T+.08,M+S]),c&&_===0)for(let E=0;E<3;E++){let R=E*Lt/3;u.push([b,T+.079,M],[b+.142*D(R),T+.176,M+.142*X(R)],[b+.11*D(R+1.51),T+.163,M+.11*X(R+1.51)])}}}Jt(a,"#929e46",l),Jt(a,"#b4bb5f",h),c&&Jt(a,"#ffd79c",u)}let s=Array.from({length:4},(a,c)=>{let l=z(null);if(c<2)n(l,c===1);else if(c===2)for(let h=0;h<12;h++){let u=h*2.4,d=.12+e()*.51;$(l,h%3?"#aa8e6d":"#d2b590",D(u)*d,.024,X(u)*d,.068+e()*.14,.05+e()*.11,.117).rotation.y=u}else for(let h=0;h<19;h++){let u=h*2.4,d=.1+e()*.38,f=d*X(u),m=d*D(u),g=.59+e()*.48;Jt(l,h%2?"#839338":"#b1ae47",[[f-.049,-.08,m],[f+.062,-.08,m],[f*1.52,g,m*1.37]]),h%4===0&&(ut(l,"#8d8342",[f,0,m],[f,g,m],.021,.013,4),$(l,"#8b522b",f,g,m,.048,.123,.048))}return Bt(l).children[0]}),r=new Map,o=(a,c,l,h)=>{let u=a+4*(Math.floor(c/23)+16*Math.floor(l/23));r.has(u)||r.set(u,{i:a,items:[]});let d=new ge().makeRotationY(Lt*e()).scale(new H(h,h,h));r.get(u).items.push(d.setPosition(c,Oe(c,l),l))};for(let a=0;a<2500;a++){let c=-4+112*e(),l=e()*132-66;Ol(c,l)||yr(c,l)<4||_o(c,l)<-.32||o(2,c,l,.39+e()*.64)}for(let[a,c,l]of[...t])if(!(l>2.3||e()>.67))for(let h=0;h<3;h++){let u=e()*Lt,d=.67+e()*1.04,f=a+d*D(u),m=c+d*X(u);if(_o(f,m)<.68||nc(f,m,.69)||yr(f,m)<3.4||Ol(f,m))continue;let g=.39+e()*.62;o(h%2,f,m,g),t.push([f,m,g,g])}for(let a=0;a<300;a++){let c=e()*132-66,l=e()<.5?-1:1;if(Ge.crossings.some(u=>Math.abs(c-u)<2.84))continue;let h=75+.45*D(c*.36)+.32*X(c*.68)+l*(3.15+e()*.85);o(3,h,c,.53+e()*.74)}for(let{i:a,items:c}of r.values()){let l=s[a],h=new fl(l.geometry,l.material,c.length);c.forEach((u,d)=>h.setMatrixAt(d,u)),h.receiveShadow=!0,h.castShadow=a!==2,i.add(h)}}function _g(i,t,{pot:e,crate:n}){let s=De(779);i(94,-40,r=>{let o=Oe(94,-40);for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++){let l=94+a*.832,h=-40+c*.832;if(Math.hypot(a,c)>5.7||s()<.17)continue;let u=V(r,a%4&&c%4?"#c6ae88":"#b79070",l-94,Oe(l,h)-o-.061,h+40,.79,.156,.789);u.rotation.z=Oe(l+.5,h)-Oe(l-.5,h),u.rotation.x=Oe(l,h-.5)-Oe(l,h+.5),u.rotation.y=s()*.041}});for(let[r,o]of[[89.78,-45.2],[98,-36.27],[95,-46.48],[90,-36.58]])i(r,o,a=>{for(let c=0;c<5;c++)V(a,c%2?"#b69971":"#dac297",.65*s(),s()*.26,s()*.61,.62,.28,.48).rotation.set(.12,.49*c,.16)}),t.push([r+.31,o+.33,.93]);for(let[r,o]of[[51,-.8],[56.37,-25.24],[65.48,23.92],[7.64,30.8],[38.46,-33.03],[-.29,-26.38],[82.35,-25.79],[84.32,23.77]])i(r,o,a=>{st(a,"#b69575",0,.11,0,.395,.5,.325,8),st(a,"#ecd1a1",0,.734,0,.253,.96,.209,8),st(a,"#52746a",0,1.18,0,.23,.13,.241,8),$(a,"#cb9242",0,1.32,0,.173,.167,.173);for(let c=0;c<4;c++)V(a,"#735232",0,.77-c*.072,.209,.16,.021,.043)},Math.atan2(14.5-r,-o)),t.push([r,o,.562]);for(let[r,o,a]of[[48.57,7.91,4],[43.16,25.48,3],[27.28,32.27,2],[40.63,32.98,4]])i(r,o,l=>{let h=Oe(r,o);for(let u=0;u<=a;u++){let d=u*1.74,f=Oe(r+d,o)-h;if(V(l,"#75432b",d,f+.387,0,.127,1.016,.14).rotation.z=s()*.076,u!==0)for(let m of[.33,.69])ut(l,"#ad7440",[d-1.74,Oe(r+d-1.74,o)-h+m,.037],[d,f+m,.031],.059,.05,5)}}),t.push([r+a*1.74/2,o,a*1.74/2+.28,.338]);for(let[r,o]of[[91.33,42],[98,44],[53.88,-44.12],[3.91,-53.54],[37.26,49.5],[18.34,-29.5],[98,18.88]])i(r,o,a=>{n(a,0,0,0),e(a,.63,0,.46,.281),e(a,.15,0,.693,.204)}),t.push([r+.26,o+.24,1,1])}var en="#75452d",Yn="#ad7040",Ri="#e8b976",Er="#987e63",rc="#ffe4b7",si="#e8c397",ka="#b34c31",Yb="#43633b",sc="#305a6b",Da="#eba641";function Zb(i,t){let e="#754e39";Ke(i,e,[[-.34,.38],[.52,.24],[2.04,.186,.159,.079],[3.59,.167,.13,-.165],[4,.116]],7);for(let n=0;n<9;n++){let s=n*2.399,r=1.55*(1-n/12),o=3.03+n*.189,a=r*X(s),c=r*D(s);ut(i,e,[0,o-.94,0],[a,o+.05,c],.106,.052,5),n<6&&ut(i,e,[0,.21,0],[.72*X(s),-.06,.72*D(s)],.14,.049,5);for(let l=0;l<4;l++){let h=a+.46*D(s+l*1.57),u=c+.46*X(s+l*1.57);$(i,l%2?"#335339":"#4b6939",h,o,u,.94,.61,.79).rotation.y=s,$(i,t()<.42?"#657d3d":"#788949",h,o+.31,u,.79,.48,.77).rotation.y=s}}}function jb(i,t,e){for(let n of[-t/2,0,t/2])V(i,en,n,.53,0,.106,1.68,.131),V(i,Yn,n,1.19,0,.118,.106,.774);for(let n of[.81,1.22])V(i,Yn,0,n,0,t,.059,.058);for(let n=0;n<t;n++){let s=z(i,-t/2+n+.5,0,0);Ee(s,en,[[.08,-.36,.03],[-.12,.45,0],[.08,1,0],[.34,1.18,.03]],.068,.043,5);for(let r=0;r<14;r++){let o=r*2.39,a=.44*D(o),c=.35*X(o),l=1.23+e()*.21-.18*Math.abs(X(o));$(s,["#628131","#809536","#49682b","#99ab42"][r%4],a,l,c,.278,.097,.29).rotation.set(.44*X(o),o,.27*D(o))}for(let r of[-1,1])for(let o=0;o<8;o++)$(s,o%2?"#613969":"#50305c",r*.23+.095*D(o*2.4),.971-o*.045,r*.295+.091*X(o*2.4),.081-o*.0035)}}function Jb(i,t){for(let e of[-1,1]){for(let n=0;n<6;n++)V(i,n%3?t:"#f7cc8d",e*.91,.991,(n-2.5)*.568,2.78,.054,.573).rotation.z=-e*.843;for(let n=-3;n<=3;n++)ut(i,n%3?t:Ri,[0,2.064,n*.568],[e*1.879,-.021,n*.568],.026,.037,5);for(let n of[-1,1]){let s=z(i,2.079*n,.044,e*2);st(s,en,0,0,0,.047,.38,.046,6),st(s,Ri,0,.097,0,.063,.092,.061,6)}V(i,en,0,.923,e*1.78,.082,2.44,.105);for(let n of[-1,1])ut(i,Ri,[0,2.09,e*1.72],[2.25*n,-.12,e*2.02],.027)}V(i,en,0,2.09,0,.083,.105,4.07),Jt(i,t,[[-1.86,-.1,-1.711],[0,2.11,-1.711],[1.86,-.1,-1.711]]),V(i,"#775c45",0,.035,0,3.82,.217,3.58),wr(i,-.68,1.69,.8)}var ic=6.12;function vg(i,t){let e=t?6.84:8.67,n=t?2.1:2.67;Ke(i,"#eed1a2",[[-.83,n],[.25,n],[e,n*.71]],14);for(let r=0;r<6;r++){let o=n*(1-r*.057)+.036;st(i,r%2?si:t?sc:ka,0,e*r/5,0,o,r===5?.21:.145,o,14)}for(let r=0;r<7;r++){let o=z(i,0,0,0,r*Lt/7+gt/14);V(o,"#644538",0,e-.93,n*.73,.33,.76,.24),V(o,si,0,e-1.31,n*.73,.44,.119,.33)}for(let r=0;r<14;r++){let o=z(i,0,0,0,r*Lt/14+gt/14);for(let a=0;a<6;a++){let c=(r*23+a*17)%29/29*(e-1.5)+.29;V(o,a%3?"#d8ad7b":"#d1a374",.67*D(r*12+a*7),c,n*(1-.29*c/e)*.975,.274,.112,.028)}r%2===0&&(V(o,t?sc:ka,0,e-.86,n*.738,.04,.72,.16),V(o,rc,0,e-.521,n*.738,.62,.095,.38))}let s=z(i,0,0,0,t?-gt/14:gt/14);for(let r of[-1,1]){for(let o=0;o<4;o++)V(s,o%2?"#995434":"#a66937",r*(o+.5)*.158,1.056,n*1.014,.15,2.09,.031);for(let o of[.53,1.78])V(s,"#503936",r*.313,o,n*1.026,.586,.079,.049);$(s,Da,r*.132,1.09,n*1.04,.066)}V(s,en,0,1.04,n*.956,1.31,2.29,.22);for(let r=-1;r<=1;r+=2)V(s,si,r*.732,1.09,n*.958,.173,2.35,.255);if(V(s,Yn,0,2.27,n*.952,1.89,.186,.33),t){for(let[r,o,a,c]of[[.27,2.17,.31,Er],[2.49,1.976,.087,si],[4.39,1.81,.124,Yn],[6.52,1.62,.29,en],[6.81,1.79,.21,Yn]])st(i,c,0,r,0,o,a,o,14);for(let r=0;r<14;r++){let o=z(i,0,0,0,r*Lt/14+gt/14);if(V(o,Yn,0,6.53,1.61,.123,.59,.33),r%3===0){let a=z(o,0,3.66,1.769);a.rotation.x=-.09,V(a,"#44352c",0,0,0,.534,.938,.084);for(let c of[-1,1])V(a,rc,c*.309,0,0,.101,1.117,.13),V(a,en,c*.105,0,.065,.051,.958,.071),V(a,si,0,c*.49,.078,.79,.112,.26)}for(let a=0;a<3;a++)V(o,r%3?Er:"#99795c",(a-1)*.298,.55,2.027,.288,.189,.097)}for(let r=0;r<6;r++){let o=2.027-r*.311;st(i,r%2?"#b85134":"#c95e3a",0,7.093+r*.245,0,o,.286,o-.342,28);for(let a=0;a<28;a++){let c=z(i,0,0,0,a*Lt/28);ut(c,"#e58959",[0,6.958+r*.245,o],[0,7.192+r*.245,o-.29],.032,.026,5)}}$(i,Da,0,8.56,0,.137,.23,.137),ut(i,en,[0,ic,1.26],[0,ic,2.61],.196,.16,10);for(let r of[1.72,2.17])ut(i,Da,[0,ic,r],[0,ic,r+.09],.218,.218,12);for(let r=0;r<6;r++)V(s,r%2?Yn:en,0,1.39+r*.121,2.192,.164,.094,.056);for(let r=0;r<3;r++)V(s,si,0,.067+r*.116,2.212,1.94-r*.138,.128,.74-r*.189)}else{st(i,si,0,8.81,0,2.37,.26,2.37,14),st(i,sc,0,9.05,0,2.29,.21,2.29,14);for(let r=0;r<8;r++){let o=r*gt/4;Tr(z(i,0,9.15,0),1.71*X(o),1.71*D(o),2.91)}st(i,ka,0,12.74,0,2.49,1.42,.23,12),st(i,Da,0,13.53,0,.23,.47,.055,8),st(i,"#48382e",0,9.51,0,.47,.72,1.04)}}function Qb(i,t){for(let e=-11;e<=11;e++){let n=z(i,e*.4,0,0);V(n,t?e%3?si:"#f6dbb0":e%3?Yn:"#8f542e",0,-.102,0,.391,.194,3.76);for(let s of[-1,1])t?V(n,e%3?Er:si,0,.12,s*1.88,.39,.29,.32):st(n,"#594539",0,.003,s*1.6,.026,.015,.026,5)}if(t)for(let e of[-1,1]){for(let n=0;n<4;n++)V(i,n%2?Er:si,e*3.58,-.212-n*.388,0,1.33,.374,3.94);for(let n=-9;n<=9;n++){let s=n*gt/19,r=z(i,3.05*D(s),-.917+.651*X(s),1.693*e);V(r,n%3?si:"#d4aa7f",0,0,0,.49*X(s)+.043,.478,.38).rotation.z=-.22*D(s)}}else for(let e=-11;e<=11;e++){let n=z(i,.4*e,.002,0);for(let s=0;s<3;s++){let r=D(e*16+s*2.17)*.142,o=D(e*12+s)*1.23;V(n,s===1?"#865332":"#bf804c",r,0,o,.013,.005,.39+.19*X(e*s)).rotation.y=.025*D(s+e)}}for(let e of[-1,1]){V(i,t?Er:en,0,-.282,e*1.47,9.11,.237,.284);for(let n=-2;n<=2;n++){let s=z(i,n*2.16,0,e*1.87);if(t)V(s,si,0,.41,0,.391,.861,.412),V(s,rc,0,.891,0,.467,.131,.463);else{st(s,en,0,-.438,0,.13,2.66,.131,8);for(let r=0;r<3;r++)st(s,Ri,0,.661+r*.053,0,.15,.046,.148,8);st(s,Ri,0,.897,0,.112,.023,.111,8),st(s,en,0,.91,0,.058,.008,.055,8),st(s,"#583724",0,-.361,0,.139,.181,.143,8),n<2&&ut(s,en,[0,-.753,0],[1.074,-.158,0],.075,.071,6),n>-2&&ut(s,en,[0,-.753,0],[-1.074,-.158,0],.075,.071,6),n<2&&Ee(s,Ri,[[0,.72,0],[1.08,.514,0],[2.16,.72,0]],.045)}}if(t)for(let n=-4;n<=4;n++)V(i,n%3?si:"#f6d5ae",n*.961,.614,e*1.88,.946,.199,.27),Math.abs(n)%2===1&&V(i,Er,n*.961,.761,e*1.88,.096,.092,.235)}}function bg(i,t,e,{pot:n,crate:s,lights:r}){let o=De(227),a=[],c=[],l=[];function h(y,b,M,T=0){let A=z(i,y,Oe(y,b),b,T);return M(A),Bt(A),A}function u(y,b,M,T,A,S,w="#c49665",E=0,R){let k=h(y,b,M,E);return t.push([y,b,T,R]),a.push([y,b,T*.84,w]),l.push([y,b,T,R??T]),e("site-"+y+"-"+b,k,{name:A,examine:S,kind:"site"},[]),k}for(let[y,b]of Ge.crossings.entries()){let M=z(i,Ge.x,0,b);Qb(M,!y);let T=-4.32;st(M,en,T,1.63,-1.87,.095,1.65,.087,8);for(let A of[1.01,1.93,2.32])st(M,Da,T,A,-1.87,.108,.06,.108,8);r.lantern(Ge.x+T,1.985,b-1.79),Bt(M);for(let A of[-1,1])t.push([75,b+A*1.894,4.78,.344])}let d=u(3,-50,y=>vg(y,!1),3,"The Pharos","The stone on the seaward side has worn as smooth as soap.","#c75c3e");r.flame(z(d,0,9.846,0),1.712,1.38,24,11),u(13,-27.8,y=>{V(y,en,0,.41,0,8.4,.29,.15);for(let b=-4;b<=4;b++){let M=z(y,b,0,0),T=1.61-.061*b*b;V(M,Yn,0,.17,0,.263,.405,2.98);for(let A of[-1,1])Ee(M,en,[[0,.48,0],[0,.71,A*T*.66],[0,1.19,A*T],[0,2,A*T*1.12]],.104,.079),ut(M,Yn,[0,0,A*1.67],[0,1.12,A*T],.096)}for(let b of[-1,1])for(let M=0;M<4;M++){let T=Array.from({length:9},(A,S)=>[S-4,.865+M*.196,b*(1.61-.061*(S-4)**2)*(.83+M*.097)]);Ee(y,M%2?Yn:"#cc9055",T,.104,.104,6)}},4.54,"Shipwright\u2019s cradle","A child has scratched a little fleet of warships into the keel.","#925032",0,2.06);for(let[y,b,M]of[[7,-29.1,.2],[20,-28,0],[32,-37.3,.05],[35,-43.6,.55],[42,-37.36,1.21]])u(y,b,T=>{for(let A=0;A<6;A++){let S=A<3?0:A<5?1:2,w=(A-[1,3.5,5][S])*.47,E=S*.398+.21;ut(T,en,[w,E,-1.84],[w,E,1.84],.233,.224,9);for(let R of[-1,1])ut(T,Ri,[w,E,1.837*R],[w,E,1.86*R],.19,.19,9),ut(T,Yn,[w,E,1.86*R],[w,E,1.87*R],.09,.088,9)}},M>1?2.23:1.28,"Seasoned pine","The red mark on the ends belongs to the shipyard.","#ac7245",M,M>1?1.3:2.26);let f=u(39,47,y=>vg(y,!0),2.49,"Grain mill","A floury handprint on the latch. A much smaller one on the lintel.","#b47b48",gt),m=gt+3*gt/14;r.lantern(39+1.931*D(m),f.position.y+2.07,47+1.931*X(m),m);let g=z(f,0,ic,2.51);g.name="Mill sails";for(let y=0;y<8;y++){let b=z(g);b.rotation.z=y*gt/4,ut(b,en,[0,.025,0],[0,3.36,0],.071,.039,7);for(let T of[.58,2.97,3.14])ut(b,Ri,[0,T,0],[0,T+.046,0],.067,.064,8);let M=(T,A)=>[T*A*1.013,.69+2.46*A-T*A*.105,.022-.135*T+.17*A*D(gt*T)];for(let T=0;T<8;T++)for(let A=0;A<5;A++){let S=A/5,w=T/8,E=M(S,w),R=M(S+.2,w),k=M(S+.2,w+.125),N=M(S,w+.125);Jt(b,T===7?y%2?ka:sc:A%2?"#f1cb8c":rc,[E,R,k,k,N,E])}ut(b,Ri,M(0,0),M(1,1),.022),ut(b,Ri,M(1,1),[2.31,2.31,0],.019),ut(b,Ri,[0,3.32,0],[2.35,2.35,0],.015)}ut(g,Yn,[0,0,-.13],[0,0,.146],.35,.279,12),ut(g,Da,[0,0,.15],[0,0,.193],.259,.23,12),$(g,en,0,0,.197,.129,.129,.081),Bt(g),c.push(y=>g.rotation.z=-.394*y+.103*D(y*.7));for(let[y,b,M]of ya)u(y,b,T=>jb(T,M,o),.72,"Grapevines","The fruit on the side facing the road has all been picked.","#687637",gt/2,M/2+.36);for(let[y,b]of[[16,40],[21,40],[11,44],[15,48],[22.8,48],[10.6,38.6],[17.1,51.1],[26.34,45.2],[24,36.1]])u(y,b,M=>k0(M,0,0,1.13),.733,"Olive tree","A strip of linen tied round the trunk bears a family name.","#687834",o()*Lt);for(let[y,b]of[[53,48.8],[60,42],[16,45.8]])u(y,b,M=>{for(let T of[-1,1])wr(M,0,T*.47);wr(M,.93,0),Vs(M,0,1.069,.47,.26)},1.44,"Cooper\u2019s barrels","They smell of resin and last year\u2019s wine.");for(let[y,b,M]of[[90,37,1],[95,45,0],[100.72,40,0],[56,-42,1]])u(y,b,T=>Jb(T,M?ka:sc),2.37,"Pitched tent","Sandals outside. A very loud snore inside.",M?"#b85a38":"#365d69",M?1.27:-1.98,2.41);h(95,35.81,y=>{for(let b=0;b<12;b++)$(y,Er,.74*D(b*.524),.053,.74*X(b*.524),.236,.217,.23);st(y,"#493029",0,.055,0,.694,.123,.66,14);for(let b=0;b<7;b++){let M=z(y,0,.157+.026*b,0,b*2.41);ut(M,b%2?"#41281f":"#693826",[0,0,-.591],[0,0,.571],.107,.092,8);for(let T of[-1,1])ut(M,"#ae643a",[0,0,T*.554],[0,0,T*.599],.082,.081,8),ut(M,"#744128",[0,0,T*.598],[0,0,T*.603],.05,.046,8)}}),t.push([95,35.81,1.11]),r.flame(z(i,95,Oe(95,35.81)+.223,35.81),1.21,1.04,11.9,7.82);for(let[y,b,M]of[[88,-39,4.88],[88,-42,4.8],[91,-45,1.33],[94,-46,4.14],[97,-45,3.48],[100,-42,1.24],[99,-37,3.34],[96,-35,1.27],[92,-35,3.86]])u(y,b,T=>{V(T,Er,0,-.117,0,1.27,.4,1.27),Tr(T,0,0,M);for(let A=0;A<12;A++){let S=2.4*A;$(T,A%3?Yb:"#859143",.31*X(S),.09+.097*A,.31*D(S),.146,.19,.129)}},.964,"Old sanctuary","The name has been hammered off. A pair of carved feet remains.","#e3c595");h(88,-40.5,y=>{V(y,si,0,4.89,0,.98,.554,4.22),V(y,rc,0,5.24,0,1.16,.164,4.48);for(let b=-9;b<=9;b++)V(y,ka,-.5,4.92,b*.2,.036,.144,.142).rotation.x=gt/4});for(let[y,b]of[[91,14],[94,17.38],[101,17.84],[103,6],[104,12],[91.17,1.83]])u(y,b,M=>{for(let T=0;T<5;T++){let A=T*2.4,S=$(M,T%2?"#726153":"#998374",.67*X(A),.226,.75*D(A),.896,.655+.155*T,.84);S.rotation.y=A;for(let w=1;w<4;w++)$(M,w%2?"#c46b3a":"#69917d",1.18*X(A),.41+.14*w,1.22*D(A),.236,.211,.273).rotation.y=A}},1.94,"Copper outcrop","Green stains trace the seams of copper through the rock.","#9d7254");h(101,21,y=>{for(let b of[-1,1])V(y,en,b*1.41,1.66,0,.28,3.62,.31),ut(y,Yn,[b*1.41,1.92,0],[b*.55,3.03,0],.11);V(y,Yn,0,3.21,0,3.82,.31,.316),st(y,en,0,2.59,0,.27,.27).rotation.z=gt/2,ut(y,Ri,[0,2.81,0],[0,1.16,0],.034),s(y,0,.31,0)}),t.push([101,21,1.86,.784]),_g(h,t,{pot:n,crate:s});let x=["#ac916e","#b49f83","#93816e","#d4b68d"],p=Array.from({length:5},(y,b)=>{let M=z(null);return b<3?Zb(M,o):U0(M,4.48+o()),Bt(M),M}),_=[];for(let[y,b,M,T,A]of[[47,-49,22,14,147],[23,-49,13,10,38],[59,-19,8,13,24],[92,-51,16,12,41],[85,-14,5,14,23],[19,59,19,5,19],[52,55,17,8,28],[87,52,8,11,27],[9,-40,7,6,11],[15,26,12,3,15],[56,7,9,3,8],[99,27,6,3,6]])for(let S=0;S<A;S++){let w=y+M*(2*o()-1),E=b+T*(2*o()-1);if(w<-.3||w>108||Math.abs(E)>63||yr(w,E)<4.9||_o(w,E)<1.49||nc(w,E,1.51)||t.some(([U,Q,B,K=B])=>Math.abs(w-U)<B+1.04&&Math.abs(E-Q)<K+1.04)||_.some(([U,Q])=>Math.hypot(U-w,Q-E)<2.91))continue;_.push([w,E]),l.push([w,E,1.63,1.63]);let R=E<-29||w>80,k=R?S%3:3+S%2,N=.79+o()*.47,O=p[k].clone();i.add(O),O.position.set(w,Oe(w,E),E),O.rotation.y=o()*Lt,O.scale.setScalar(N),t.push([w,E,.61*N]),a.push([w,E,R?1.17:.67,R?"#43633b":"#4d7134"])}function v(y,b,M,T,A){h(y,b,S=>{for(let w=0;w<5;w++){let E=w*2.4,R=w?.64:0,k=$(S,x[Math.floor(o()*4)],M*R*X(E),-.34,M*R*D(E),M*(w?.73:1.09),w?T*(.4+o()*.36):T,M*.85);k.rotation.y=E,k.rotation.z=.11*o()}}),A&&(l.push([y,b,M*1.78,M*1.78]),t.push([y,b,M*1.26+.19]),a.push([y,b,M*1.12,"#ab967c"]))}for(let y=0;y<2;y++)for(let b=-4;b<=115;b+=2.6+o()*2.32)Math.abs(b-75)>3.6&&v(b,(y?1:-1)*(68+1.33*o()),2.54+o(),2+5*o(),!0);for(let y=-65;y<66;y+=3.36)v(111+o(),y,2.39+o(),3+6*o(),!0);for(let[y,b,M,T]of[[105,-4,3.4,6.2],[107,1,2.29,5.17],[107,8,2.1,4.2],[106,17,2.77,4.41],[105,21,1.85,2.9],[70,41,1.13,2.18],[7,57,2.9,2.77],[24,-41,2.17,3.11],[80,-17,1.34,1.71],[13.63,-46.2,2.13,2.28]])v(y,b,M,T,!0);for(let y=-65;y<66;y+=5)h(75,y,b=>{for(let M=0;M<20;M++){let T=o()*5,A=M%2?1:-1;if(Ge.crossings.some(E=>Math.abs(E-y-T)<2.17))continue;let S=75+A*(2.87+o()*.54)+.45*D((y+T)*.36)+.32*X((y+T)*.68),w=.14+o()*.316;$(b,x[M%4],S-75,Oe(S,y+T)-Oe(75,y),T,w,w*.9,w*.83)}}),!(y>=-25&&y<21)&&h(-6,y,b=>{for(let M=0;M<13;M++)$(b,x[M%4],-.36-o()*1.37,-.53-Oe(-6,y),o()*5,.4+o()*.53,.44+o()*.42,.66)});return yg(i,l),{landmarks:a,shade:l,update(y){for(let b of c)b(y)}}}var ji="#f2d8ac",Cr="#d0a372",Ua="#b38761",B0="#b04c33",gi="#764126",Na="#e8ad49",qf="#286062",xi="#433b37",oc=De(301);function Yf(i,t){st(i,"#745334",0,.082,0,t-.034,.164,t-.034,12);for(let n=0;n<12;n++){let s=n*Lt/12-gt/12+.008,r=s+gt/6-.016,o=(l,h,u)=>[h*D(l),u,h*X(l)],a=(l,h,u,d,f)=>Jt(i,l,[h,u,d,h,d,f]),c=[[t-.078,0],[t+.069,0],[t+.069,.052],[t+.081,.066],[t+.081,.09],[t+.069,.099],[t+.069,.217],[t+.052,.235],[t-.078,.235]];for(let l=1;l<c.length;l++){let h=l===4?Cr:n%3?ji:"#ddb786",u=c[l-1],d=c[l];a(h,o(s,...u),o(r,...u),o(r,...d),o(s,...d));for(let f of[s,r])a(h,o(f,...u),o(f,...d),o(f,t-.078,d[1]),o(f,t-.078,u[1]))}a(Cr,o(s,t-.078,0),o(s,t-.078,.235),o(r,t-.078,.235),o(r,t-.078,0))}let e=z(i,0,.157,0);e.scale.setScalar(t*.94),N1(e,.61,.61)}function Mg(i,t,{crate:e,pot:n,lights:s}){function r(a,c,l,h=0){let u=z(i,a,0,c,h);return l(u),Bt(u),u}function o(a,c,l,h=!1){let u=Math.ceil((c-a)/1.14),d=(c-a)/u,[f,m]=h?[l,(a+c)/2]:[(a+c)/2,l];t.push([f,m,...h?[.52,(c-a)/2]:[(c-a)/2,.52]]),r(f,m,g=>{let x=h?2.27:1.74;V(g,Ua,0,x/2,0,d*u,x,.46);for(let p=0;p<u;p++){let _=z(g,(p-(u-1)/2)*d,0,0);for(let v=0;v<4;v++)V(_,["#daba8d","#e0c195","#cfa97b","#e6c39b"][Math.floor(oc()*4)],0,x*(v+.5)/4,0,d-.017,x/4-.019,.51+.04*oc());V(_,ji,0,x+.088,0,d-.012,.172,.68),p%2&&V(_,Cr,0,x+.396,0,.67,.46,.54)}},h?gt/2:0)}for(let a of[Ye.north,Ye.south]){let c=Ye.west;for(let[l]of Ul.filter(h=>h[1]===a))o(c,l-1.93,a),c=l+1.93;o(c,Ye.east,a)}o(Ye.north,-.96,Ye.east,!0),o(3.92,Ye.south,Ye.east,!0);for(let[a,c]of Ul){let l=a===Ye.east,h=l?2.95:2.14,u=l?5.04:3.03,d=l?1.54:.83;if(l)for(let f of[-1,1])s.lantern(a+d/2,2.47,c+f*h,gt/2);else s.lantern(a-h,2.03,c+Math.sign(c)*d/2,c<0?gt:0);r(a,c,f=>{for(let m of[-1,1]){let g=z(f,m*h,0,0);t.push([a+(l?0:m*h),c+(l?m*h:0),d/2+.29,d/2+.29]);for(let x=0;x<9;x++)V(g,x%3?Cr:ji,0,(x+.5)*u/9,0,d,u/9-.011,d);for(let x of[.24,u-.44,u])V(g,ji,0,x,0,d+.22,.2,d+.22);for(let x of[-1,1])V(g,l?B0:qf,0,u*.64,x*(d*.5+.03),d*.59,u*.48,.055),V(g,Na,0,u*.7,x*(d*.5+.07),d*.26,d*.26,.06).rotation.z=.785;if(l)for(let x of[-1,1])for(let p of[-1,1])V(g,Cr,x*.59,u+.35,p*.59,.45,.58,.45);else st(g,Na,0,u+.21,0,.19,.29,.084,7)}if(l){V(f,Ua,0,3.84,0,4.47,.56,1.04),V(f,ji,0,4.18,0,4.55,.17,1.29);for(let m=-6;m<7;m++){let g=m*.216;V(f,m%2?"#e9c59a":ji,D(g)*2.22,1.71+X(g)*2.22,0,.471,.42,1.18).rotation.z=-g}for(let m of[-1,1])$(f,Na,0,3.89,m*.63,.29,.3,.07,!0)}},l?gt/2:0)}for(let[a,c,l,h]of[[25.78,-6.15,4.93,0],[25.78,7.46,4.52,0],[5.22,10.72,6.86,gt/2],[30.11,-11.79,5.73,gt/2]])r(a,c,u=>{let d=f=>3.86-.48*(1-(2*f/l)**2);for(let f=0;f<12;f++){let m=(f/12-.5)*l,g=m+l/12;ut(u,gi,[m,d(m),0],[g,d(g),0],.019,.019,4)}for(let f=0;f<4;f++){let m=(f-1.5)*.9,g=z(u),x=.57+.19*(f%3),p=[qf,ji,B0,ji][f];for(let _=0;_<7;_++){let v=(y,b)=>[m+(y-3.5)*.104,d(m+(y-3.5)*.104)-x*b+.03*b*D(y*.71),b*(.071+.045*X(y*2.03))];for(let[y,b,M]of[[0,.22,p],[.22,.43,p],[.43,.61,p],[.61,.79,p],[.79,.85,Na],[.85,1,p]])Jt(g,M,[v(_,y),v(_,b),v(_+1,b),v(_,y),v(_+1,b),v(_+1,y)])}rs(g,_=>Math.max(0,d(_.x)-_.y));for(let _ of[-1,1])V(u,gi,m+_*.24,d(m+_*.24),.024,.042,.19,.057)}},h);r(41.24,4.37,a=>{for(let c of[-1,1])V(a,Ua,c*.74,.244,0,.31,.49,.47);V(a,ji,0,.511,0,2.37,.141,.62)}),t.push([41.24,4.37,1.45,.58]),r(34.35,-3.8,a=>{for(let c of[-.47,.47])V(a,gi,c,.54,.63,.09,.128,3.17);for(let c=0;c<7;c++)V(a,c%2?"#aa6135":"#995c34",0,.64,(c-3)*.227,1.36,.11,.219);for(let c of[-1,1]){ut(a,gi,[.76*c,.536,0],[.9*c,.536,0],.092);for(let l=0;l<3;l++)V(a,gi,c*.67,.76+l*.144,0,.079,.118,1.67);for(let l=0;l<12;l++){let h=z(a,c*.81,.549,0);h.rotation.x=l*Lt/12,V(h,xi,0,.516,0,.095,.073,.29),V(h,gi,0,.46,0,.11,.086,.261),l%2&&V(h,gi,0,.216,0,.07,.446,.066)}n(a,0,.71,c*.35,.33)}}),t.push([34.35,-3.18,1.14,1.91]),r(41,8.5,a=>{for(let c=-2;c<=2;c++)Tr(a,3.89,c*1.45,3.17),t.push([44.89,8.5+c*1.45,.66]);V(a,B0,3.89,3.29,0,.87,.24,7),V(a,ji,3.89,3.5,0,1.12,.19,7.29);for(let c of[-1,1]){let l=z(a,c*1.48,0,3.57);t.push([41+c*1.48,12.07,1.24,.56]);for(let h of[-1,1])V(l,gi,h*.81,.68,0,.145,1.39,.15);V(l,gi,0,.89,0,1.94,.2,.22);for(let h of[-1,1]){let u=z(l,h*.42,.89,-.14);u.rotation.x=gt/2,st(u,Na,0,0,0,.424,.124,.415,16),st(u,c===1?qf:B0,0,-.08,0,.364,.069,.37,16),$(u,Na,0,-.112,0,.118,.087,.118)}}}),r(41,-11.92,a=>{Ke(a,"#b65734",[[-.03,1.57],[.95,1.58],[1.83,1.29],[2.45,.64],[3,.52]],16);for(let[c,l]of[[.22,1.58],[1,1.59],[1.84,1.31],[2.94,.61]])st(a,Cr,0,c,0,l,.14,l,16);st(a,xi,0,3.018,0,.418,.036,.422,16),V(a,xi,0,.58,1.54,.938,1.07,.11);for(let c=-3;c<=3;c++){let l=c*.442;V(a,ji,.61*D(l),.83+.61*X(l),1.53,.258,.244,.28).rotation.z=-l}for(let c=0;c<4;c++)n(a,-2.08-c*.19,0,c*.89,.35+.092*oc());for(let c=0;c<3;c++)wr(a,2.1,1.21*c,.84)}),t.push([41,-11.92,1.94],[38.64,-10.6,.89,2],[43.14,-10.72,.71,1.81]),s.flame(z(i,41,.08,-10.21),.91,.63,5.8,5),r(44.3,-5.67,a=>{V(a,Ua,0,.43,0,1.79,.86,2.3),V(a,xi,0,.922,0,1.86,.132,2.39);for(let c=0;c<33;c++)$(a,c%4?xi:"#ed5523",oc()-.53,1.04,oc()*1.52-.78,.141);for(let c=0;c<7;c++){for(let l=-2;l<=2;l++)V(a,(c+l)%3?"#944731":"#b46442",.77,.981+c*.187,l*.472,.273,.176,.456);for(let l of[-1,1])for(let h=0;h<3-c*.5;h++)V(a,c%2?"#8a4533":"#c1734a",.412-h*.423,.99+c*.184,l*1.071,.408,.169,.221)}for(let c=0;c<6;c++)V(a,"#c29261",.761,2.238,(c-2.5)*.425,.38,.138,.416);ut(a,xi,[.93,1.12,0],[.39,1.12,0],.142,.092,10);for(let c of[-1,1])for(let l=0;l<4;l++)V(a,l%2?Cr:Ua,-.901,.132+l*.208,c*.54,.061,.184,1.061);st(a,gi,-1.68,.426,.8,.389,.852,.354,9),V(a,xi,-1.68,.961,.8,.47,.21,.49),V(a,xi,-1.68,1.11,.8,.52,.15,.88),ut(a,xi,[-1.68,1.1,.38],[-1.68,1.12,-.14],.105,.027),st(a,xi,-1.56,.341,-.92,.324,.68,.427,12);for(let c of[.123,.574,.672])st(a,"#85766a",-1.56,c,-.92,.354+c*.14,.043,.359+c*.14,12);st(a,"#377374",-1.56,.695,-.92,.391,.016,.399,12);for(let c of[-1,1])ut(a,xi,[-1.42,.708,-.89],[-1.68,.988,-.93+c*.09],.021)}),t.push([44.3,-5.67,1.25,1.61],[42.67,-4.87,.64],[42.88,-6.59,.69,.7]),s.flame(z(i,44.09,1.071,-5.67),1.07,.786,8.6,6.4);for(let a of[-1,1])s.flame(z(i,44.06,1.073,-5.67+a*.517),.55,.472,0,0);r(-4,-29,a=>{st(a,Ua,0,.23,0,.985,.46,.9,10),st(a,gi,0,2.29,0,.23,4.24,.18,8),V(a,gi,-1.1,4,0,5.6,.24,.23),ut(a,gi,[0,1.66,0],[-3.27,4,0],.132);for(let c of[.48,1.72,3.82,4.16])st(a,xi,0,c,0,.256,.1);ut(a,xi,[-3.63,4,0],[-3.63,1.96,0],.032);for(let c=-1;c<=1;c++)ut(a,Cr,[-3.63,1.96,0],[-3.63,1.21,c*.66],.026);for(let c=0;c<2;c++)e(a,-3.63,.35,c*.89-.44);for(let c of[-1,1])Vs(a,.28,.032,c*1.26,.32)}),t.push([-4,-29,1.21])}function Sg(i){let{west:t,east:e,north:n,south:s}=Ye,r=e-t,o=s-n,a=52,c=document.createElement("canvas");c.width=r*a,c.height=o*a;let l=c.getContext("2d",{willReadFrequently:!0}),h=De(774),u=p=>p[Math.floor(h()*p.length)];l.scale(a,a),l.translate(-t,-n),l.fillStyle="#b79570",l.fillRect(t,n,r,o);for(let p=0;p<56;p++){let _=n+p*.75;for(let v=t-h();v<e;){let y=.65+Math.floor(h()*5)*.18,b=.038+h()*.086,M=v+y-.01,T=_+.74,A=new Path2D;A.moveTo(v+b,_+.009),A.lineTo(M-.052,_+.006),A.lineTo(M,_+b*.42),A.lineTo(M-.007,T-.054),A.lineTo(M-.071,T),A.lineTo(v+.049,T-.002),A.lineTo(v+.008,T-b),A.lineTo(v+.004,_+b),A.closePath(),l.fillStyle=u(["#e1c095","#eccfa3","#ddbe96","#e7c9a3","#dbbb94","#debc98","#ebc69a"]),l.fill(A),l.save(),l.clip(A),l.fillStyle="#fff4d496",l.fillRect(v,_,y,.023),l.fillStyle="#6f43242b",l.fillRect(v,T-.018,y,.04),l.fillStyle="#fff9e723",l.fillRect(v,_,.033,.75);for(let S=0;S<9;S++)l.fillStyle=S%3?"#8d623414":"#f9ebc742",l.fillRect(v+h()*y,_+h()*.75,h()*.087,.016+h()*.026);h()<.09&&(l.beginPath(),l.moveTo(v,_+.39),l.lineTo(v+.21,_+.3),l.lineTo(v+.24,_+.17),l.lineTo(v+.45,_),l.strokeStyle="#86613e89",l.lineWidth=.012,l.stroke()),l.restore(),v+=y}}let d=(p,_,v,y)=>{let b=l.createRadialGradient(p,_,0,p,_,v);b.addColorStop(0,y),b.addColorStop(1,y.slice(0,7)+"00"),l.fillStyle=b,l.fillRect(p-v,_-v,2*v,2*v)};for(let p=0;p<370;p++)d(t+r*h(),n+o*h(),.55+h()*2,p%3?"#a9794928":"#fff0c476");let f=document.createElement("canvas");f.width=c.width,f.height=c.height,f.getContext("2d").drawImage(c,0,0);let m=l.createPattern(f,"no-repeat");m.setTransform(l.getTransform().inverse()),l.lineJoin="round",l.lineCap="butt",l.beginPath();for(let[p,..._]of g0){l.moveTo(...p);for(let v of _)l.lineTo(...v)}for(let[p,_]of[[2.19,"#a26848"],[2.135,"#efdaa9"],[2.04,"#c59266"],[1.98,m],[1.98,"#fff3cf4d"]])l.lineWidth=p,l.strokeStyle=_,l.stroke();for(let[p,_,v]of[[14.5,0,3.15],[2.189,1.484,2.06],[14.5,-15.3,2.89]]){l.beginPath(),l.arc(p,_,v,0,Lt),l.fillStyle=m,l.fill(),l.fillStyle="#f5ddad77",l.fill();for(let[y,b]of[[.33,"#a77449"],[.29,"#eed4a7"],[.21,"#9c4b36"],[.14,"#ebd2a4"],[.09,"#427074"]])l.lineWidth=y,l.strokeStyle=b,l.stroke();l.setLineDash([.022,.114]),l.lineWidth=.276,l.strokeStyle="#efddbea8",l.stroke(),l.setLineDash([])}for(let[p,_]of[...x0,...y0]){d(p,_,1.42,"#78422198");for(let v=0;v<38;v++){let y=Lt*h(),b=.7+.52*h();l.fillStyle=u(["#85803994","#b2873ca8","#80593075"]),l.beginPath(),l.ellipse(p+b*X(y),_+b*D(y),.062,.019,y*2,0,Lt),l.fill()}}l.beginPath(),l.arc(41,8.5,4.04,0,Lt),l.fillStyle="#d9aa71",l.fill(),l.lineWidth=.19,l.strokeStyle="#9b6542",l.stroke();for(let p=0;p<1450;p++){let _=Lt*h(),v=3.9*Math.sqrt(h());l.fillStyle=u(["#96562d48","#ffe6aa91","#ac6f4e44"]),l.fillRect(41+X(_)*v,8.5+D(_)*v,.032+h()*.143,.027)}for(let p of[2.97,1.176])l.beginPath(),l.arc(41,8.5,p,0,Lt),l.lineWidth=.063,l.strokeStyle="#fae1a1",l.stroke();let g=new An(c);g.colorSpace=je,g.anisotropy=4;let x=vn(i,new ln(r,o),new ti({map:g,roughness:.99}),(t+e)/2,0,(n+s)/2);return x.rotation.x=-Math.PI/2,x.castShadow=!1,x}var Rr=wt(0,1,0),V0="#f2d49b",ac="#794126",z0="#edaf53";function wg(i){let e=new Je(new Float32Array(180),3),n=new ve,s=[];for(let u=0;u<56;u++){let d=u%4===3?u-3:u+1;s.push(u,d,d+4,u,d+4,u+4)}n.setIndex(s),n.setAttribute("position",e.setUsage(El));let r=new me(n,new Ae({color:V0,side:we}));i.add(r),r.frustumCulled=!1;let o=wt(),a=wt(),c=wt(),l=wt(),h=wt();return(u,d,f,m)=>{let g=a.subVectors(d,u);Math.hypot(g.x,g.z)<1e-4?a.set(1,0,0):a.set(g.z,0,-g.x).normalize();for(let x=0;x<=14;x++){let p=x/14;l.lerpVectors(u,d,p).y-=f*4*p*(1-p),o.subVectors(d,u).y-=f*4*(1-2*p),c.crossVectors(a,o).normalize();for(let _=0;_<4;_++)h.copy(l).addScaledVector(_%2?a:c,_<2?m:-m),e.setXYZ(x*4+_,h.x,h.y,h.z)}e.needsUpdate=!0}}function $b(i){let t=z(i);st(t,ac,0,0,0,.026,.31,.026);for(let s of[-.144,-.108,.109,.142])st(t,z0,0,s,0,.028,.014);Bt(t);let e=t,n=[];for(let s=0;s<6;s++){e=z(e,0,s?.229:.145,0);let r=.021-.0025*s;st(e,s%2?"#ce8744":"#d1974a",0,.114,0,r,.234,r-.0025,8),st(e,"#70381e",0,.216,0,r+.002,.031,r+.002,8),st(e,z0,0,.213,0,r+.0025,.009,r+.0025,8),Bt(e),n.push(e)}return(s,r,o)=>(t.position.copy(s),t.rotation.set(gt/2-o.pitch,r,0,"YXZ"),n.forEach((a,c)=>{a.rotation.x=(c+1)*(.005+.024*o.bite+.023*o.strike-.016*o.cast)}),e.localToWorld(wt(0,.23,0)))}function Kb(i){let t=z(i);st(t,ac,0,.043,0,.023,.314,.023);for(let e of[.097,.189])st(t,ac,0,e,0,.079,.017,.078,11);for(let e=0;e<6;e++)st(t,e%2?V0:"#d1995c",0,.11+.013*e,0,.061,.014,.061,14);return st(t,z0,0,.202,0,.021,.014),Bt(t)}function tM(i){let t=z(i);return st(t,ac,0,.018,0,.011,.247),$(t,"#bf402b",0,0,0,.054,.091,.054,!0),st(t,"#fff4d2",0,.016,0,.055,.039),st(t,z0,0,.122,0,.015,.032),Bt(t)}function eM(i){let t=z(i),e=z(i),n=16,s=7,r=(l,h)=>{let u=h/s,d=(l+.5*(h%2))*Lt/n,f=.06+.94*u;return[f*D(d),-u,f*X(d)]};for(let l=0;l<n;l++){for(let d=0;d<s;d++){let f=r(l,d);for(let m of[l,l+(d%2?1:-1)])ut(t,V0,f,r(m,d+1),.006,.006,4)}let h=r(l,s),u=r(l+1,s);ut(t,"#c18a49",h,u,.018,.018,5),ut(t,ac,r(l,0),r(l+1,0),.017,.017,5),l%4===0&&ut(t,"#f4c273",[0,.13,0],h,.012,.012,5),$(e,"#564835",h[0],0,h[2],.052,.036,.052,!0)}Bt(t),Bt(e);let o=t.children[0],a=o.geometry,c=a.attributes.position.clone();for(let l=0;l<c.count;l++){let h=Qt(-c.getY(l),0,1),u=.06+.94*h,f=(.06+.27*h+.79*D(h*gt*.88)**1.4)/u;c.setXYZ(l,c.getX(l)*f,c.getY(l),c.getZ(l)*f)}return a.morphAttributes.position=[c],o.updateMorphTargets(),(l,h)=>{let u=h.flight*h.flight*(3-2*h.flight)*(1-h.haul),d=.133+.539*u*(1-.53*h.strike-.44*h.pull),f=.454-.257*u+.159*h.strike;t.position.copy(l),t.scale.set(d,f,d),e.position.copy(l),e.position.y-=f;let m=1-Qt(h.flight*2,0,1)*(1-Qt(h.haul*2.7,0,1));o.morphTargetInfluences[0]=m;let g=d*(1-.475*m);return e.scale.set(g,.2+g,g),{bridle:l.clone().addScaledVector(Rr,.13*f),depth:f}}}function nM(i){let t=new Ae({color:15007733,transparent:!0,depthWrite:!1,side:we}),e=new me(new Oi(.93,1,38),t);e.rotation.x=-gt/2,i.add(e);let n=z(i);for(let s=0;s<12;s++)$(n,"#c2f4ed",D(s*2.4),.42+.41*D(s*4),X(s*2.4),.052,.119,.052);return Bt(n),(s,r,o)=>{let a=Qt((r-.355)*7,0,1);if(e.visible=n.visible=a>0&&a<1,!e.visible)return;let c=(o?.49:.04)+.51*a;e.position.copy(s).y+=.034,e.scale.setScalar(c),t.opacity=.78*(1-a),n.position.copy(s),n.scale.set(c,4*a*(1-a)*(o?.39:.22),c)}}function iM(i){let t=z(i),e=new Map,n;return(s,r,o,a,c,l)=>{if(t.visible=r>.7&&r<1,!t.visible)return;let h=l>0;if(!e.has(s)){let d=co(t,s);d.position.y=-.079,e.set(s,d)}n&&(n.visible=!1),n=e.get(s),n.visible=!0,n.position.x=h?0:-.269,t.position.copy(a);let u=D(21*o);h?(t.position.y-=l*(s==="octopus"?.69:.56),t.rotation.set(.07*u,c+.27*D(o*8),s==="octopus"?0:gt/2,"YXZ")):(t.position.y-=.106,t.rotation.set(.28*u,c+.43*D(o*10),gt/2+.18*u,"YXZ")),t.scale.setScalar((h?.47:.69)*Qt((r-.7)*45,0,1)*Qt((1-r)*34,0,1))}}function Tg(i){let t=z(i),e=z(t),n=z(t),s=Kb(t),r=tM(t),o=$b(e),a=eM(n),c=wg(t),l=wg(t),h=nM(t),u=z(t);st(u,V0,0,0,0,1,1,1,6),Bt(u);let d=iM(t);return t.name="Fishing tackle",(f,m,g,x)=>{if(t.visible=!!m?.spot,!t.visible)return;let p=n.visible=m.tool==="net",_=e.visible=m.tool==="rod";s.visible=!_,r.visible=!p;let v=K1(m.tool,x,g);f.angle(v);let[y,b]=sn[m.spot].point,M=f.root.getWorldPosition(wt()),T=Math.atan2(y-M.x,b-M.z),A=wt(D(T),0,X(T)),S=_?A.clone().multiplyScalar(X(v.pitch)).addScaledVector(Rr,D(v.pitch)):Rr,w=f.grip("right",S,_?.026:p?.013:.008),E=f.grip("left",Rr,_?.009:.023);s.position.copy(E),u.position.copy(_?E:w);let R=p?.012:.007;u.scale.set(R,.185,R);let k=E.clone().addScaledVector(Rr,_?-.091:.146),N=_?w.clone().addScaledVector(S,.166):w.clone().addScaledVector(Rr,.09);c(k,N,.056+.105*v.ready,_?.006:.009);let O=_?o(w,T,v):w.clone().addScaledVector(Rr,-.083),U=wt(y,0,b).addScaledVector(A,_?.62:p?.113:.03);U.x+=.055*D(g*1.23),U.z+=.059*X(g),U.y=Ql(U.x,U.z,g),h(U,x,p);let Q=_?k.clone():O.clone();Q.addScaledVector(A,.103).y-=p?.084:.154;let B=U.clone();B.y+=p?.178-.145*v.strike:.036-.165*v.bite;let K=v.flight,nt=Q.clone().lerp(B,K);nt.y+=4*K*(1-K)*(_?.97:p?.615:.57),nt.lerp(Q,v.haul),nt.y+=v.pull*(p?.462:.36);let ct=p?a(nt,v):null,bt=ct?.bridle??nt.clone().addScaledVector(Rr,.14);d(sn[m.spot].catch,x,g,nt,T,ct?.depth??0),r.position.copy(nt);let Pt=.018+.14*D(K*gt)+(_?.093:.014)*v.ready;l(O,bt,Pt,p?.013:.006)}}function Zf(i,t){let e=z(i);$(e,t,0,0,0,.061,.086,.183,!0),$(e,"#ffe8ad",0,-.028,.024,.058,.066,.146);for(let n of[-1,1])$(e,"#253541",n*.048,.02,.09,.012),$(e,t,0,.037*n,-.184,.029,.04,.074).rotation.x=.68*n;return Bt(e)}function sM(i,t){let e=[];for(let[r,o]of Object.entries(sn)){let[a,c]=o.point,l=z(i,a,0,c);t(r,l,{name:o.name,verb:"Fish",landing:o.landing,examine:Fe[o.catch].name+" water. Watch for the gull."},["fish"]);let h=new Ae({color:12515565}),u=[0,1].map(()=>{let m=new me(new gl(.68,.016,5,48),h);return m.rotation.x=-gt/2,l.add(m),m}),d=new me(new Zr(.72,26),new Ae({visible:!1}));d.rotation.x=-gt/2,l.add(d);let f=["#3a90a8","#ec9357","#84c7be"].map(m=>Zf(l,m));e.push((m,g)=>{l.position.y=Ql(a,c,m)+.055,h.color.set(g===r?16771236:11725795),u.forEach((x,p)=>{let _=(.46*m+.5*p)%1;x.scale.setScalar(.42+_*.78),x.position.y=.046*(1-_)}),f.forEach((x,p)=>{let _=m*1.9+p*2.08;x.position.set(.42*D(_),.26*Math.max(0,D(_*1.5))-.059,-.39*X(_)),x.rotation.set(-.65*X(_*1.5),gt/2-_,0,"YXZ")})})}let n=z(i);$(n,"#fff4d8",0,0,0,.084,.089,.21,!0),$(n,"#fffeef",0,.067,.154,.073,.071,.088,!0),ut(n,"#e5952f",[0,.064,.228],[0,.05,.299],.03,.004),Bt(n);let s=[-1,1].map(r=>{let o=z(n);return ut(o,"#efe9d5",[0,0,0],[r*.22,.08,0],.076,.045),ut(o,"#45424a",[r*.22,.08,0],[r*.46,.02,-.108],.05,.001),Bt(o)});return(r,o)=>{let a=Il(o),[c,l]=sn[a].point;e.forEach(f=>f(r,a));let[h,u]=sn[a].landing,d=Math.hypot(c-h,l-u);n.position.set(c+.88*(c-h)/d+.64*D(r*1.7),1.79+.16*D(r*2.5),l+.88*(l-u)/d+.64*X(r*1.7)),n.rotation.y=gt/2+r*1.7,s.forEach((f,m)=>f.rotation.z=(m?1:-1)*(.3+.56*D(8*r)))}}function rM(i,t,e,n){let o=z(i,-2.94,0,-1.07);st(o,"#87634f",0,.19,0,.395,.38,.47,14);for(let a=0;a<12;a++){let c=a*Lt/12;V(o,a%2?"#b48663":"#c29879",D(c)*.421,.201,X(c)*.421,.207,.254,.073).rotation.y=c}st(o,"#543b32",0,.104,0,.463,.038,.463,12),st(o,"#502e21",0,.383,0,.415,.035);for(let a=0;a<16;a++){let c=Lt*a/16;V(o,["#c87e54","#aa5534","#dc9263"][a%3],D(c)*.443,.409,X(c)*.443,.167,.125,.109).rotation.y=c,$(o,a%2?"#b44220":"#f18d22",D(c)*.246,.411,X(c)*.246,.1,.073,.1)}for(let a=-3;a<=3;a++)V(o,"#3e3030",a*.101,.52,0,.022,.024,.99-Math.abs(a)*.067);for(let a of[-1,1])V(o,"#58433b",0,.506,a*.307,.786,.035,.031);Bt(o),os(o,0,.017,0,1.7),n.flame(z(o,0,.397,0),.453,.502,2.73,4),t("hearth",o,{name:"Quayside grill",verb:"Cook at",landing:[-2.04,-.94],examine:"Still hot. By long custom, the last cook cleans it."},["cook"]),e.push([-2.94,-1.07,.53])}function oM(i,t){let e=z(i,-1.83,0,3.44);st(e,"#b84f31",0,.081,0,.128,.142,.23),st(e,"#ffd487",0,.16,0,.235,.033),st(e,"#77351d",0,.18,0,.198,.01),Bt(e);let n=Zf(e,"#70a7b2");n.position.y=.218,n.rotation.y=.88,t("bowl",e,{name:"The cat\u2019s bowl",verb:"Feed at",landing:[-1.25,3.33],examine:"An old soup bowl. Someone\u2019s scratched a fish into the bottom."},["feed"]);let s=z(i,-3.21,0,3.97);for(let o=0;o<3;o++)ut(s,"#7d4a2c",[D(o*2.1)*.213,0,X(o*2.1)*.213],[D(o*2.1)*.149,.427,X(o*2.1)*.149],.037);st(s,"#b7773d",0,.441,0,.274,.074),Bt(s);let r=z(i,-2.62,0,2.917);$(r,"#b76132",0,.17,0,.187,.199,.187,!0),st(r,"#f4bb76",0,.337,0,.111,.049,.136),st(r,"#986034",0,.365,0,.121,.01);for(let o=0;o<6;o++)st(r,"#ffce54",D(4*o)*.053,.381+o*.004,X(4*o)*.071,.033,.011);return Bt(r),o=>{n.visible=["jar","hired"].includes(o.breakfast),s.visible=o.breakfast==="hired",r.visible=o.breakfast==="jar"}}function aM(i){let t=wt(0,1,0);function e(c,l,h){let u=h.clone().sub(l);c.position.copy(l),c.scale.y=u.length(),c.quaternion.setFromUnitVectors(t,u.normalize())}let n=Tg(i),s=z(i);st(s,"#794122",0,.5,0,.014,1),Bt(s);let r=Zf(i,"#ee9859"),o=co(i,"chop"),a=z(i);ut(a,"#93562c",[0,0,-.225],[0,0,.225],.01);for(let c=-1;c<=1;c++)$(a,"#d45c3d",0,0,.114*c,.073,.059,.054,!0),st(a,"#f7a163",0,.036,.114*c,.054,.027,.061,9);return Bt(a),(c,l,h,u)=>{if(n(c,l,h,u),s.visible=!!l?.dish,a.visible=l?.dish==="skewer",o.visible=l?.dish==="chop",r.visible=s.visible&&!a.visible&&!o.visible,!s.visible)return;let d=Math.max(0,1-6*Math.min(1-u,u))**2;c.reachForward(.66+.24*d+.032*D(h*4));let f=wt(-2.94,.667+d*.164,-1.07),m=c.sockets.rightHand.getWorldPosition(wt());e(s,m,f);let g=o.visible?o:a.visible?a:r;g.position.copy(f),g.rotation.set(h*2,gt/2,.14)}}function Ag(i,t,e,n,s){let r=sM(i,t),o=aM(i);rM(i,t,n,s);let a=oM(i,t),c=zm(i,t);for(let u of["fruit","fish"])e.get(u).verbs.unshift("trade");e.get("counter").verbs.push("trade");let l=e.get("cat"),h=l.examine;return{fed:!1,sync(u){a(u),c(u),this.fed=["jar","hired"].includes(u.breakfast),l.examine=this.fed?"He checks the bowl for a second sardine. Then he checks again.":h},update(u,d,f,m,g){r(u,d.tick),o(f,m,u,g)}}}var Ji="#efd6ad",Rn="#cf9852",H0="#b33421",yi="#ffd071",_i="#713e2c",Ir="#256461",[Fa,bo]=Wi,vo=i=>i*i*(3-2*i);function lM(i,t,e){let n=z(i,Fa,0,bo);for(let r of[-1.8,1.8]){t.push([r+Fa,bo,.59]);for(let[o,a,c,l]of[[.12,.82,.24,Rn],[.31,.69,.15,Ji],[.48,.56,.2,Ir],[2.72,.55,.13,Ir],[2.84,.68,.13,Ji],[2.94,.79,.09,Rn]])V(n,l,r,o,0,a,c,a);st(n,Ji,r,1.6,0,.286,2.17,.238,12);for(let o=0;o<12;o++){let a=o*gt/6;ut(n,"#ffeac6",[r+.267*X(a),.57,.267*D(a)],[r+.226*X(a),2.66,.226*D(a)],.03,.024)}for(let o of[.59,.66,2.56,2.65])st(n,Rn,r,o,0,o<1?.3:.265,.055)}for(let r=-6;r<=6;r++){let o=r===0,a=(f,m,g)=>{let x=(r+f*.5)*.156,p=1.99+m*(o?.315:.2105);return[p*D(x),1.78+p*X(x),g*(o?.34:.27)]},c=f=>[a(-1,-1,f),a(1,-1,f),a(1,1,f),a(-1,1,f)],l=c(1),h=c(-1),u=[],d=(f,m,g,x)=>u.push(f,m,g,f,g,x);d(...l),d(...h.slice().reverse());for(let f=0;f<4;f++){if(!o&&(f===1&&r<6||f===3&&r>-6))continue;let m=(f+1)%4;d(l[m],l[f],h[f],h[m])}Jt(n,o?Rn:r%2?"#e5be91":Ji,u)}V(n,_i,0,3.04,0,4,.116,.27),V(n,Ir,0,3.14,0,4.12,.098,.33),V(n,yi,0,3.16,.17,4.1,.025,.022),$(n,Ir,0,3.78,.36,.226,.226,.047,!0);for(let r of[-1,1])for(let o=0;o<3;o++)$(n,yi,r*(.19+o*.069),3.77+o*.063,.39,.129,.037,.026).rotation.z=r*.38;V(n,yi,0,3.78,.417,.145,.145,.026).rotation.z=gt/4;for(let r=-5;r<=5;r++){if(!r)continue;let o=r*.156;V(n,Rn,1.996*D(o),1.78+1.996*X(o),.275,.061,.061,.024).rotation.z=gt/4-o}Bt(n);let s=[];for(let r=0;r<4;r++){let o=(r-1.5)*.685,a=z(n,o,3.04,.09);st(a,_i,0,-.163,0,.019,.33),$(a,yi,0,-.28,0,.066),Ke(a,"#c77626",[[-.66,.207],[-.595,.174],[-.56,.145],[-.37,.114],[-.326,.064]],16);for(let h of[-.64,-.6,-.389])st(a,yi,0,h,0,h<-.62?.22:h<-.5?.185:.126,.027);st(a,_i,0,-.665,0,.182,.02),$(a,Rn,0,-.703,0,.056),Bt(a);let c=z(a);st(c,H0,0,-.871,0,.018,.335),st(c,H0,0,-1.05,0,.057,.142,.028),$(c,yi,0,-.97,0,.049),Bt(c);let l=z(n,o,2.52,.09);for(let h of[-.03,.033])st(l,Ir,0,h,0,.17,.066);V(l,yi,0,0,.175,.076,.076,.02).rotation.z=gt/4,Bt(l),s.push({pendulum:a,wrap:l,cord:c})}return e("arch",n,{name:"Bell arch",examine:"Four bronze bells. Each cord runs through the eyes of the bells beside it.",verb:"Check",landing:ks(.88,1.39),lines:["A salt-stiff cord hangs from each bell. Someone has tied a red tassel to the end."]},["inspect"],{bounds:new Kn().setFromObject(n)}),s}function cM(i,t,e,n){let s=z(i,Fa-.32,0,bo-2.42);t.push([...ks(-.32,-2.42),.87,.6]);for(let[r,o,a,c]of[[.1,1.5,.2,Rn],[.58,1.19,.78,Ir],[1,1.38,.11,Rn],[1.1,1.48,.12,Ji]])V(s,c,0,r,0,o,a,.61);V(s,yi,0,.58,.32,.26,.26,.02).rotation.z=gt/4,st(s,Ji,0,1.35,0,.21,.375,.26),$(s,Ji,0,1.64,0,.221,.261,.209,!0),$(s,Rn,0,1.815,0,.36,.095,.28,!0),$(s,yi,0,1.91,0,.19,.12,.18),$(s,Rn,0,1.609,.209,.041,.07,.043);for(let r of[-1,1]){$(s,Ji,.203*r,1.622,0,.041,.066,.045);for(let o=0;o<3;o++)$(s,yi,r*(.29+o*.044),1.92+.064*o,0,.038,.133,.058).rotation.z=-r*.76;$(s,Rn,r*.077,1.694,.194,.07,.015,.015);for(let o=0;o<4;o++)$(s,"#d2a371",r*(.04+o*.05),1.762-o*o*.014,.164-o*.021,.051,.064,.061);for(let o=0;o<4;o++)V(s,Rn,r*(.265+o*.084),.584,.322,.045,.071,.024).rotation.z=.785}for(let r=0;r<7;r++)st(s,yi,.33*X(r*1.83),1.165,.14+.086*D(r),.044,.014);for(let r of[-1,1])$(s,Ji,r*.247,1.94,0,.055,.18,.064).rotation.z=-r*.62,$(s,_i,r*.077,1.65,.19,.024,.018,.016),$(s,H0,r*.52,1.22,.09,.163,.086,.147);Bt(s);for(let r of[-1,1])n.flame(z(s,r*.52,1.29,.09),.226,.155,1.14,2.92,!0);e("hermes",s,{name:"Hermes of the market",examine:"Two oil lamps burn at the feet of a small, winged god.",verb:"Read",lines:["Ask in a whisper. Cover your ears. Beyond the arch the first voice you hear is mine."]},["inspect"],{landing:ks(-1.49,-1.92)})}function hM(i,t,e){let n=z(i,Xi[0],0,Xi[1],gt);t.push([...Xi,1.63,.54]),V(n,_i,0,.51,0,2.62,1,.52);for(let r=-6;r<=6;r++)V(n,r%2?"#9f5935":"#b16a37",r*.2,.51,.26,.185,.97,.046);V(n,Rn,0,1.04,0,2.82,.099,.644);for(let r of[-1.24,1.24]){st(n,_i,r,1.22,0,.061,2.44),V(n,_i,r,2.578,-.294,.085,.092,1.81).rotation.x=.254,ut(n,_i,[r,1.94,0],[r,2.72,-.96],.042),ut(n,_i,[r,1.99,0],[r*.69,2.39,0],.038),$(n,yi,r,2.365,.056,.039);for(let o of[.16,.84,2.27])st(n,Rn,r,o,0,.081,.08)}V(n,_i,0,2.402,0,2.89,.102,.1);for(let r of[-1.14,.53])V(n,_i,0,2.57-(r+.294)*.26,r,2.96,.066,.074);let s=z(n);for(let r=-6;r<=6;r++){let o=r%2?Ir:Ji;V(n,o,r*.234,2.68,-.294,.234,.07,1.87).rotation.x=.254;let a=(c,l)=>[(r+c/6-.5)*.234,2.479-l*(.257+.087*D(c*gt/6)),.62+.022*l];for(let c=0;c<6;c++)for(let[l,h,u]of[[0,.91,o],[.91,.958,Rn],[.958,1,o]]){let d=a(c,l),f=a(c+1,l),m=a(c,h),g=a(c+1,h);Jt(s,u,[d,f,m,m,f,g])}}rs(s,2.479,1.2);for(let r of[-.978,-.636,.574,.958]){let o=z(n,r,1.1,.04);Ke(o,r<0?H0:Ir,[[0,.078],[.18,.137],[.24,.06],[.31,.061]]),st(o,yi,0,.31,0,.076,.032),st(o,Ji,0,.165,0,.136,.027),st(o,"#592324",0,.327,0,.057,.01);for(let a of[-1,1])ut(o,Rn,[a*.069,.298,0],[a*.135,.178,0],.016)}for(let r=0;r<14;r++)$(n,r%2?"#683858":"#953752",-.284+.113*X(r*4),1.141+.057*D(r),.098+.095*D(r*3),.055);Bt(n),e("counter",n,{name:"Wine bar",examine:"A notice on the counter reads \u2018Lease to let. See Damaris.\u2019",verb:"Inspect",landing:qi(.08,-.92),lines:["Two cups on the counter. One\u2019s still warm."]},["inspect"])}function Eg(i,t,e,n,s){let r=lM(i,t,e);cM(i,t,e,s),hM(i,t,e);let o=Hs(i,{build:0,style:0,outfit:1,hair:1,cloth:5,beard:0});o.root.scale.setScalar(.61),o.sockets.head.scale.setScalar(1.29),o.root.position.set(Fa+3.01,0,bo+1.78),o.root.rotation.y=-1.54;let a=z(i,Fa+2.51,.85,bo+1.77);st(a,Rn,0,0,0,.113,.161,.25);for(let g=0;g<12;g++)$(a,"#90334d",.148*X(g*2),.099+g*.005,.15*D(g*2),.073);Bt(a);let c=z(a);for(let g of[-.107,.107])for(let x of[-1,1])ut(c,_i,[g,-.85,x*.17],[g,-.055,-x*.119],.031);st(c,_i,0,-.036,0,.226,.063),Bt(c);let l=z(a);for(let g of[-.036,.047])$(l,"#743557",g,0,0,.055,.069,.055,!0);Bt(l);let h=g=>n.get(g);function u(g,x,p,_){let v=h(g);v.x=x,v.z=p,v.yaw=_,v.point=[x,p],v.root.position.set(x,0,p),v.root.rotation.y=_}function d(g,x=!1){let p=["sale","signed"].includes(g.stage),_=g.stage==="lease",v=Sn[g.stage];h("arch").verb=["ready","bells"].includes(g.stage)?"Tend":"Check",h("Bion").role=v?.role??"Quay porter",h("Bion").landing=p?qi(-.77,-.94):null,h("Damaris").landing=v?null:qi(.08,-.92),u("Damaris",...v?[-2.43,-3.99,-1.27]:[...qi(.04,.81),gt]),h("Doros").root.visible=!0,h("Nikos").glance=0,h("Nikos").directed=!1,u("Bion",...p?[...qi(-.75,.75),gt]:v?[-3.68,-3.94,1.25]:g.stage!=="offer"&&x?[...ks(2.38,-.34),-.74]:[1.58,-2.74,-.37]),u("Nikos",..._?[...qi(1.28,-.95),-2]:v?[-5.013,-4.719,.9]:["public","figs"].includes(g.stage)?[...ks(-.21,1.18),1.2]:[...ks(-.15,-1.39),gt]);let y=["public","figs"].includes(g.stage);u("Ione",...y?[...ks(2.17,1.78),1.57]:[15.46,7.11,-2.479]),a.visible=o.root.visible=y,h("counter").examine=p?"The notice about the lease is gone. Someone has put out two clean cups.":"A faded price list is nailed to the counter.",h("Damaris").role=v?"Former landlady":"Landlady",h("counter").verb=_?"Witness lease at":p?"Visit":"Inspect",h("counter").landing=p?qi(-.77,-.94):qi(.08,-.92)}function f(g,x){let p=h("Nikos"),_=p.root.position;p.directed=!0,h("Doros").root.visible=!1;let v=Qt((g-1.15)/2.44,0,1),y=Qt((g-.28)/.83,0,1),b=bo-1.39+2.57*vo(v);p.root.rotation.y=gt*(1-vo(y))+1.2*vo(Qt((g-3.49)/.83,0,1)),p.animate(g,x,Math.abs(b-_.z)),_.z=b,p.point[1]=b,p.coverEars(vo(Qt(g/.8,0,1))*(1-vo(Qt((g-3.5)/.62,0,1))));let M=h("Ione");M.root.visible=a.visible=o.root.visible=!0,M.root.position.set(Fa+2.17,0,bo+1.78),M.point=ks(2.17,1.78),M.root.rotation.y=1.57,o.animate(g,x,0);let T=vo(Qt((g-1.6)/.85,0,1)),A=vo(Qt((g-3.1)/1.15,0,1));o.reachForward(1-T*.74+A*.42),M.reachForward(.15+A*.72),l.position.set(.26*(1-T)+.09*A,.17+.094*A-.154*(1-T),.072),M.sockets.head.rotation.x=.25,o.sockets.head.rotation.x=-.19}function m(g,x,p){r.forEach(({pendulum:_,wrap:v,cord:y},b)=>{let M=!!(p&1<<b);v.visible=!M,_.rotation.z=M?.19*D(g*4.7+b*2):0,y.visible=M})}return{arrange:d,procession:f,animate:m,bells:r}}var jf={Phaon:{role:"Wine porter",examine:"There\u2019s a dark ring on his shoulder where the wine jar sits.",opening:"If Damaris asks, I went straight there.",replies:[["Straight where?","Fountain. She wants a jug of water. The two men finishing off her best red have decided to stay for dinner."],["Which way out of town?","East past the training yard. At the vines go left for the stone bridge or right for the wooden one. Either way, you\u2019ll be soaking your feet in the river by noon."]]},Cleo:{role:"Potter",examine:"A single blue fingernail has escaped the clay.",opening:"Will you look at the mouth on that one?",replies:[["The man at the gate?","The jar. Though now you mention it, he\u2019s got the same little chip."],["What are they for?","Ashes. Following a particularly good harvest you can sell twice as many for wine, if you keep your mouth shut."]]},Simo:{role:"Wrestling tutor",examine:"One ear has been folded over for some years.",opening:"Take those sandals off if you\u2019re going on the sand.",replies:[["Can anyone wrestle here?","Anyone. Even the magistrate\u2019s allowed a go. He likes to be called the Lion of Corinth. He likes it less when you pick him up."],["Where do I find a real fight?","Across the river, if you believe the stories. Or put your sandals back on and step onto my sand."]]},Lydos:{role:"Shipwright",examine:"A thin curl of pine hangs from his beard.",opening:"How tall are you? Stand still a moment.",replies:[["What for?","I need to know if a man can stand up under the deck. That\u2019s good. How long could you keep your head like that?"],["Where\u2019s the timber from?","The grove east of here. They float the best trunks down the river. We get the ones that swim back."]]},Thessa:{role:"Vine dresser",examine:"Her fingers are stained purple right up to the second knuckle.",opening:"You\u2019re a bit early. Another week and they\u2019ll be sweet.",replies:[["The grapes?","My sons. I\u2019ve sent them to their grandmother\u2019s. She\u2019s got a stick."],["Where\u2019s the mill?","Through the wheat, south of the city. Mind the sails. The miller ducks in his own kitchen out of habit."]]},Melas:{role:"Bridge keeper",examine:"His sandals are still wet from the river.",opening:"Did you come down from the old sanctuary?",replies:[["Why do you ask?","There\u2019s a stone up there with my name on it. My wife put it up after the war. We both feel it\u2019d be tempting fate to take it down."],["How do I get there?","Cross the stone bridge and take the left fork. You\u2019ll see the pillars up among the pines."]]},Tima:{role:"Miller\u2019s daughter",examine:"She leaves a white handprint on everything she touches.",opening:"If you see a black hen with a white tail, she\u2019s mine.",replies:[["Does she come when you call?","No. But she comes when you sit down to eat."],["How far\u2019s the sea?","Keep the mill behind you and follow the road through the olives. You\u2019ll smell the sea before you get there."]]},Thaleia:{role:"Fishmonger",examine:"She can gut a mullet without breaking eye contact. You look away first.",opening:"Give him a moment. I need those scales.",replies:[["What does the cat weigh?","If you go by what he tells them at the fruit stall, he\u2019s wasting away. Eight pounds of skin and bone."],["Is he yours?","My father\u2019s. Dad died last winter. I carried on giving the cat the first sardine off the boat. Took me a month to get the whistle right."],["What can I get for one obol?","A sandworm. Five for a sardine. Or sit down at the pier with a bit of line and see which of us gets the better deal."]]},Damaris:{role:"Landlady",examine:"Her traveling bag is tucked under the counter. The good cups are already packed.",opening:"Mind your feet. That bag\u2019s going to Rhodes.",replies:[["Are you going with it?","Depends how long my son takes to write back. I told him I\u2019d be staying a week. Let him get used to that first."]]},Doros:{role:"Clerk of weights",examine:"Twelve little scratches on his tablet. A thirteenth, very faint, that he\u2019s rubbed out.",opening:"I count fish for the city. She keeps selling them before I finish.",replies:[["Does the cat count?","Only up to three, if the business with the baskets is anything to go by."],["Have you tried counting the money?","I suggested that in spring. They sent a man to count me."]]},Nikos:{role:"Boatman",examine:"Salt has worked its way into every seam. So has the smell of oranges.",opening:"Take the skiff out if you like. Bring back at least as much boat as you borrowed.",replies:[["Why the oranges?","My wife peels one here every morning. Says the smell gets rid of the fish. I tell her it works. I like the company."],["What\u2019s it called?","The Other Woman. My wife named her. Put it on the bill of sale and made me sign twice."]]},Lysias:{role:"Revenue officer",examine:"His good sandals are already pointing towards home.",opening:"The tax office is closed for a religious holiday.",replies:[["Which god?","Whichever one lets us go home early."],["I\u2019ve come to pay.","A short holiday. Possibly over. What have you got?"],["I\u2019m due a refund.","A period of mourning has just begun."]]},Ione:{role:"Fruit seller",examine:"Purple thumbs. A single grape tucked behind one ear.",opening:"A satyr ate half the grapes. He left a very nice review.",replies:[["What did he say?","\u2018A fine, dry finish.\u2019 That was the wicker basket."],["The grape behind your ear\u2026","For my little girl. We play a game where she finds it and I have to be surprised. She\u2019s fourteen now. We still play."]]},Myrto:{role:"Keeper of the spring",examine:"There\u2019s a dry patch on the rim of the fountain exactly the shape of her elbow.",opening:"One obol for a wish. Two if you want her to keep it to herself.",replies:[["Which way to Hermes?","Follow the blue banners north. You\u2019ll hear the bells before you see the god."],["Who\u2019s listening?","The spring has a nymph. The dolphin\u2019s just the mouthpiece. Watch his little face when someone asks for a bigger one."],["What do people wish for?","In the morning, money. In the evening, someone to come home. By dark they\u2019re usually willing to swap."]]},Bion:{role:"Quay porter",examine:"He\u2019s worn a path in the stone between two places he\u2019d rather not be.",opening:"Give me a moment, will you?",replies:[["Where\u2019s the wine bar?","At the far end of the market. Green awning, just past the fruit stall."]]},Kore:{role:"Net mender",examine:"A knot in each end of her belt, in case she forgets. She\u2019s forgotten what.",opening:"My brother\u2019s been fishing for three days. So far he\u2019s caught a sandal.",replies:[["Just the one?","He\u2019s gone back for its mate. Says he knows where the shoal is."],["Was it any good?","Beautiful leather. Little wings at the heel. I told him to put it back before somebody comes looking."]]},cat:{name:"Harbor cat",role:"On the scales",examine:"A trace of blue on the left ear. A sardine in remarkably poor health.",opening:"The cat has declined to comment.",replies:[["Fish?","The cat sets down the sardine, very deliberately, on your foot."],["Who painted your ear?","He rubs his cheek against your shin. You now have a little blue mark, too."]]}},Jf={banner:{name:"Winged standard",examine:"Gold wings on blue linen. A line of them runs from the fountain to the shrine of Hermes."},column:{name:"Customs colonnade",examine:"A row of little cuts marks the height of the official\u2019s children."},temple:{name:"Court of Hermes",examine:"Coins are wedged between the paving stones. A bent spoon lies beside them."},cypress:{name:"Cypress",examine:"The branches smell of resin and hot dust."},barrel:{name:"Wine cask",examine:"The bung has a dozen little holes. Someone\u2019s been sampling it with a reed."},fountain:{name:"Dolphin fountain",verb:"Listen to",reach:1.96,solid:!0,examine:"The bronze is green except for the nose, polished bright by a thousand hopeful thumbs.",lines:["Beneath the splash of water, a woman whispers, \u201CI said a little bigger.\u201D","You hear a coin hit the bottom. A moment later, someone down there says, \u201COw.\u201D","For a moment the water falls upwards. Myrto carries on picking at her thumbnail."]},fish:{name:"Fish stall",verb:"Inspect",landing:[-2.16,.54],examine:"The price of sardines has been scratched out so often you can see daylight through the board.",lines:["One little tray under the counter is marked \u2018Losses\u2019. It\u2019s lined with a folded blanket."]},fruit:{name:"Fruit stall",verb:"Inspect",landing:[16.71,7.03],examine:"Figs at the front, suspiciously round apples at the back.",lines:["A notice reads \u2018No credit. No exceptions.\u2019 Below it, in a child\u2019s hand, \u2018Mum owes me two figs.\u2019"]},tree:{name:"Olive tree",examine:"Cloth strips tied to a low branch. Someone\u2019s written the name of a ship on each one."},house:{name:"Harbor house",examine:"Through an open shutter you hear a couple arguing in whispers. They stop when you do."},pot:{name:"Amphora",examine:"There\u2019s a hairline crack in the clay. Someone has mended it with the pitch they use on boats."},flowers:{name:"Bougainvillea",examine:"All that trouble to grow a flower the size of a fingernail. The pink bits are leaves."},crate:{name:"Cargo crate",examine:"\u2018This way up\u2019 is stamped on three different sides."},mosaic:{name:"Dolphin mosaic",examine:"Two dolphins chasing each other round the market. Neither has gained an inch since the founding of the city."},boat:{name:"Nikos\u2019s skiff",verb:"Board",examine:"The name on the stern has been painted over twice. You can still make out \u2018The Other Woman\u2019."}};var Mo="#ebc899",uM="#b73d29",G0="#ca603b",Gs="#fff0c6",Ws="#70402b",Xs="#bd7b44",W0="#975731",Rg="#45281f",Kf="#2e3b40",Oa="#e4a039";var On=De(16);function Pr(i){return i[Math.floor(On()*i.length)]}function Qf(i,t,e,n,s){let r=z(i,t,e,n,On()*Lt);r.scale.setScalar(s),Ke(r,Pr([G0,"#dd8145","#d89353"]),[[0,.48],[.16,.53],[1.3,1],[1.69,.98],[2.01,.51],[2.31,.5]],13);for(let[o,a,c]of[[.19,.59,.12],[1.4,1.014,.19],[1.65,1,.052],[1.98,.62,.08],[2.32,.61,.137]])st(r,Kf,0,o,0,a,c,a,13);for(let o=0;o<13;o++){let a=z(r,0,1.4,0,o*Lt/13);V(a,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=gt/4}st(r,Rg,0,2.391,0,.48,.01);for(let o of[-1,1])Ee(r,G0,[[.46*o,2.2,0],[.89*o,2.19,0],[1.08*o,1.99,0],[.938*o,1.63,0]],.095)}function $f(i,t,e,n,s=.86){let r=z(i,t,e,n,(On()-.5)*.32);V(r,Ws,0,s/2,0,s,s,s);for(let o=0;o<5;o++)V(r,Xs,(o-2)*s/5,s,0,s*.19,.026,s);for(let o=0;o<4;o++){let a=z(r,0,s/2,0,o*gt/2);for(let c=0;c<5;c++)V(a,c%2?W0:"#a56a37",(c-2)*s/5,0,.505*s,s*.19,s,.023);for(let c of[-1,1])V(a,Xs,c*.448*s,0,.528*s,.084*s,s,.05),V(a,Xs,0,.448*s*c,.53*s,.84*s,.104*s,.05);for(let c of[-1,1])for(let l of[-1,1])$(a,"#533a29",c*.448*s,l*.399*s,.528*s+.026,.025);V(a,Xs,0,0,.547*s,.09*s,s*1.08,.048).rotation.z=.78}}function Cg(i,t){V(i,Ws,0,.418,0,2.92,.78,1.36);for(let e=0;e<17;e++)V(i,e%2?Xs:"#b16b39",1.36-.17*e,.43,.687,.158,.78,.036);for(let e of[-1,1])V(i,Xs,0,.885,.667*e,3.01,.156,.056);L1(i,t?"#cc8235":uM);for(let e of[-1,1]){V(i,Ws,1.29*e,.436,.733,.108,.83,.083);for(let n of[.156,.725])$(i,Oa,1.29*e,n,.789,.027)}for(let e=-1;e<=1;e++){let n=z(i,e*.918,.875,0);n.rotation.x=.24,V(n,Ws,0,0,0,.895,.092,1.272);for(let s of[-1,1])V(n,Xs,s*.427,.023,0,.061,.19,1.29);if(t){let s=[["#b2bc50","#869b30","#a4b232"],["#d95527","#ee9633","#de7626"],["#733864","#943d67","#562e55"]][e+1];for(let r=0;r<39;r++){let o=r>=24,a=o?(r-24)%3:r%4,c=Math.floor(o?(r-24)/3:r/4),l=Pr(s),h=(a-(o?1:1.5))*.193+(On()-.5)*.012,u=On()*Lt,d=(c-(o?2:2.5))*.19+(On()-.5)*.012,f=z(n,h,o?.272:.136,d,u);if(f.rotation.z=.18*D(u*4),$(f,l,0,0,0,.097,.094,.096,!0),!!o&&(ut(f,Ws,[0,.078,0],[.009,.119,.003],.008,.006,5),r%3!==1)){let m=[.004,.103,0],g=[.098,.138,.012];Jt(f,"#536729",[m,[.047,.13,-.022],g,g,[.053,.106,.028],m])}}}else for(let s=0;s<4;s++){let r=co(n,e===0?"mullet":"fish");r.position.set(0,.046,.392-.271*s),r.rotation.y=gt+.14*(On()-.5),r.scale.set(1.14,1,.91)}}}function fM(i,t,e,n,s,r){P1(i,t,e,n,s,r);let o=["#a84930","#486c6a","#bd7841","#994c37"][s%4];V(i,Pr(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]),0,e/2,0,t,e,n),V(i,o,0,.57,0,t+.048,1.14,n+.047);for(let l of[.17,1.11,1.24,e-.1])V(i,l===.17?Mo:l===1.24?o:Gs,0,l,0,t+.145,l===.17?.34:.089,n+.145);for(let l of[-1,1])for(let h=0;h<Math.floor(e/.482);h++)V(i,h%2?Gs:Mo,l*(t/2-.154),.24+h*.482,n*.5,.39,.468,.23);let a=-Math.min(t*.195,t/2-1.36),c=z(i,a,0,n/2);V(c,Rg,0,1.5,.026,1.95,2.95,.089);for(let l=-4;l<=4;l++)V(c,l%2?W0:"#91502e",l*.202,1.59,.093,.192,2.71,.055);for(let l of[-1,1]){V(c,Gs,l*.999,1.62,.147,.254,2.94,.33),V(c,Ws,0,1.64+.822*l,.133,1.78,.123,.055);for(let h of[-1,1]){let u=z(c,l*.759,1.64+h*.822,.167);V(u,"#473a30",0,0,0,.314,.149,.023);for(let d of[-1,1])$(u,"#c69b5c",d*.091,0,.012,.028)}V(c,"#64402a",l*.197,1.533,.145,.136,.231,.053),$(c,Oa,l*.197,1.552,.162,.082)}V(c,Gs,0,3.06,.142,2.429,.32,.42);for(let l=0;l<3;l++)V(c,l%2?Mo:Gs,0,.085+.17*l,.517-l*.166,3.19-l*.22,.17,1.141-.33*l);if(s===0){ut(c,Ws,[1.18,2.84,.09],[1.18,2.84,1.15],.049),Ee(c,Oa,[[1.18,2.84,1.1],[1.18,2.14,1.1],[1.18,2.14,.34],[1.18,2.84,.34]],.028);for(let l of[-1,1]){let h=.722+.38*l;for(let u of[-1,1])ut(c,Oa,[1.18,2.13,h],[1.18,1.772,h+u*.138],.014);st(c,Oa,1.18,1.761,h,.105,.05,.176)}}for(let l of[-1,1]){let h=n*.22;Jt(i,Mo,[[t/2*l,e,-n/2],[t/2*l,e,n/2],[t/2*l,e+h,0]]);let u=Math.atan2(h,n/2),d=n*.59,f=z(i,0,e+h-d*.5*D(u),d*.5*X(u)*l);f.rotation.x=u*l,V(f,"#923f29",0,0,.014*l,t+.53,.166,d-.056);let m=Math.floor((t+.53)/.348);for(let g=0;g<=m;g++)st(f,Pr([G0,"#db7444","#ce5833"]),-t/2-.26+g*(t+.52)/m,.08,0,.131,d,.134,7).rotation.x=gt/2;for(let g=0;g<m;g++){let x=(g+.5)*(t+.52)/m-t/2-.26;for(let p=-2;p<=2;p++)V(f,Pr(["#c45835","#b64c2d","#c5623d"]),x,.094,d*.195*p,.245,.038,.193*d)}for(let g=1;g<6;g++)V(f,"#b44e30",0,.093,n*.102*(g-3),t+.61,.073,.048)}st(i,G0,0,e+n*.22+.132,0,.163,t+.91,.163,10).rotation.z=gt/2}function dM(i){for(let[t,e,n,s]of[[.13,1.592,.26,Mo],[.414,1.417,.473,"#e8c38f"],[.669,1.509,.148,Gs],[.75,1.319,.029,"#409c99"],[.943,.324,.51,Mo],[1.34,.266,.38,Gs],[1.55,.714,.111,Mo],[1.612,.614,.031,"#53b8b5"],[1.716,.143,.21,Gs]])st(i,s,0,t,0,e,n,e,22);for(let t=0;t<22;t++){let e=z(i,0,0,0,t*Lt/22);V(e,t%2?"#f7d69c":"#f8dfb7",0,.69,1.412,.411,.138,.241),V(e,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=gt/4,$(e,"#db9e5c",0,.458,1.432,.072,.072,.027);let n=.48+On()*.72;st(e,"#ffe094",0,.769,n,.039,.009,.039,7)}}function Ig(i){let t=z(i),e=z(i),n=[],s=[],r=km(i),o=H1(i,r.night),a=Ra(i,-9.85,-1.5,-gt/2),c=W1(a),h=[Ra(i,-10.7,-7.56,-.43,1.58,!0),Ra(i,-21,-10,1.48,1.31,!0),Ra(i,-18,20,1.97,1.8,!0),Ra(i,-35,1,.5,1.45,!0)],u=(Y,j,F,G)=>os(i,Y,.013,j,F,G),d=new Map;function f(Y,j,F,G,ft={}){let _t=[j.position.x,j.position.z],ht={id:Y,root:j,point:_t,verbs:G,...F,...ft};return d.set(Y,ht),j.userData.targetId=Y,ht}f("boat",a,Jf.boat,["board"],{landing:fo});function m(Y,j,F={}){let G=Jf[Y],ft=G.verb?Y:Y+"-"+d.size;return f(ft,j,G,G.verb?["inspect"]:[],{kind:Y,...F})}function g(Y,j,F,G,ft,_t,ht){let Nt=z(i,j,0,F,G);ft(Nt),Bt(Nt);let it=Y==="house"?new Kn().setFromObject(Nt):void 0;return m(Y,Nt,{w:_t,d:ht,yaw:G,bounds:it}),_t&&(n.push([j,F,_t,ht]),u(j,F,_t*3,(ht||_t)*3)),Nt}let{west:x,east:p,north:_,south:v}=Ye,y=Sg(i);Mg(i,n,{crate:$f,pot:Qf,lights:r}),ec(y.material),V(t,"#ac8863",(x+p)/2,-.816,(_+v)/2,p-x,1.582,v-_);for(let Y=_;Y<v;Y++){V(t,Gs,-5.474,-.145,Y+.5,.372,.318,.98);for(let j=0;j<3;j++)V(t,j?"#977757":"#c59969",-5.493,-.526-j*.48,Y+.494,.272,.461,.973)}for(let Y=0;Y<13;Y++)V(t,Pr([W0,Xs,"#aa6d3b"]),-5.671-Y*.348,-.091,-3.6,.331,.182,2.26);for(let Y=1;Y<13;Y++)for(let j of[-1,1]){let F=-5.671-Y*.348;st(t,"#504138",F,.001,-3.6+j*.817,.025,.011,.025,6),V(t,"#905931",F+.09,.002,-3.6+j*.46,.011,.005,.26+On()*.63)}Vs(t,-6.94,.022,-4.32,.217);for(let Y of[-6.25,-8.234,-9.862])for(let j of[-4.72,-2.48])st(t,Ws,Y,-.619,j,.153,2.24),st(t,"#b98550",Y,.506,j,.133,.015,.133,10),st(t,W0,Y,.523,j,.065,.019,.065,8),D1(z(t,Y,.208,j,Y+j)),n.push([Y,j,.335]);m("mosaic",mg(i,2.189,1.484));for(let[Y,[j,F,G,ft,_t,ht]]of Lm.entries()){let Nt=Math.abs(ht)===1,it=g("house",j,F,ht*gt/2,yt=>fM(yt,G,ft,_t,Y,r),(Nt?_t:G)/2+.25,(Nt?G:_t)/2+.25);if(Y!==0&&Y!==8){let yt=it.localToWorld(wt(-Math.min(G*.195,G/2-1.36)+1.038,2.51,_t/2+.31));r.lantern(yt.x,yt.y,yt.z,it.rotation.y)}Y%4===0&&pg(it,G*.201,2.34,_t/2+.019,G*.415);let L=it.localToWorld(wt(-Math.min(G*.195,G/2-1.36),0,_t/2+.53));n.push([L.x,L.z,Nt?.82:1.84,Nt?1.84:.82])}g("fish",-3.978,1.411,1.22,Y=>Cg(Y,!1),1.364,1.956),g("fruit",...Pm,-2.98,Y=>Cg(Y,!0),1.96,1.26);for(let[Y,j,F]of x0)g("tree",Y,j,0,G=>{Yf(G,.69),k0(z(G,0,.143,0),0,0,F,Math.min(.65,.54/F))},.99);for(let[Y,j]of y0)g("cypress",Y,j,0,F=>{Yf(F,.445),U0(z(F,0,.14,0),4.2+On()*1.9)},.714);for(let Y of[4.65,7.98])g("column",Y,-4.73,0,j=>Tr(j,0,0),.7);for(let Y of[4.65,7.98])r.lantern(Y,2.32,-4.464);st(t,Ws,-6.25,1.49,-4.72,.095,2.04,.089),st(t,Xs,-6.25,2.52,-4.72,.13,.08),r.lantern(-6.25,2.02,-4.72,gt);for(let Y of[-4.39,-8.73])for(let j of[-1,1])g("banner",m0[0]+j*2.53,Y,0,F=>U1(F,-j),.449);g("temple",m0[0],-19.36,0,F1,4,.68);for(let[Y,j,F,G]of[[-4.874,3.54,.4,!0],[-3.51,3.33,.277],[-4.76,-.772,.31],[.364,-5.54,.38,!0],[.945,-5.49,.249],[4.9,-5.31,.322],[7.61,-5.32,.399,!0],[10.88,-17.19,.31,!0],[5.78,3.13,.395,!0],[5.03,3.12,.282],[7.48,3.03,.276],[9.85,6.72,.45,!0],[.111,7.67,.43,!0],[-.58,7.75,.29],[20.182,-1.674,.45,!0],[21.01,-1.76,.28],[23.63,12.18,.464,!0],[17.77,14.02,.314],[26.92,6.2,.4,!0],[26.97,6.91,.234],[26.43,-6.63,.315,!0],[16.41,16.17,.412,!0],[8.127,14.32,.424],[4.1,13.31,.399,!0],[1.395,12.41,.314],[16.71,-18.42,.34]])g(G?"flowers":"pot",Y,j,0,ft=>{Qf(ft,0,0,0,F),G&&L0(ft,0,F*2.31,0,F*2.91)},F+.19);for(let[Y,j,F]of[[-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],[-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],[18.98,9.316,1],[18.94,8.29,1],[27.01,-2.8,2],[14.33,14.12,1]])g("crate",Y,j,0,G=>{for(let ft=0;ft<F;ft++)$f(G,0,ft*.876,0);F===1&&Y<0&&j<-2&&Vs(z(G,0,0,0,Y+j),0,.893,0,.215)},.714,.714);for(let[Y,j]of[[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223]])g("barrel",Y,j,0,F=>wr(F,0,0),.66);let[b,M]=m0,T=z(i,b,0,M);dM(T),n.push([b,M,1.799]),u(b,M,5.15);for(let[Y,j]of[[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])st(T,"#bb8043",0,Y,0,j,.044,j,24);let A=[],S=z(T,0,1.688,0,-.831),w="#347c74",E="#65aca0";Ee(S,w,[[.146,.02,-.19],[.096,.198,-.22],[0,.391,-.198],[-.06,.516,-.036],[-.07,.522,.164],[-.048,.424,.28]],.088,.161),$(S,w,-.069,.447,.279,.153,.147,.181,!0),ut(S,E,[-.062,.408,.303],[-.059,.314,.547],.081,.037);for(let Y of[-1,1])$(S,Oa,Y*.123-.059,.454,.342,.018),Jt(S,w,[[Y*.096-.059,.491,.2],[Y*.351,.321,-.048],[Y*.101,.428,.015]]);Jt(S,w,[[-.067,.562,.164],[0,.801,-.213],[-.045,.572,-.113]]);for(let Y=0;Y<8;Y++){let j=z(T,0,0,0,Lt*Y/8);Ee(j,"#9be8e4",Array.from({length:9},(F,G)=>[0,1.632-.873*(G/8)**2,.631+.487*G/8]),.027,.014);for(let F=0;F<3;F++){let G=Y*Lt/8+F*.07,ft=vn(i,new cr(.045,0),new Ae({color:"#d4ffef"}),b+D(G)*1.118,.768,M+X(G)*1.118);A.push(ft)}}Bt(T),m("fountain",T);for(let Y=0;Y<29;Y++){let j=-76+Y*5.6;$(e,Pr(["#878962","#96866e","#728068"]),-42-On()*8,-2,j,7+On()*7,4+On()*9,8,!0)}for(let[Y,j]of[[-28,-17],[-31,23],[-21,-48],[-25,51]]){$(e,"#b0976f",Y,-1.6,j,7.39,3.26,6,!0);for(let F=0;F<9;F++)$(e,Pr(["#65723e","#4a5b3b","#576631"]),Y+On()*6-3,1.1,j+On()*5-2.5,.41,2+On()*2,.453,!0)}Bt(e),Bt(t),ec(t.children[0].material);function R(Y,j,F,G,ft){let _t=Hs(i,{outfit:1,...ft});_t.root.position.set(Y,Un(Y,j),j),_t.root.rotation.y=F;let ht=f(G,_t.root,jf[G],["talk"],{..._t,name:G,x:Y,z:j,yaw:F});return s.push(ht),!tc[G]&&!["Nikos","Bion","Ione","Damaris"].includes(G)&&n.push([Y,j,.414]),ht}R(-2.363,1.7,1.419,"Thaleia",{form:1,build:2,face:1,style:2,cloth:3,scarf:1,outfit:3,shoes:2}),R(4.11,-2.38,-1.94,"Doros",{build:0,face:3,style:4,beard:1,hair:1,cloth:1,outfit:4}),R(-5.013,-4.719,.9,"Nikos",{skin:2,face:2,beard:2,style:1,cloth:4,shoes:1}),R(6.3,-4.28,-.277,"Lysias",{build:2,face:2,skin:3,style:1,beard:3,scarf:2,outfit:2,shoes:1}),R(15.46,7.11,-2.479,"Ione",{form:1,style:5,skin:4,cloth:7,scarf:4,outfit:3}),R(16.427,-1.19,-1.64,"Myrto",{form:1,face:3,style:2,hair:4,cloth:5,outfit:4,shoes:2}),R(-.834,-3.6,1.55,"Bion",{beard:2,hair:2,build:0,cloth:2}),R(1.82,8.97,1.55,"Kore",{style:3,hair:1,skin:3,form:1,cloth:6,face:1,shoes:2}),R(...qi(.04,.81),gt,"Damaris",{form:1,build:2,style:4,hair:4,skin:2,cloth:3,scarf:1,outfit:4});let k=Eg(i,n,f,d,r),N=z(i,-2.4,0,3.326,.383);$(N,"#c06427",0,.196,0,.114,.115,.262,!0);for(let Y of[-1,1])for(let j of[-1,1])ut(N,"#e99550",[.066*Y,.174,.147*j],[.072*Y,.012,.158*j],.046,.031);Ee(N,"#b75520",[[0,.2,-.199],[0,.247,-.399],[.057,.473,-.458],[.142,.482,-.421]],.038,.027),Bt(N);let O=z(N,0,.305,.177);$(O,"#e88b34",0,.023,.019,.118,.112,.111,!0);for(let Y of[-1,1]){st(O,Y>0?"#c66527":"#468098",Y*.071,.126,0,.053,.119,.003,5),$(O,"#f7c284",Y*.029,-.008,.118,.042,.037,.031,!0),$(O,"#ffe986",Y*.049,.039,.111,.022,.024,.012,!0),$(O,Kf,Y*.049,.039,.121,.009,.023,.005,!0);for(let j of[-1,1])ut(O,"#ebddae",[Y*.034,-.015,.143],[Y*.152,j*.021,.175],.002)}$(O,"#723b33",0,.007,.15,.017,.012,.009),Bt(O);let U=z(O);$(U,"#94b2b0",.019,-.052,.133,.184,.049,.048,!0),$(U,Kf,-.107,-.039,.167,.009);for(let Y of[-1,1])$(U,"#50808c",.197,-.052+.025*Y,.132,.048,.027,.013).rotation.z=Y*.65;Bt(U),s.push(f("cat",N,jf.cat,["talk","pet"],{height:.51,reach:.79,yaw:.383})),n.push([-2.4,3.326,.36]);let Q=Ag(i,f,d,n,r),B=bg(i,n,f,{pot:Qf,crate:$f,lights:r}),K=cg(i,r.night),nt=xg(i,B.shade,r.night);nt.ground.push(y);let ct={Phaon:{form:0,build:0,skin:2,hair:1,scarf:2,cloth:1,outfit:1},Cleo:{form:1,build:1,skin:3,style:5,hair:1,cloth:2,outfit:3},Simo:{build:2,skin:2,beard:3,style:1,scarf:0,cloth:0,outfit:2},Lydos:{build:2,skin:1,hair:4,beard:2,style:3,cloth:5,outfit:4},Thessa:{form:1,build:0,skin:1,hair:2,style:4,cloth:4,outfit:3},Melas:{build:1,skin:3,beard:2,style:2,cloth:3,scarf:1,outfit:2},Tima:{form:1,build:1,skin:1,hair:3,style:5,cloth:6,outfit:1}};for(let[Y,j]of Object.entries(ct)){let[F,G,,ft]=tc[Y].stops[0];R(F,G,ft,Y,j)}let bt=Xm(n);for(let Y of s)tc[Y.id]&&(Y.step=ug(bt,tc[Y.id]));let Pt=d.get("cat");return Pt.z=3.326,Pt.animate=Y=>{let j=Q.fed;U.visible=!j,O.rotation.x=j?.46+.14*D(Y*5):.07*X(Y*2)},{sites:Q,lights:r,ground:nt.ground,landmarks:B.landmarks,boat:a,talk:s,targets:d,ritual:k,nav:bt,animate(Y,j,F,G,ft,_t){nt.update(Y,_t),B.update(Y),K(Y,_t),c(Y,j,G);for(let ht of[a,...h])G1(ht,Y);o(Y,a,F,_t);for(let[ht,Nt]of A.entries())Nt.position.y=.743+.134*Math.abs(D(Y*4.48+ht));for(let ht of s){if(ht.directed)continue;let Nt=ht.root.position,it=ht.id===ft,L=Math.hypot(_t.x-Nt.x,_t.z-Nt.z),yt=ht===Pt&&Q.fed?1.376:ht.yaw,dt=0;ht.step&&([dt,yt]=ht.step(ht,j,_t,it),Nt.set(ht.point[0],Un(...ht.point),ht.point[1])),it&&L<2.7&&(yt=Math.atan2(_t.x-Nt.x,_t.z-Nt.z));let pt=Nn(ht.root.rotation.y,yt);if(ht.step){let Et=Math.max(-4.12,Math.min(4.12,pt*7));ht.root.rotation.y+=Math.sign(pt)*Math.min(Math.abs(pt),Math.abs(Et)*j);let ae=Nn(yt,Math.atan2(_t.x-Nt.x,_t.z-Nt.z)),tt=!it&&L<3.2&&Math.abs(ae)<1.32?.56*ae:0,et=ht.motion;et.look=(et.look||0)+(Math.max(-.72,Math.min(.72,pt*.72+tt))-(et.look||0))*(1-Math.exp(-9*j)),et.turn=(et.turn||0)+(Et/4.12-(et.turn||0))*(1-Math.exp(-7*j)),et.manner=D(ht.x*4.76+ht.z*.59)}else ht.root.rotation.y+=pt*(1-Math.exp(-10*j));L>40&&!it||(ht.animate?.(Y+ht.z,j,dt,!1,ht.greet>Y),ht.id==="Nikos"&&ht.point[1]<-14&&!it&&(ht.reachForward(.85),ht.sockets.head.rotation.x=.21+.044*D(Y*2)))}}}}var ie=i=>document.getElementById(i),td=ie("game"),So;try{So=new ha({canvas:td,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw ie("loader").textContent="This harbor needs WebGL 2. Please enable hardware acceleration or try another browser.",i}So.shadowMap.enabled=!0;So.shadowMap.type=uh;var Bn=new ws,Nr=new dn(36,1,.24,69);Bn.background=new Vt("#cce5eb");Bn.fog=new ll("#d6e3db",16,64);var X0=new Ts("#e0ebff","#e6c0b5",1.425);Bn.add(X0);var Qi=new Bi("#ffe5ba",2.827),ad=wt(-10,16,6).normalize(),kg=wt(0,1,0).cross(ad).normalize(),pM=ad.clone().cross(kg);function mM(i){let t=34/ed,e=Qi.target.position.copy(i);for(let n of[kg,pM]){let s=e.dot(n);e.addScaledVector(n,Math.round(s/t)*t-s)}Qi.position.copy(e).addScaledVector(ad,31)}Bn.add(Qi.target);Qi.castShadow=!0;Object.assign(Qi.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:69});var ed=innerWidth<720?1024:2048;Qi.shadow.mapSize.set(ed,ed);Qi.shadow.normalBias=.023;Qi.shadow.bias=-24e-5;Bn.add(Qi);var cc=lg(),jn=Ig(Bn),{boat:Ys,nav:gM}=jn,q0=ie("night");function xM(i){jn.lights.setNight(i),q0.setAttribute("aria-pressed",String(i)),q0.title=i?"Switch to day":"Switch to night"}q0.onclick=()=>xM(q0.getAttribute("aria-pressed")!=="true");var yM=new Vt("#ffe6c2"),_M=new Vt("#9bbcff"),vM=new Vt("#e0ebff"),bM=new Vt("#849ddd"),MM=new Vt("#e6c0b5"),SM=new Vt("#70648f"),wM=new Vt("#d6e3db"),TM=new Vt("#202f50");function AM(){let i=jn.lights.night.value;X0.color.copy(vM).lerp(bM,i),X0.groundColor.copy(MM).lerp(SM,i),X0.intensity=1.404-.791*i,Qi.color.copy(yM).lerp(_M,i),Qi.intensity=2.78-2.094*i,Bn.fog.color.copy(wM).lerp(TM,i),Bn.background.copy(Bn.fog.color),Bn.fog.far=64-16*i}var Js=p1({getItem:i=>localStorage.getItem(i),setItem:(i,t)=>localStorage.setItem(i,t)}),za={...br};try{let i=Js.look;for(let[t,e]of Object.entries({...pi,...vr}))Number.isInteger(i?.[t])&&e[i[t]]&&(za[t]=i[t])}catch{}var Ve=z(Bn,0,0,.29),us=Hs(Ve,za);Ve.rotation.y=-.05;var gn=0,qs=[],lc=!1,We=!1,Qs=!1,Ii=!1,Lr=0,nd=null,Dr=Ve.rotation.y,ld=.095,id=0,Va=!1,Ba=!1,sd=0,uc=1,wn=Zm(gM,jn.targets),Zs=e1(Bn,jn,Js,wn),kr=$1(Nr,jn),Ug=q1(ie("map"),jn),EM=X1(jn,Ve,Nr),js=z(Bn),Ng=new Ae({color:"#fff2a0",side:we}),CM=new Ae({color:"#9b5124",side:we});function rd(i,t,e,n,s,r){let o=new me(new Oi(i,t,32,1,e,n),s);o.rotation.x=-gt/2,o.position.y=r,js.add(o)}rd(.07,.107,0,gt*2,Ng,.003);for(let i=0;i<4;i++){let t=i*gt/2;rd(.255,.34,t+.09,gt/2-.18,CM,0),rd(.276,.321,t+.11,gt/2-.22,Ng,.004)}js.visible=!1;var Fg=0;function Og(i){js.visible=!!i,Fg=gn,i&&js.position.set(i[0],We?po+.133:Un(...i)+.036,i[1])}function Bg(){So.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(32e5/(innerWidth*innerHeight)))),So.setSize(innerWidth,innerHeight,!1),Nr.aspect=innerWidth/innerHeight,Nr.updateProjectionMatrix()}Bg();addEventListener("resize",Bg);function j0(){if(Ii){uc=1,ld=-.435;return}kr.reset()}ie("north").onclick=j0;ie("pace").onclick=()=>{lc=!lc,wn.send({type:"pace",running:lc}),ie("pace").setAttribute("aria-pressed",lc),ie("pace").title=lc?"Walk":"Run",ie("pace").setAttribute("aria-label",ie("pace").title)};var zg=n1(ie("chat"),Js.recent,()=>ri.leave()),{say:zn}=zg;function Vg(i,t=null){qs=i,nd=t,Og(qs.at(-1))}var wo=[-9.85,-1.5],Zn;function Hg(i){let t=Ve.getWorldPosition(wt());Bn.attach(Ve),Zn={toSea:i,start:t,elapsed:0},Dr=i?-.31:gt-.31,ie("sail").disabled=ie("edit").disabled=!0,on.refresh()}function RM(i){let{toSea:t,start:e}=Zn;Zn.elapsed+=i;let n=Qt(Zn.elapsed/.53,0,1),s=t?Ys.localToWorld(wt(0,.235,0)):wt(fo[0],0,fo[1]);Ve.position.copy(e).lerp(s,n),Ve.position.y+=D(n*gt)*.43,Ve.rotation.y+=Nn(Ve.rotation.y,Dr)*(1-Math.exp(-16*i)),us.animate(gn,i,i*1.16),n>=1&&(Zn=null,ie("sail").disabled=ie("edit").disabled=!1,IM(t))}function IM(i){We=i,Qs=!1,Lr=0,ie("sail").title=We?"Return to dock":"Board skiff",ie("pace").hidden=ie("edit").hidden=We,on.refresh(),ie("sail").setAttribute("aria-label",ie("sail").title),We?(Ys.add(Ve),Ve.position.set(0,.235,0),Ve.rotation.set(0,0,0),Dr=-gt/2,j0()):(Bn.add(Ve),Ve.position.set(fo[0],0,fo[1]),Dr=gt/2,Ve.rotation.set(0,Dr,0),Ys.rotation.y=-gt/2,Ys.position.x=wo[0],Ys.position.z=wo[1],wn.send({type:"stop"}),zn("Back on the pier."))}function PM(){Qs||Zn||(We?(Qs=!0,Vg([[wo[0],-.03],wo],()=>Hg(!1)),zn("Heading back to the pier\u2026")):fc({type:"act",id:"boat",verb:"board"}))}ie("sail").onclick=()=>Ur({verb:"board"});var cs=ie("menu"),hs=ie("tag"),Gg=ie("conversation");function Ao(){cs.hidden=hs.hidden=!0}document.addEventListener("pointerdown",i=>{cs.contains(i.target)||Ao()});var ri=Q1({account:Js,world:jn,view:kr,anchor:Ve,camera:Nr,choose:Ur,say:zn,player:()=>us,clock:()=>gn,release(){wn.send({type:"release"}),on.refresh(),zg.bottom()},closeJournal:()=>on.collapse(),clear(){on.close(),Ao()}}),cd=ri.leave,on=I1({fight:Zs.fight,account:Js,world:jn,player:()=>us,travel:wn,choose:Ur,say:zn,away:()=>!!(We||Zn||Qs),journal:ri.showJournal,menu:Xg,tip(i,t,e){if(!i||!cs.hidden){hs.hidden=!0;return}od=null,hs.textContent=i,hs.hidden=!1,hd(hs,t+12,e>64?e-hs.offsetHeight-10:e+18)},clear:Ao});function fc(i){if(i.verb==="attack"&&Zs.fight.attacking&&Zs.fight.active.id===i.id)return;Zs.fight.interrupt(),wn.send(i)||(wn.send({type:"stop"}),zn("There\u2019s no clear way to get close enough.")),Og(wn.view.route?.steps.at(-1)?.b)}function LM(i){let t=jn.targets.get(i.id);switch(i.verb){case"attack":Zs.fight.engage(i.id,wn.snapshot.point)||(wn.send({type:"release"}),zn("It slipped away."));break;case"board":Hg(!0);break;case"trade":case"fish":case"cook":case"pickup":on.arrive(i),wn.send({type:"release"});break;case"feed":ri.bowl();break;case"talk":ri.speak(t);break;case"pet":t.pets=(t.pets??0)+1,zn(t.pets%2?"He leans into your hand. The purring starts before he\u2019s decided whether to let you hear it.":"You stop. A paw draws your hand back.","Harbor cat"),wn.send({type:"release"});break;case"inspect":if(t.id==="arch"&&ri.atArch()||t.id==="counter"&&ri.atCounter())break;t.line=((t.line??-1)+1)%t.lines.length,zn(t.lines[t.line],t.name),wn.send({type:"release"});break;case"miss":zn("They\u2019ve moved on. Try again.")}}function DM(i){if(Qs)return;Df(...i)||zn("Stay inside the bay. Select Return to dock to go ashore.");let t=[Qt(i[0],-30,-8.17),Qt(i[1],-.03,17)];Vg(Ys.position.z<-.04?[[wo[0],-.03],t]:[t])}function Ur(i){if(Ao(),Ii&&i?.verb==="build"){In.build=i.id,hc=To[i.id].motion;for(let s of Y0)s();return}if(!i||Ii||Zn||Qs||ri.locked)return;let{verb:t,id:e,point:n}=i;if(t==="attack"&&Zs.unlock(),!(We&&!["sail","board","examine"].includes(t)))switch(t!=="examine"&&on.stop(),on.close(),cd(),t){case"walk":fc({type:"walk",point:n});break;case"examine":{let s=jn.targets.get(e);zn(s.examine,s.name);break}case"board":PM();break;case"sail":DM(n);break;case"stopWork":break;case"edit":pd();break;default:fc({type:"act",id:e,verb:t})}}function Wg(i,t){if(i.textContent=t.label,t.name){let e=document.createElement("b");e.textContent=t.name,i.append(" ",e)}}function hd(i,t,e){i.style.left=Qt(t,5,innerWidth-i.offsetWidth-5)+"px",i.style.top=Qt(e,5,innerHeight-i.offsetHeight-5)+"px"}function Xg(i,t,e,n){if(!i.length)return;hs.hidden=!0;let s=document.createElement("small");s.textContent=n||"Choose action",cs.classList.toggle("itemActions",!!n),cs.replaceChildren(s);for(let r of[...i,{label:"Cancel"}]){let o=document.createElement("button");Wg(o,r),o.onclick=()=>{Ao(),r.run?r.run():r.verb&&Ur(r)},cs.append(o)}cs.hidden=!1,hd(cs,t-24,e-17)}var od,kM=b1(td,{pick:(i,t,e)=>{if(Ii&&Va){let s=cc.pickBuild(i);return s===void 0?[]:[{id:s,label:"Select",name:pi.build[s],verb:"build"}]}if(Ii||Zn||Qs||ri.locked)return[];let n=EM(i,t,e,We);return on.working&&n[0]?.verb==="edit"&&n.unshift({verb:"stopWork",label:on.working}),n},hover(i,t,e){let n=i?.[0],s=n&&cs.hidden&&n.verb!=="walk"&&n.verb!=="sail";if(hs.hidden=!s,td.style.cursor=s?"pointer":"",s){let r=n.label+n.name;od!==r&&(Wg(hs,n),od=r),hd(hs,t+16,e-45)}},dismiss:Ao,choose:Ur,options:Xg,drag(i,t){Ii?ld+=i*.013:kr.drag(i,t)},zoom(i){Ii?(Va&&i<1&&dd(!1),uc=Qt(uc*i,.321,1.18)):kr.zoomBy(i)}});ie("map").onclick=i=>{let t=Ug.pick(i);if(!t){j0();return}if(We&&!Df(...t)&&!Qs){zn("Choose a spot in the bay, or return to dock.");return}if(!We){for(let[e,n]of Object.entries(sn))if(Math.hypot(t[0]-n.point[0],t[1]-n.point[1])<.87){Ur({verb:"fish",id:e});return}}if(!We&&t[0]<-5.6&&Math.abs(t[1]+3.6)>1.15){Math.hypot(t[0]-wo[0],t[1]-wo[1])<1.65?Ur({verb:"board"}):zn("The skiff is tied up beside the pier.");return}Ur({verb:We?"sail":"walk",point:t})};function ud(i){ie("editor").classList.toggle("colors",i),ie("colors").setAttribute("aria-pressed",i),ie("body").setAttribute("aria-pressed",!i),ie("fields").scrollTop=0}ie("colors").onclick=()=>ud(!0);ie("body").onclick=()=>ud(!1);var In,To=[],hc,UM={form:"Frame",build:"Build",face:"Face",style:"Haircut",beard:"Beard",outfit:"Outfit",shoes:"Footwear",skin:"Skin",hair:"Hair",scarf:"Trim",cloth:"Tunic"},NM={skin:["Sand","Honey","Copper","Sienna","Umber","Espresso"],hair:["Black","Chestnut","Auburn","Gold","Silver","White"],scarf:["Madder","Ochre","Teal","Indigo","Plum","Charcoal","Olive","Ivory"],cloth:["Linen","Saffron","Sea","Iris","Rust","Moss","Rose","Bark"]},Y0=[];for(let[i,t]of Object.entries(UM)){let o=function(a,c,l){let h=document.createElement("button");return h.textContent=a,h.setAttribute("aria-label",c),h.title=c,h.onclick=()=>{l(),fd()},s.append(h),h},e=pi[i]||vr[i],n=document.createElement("div"),s=document.createElement("div");n.className=pi[i]?"select":"palette",s.className="row";let r=document.createElement("span");if(r.textContent=t,n.append(r,s),ie("fields").append(n),pi[i]){let a=document.createElement("span");o("\u2039","Previous "+t,()=>In[i]=(In[i]+e.length-1)%e.length),s.append(a),o("\u203A","Next "+t,()=>In[i]=(In[i]+1)%e.length),Y0.push(()=>a.textContent=e[In[i]])}else e.forEach((a,c)=>{let l=o("",t+" \xB7 "+NM[i][c],()=>In[i]=c);l.style.setProperty("--swatch",a),Y0.push(()=>l.setAttribute("aria-pressed",In[i]===c))})}function fd(){for(let i of To)d0(i.root);To=Va?pi.build.map((i,t)=>{let e=t===In.build?hc:{...hc},n=Hs(cc.scene,{...In,build:t},{motion:e});return n.root.position.x=(t-1)*cc.spacing,n}):[Hs(cc.scene,In,{motion:hc})];for(let i of Y0)i()}var qg=document.querySelectorAll("#preview [data-motion]");function Yg(i){Ba=i,ie("freeze").textContent=Ba?"Resume":"Pause",ie("freeze").title=Ba?"Resume animation":"Pause the pose",ie("freeze").setAttribute("aria-pressed",Ba)}function Zg(i){id=i,Yg(!1),qg.forEach((t,e)=>t.setAttribute("aria-pressed",e===i))}function dd(i){Va=i,uc=1,ie("compare").setAttribute("aria-pressed",i),ie("preview").firstElementChild.textContent=i?"Select a build \xB7 Drag to rotate":"Drag to rotate \xB7 Zoom to inspect",fd()}qg.forEach((i,t)=>i.onclick=()=>Zg(t));ie("compare").onclick=()=>dd(!Va);ie("freeze").onclick=()=>Yg(!Ba);function pd(i=!1){if(Zs.fight.active){zn("Get clear of the fight first.");return}We||Ii||Zn||(on.stop(),on.close(),In=i?{...br}:{...za},sd=0,hc={},cd(),fc({type:"stop"}),Lr=0,Ii=!0,Ve.visible=!1,ie("tag").hidden=!0,ie("preview").hidden=ie("editor").hidden=!1,document.body.classList.add("edit"),j0(),ud(!1),Zg(0),dd(i||location.hash==="#builds"))}ie("edit").onclick=()=>pd();function md(i){for(let t of To)d0(t.root);To=[],i&&(za=In,d0(us.root),us=Hs(Ve,za),Js.look=za,Js.save()||zn("Appearance changed for this visit only.")),(location.hash==="#builds"||location.hash==="#study")&&history.replaceState(null,"",location.pathname+location.search),Ve.visible=!0,Ii=!1,on.refresh(),ie("preview").hidden=ie("editor").hidden=!0,document.body.classList.remove("edit")}ie("cancel").onclick=()=>md(!1);ie("done").onclick=()=>md(!0);ie("dice").onclick=()=>{for(let[i,t]of Object.entries({...pi,...vr}))In[i]=Math.floor(Math.random()*t.length);In.form&&(In.beard=0),fd()};addEventListener("keydown",i=>{if(i.key==="Escape"&&!ie("tablet").open)if(Ii)md(!1);else if(!cs.hidden)Ao();else if(ri.locked||!Gg.hidden)cd();else{if(on.close()||on.stop()||on.collapse())return;!We&&!Zn&&(on.stop(),fc({type:"stop"}))}});function FM(i,t){if(Zn){RM(i);return}if(!We){let o=wn.view.metres,a=wn.advance(t),c=wn.view;Ve.position.set(c.point[0],Un(...c.point),c.point[1]),Ve.rotation.y+=Nn(Ve.rotation.y,c.heading)*(1-Math.exp(-17*i)),us.animate(gn,i,c.metres-o,c.running),c.route||(js.visible=!1);for(let l of a)LM(l);return}let e=Ys,n=Ys.position;Lr+=(qs.length?4.82-Lr:-Lr)*(1-Math.exp(-4*i));let r=Lr*i;for(;qs.length&&r>0;){let[o,a]=qs[0],c=o-n.x,l=a-n.z,h=Math.hypot(c,l);h>.001&&(Dr=Math.atan2(c,l));let u=Math.min(r,h);if(h>0&&(n.x+=c/h*u,n.z+=l/h*u),r-=u,u>=h)qs.shift();else break}if(We&&n.z<-.026&&(Dr=-gt/2),e.rotation.y+=Nn(e.rotation.y,Dr)*(1-Math.exp(-5*i)),!qs.length){js.visible=!1,Lr=0;let o=nd;nd=null,o?.()}us.animate(gn,i,0)}var Pg=-1,Lg,Dg;function OM(i){let t=wn.view,e=We?qs:t.route?.steps.filter(r=>r.from+r.d>t.metres-t.route.base).map(r=>r.b)??[];if((t.route||qs.length||gn-Pg>.09||Lg!==kr.yaw||Dg!==Ve.rotation.y)&&(Pg=gn,Lg=kr.yaw,Dg=Ve.rotation.y,Ug.draw(i,kr.yaw,We?Ys.rotation.y:Ve.rotation.y,e,We,Js.life.tick)),js.visible){let r=1+.45*Math.exp(-10*(gn-Fg))+.045*D(gn*6);js.scale.setScalar(r),js.rotation.y=gn*.56}let n=jn.targets.get(t.focus),s=ie("marker");if(s.hidden=!0,n?.height&&n.kind!=="beast"&&!We&&Gg.hidden&&!ri.locked){let r=n.root.position.clone();r.y+=n.height+.18,r.project(Nr),r.z<1&&(s.hidden=!1,s.style.left=(r.x+1)*50+"%",s.style.top="calc("+(1-r.y)*50+"% + "+2*D(gn*4)+"px)")}}var Z0=performance.now();document.addEventListener("visibilitychange",()=>{Z0=performance.now()});function jg(i){let t=Math.max(0,Math.min(i-Z0,500)),e=t*.001;if(Z0=i,gn+=e,Ii){let n=Ba?0:e;sd+=n;for(let s of To)s.root.rotation.y=ld,s.animate(sd,n,[0,b0,M0][id]*n,id===2);cc.render(So,Math.max(...To.map(s=>s.height)),uc,e,Va?In.build:void 0)}else{FM(e,t);let n=Ve.getWorldPosition(wt());mM(n),jn.animate(gn,e,We?Lr/4.82:0,We&&!Zn,wn.view.focus,n),on.update(gn),Zs.update(gn,e,us,on,zn,!!(on.working||We||Zn||ri.locked));let s=ri.update(gn,e,We||Zn||Qs);jn.lights.update(gn,e,n,us,!on.fishing&&Js.life.equipment.offhand?.id==="torch"),AM(),kr.update(e,n,We,s),ri.project(),Zs.project(gn,Nr,n,us),OM(n),kM(gn),So.render(Bn,Nr)}requestAnimationFrame(jg)}(location.hash==="#builds"||location.hash==="#study")&&pd(location.hash==="#study");jg(Z0);ie("loader").hidden=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
