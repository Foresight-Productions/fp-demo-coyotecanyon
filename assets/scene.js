(()=>{var El=0,ro=1,wl=2;var ls=1,Cl=2,Li=3,Tn=0,Pt=1,hn=2,un=0,ei=1,ao=2,oo=3,lo=4,Rl=5;var On=100,Pl=101,Il=102,Ll=103,Dl=104,Nl=200,Ul=201,Fl=202,Ol=203,Ys=204,Zs=205,Bl=206,zl=207,Vl=208,kl=209,Gl=210,Hl=211,Wl=212,Xl=213,ql=214,$s=0,Js=1,Ks=2,ti=3,Qs=4,js=5,er=6,tr=7,co=0,Yl=1,Zl=2,Jt=0,ho=1,uo=2,fo=3,cs=4,po=5,mo=6,go=7;var _o=300,Hn=301,si=302,Rr=303,Pr=304,hs=306,nr=1e3,rn=1001,ir=1002,yt=1003,$l=1004;var us=1005;var gt=1006,Ir=1007;var dn=1008;var Vt=1009,xo=1010,vo=1011,Di=1012,Lr=1013,Kt=1014,Qt=1015,Xt=1016,Dr=1017,Nr=1018,Ni=1020,yo=35902,Mo=35899,So=1021,bo=1022,Dt=1023,an=1026,Wn=1027,To=1028,Ur=1029,Xn=1030,Fr=1031;var Or=1033,ds=33776,fs=33777,ps=33778,ms=33779,Br=35840,zr=35841,Vr=35842,kr=35843,Gr=36196,Hr=37492,Wr=37496,Xr=37488,qr=37489,gs=37490,Yr=37491,Zr=37808,$r=37809,Jr=37810,Kr=37811,Qr=37812,jr=37813,ea=37814,ta=37815,na=37816,ia=37817,sa=37818,ra=37819,aa=37820,oa=37821,la=36492,ca=36494,ha=36495,ua=36283,da=36284,_s=36285,fa=36286;var Hi=2300,sr=2301,Xs=2302,Ka=2303,Qa=2400,ja=2401,eo=2402;var Jl=3200;var Ao=0,Kl=1,jt="",Ct="srgb",Wi="srgb-linear",Xi="linear",Je="srgb";var Qn=7680;var to=519,Ql=512,jl=513,ec=514,pa=515,tc=516,nc=517,ma=518,ic=519,no=35044;var Eo="300 es",$t=2e3,qi=2001;function ih(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ti(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sc(){let i=Ti("canvas");return i.style.display="block",i}var al={},Ai=null;function wo(...i){let e="THREE."+i.shift();Ai?Ai("log",e,...i):console.log(e,...i)}function rc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function we(...i){i=rc(i);let e="THREE."+i.shift();if(Ai)Ai("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=rc(i);let e="THREE."+i.shift();if(Ai)Ai("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function rr(...i){let e=i.join(" ");e in al||(al[e]=!0,we(...i))}function ac(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var oc={[$s]:Js,[Ks]:er,[Qs]:tr,[ti]:js,[Js]:$s,[er]:Ks,[tr]:Qs,[js]:ti},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ca=Math.PI/180,ar=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function rh(i,e){return(i%e+e)%e}function Ra(i,e,t){return(1-t)*i+t*e}function Bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Lo=class Lo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lo.prototype.isVector2=!0;var We=Lo,ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],_=r[a+2],S=r[a+3];if(d!==S||l!==h||c!==p||u!==_){let m=l*h+c*p+u*_+d*S;m<0&&(h=-h,p=-p,_=-_,S=-S,m=-m);let f=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);f=Math.sin(f*y)/b,o=Math.sin(o*y)/b,l=l*f+h*o,c=c*f+p*o,u=u*f+_*o,d=d*f+S*o}else{l=l*f+h*o,c=c*f+p*o,u=u*f+_*o,d=d*f+S*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+u*d+l*p-c*h,e[t+1]=l*_+u*h+c*d-o*p,e[t+2]=c*_+u*p+o*h-l*d,e[t+3]=u*_-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"YXZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"ZXY":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"ZYX":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"YZX":this._x=h*u*d+c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d-h*p*_;break;case"XZY":this._x=h*u*d-c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d+h*p*_;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Do=class Do{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ol.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pa.copy(this).projectOnVector(e),this.sub(Pa)}reflect(e){return this.sub(Pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Do.prototype.isVector3=!0;var O=Do,Pa=new O,ol=new ln,No=class No{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],_=n[8],S=s[0],m=s[3],f=s[6],y=s[1],b=s[4],T=s[7],C=s[2],A=s[5],P=s[8];return r[0]=a*S+o*y+l*C,r[3]=a*m+o*b+l*A,r[6]=a*f+o*T+l*P,r[1]=c*S+u*y+d*C,r[4]=c*m+u*b+d*A,r[7]=c*f+u*T+d*P,r[2]=h*S+p*y+_*C,r[5]=h*m+p*b+_*A,r[8]=h*f+p*T+_*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,_=t*d+n*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=d*S,e[1]=(s*c-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=h*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ia.makeScale(e,t)),this}rotate(e){return this.premultiply(Ia.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};No.prototype.isMatrix3=!0;var Ne=No,Ia=new Ne,ll=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ah(){let i={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jt?Xi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wi]:{primaries:e,whitePoint:n,transfer:Xi,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:ll,fromXYZ:cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var He=ah();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hi,or=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hi===void 0&&(hi=Ti("canvas")),hi.width=e.width,hi.height=e.height;let s=hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ti("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oh=0,Ei=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?or.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var lh=0,Da=new O,Rt=class i extends on{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=rn,s=rn,r=gt,a=dn,o=Dt,l=Vt,c=i.DEFAULT_ANISOTROPY,u=jt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=xs(),this.name="",this.source=new Ei(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){we(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_o)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=_o;Rt.DEFAULT_ANISOTROPY=1;var Uo=class Uo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],_=l[9],S=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,T=(p+1)/2,C=(f+1)/2,A=(u+h)/4,P=(d+S)/4,x=(_+m)/4;return b>T&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=P/n):T>C?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=x/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=x/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(d-S)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uo.prototype.isVector4=!0;var at=Uo,lr=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Rt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ei(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yi=class extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cr=class extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class Cr{constructor(e,t,n,s,r,a,o,l,c,u,d,h,p,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,p,_,S,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,p,_,S,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=_,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ui.setFromMatrixColumn(e,0).length(),r=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*d,_=o*u,S=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+_*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,_=c*u,S=c*d;t[0]=h+S*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,_=c*u,S=c*d;t[0]=h-S*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,_=o*u,S=o*d;t[0]=l*u,t[4]=_*c-p,t[8]=h*c+S,t[1]=l*d,t[5]=S*c+h,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=S-h*d,t[8]=_*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+_,t[10]=h-S*d}else if(e.order==="XZY"){let h=a*l,p=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+S,t[5]=a*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*u,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ch,e,hh)}lookAt(e,t,n){let s=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Pn.crossVectors(n,Ut),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Pn.crossVectors(n,Ut)),Pn.normalize(),As.crossVectors(Ut,Pn),s[0]=Pn.x,s[4]=As.x,s[8]=Ut.x,s[1]=Pn.y,s[5]=As.y,s[9]=Ut.y,s[2]=Pn.z,s[6]=As.z,s[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],_=n[2],S=n[6],m=n[10],f=n[14],y=n[3],b=n[7],T=n[11],C=n[15],A=s[0],P=s[4],x=s[8],E=s[12],I=s[1],w=s[5],U=s[9],H=s[13],W=s[2],N=s[6],k=s[10],z=s[14],J=s[3],j=s[7],le=s[11],ge=s[15];return r[0]=a*A+o*I+l*W+c*J,r[4]=a*P+o*w+l*N+c*j,r[8]=a*x+o*U+l*k+c*le,r[12]=a*E+o*H+l*z+c*ge,r[1]=u*A+d*I+h*W+p*J,r[5]=u*P+d*w+h*N+p*j,r[9]=u*x+d*U+h*k+p*le,r[13]=u*E+d*H+h*z+p*ge,r[2]=_*A+S*I+m*W+f*J,r[6]=_*P+S*w+m*N+f*j,r[10]=_*x+S*U+m*k+f*le,r[14]=_*E+S*H+m*z+f*ge,r[3]=y*A+b*I+T*W+C*J,r[7]=y*P+b*w+T*N+C*j,r[11]=y*x+b*U+T*k+C*le,r[15]=y*E+b*H+T*z+C*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],_=e[3],S=e[7],m=e[11],f=e[15],y=l*p-c*h,b=o*p-c*d,T=o*h-l*d,C=a*p-c*u,A=a*h-l*u,P=a*d-o*u;return t*(S*y-m*b+f*T)-n*(_*y-m*C+f*A)+s*(_*b-S*C+f*P)-r*(_*T-S*A+m*P)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],_=e[12],S=e[13],m=e[14],f=e[15],y=t*o-n*a,b=t*l-s*a,T=t*c-r*a,C=n*l-s*o,A=n*c-r*o,P=s*c-r*l,x=u*S-d*_,E=u*m-h*_,I=u*f-p*_,w=d*m-h*S,U=d*f-p*S,H=h*f-p*m,W=y*H-b*U+T*w+C*I-A*E+P*x;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/W;return e[0]=(o*H-l*U+c*w)*N,e[1]=(s*U-n*H-r*w)*N,e[2]=(S*P-m*A+f*C)*N,e[3]=(h*A-d*P-p*C)*N,e[4]=(l*I-a*H-c*E)*N,e[5]=(t*H-s*I+r*E)*N,e[6]=(m*T-_*P-f*b)*N,e[7]=(u*P-h*T+p*b)*N,e[8]=(a*U-o*I+c*x)*N,e[9]=(n*I-t*U-r*x)*N,e[10]=(_*A-S*T+f*y)*N,e[11]=(d*T-u*A-p*y)*N,e[12]=(o*E-a*w-l*x)*N,e[13]=(t*w-n*E+s*x)*N,e[14]=(S*b-_*C-m*y)*N,e[15]=(u*C-d*b+h*y)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,_=r*d,S=a*u,m=a*d,f=o*d,y=l*c,b=l*u,T=l*d,C=n.x,A=n.y,P=n.z;return s[0]=(1-(S+f))*C,s[1]=(p+T)*C,s[2]=(_-b)*C,s[3]=0,s[4]=(p-T)*A,s[5]=(1-(h+f))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(_+b)*P,s[9]=(m-y)*P,s[10]=(1-(h+S))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ui.set(s[0],s[1],s[2]).length(),o=ui.set(s[4],s[5],s[6]).length(),l=ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qt.copy(this);let c=1/a,u=1/o,d=1/l;return qt.elements[0]*=c,qt.elements[1]*=c,qt.elements[2]*=c,qt.elements[4]*=u,qt.elements[5]*=u,qt.elements[6]*=u,qt.elements[8]*=d,qt.elements[9]*=d,qt.elements[10]*=d,t.setFromRotationMatrix(qt),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=$t,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===$t)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===qi)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$t,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===$t)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===qi)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Cr.prototype.isMatrix4=!0;var ft=Cr,ui=new O,qt=new ft,ch=new O(0,0,0),hh=new O(1,1,1),Pn=new O,As=new O,Ut=new O,hl=new ft,ul=new ln,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Zi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uh=0,dl=new O,di=new ln,_n=new ft,Es=new O,zi=new O,dh=new O,fh=new ln,fl=new O(1,0,0),pl=new O(0,1,0),ml=new O(0,0,1),gl={type:"added"},ph={type:"removed"},fi={type:"childadded",child:null},Na={type:"childremoved",child:null},Wt=class i extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Bn,n=new ln,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ne}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.multiply(di),this}rotateOnWorldAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.premultiply(di),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Es.copy(e):Es.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(zi,Es,this.up):_n.lookAt(Es,zi,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),di.setFromRotationMatrix(_n),this.quaternion.premultiply(di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),fi.child=e,this.dispatchEvent(fi),fi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ph),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,e,dh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,fh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new O(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mh={type:"move"},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),f=this._getHandJoint(c,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Ua(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=He.workingColorSpace){if(e=rh(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ua(a,r,e+1/3),this.g=Ua(a,r,e),this.b=Ua(a,r,e-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=lc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):we("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return He.workingToColorSpace(bt.copy(this),e),Math.round(Ve(bt.r*255,0,255))*65536+Math.round(Ve(bt.g*255,0,255))*256+Math.round(Ve(bt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(bt.copy(this),t);let n=bt.r,s=bt.g,r=bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Ct){He.workingToColorSpace(bt.copy(this),e);let t=bt.r,n=bt.g,s=bt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(ws);let n=Ra(In.h,ws.h,t),s=Ra(In.s,ws.s,t),r=Ra(In.l,ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new Ze;Ze.NAMES=lc;var $i=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yt=new O,xn=new O,Fa=new O,vn=new O,pi=new O,mi=new O,_l=new O,Oa=new O,Ba=new O,za=new O,Va=new at,ka=new at,Ga=new at,Fn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yt.subVectors(e,t),s.cross(Yt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yt.subVectors(s,t),xn.subVectors(n,t),Fa.subVectors(e,t);let a=Yt.dot(Yt),o=Yt.dot(xn),l=Yt.dot(Fa),c=xn.dot(xn),u=xn.dot(Fa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Va.setScalar(0),ka.setScalar(0),Ga.setScalar(0),Va.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(Ga,r.z),a}static isFrontFacing(e,t,n,s){return Yt.subVectors(n,t),xn.subVectors(e,t),Yt.cross(xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Yt.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;pi.subVectors(s,n),mi.subVectors(r,n),Oa.subVectors(e,n);let l=pi.dot(Oa),c=mi.dot(Oa);if(l<=0&&c<=0)return t.copy(n);Ba.subVectors(e,s);let u=pi.dot(Ba),d=mi.dot(Ba);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(pi,a);za.subVectors(e,r);let p=pi.dot(za),_=mi.dot(za);if(_>=0&&p<=_)return t.copy(r);let S=p*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(mi,o);let m=u*_-p*d;if(m<=0&&d-u>=0&&p-_>=0)return _l.subVectors(r,s),o=(d-u)/(d-u+(p-_)),t.copy(s).addScaledVector(_l,o);let f=1/(m+S+h);return a=S*f,o=h*f,t.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(r,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vi),Rs.subVectors(this.max,Vi),gi.subVectors(e.a,Vi),_i.subVectors(e.b,Vi),xi.subVectors(e.c,Vi),Ln.subVectors(_i,gi),Dn.subVectors(xi,_i),Zn.subVectors(gi,xi);let t=[0,-Ln.z,Ln.y,0,-Dn.z,Dn.y,0,-Zn.z,Zn.y,Ln.z,0,-Ln.x,Dn.z,0,-Dn.x,Zn.z,0,-Zn.x,-Ln.y,Ln.x,0,-Dn.y,Dn.x,0,-Zn.y,Zn.x,0];return!Ha(t,gi,_i,xi,Rs)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,gi,_i,xi,Rs))?!1:(Ps.crossVectors(Ln,Dn),t=[Ps.x,Ps.y,Ps.z],Ha(t,gi,_i,xi,Rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yn=[new O,new O,new O,new O,new O,new O,new O,new O],Zt=new O,Cs=new zn,gi=new O,_i=new O,xi=new O,Ln=new O,Dn=new O,Zn=new O,Vi=new O,Rs=new O,Ps=new O,$n=new O;function Ha(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$n.fromArray(i,r);let o=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),l=e.dot($n),c=t.dot($n),u=n.dot($n);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Sn=gh();function gh(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function _h(i){Math.abs(i)>65504&&we("DataUtils.toHalfFloat(): Value out of range."),i=Ve(i,-65504,65504),Sn.floatView[0]=i;let e=Sn.uint32View[0],t=e>>23&511;return Sn.baseTable[t]+((e&8388607)>>Sn.shiftTable[t])}function xh(i){let e=i>>10;return Sn.uint32View[0]=Sn.mantissaTable[Sn.offsetTable[e]+(i&1023)]+Sn.exponentTable[e],Sn.floatView[0]}var Ji=class{static toHalfFloat(e){return _h(e)}static fromHalfFloat(e){return xh(e)}},pt=new O,Is=new We,vh=0,Ot=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=no,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Is.fromBufferAttribute(this,t),Is.applyMatrix3(e),this.setXY(t,Is.x,Is.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),s=It(s,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==no&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ki=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qi=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ht=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},yh=new zn,ki=new O,Wa=new O,Ci=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ki.subVectors(e,this.center);let t=ki.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ki,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ki.copy(e.center).add(Wa)),this.expandByPoint(ki.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mh=0,Gt=new ft,Xa=new Wt,vi=new O,Ft=new zn,Gi=new zn,vt=new O,cn=class i extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ih(e)?Qi:Ki)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ft.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gi.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ft.min,Gi.min),Ft.expandByPoint(vt),vt.addVectors(Ft.max,Gi.max),Ft.expandByPoint(vt)):(Ft.expandByPoint(Gi.min),Ft.expandByPoint(Gi.max))}Ft.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vt.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(e,c),vt.add(vi)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new O,l[x]=new O;let c=new O,u=new O,d=new O,h=new We,p=new We,_=new We,S=new O,m=new O;function f(x,E,I){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),h.fromBufferAttribute(r,x),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),u.sub(c),d.sub(c),p.sub(h),_.sub(h);let w=1/(p.x*_.y-_.x*p.y);isFinite(w)&&(S.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(w),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(w),o[x].add(S),o[E].add(S),o[I].add(S),l[x].add(m),l[E].add(m),l[I].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,E=y.length;x<E;++x){let I=y[x],w=I.start,U=I.count;for(let H=w,W=w+U;H<W;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new O,T=new O,C=new O,A=new O;function P(x){C.fromBufferAttribute(s,x),A.copy(C);let E=o[x];b.copy(E),b.sub(C.multiplyScalar(C.dot(E))).normalize(),T.crossVectors(A,E);let w=T.dot(l[x])<0?-1:1;a.setXYZW(x,b.x,b.y,b.z,w)}for(let x=0,E=y.length;x<E;++x){let I=y[x],w=I.start,U=I.count;for(let H=w,W=w+U;H<W;H+=3)P(e.getX(H+0)),P(e.getX(H+1)),P(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,d=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){let _=e.getX(h+0),S=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,_=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*u;for(let f=0;f<u;f++)h[_++]=c[p++]}return new Ot(h,u,d)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sh=0,ni=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ei,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ys,this.blendDst=Zs,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=to,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){we(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ys&&(n.blendSrc=this.blendSrc),this.blendDst!==Zs&&(n.blendDst=this.blendDst),this.blendEquation!==On&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==to&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mn=new O,qa=new O,Ls=new O,Nn=new O,Ya=new O,Ds=new O,Za=new O,hr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qa.copy(e).add(t).multiplyScalar(.5),Ls.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(qa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ls),o=Nn.dot(this.direction),l=-Nn.dot(Ls),c=Nn.lengthSq(),u=Math.abs(1-a*a),d,h,p,_;if(u>0)if(d=a*l-o,h=a*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){let S=1/u;d*=S,h*=S,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qa).addScaledVector(Ls,h),p}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);let n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,s,r){Ya.subVectors(t,e),Ds.subVectors(n,e),Za.crossVectors(Ya,Ds);let a=this.direction.dot(Za),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Nn.subVectors(this.origin,e);let l=o*this.direction.dot(Ds.crossVectors(Nn,Ds));if(l<0)return null;let c=o*this.direction.dot(Ya.cross(Nn));if(c<0||l+c>a)return null;let u=-o*Nn.dot(Za);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xl=new ft,Jn=new hr,Ns=new Ci,vl=new O,Us=new O,Fs=new O,Os=new O,$a=new O,Bs=new O,yl=new O,zs=new O,Lt=class extends Wt{constructor(e=new cn,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&($a.fromBufferAttribute(d,e),a?Bs.addScaledVector($a,u):Bs.addScaledVector($a.sub(t),u))}t.add(Bs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),!(Ns.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Ns,vl)===null||Jn.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(xl.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){let m=h[_],f=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let T=y,C=b;T<C;T+=3){let A=o.getX(T),P=o.getX(T+1),x=o.getX(T+2);s=Vs(this,f,e,n,c,u,d,A,P,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=_,f=S;m<f;m+=3){let y=o.getX(m),b=o.getX(m+1),T=o.getX(m+2);s=Vs(this,a,e,n,c,u,d,y,b,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){let m=h[_],f=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let T=y,C=b;T<C;T+=3){let A=T,P=T+1,x=T+2;s=Vs(this,f,e,n,c,u,d,A,P,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=_,f=S;m<f;m+=3){let y=m,b=m+1,T=m+2;s=Vs(this,a,e,n,c,u,d,y,b,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bh(i,e,t,n,s,r,a,o){let l;if(e.side===Pt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Tn,o),l===null)return null;zs.copy(o),zs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zs);return c<t.near||c>t.far?null:{distance:c,point:zs.clone(),object:i}}function Vs(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Us),i.getVertexPosition(l,Fs),i.getVertexPosition(c,Os);let u=bh(i,e,t,n,Us,Fs,Os,yl);if(u){let d=new O;Fn.getBarycoord(yl,Us,Fs,Os,d),s&&(u.uv=Fn.getInterpolatedAttribute(s,o,l,c,d,new We)),r&&(u.uv1=Fn.getInterpolatedAttribute(r,o,l,c,d,new We)),a&&(u.normal=Fn.getInterpolatedAttribute(a,o,l,c,d,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};Fn.getNormal(Us,Fs,Os,h.normal),u.face=h,u.barycoord=d}return u}var Ri=class extends Rt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,u=yt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ja=new O,Th=new O,Ah=new Ne,sn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ja.subVectors(n,t).cross(Th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ja),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ah.getNormalMatrix(e),s=this.coplanarPoint(Ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new Ci,Eh=new We(.5,.5),ks=new O,es=class{constructor(e=new sn,t=new sn,n=new sn,s=new sn,r=new sn,a=new sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$t,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],_=r[8],S=r[9],m=r[10],f=r[11],y=r[12],b=r[13],T=r[14],C=r[15];if(s[0].setComponents(c-a,p-u,f-_,C-y).normalize(),s[1].setComponents(c+a,p+u,f+_,C+y).normalize(),s[2].setComponents(c+o,p+d,f+S,C+b).normalize(),s[3].setComponents(c-o,p-d,f-S,C-b).normalize(),n)s[4].setComponents(l,h,m,T).normalize(),s[5].setComponents(c-l,p-h,f-m,C-T).normalize();else if(s[4].setComponents(c-l,p-h,f-m,C-T).normalize(),t===$t)s[5].setComponents(c+l,p+h,f+m,C+T).normalize();else if(t===qi)s[5].setComponents(l,h,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);let t=Eh.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ks.x=s.normal.x>0?e.max.x:e.min.x,ks.y=s.normal.y>0?e.max.y:e.min.y,ks.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ks)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ts=class extends Rt{constructor(e=[],t=Hn,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var An=class extends Rt{constructor(e,t,n=Kt,s,r,a,o=yt,l=yt,c,u=an,d=1){if(u!==an&&u!==Wn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ei(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ur=class extends An{constructor(e,t=Kt,n=Hn,s,r,a=yt,o=yt,l,c=an){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ns=class extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pi=class i extends cn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(d,2));function _(S,m,f,y,b,T,C,A,P,x,E){let I=T/P,w=C/x,U=T/2,H=C/2,W=A/2,N=P+1,k=x+1,z=0,J=0,j=new O;for(let le=0;le<k;le++){let ge=le*w-H;for(let Me=0;Me<N;Me++){let ke=Me*I-U;j[S]=ke*y,j[m]=ge*b,j[f]=W,c.push(j.x,j.y,j.z),j[S]=0,j[m]=0,j[f]=A>0?1:-1,u.push(j.x,j.y,j.z),d.push(Me/P),d.push(1-le/x),z+=1}}for(let le=0;le<x;le++)for(let ge=0;ge<P;ge++){let Me=h+ge+N*le,ke=h+ge+N*(le+1),$e=h+(ge+1)+N*(le+1),Re=h+(ge+1)+N*le;l.push(Me,ke,Re),l.push(ke,$e,Re),J+=6}o.addGroup(p,J,E),p+=J,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var dr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new We:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new ft;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ve(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ve(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ml(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}var is=class extends dr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new We){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ml(o,l.x,c.x,u.x,d.x),Ml(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new We().fromArray(s))}return this}};var ii=class i extends cn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,p=[],_=[],S=[],m=[];for(let f=0;f<u;f++){let y=f*h-a;for(let b=0;b<c;b++){let T=b*d-r;_.push(T,-y,0),S.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let b=y+c*f,T=y+c*(f+1),C=y+1+c*(f+1),A=y+1+c*f;p.push(b,T,A),p.push(T,C,A)}this.setIndex(p),this.setAttribute("position",new Ht(_,3)),this.setAttribute("normal",new Ht(S,3)),this.setAttribute("uv",new Ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ri(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Sl(s))s.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Et(i){let e={};for(let t=0;t<i.length;t++){let n=ri(i[t]);for(let s in n)e[s]=n[s]}return e}function Sl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Co(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var cc={clone:ri,merge:Et},Ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ch,this.fragmentShader=Rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ri(e.uniforms),this.uniformsGroups=wh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fr=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pr=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mr=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var Vn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qa,endingEnd:Qa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ja:r=e,o=2*t-n;break;case eo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ja:a=e,l=2*n-t;break;case eo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),S=_*_,m=S*_,f=-h*m+2*h*S-h*_,y=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*_+1,b=(-1-p)*m+(1.5+p)*S+.5*_,T=p*m-p*S;for(let C=0;C!==o;++C)r[C]=f*a[u+C]+y*a[c+C]+b*a[l+C]+T*a[d+C];return r}},_r=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},xr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vr=class extends Vn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let S=(n-t)/(s-t),m=1-S;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*S;return r}let p=o*2,_=e-1;for(let S=0;S!==o;++S){let m=a[c+S],f=a[l+S],y=_*p+S*2,b=h[y],T=h[y+1],C=e*p+S*2,A=d[C],P=d[C+1],x=(n-t)/(s-t),E,I,w,U,H;for(let W=0;W<8;W++){E=x*x,I=E*x,w=1-x,U=w*w,H=U*w;let k=H*t+3*U*x*b+3*w*E*A+I*s-n;if(Math.abs(k)<1e-10)break;let z=3*U*(b-t)+6*w*x*(A-b)+3*E*(s-A);if(Math.abs(z)<1e-10)break;x=x-k/z,x=Math.max(0,Math.min(1,x))}r[S]=H*m+3*U*x*T+3*w*E*P+I*f}return r}},zt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _r(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Hi:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case Xs:t=this.InterpolantFactoryMethodSmooth;break;case Ka:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return we("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return Xs;case this.InterpolantFactoryMethodBezier:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Pe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&sh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xs,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let _=0;_!==n;++_){let S=t[d+_];if(S!==t[h+_]||S!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zt.prototype.ValueTypeName="";zt.prototype.TimeBufferType=Float32Array;zt.prototype.ValueBufferType=Float32Array;zt.prototype.DefaultInterpolation=sr;var kn=class extends zt{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=Hi;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends zt{constructor(e,t,n,s){super(e,t,n,s)}};yr.prototype.ValueTypeName="color";var Mr=class extends zt{constructor(e,t,n,s){super(e,t,n,s)}};Mr.prototype.ValueTypeName="number";var Sr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},ss=class extends zt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sr(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends zt{constructor(e,t,n){super(e,t,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Hi;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends zt{constructor(e,t,n,s){super(e,t,n,s)}};br.prototype.ValueTypeName="vector";var qs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bl(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Tr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hc=new Tr,Ii=class{constructor(e){this.manager=e!==void 0?e:hc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi=new WeakMap,Ar=class extends Ii{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=yi.get(a);d===void 0&&(d=[],yi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ti("img");function l(){u(),t&&t(this);let d=yi.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onLoad&&p.onLoad(this)}yi.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),qs.remove(`image:${e}`);let h=yi.get(this)||[];for(let p=0;p<h.length;p++){let _=h[p];_.onError&&_.onError(d)}yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qs.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var rs=class extends Ii{constructor(e){super(e)}load(e,t,n,s){let r=new Rt,a=new Ar(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Hs=new O,Ws=new ln,nn=new O,as=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=$t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hs,Ws,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Ws,nn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Hs,Ws,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Ws,nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Un=new O,Tl=new We,Al=new We,Tt=class extends as{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,Tl,Al),t.subVectors(Al,Tl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var os=class extends as{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Mi=-90,Si=1,Er=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tt(Mi,Si,e,t);s.layers=this.layers,this.add(s);let r=new Tt(Mi,Si,e,t);r.layers=this.layers,this.add(r);let a=new Tt(Mi,Si,e,t);a.layers=this.layers,this.add(a);let o=new Tt(Mi,Si,e,t);o.layers=this.layers,this.add(o);let l=new Tt(Mi,Si,e,t);l.layers=this.layers,this.add(l);let c=new Tt(Mi,Si,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$t)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},wr=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ro="\\[\\]\\.:\\/",Ph=new RegExp("["+Ro+"]","g"),Po="[^"+Ro+"]",Ih="[^"+Ro.replace("\\.","")+"]",Lh=/((?:WC+[\/:])*)/.source.replace("WC",Po),Dh=/(WCOD+)?/.source.replace("WCOD",Ih),Nh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Po),Uh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Po),Fh=new RegExp("^"+Lh+Dh+Nh+Uh+"$"),Oh=["material","materials","bones","map"],io=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ph,"")}static parseTrackName(e){let t=Fh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Oh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=io;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bm=new Float32Array(1);var Fo=class Fo{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fo.prototype.isMatrix2=!0;var so=Fo;function Io(i,e,t,n){let s=Bh(n);switch(t){case So:return i*e;case To:return i*e/s.components*s.byteLength;case Ur:return i*e/s.components*s.byteLength;case Xn:return i*e*2/s.components*s.byteLength;case Fr:return i*e*2/s.components*s.byteLength;case bo:return i*e*3/s.components*s.byteLength;case Dt:return i*e*4/s.components*s.byteLength;case Or:return i*e*4/s.components*s.byteLength;case ds:case fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ps:case ms:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zr:case kr:return Math.max(i,16)*Math.max(e,8)/4;case Br:case Vr:return Math.max(i,8)*Math.max(e,8)/2;case Gr:case Hr:case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case gs:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case la:case ca:case ha:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ua:case da:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _s:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bh(i){switch(i){case Vt:case xo:return{byteLength:1,components:1};case Di:case vo:case Xt:return{byteLength:2,components:1};case Dr:case Nr:return{byteLength:2,components:4};case Kt:case Lr:case Qt:return{byteLength:4,components:1};case yo:case Mo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Dc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vh(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<d.length;p++){let _=d[h],S=d[p];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++h,d[h]=S)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){let S=d[p];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gh=`#ifdef USE_ALPHAHASH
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
#endif`,Hh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yh=`#ifdef USE_AOMAP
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
#endif`,Zh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eu=`#ifdef USE_IRIDESCENCE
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
#endif`,tu=`#ifdef USE_BUMPMAP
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
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hu=`#define PI 3.141592653589793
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
} // validated`,uu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,du=`vec3 transformedNormal = objectNormal;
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
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_u="gl_FragColor = linearToOutputTexel( gl_FragColor );",xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cu=`#ifdef USE_GRADIENTMAP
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
}`,Ru=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lu=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,Du=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,zu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vu=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ku=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hu=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ku=`#if defined( USE_POINTS_UV )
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
#endif`,Qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,td=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`#ifdef USE_MORPHTARGETS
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
#endif`,sd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ad=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hd=`#ifdef USE_NORMALMAP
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
#endif`,ud=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,md=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Md=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ad=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Ed=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cd=`#ifdef USE_SKINNING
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
#endif`,Rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pd=`#ifdef USE_SKINNING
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
#endif`,Id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ld=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ud=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fd=`#ifdef USE_TRANSMISSION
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
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gd=`uniform sampler2D t2D;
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`#include <common>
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
}`,Zd=`#if DEPTH_PACKING == 3200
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
}`,$d=`#define DISTANCE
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
}`,Jd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jd=`uniform float scale;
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
}`,ef=`uniform vec3 diffuse;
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
}`,tf=`#include <common>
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
}`,nf=`uniform vec3 diffuse;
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
}`,sf=`#define LAMBERT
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
}`,rf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,af=`#define MATCAP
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
}`,of=`#define MATCAP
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
}`,lf=`#define NORMAL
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
}`,cf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hf=`#define PHONG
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
}`,uf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,df=`#define STANDARD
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
}`,ff=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,pf=`#define TOON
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
}`,mf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,gf=`uniform float size;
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
}`,_f=`uniform vec3 diffuse;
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
}`,xf=`#include <common>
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
}`,vf=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,yf=`uniform float rotation;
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
}`,Mf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:kh,alphahash_pars_fragment:Gh,alphamap_fragment:Hh,alphamap_pars_fragment:Wh,alphatest_fragment:Xh,alphatest_pars_fragment:qh,aomap_fragment:Yh,aomap_pars_fragment:Zh,batching_pars_vertex:$h,batching_vertex:Jh,begin_vertex:Kh,beginnormal_vertex:Qh,bsdfs:jh,iridescence_fragment:eu,bumpmap_pars_fragment:tu,clipping_planes_fragment:nu,clipping_planes_pars_fragment:iu,clipping_planes_pars_vertex:su,clipping_planes_vertex:ru,color_fragment:au,color_pars_fragment:ou,color_pars_vertex:lu,color_vertex:cu,common:hu,cube_uv_reflection_fragment:uu,defaultnormal_vertex:du,displacementmap_pars_vertex:fu,displacementmap_vertex:pu,emissivemap_fragment:mu,emissivemap_pars_fragment:gu,colorspace_fragment:_u,colorspace_pars_fragment:xu,envmap_fragment:vu,envmap_common_pars_fragment:yu,envmap_pars_fragment:Mu,envmap_pars_vertex:Su,envmap_physical_pars_fragment:Du,envmap_vertex:bu,fog_vertex:Tu,fog_pars_vertex:Au,fog_fragment:Eu,fog_pars_fragment:wu,gradientmap_pars_fragment:Cu,lightmap_pars_fragment:Ru,lights_lambert_fragment:Pu,lights_lambert_pars_fragment:Iu,lights_pars_begin:Lu,lights_toon_fragment:Nu,lights_toon_pars_fragment:Uu,lights_phong_fragment:Fu,lights_phong_pars_fragment:Ou,lights_physical_fragment:Bu,lights_physical_pars_fragment:zu,lights_fragment_begin:Vu,lights_fragment_maps:ku,lights_fragment_end:Gu,lightprobes_pars_fragment:Hu,logdepthbuf_fragment:Wu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:qu,logdepthbuf_vertex:Yu,map_fragment:Zu,map_pars_fragment:$u,map_particle_fragment:Ju,map_particle_pars_fragment:Ku,metalnessmap_fragment:Qu,metalnessmap_pars_fragment:ju,morphinstance_vertex:ed,morphcolor_vertex:td,morphnormal_vertex:nd,morphtarget_pars_vertex:id,morphtarget_vertex:sd,normal_fragment_begin:rd,normal_fragment_maps:ad,normal_pars_fragment:od,normal_pars_vertex:ld,normal_vertex:cd,normalmap_pars_fragment:hd,clearcoat_normal_fragment_begin:ud,clearcoat_normal_fragment_maps:dd,clearcoat_pars_fragment:fd,iridescence_pars_fragment:pd,opaque_fragment:md,packing:gd,premultiplied_alpha_fragment:_d,project_vertex:xd,dithering_fragment:vd,dithering_pars_fragment:yd,roughnessmap_fragment:Md,roughnessmap_pars_fragment:Sd,shadowmap_pars_fragment:bd,shadowmap_pars_vertex:Td,shadowmap_vertex:Ad,shadowmask_pars_fragment:Ed,skinbase_vertex:wd,skinning_pars_vertex:Cd,skinning_vertex:Rd,skinnormal_vertex:Pd,specularmap_fragment:Id,specularmap_pars_fragment:Ld,tonemapping_fragment:Dd,tonemapping_pars_fragment:Nd,transmission_fragment:Ud,transmission_pars_fragment:Fd,uv_pars_fragment:Od,uv_pars_vertex:Bd,uv_vertex:zd,worldpos_vertex:Vd,background_vert:kd,background_frag:Gd,backgroundCube_vert:Hd,backgroundCube_frag:Wd,cube_vert:Xd,cube_frag:qd,depth_vert:Yd,depth_frag:Zd,distance_vert:$d,distance_frag:Jd,equirect_vert:Kd,equirect_frag:Qd,linedashed_vert:jd,linedashed_frag:ef,meshbasic_vert:tf,meshbasic_frag:nf,meshlambert_vert:sf,meshlambert_frag:rf,meshmatcap_vert:af,meshmatcap_frag:of,meshnormal_vert:lf,meshnormal_frag:cf,meshphong_vert:hf,meshphong_frag:uf,meshphysical_vert:df,meshphysical_frag:ff,meshtoon_vert:pf,meshtoon_frag:mf,points_vert:gf,points_frag:_f,shadow_vert:xf,shadow_frag:vf,sprite_vert:yf,sprite_frag:Mf},ue={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},pn={basic:{uniforms:Et([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Et([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Et([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Et([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Et([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Et([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Et([ue.points,ue.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Et([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Et([ue.common,ue.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Et([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Et([ue.sprite,ue.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Et([ue.common,ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Et([ue.lights,ue.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};pn.physical={uniforms:Et([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var ga={r:0,b:0,g:0},Sf=new ft,Nc=new Ne;Nc.set(-1,0,0,0,1,0,0,0,1);function bf(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function p(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let T=y.backgroundBlurriness>0;b=e.get(b,T)}return b}function _(y){let b=!1,T=p(y);T===null?m(a,o):T&&T.isColor&&(m(T,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,b){let T=p(b);T&&(T.isCubeTexture||T.mapping===hs)?(c===void 0&&(c=new Lt(new Pi(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:ri(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sf.makeRotationFromEuler(b.backgroundRotation)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nc),c.material.toneMapped=He.getTransfer(T.colorSpace)!==Je,(u!==T||d!==T.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Lt(new ii(2,2),new At({name:"BackgroundMaterial",uniforms:ri(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=He.getTransfer(T.colorSpace)!==Je,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(ga,Co(i)),t.buffers.color.setClear(ga.r,ga.g,ga.b,b,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:_,addToRenderList:S,dispose:f}}function Tf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(w,U,H,W,N){let k=!1,z=d(w,W,H,U);r!==z&&(r=z,c(r.object)),k=p(w,W,H,N),k&&_(w,W,H,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,T(w,U,H,W),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,U,H,W){let N=W.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let z=w.isInstancedMesh===!0?w.id:0,J=k[z];J===void 0&&(J={},k[z]=J);let j=J[H.id];j===void 0&&(j={},J[H.id]=j);let le=j[N];return le===void 0&&(le=h(l()),j[N]=le),le}function h(w){let U=[],H=[],W=[];for(let N=0;N<t;N++)U[N]=0,H[N]=0,W[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:W,object:w,attributes:{},index:null}}function p(w,U,H,W){let N=r.attributes,k=U.attributes,z=0,J=H.getAttributes();for(let j in J)if(J[j].location>=0){let ge=N[j],Me=k[j];if(Me===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Me=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Me=w.instanceColor)),ge===void 0||ge.attribute!==Me||Me&&ge.data!==Me.data)return!0;z++}return r.attributesNum!==z||r.index!==W}function _(w,U,H,W){let N={},k=U.attributes,z=0,J=H.getAttributes();for(let j in J)if(J[j].location>=0){let ge=k[j];ge===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor));let Me={};Me.attribute=ge,ge&&ge.data&&(Me.data=ge.data),N[j]=Me,z++}r.attributes=N,r.attributesNum=z,r.index=W}function S(){let w=r.newAttributes;for(let U=0,H=w.length;U<H;U++)w[U]=0}function m(w){f(w,0)}function f(w,U){let H=r.newAttributes,W=r.enabledAttributes,N=r.attributeDivisors;H[w]=1,W[w]===0&&(i.enableVertexAttribArray(w),W[w]=1),N[w]!==U&&(i.vertexAttribDivisor(w,U),N[w]=U)}function y(){let w=r.newAttributes,U=r.enabledAttributes;for(let H=0,W=U.length;H<W;H++)U[H]!==w[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function b(w,U,H,W,N,k,z){z===!0?i.vertexAttribIPointer(w,U,H,N,k):i.vertexAttribPointer(w,U,H,W,N,k)}function T(w,U,H,W){S();let N=W.attributes,k=H.getAttributes(),z=U.defaultAttributeValues;for(let J in k){let j=k[J];if(j.location>=0){let le=N[J];if(le===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(le=w.instanceColor)),le!==void 0){let ge=le.normalized,Me=le.itemSize,ke=e.get(le);if(ke===void 0)continue;let $e=ke.buffer,Re=ke.type,Y=ke.bytesPerElement,ce=Re===i.INT||Re===i.UNSIGNED_INT||le.gpuType===Lr;if(le.isInterleavedBufferAttribute){let ie=le.data,Ee=ie.stride,Ie=le.offset;if(ie.isInstancedInterleavedBuffer){for(let Ce=0;Ce<j.locationSize;Ce++)f(j.location+Ce,ie.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<j.locationSize;Ce++)m(j.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Ce=0;Ce<j.locationSize;Ce++)b(j.location+Ce,Me/j.locationSize,Re,ge,Ee*Y,(Ie+Me/j.locationSize*Ce)*Y,ce)}else{if(le.isInstancedBufferAttribute){for(let ie=0;ie<j.locationSize;ie++)f(j.location+ie,le.meshPerAttribute);w.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ie=0;ie<j.locationSize;ie++)m(j.location+ie);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let ie=0;ie<j.locationSize;ie++)b(j.location+ie,Me/j.locationSize,Re,ge,Me*Y,Me/j.locationSize*ie*Y,ce)}}else if(z!==void 0){let ge=z[J];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(j.location,ge);break;case 3:i.vertexAttrib3fv(j.location,ge);break;case 4:i.vertexAttrib4fv(j.location,ge);break;default:i.vertexAttrib1fv(j.location,ge)}}}}y()}function C(){E();for(let w in n){let U=n[w];for(let H in U){let W=U[H];for(let N in W){let k=W[N];for(let z in k)u(k[z].object),delete k[z];delete W[N]}}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let U=n[w.id];for(let H in U){let W=U[H];for(let N in W){let k=W[N];for(let z in k)u(k[z].object),delete k[z];delete W[N]}}delete n[w.id]}function P(w){for(let U in n){let H=n[U];for(let W in H){let N=H[W];if(N[w.id]===void 0)continue;let k=N[w.id];for(let z in k)u(k[z].object),delete k[z];delete N[w.id]}}}function x(w){for(let U in n){let H=n[U],W=w.isInstancedMesh===!0?w.id:0,N=H[W];if(N!==void 0){for(let k in N){let z=N[k];for(let J in z)u(z[J].object),delete z[J];delete N[k]}delete H[W],Object.keys(H).length===0&&delete n[U]}}}function E(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:P,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function Af(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ef(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Dt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let x=P===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Vt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Qt&&!x)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(we("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:T,maxSamples:C,samples:A}}function wf(i){let e=this,t=null,n=0,s=!1,r=!1,a=new sn,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let _=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,b=y*4,T=f.clippingState||null;l.value=T,T=u(_,h,b,p);for(let C=0;C!==b;++C)T[C]=t[C];f.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,_){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=l.value,_!==!0||m===null){let f=p+S*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,T=p;b!==S;++b,T+=4)a.copy(d[b]).applyMatrix4(y,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var qn=4,uc=[.125,.215,.35,.446,.526,.582],ai=20,Cf=256,vs=new os,dc=new Ze,Oo=null,Bo=0,zo=0,Vo=!1,Rf=new O,xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rf}=r;Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Oo,Bo,zo),this._renderer.xr.enabled=Vo,e.scissorTest=!1,Ui(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hn||e.mapping===si?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:Xt,format:Dt,colorSpace:Wi,depthBuffer:!1},s=fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Pf(r)),this._blurMaterial=Lf(r,e,t),this._ggxMaterial=If(r,e,t)}return s}_compileMaterial(e){let t=new Lt(new cn,e);this._renderer.compile(t,vs)}_sceneToCubeUV(e,t,n,s,r){let l=new Tt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(dc),d.toneMapping=Jt,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Lt(new Pi,new ji({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,m=S.material,f=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,f=!0):(m.color.copy(dc),f=!0);for(let b=0;b<6;b++){let T=b%3;T===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):T===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let C=this._cubeSize;Ui(s,T*C,b>2?C:0,C,C),d.setRenderTarget(s),f&&d.render(S,l),d.render(e,l)}d.toneMapping=p,d.autoClear=h,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hn||e.mapping===si;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ui(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,vs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,p=d*h,{_lodMax:_}=this,S=this._sizeLods[n],m=3*S*(n>_-qn?n-_+qn:0),f=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=_-t,Ui(r,m,f,3*S,2*S),s.setRenderTarget(r),s.render(o,vs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n,Ui(e,m,f,3*S,2*S),s.setRenderTarget(e),s.render(o,vs)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Pe("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ai-1),S=r/_,m=isFinite(r)?1+Math.floor(u*S):ai;m>ai&&we(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ai}`);let f=[],y=0;for(let P=0;P<ai;++P){let x=P/S,E=Math.exp(-x*x/2);f.push(E),P===0?y+=E:P<m&&(y+=2*E)}for(let P=0;P<f.length;P++)f[P]=f[P]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=_,h.mipInt.value=b-n;let T=this._sizeLods[s],C=3*T*(s>b-qn?s-b+qn:0),A=4*(this._cubeSize-T);Ui(t,C,A,3*T,2*T),l.setRenderTarget(t),l.render(d,vs)}};function Pf(i){let e=[],t=[],n=[],s=i,r=i-qn+1+uc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-qn?l=uc[a-i+qn-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,S=3,m=2,f=1,y=new Float32Array(S*_*p),b=new Float32Array(m*_*p),T=new Float32Array(f*_*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,x=A>2?0:-1,E=[P,x,0,P+2/3,x,0,P+2/3,x+1,0,P,x,0,P+2/3,x+1,0,P,x+1,0];y.set(E,S*_*A),b.set(h,m*_*A);let I=[A,A,A,A,A,A];T.set(I,f*_*A)}let C=new cn;C.setAttribute("position",new Ot(y,S)),C.setAttribute("uv",new Ot(b,m)),C.setAttribute("faceIndex",new Ot(T,f)),n.push(new Lt(C,null)),s>qn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function fc(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ui(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function If(i,e,t){return new At({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Cf,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ma(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function Lf(i,e,t){let n=new Float32Array(ai),s=new O(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function pc(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function mc(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function Ma(){return`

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
	`}var va=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ts(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:un});r.uniforms.tEquirect.value=t;let a=new Lt(s,r),o=t.minFilter;return t.minFilter===dn&&(t.minFilter=gt),new Er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Df(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Rr||p===Pr)if(e.has(h)){let _=e.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let S=new va(_.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,_=p===Rr||p===Pr,S=p===Hn||p===si;if(_||S){let m=t.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new xa(i)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return _&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new xa(i)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===Rr?h.mapping=Hn:p===Pr&&(h.mapping=si),h}function l(h){let p=0,_=6;for(let S=0;S<_;S++)h[S]!==void 0&&p++;return p===_}function c(h){let p=h.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Nf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rr("WebGLRenderer: "+n+" extension not supported."),s}}}function Uf(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,_=d.attributes.position,S=0;if(_===void 0)return;if(p!==null){let y=p.array;S=p.version;for(let b=0,T=y.length;b<T;b+=3){let C=y[b+0],A=y[b+1],P=y[b+2];h.push(C,A,A,P,P,C)}}else{let y=_.array;S=_.version;for(let b=0,T=y.length/3-1;b<T;b+=3){let C=b+0,A=b+1,P=b+2;h.push(C,A,A,P,P,C)}}let m=new(_.count>=65535?Qi:Ki)(h,1);m.version=S;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Ff(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*a,p),t.update(h,n,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let S=0;for(let m=0;m<p;m++)S+=h[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Of(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bf(i,e,t){let n=new WeakMap,s=new at;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let E=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),_===!0&&(b=2),S===!0&&(b=3);let T=o.attributes.position.count*b,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let A=new Float32Array(T*C*4*d),P=new Yi(A,T,C,d);P.type=Qt,P.needsUpdate=!0;let x=b*4;for(let I=0;I<d;I++){let w=m[I],U=f[I],H=y[I],W=T*C*4*I;for(let N=0;N<w.count;N++){let k=N*x;p===!0&&(s.fromBufferAttribute(w,N),A[W+k+0]=s.x,A[W+k+1]=s.y,A[W+k+2]=s.z,A[W+k+3]=0),_===!0&&(s.fromBufferAttribute(U,N),A[W+k+4]=s.x,A[W+k+5]=s.y,A[W+k+6]=s.z,A[W+k+7]=0),S===!0&&(s.fromBufferAttribute(H,N),A[W+k+8]=s.x,A[W+k+9]=s.y,A[W+k+10]=s.z,A[W+k+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:P,size:new We(T,C)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function zf(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Vf={[ho]:"LINEAR_TONE_MAPPING",[uo]:"REINHARD_TONE_MAPPING",[fo]:"CINEON_TONE_MAPPING",[cs]:"ACES_FILMIC_TONE_MAPPING",[mo]:"AGX_TONE_MAPPING",[go]:"NEUTRAL_TONE_MAPPING",[po]:"CUSTOM_TONE_MAPPING"};function kf(i,e,t,n,s){let r=new Bt(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new An(e,t):void 0}),a=new Bt(e,t,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),o=new cn;o.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let l=new fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Lt(o,l),u=new os(-1,1,1,-1,0,1),d=null,h=null,p=!1,_,S=null,m=[],f=!1;this.setSize=function(y,b){r.setSize(y,b),a.setSize(y,b);for(let T=0;T<m.length;T++){let C=m[T];C.setSize&&C.setSize(y,b)}},this.setEffects=function(y){m=y,f=m.length>0&&m[0].isRenderPass===!0;let b=r.width,T=r.height;for(let C=0;C<m.length;C++){let A=m[C];A.setSize&&A.setSize(b,T)}},this.begin=function(y,b){if(p||y.toneMapping===Jt&&m.length===0)return!1;if(S=b,b!==null){let T=b.width,C=b.height;(r.width!==T||r.height!==C)&&this.setSize(T,C)}return f===!1&&y.setRenderTarget(r),_=y.toneMapping,y.toneMapping=Jt,!0},this.hasRenderPass=function(){return f},this.end=function(y,b){y.toneMapping=_,p=!0;let T=r,C=a;for(let A=0;A<m.length;A++){let P=m[A];if(P.enabled!==!1&&(P.render(y,C,T,b),P.needsSwap!==!1)){let x=T;T=C,C=x}}if(d!==y.outputColorSpace||h!==y.toneMapping){d=y.outputColorSpace,h=y.toneMapping,l.defines={},He.getTransfer(d)===Je&&(l.defines.SRGB_TRANSFER="");let A=Vf[h];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(S),y.render(c,u),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Uc=new Rt,Ho=new An(1,1),Fc=new Yi,Oc=new cr,Bc=new ts,gc=[],_c=[],xc=new Float32Array(16),vc=new Float32Array(9),yc=new Float32Array(4);function Oi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gc[s];if(r===void 0&&(r=new Float32Array(s),gc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sa(i,e){let t=_c[e];t===void 0&&(t=new Int32Array(e),_c[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function Wf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Xf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function qf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;yc.set(n),i.uniformMatrix2fv(this.addr,!1,yc),xt(t,n)}}function Yf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;vc.set(n),i.uniformMatrix3fv(this.addr,!1,vc),xt(t,n)}}function Zf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;xc.set(n),i.uniformMatrix4fv(this.addr,!1,xc),xt(t,n)}}function $f(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function Kf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function Qf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function jf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function ip(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ho.compareFunction=t.isReversedDepthBuffer()?ma:pa,r=Ho):r=Uc,t.setTexture2D(e||r,s)}function sp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Oc,s)}function rp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bc,s)}function ap(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fc,s)}function op(i){switch(i){case 5126:return Gf;case 35664:return Hf;case 35665:return Wf;case 35666:return Xf;case 35674:return qf;case 35675:return Yf;case 35676:return Zf;case 5124:case 35670:return $f;case 35667:case 35671:return Jf;case 35668:case 35672:return Kf;case 35669:case 35673:return Qf;case 5125:return jf;case 36294:return ep;case 36295:return tp;case 36296:return np;case 35678:case 36198:case 36298:case 36306:case 35682:return ip;case 35679:case 36299:case 36307:return sp;case 35680:case 36300:case 36308:case 36293:return rp;case 36289:case 36303:case 36311:case 36292:return ap}}function lp(i,e){i.uniform1fv(this.addr,e)}function cp(i,e){let t=Oi(e,this.size,2);i.uniform2fv(this.addr,t)}function hp(i,e){let t=Oi(e,this.size,3);i.uniform3fv(this.addr,t)}function up(i,e){let t=Oi(e,this.size,4);i.uniform4fv(this.addr,t)}function dp(i,e){let t=Oi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fp(i,e){let t=Oi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pp(i,e){let t=Oi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mp(i,e){i.uniform1iv(this.addr,e)}function gp(i,e){i.uniform2iv(this.addr,e)}function _p(i,e){i.uniform3iv(this.addr,e)}function xp(i,e){i.uniform4iv(this.addr,e)}function vp(i,e){i.uniform1uiv(this.addr,e)}function yp(i,e){i.uniform2uiv(this.addr,e)}function Mp(i,e){i.uniform3uiv(this.addr,e)}function Sp(i,e){i.uniform4uiv(this.addr,e)}function bp(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ho:a=Uc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tp(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Oc,r[a])}function Ap(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Bc,r[a])}function Ep(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fc,r[a])}function wp(i){switch(i){case 5126:return lp;case 35664:return cp;case 35665:return hp;case 35666:return up;case 35674:return dp;case 35675:return fp;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return gp;case 35668:case 35672:return _p;case 35669:case 35673:return xp;case 5125:return vp;case 36294:return yp;case 36295:return Mp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return Ap;case 36289:case 36303:case 36311:case 36292:return Ep}}var Wo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=op(t.type)}},Xo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wp(t.type)}},qo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ko=/(\w+)(\])?(\[|\.)?/g;function Mc(i,e){i.seq.push(e),i.map[e.id]=e}function Cp(i,e,t){let n=i.name,s=n.length;for(ko.lastIndex=0;;){let r=ko.exec(n),a=ko.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mc(t,c===void 0?new Wo(o,i,e):new Xo(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new qo(o),Mc(t,d)),t=d}}}var Fi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Cp(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Sc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rp=37297,Pp=0;function Ip(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var bc=new Ne;function Lp(i){He._getMatrix(bc,He.workingColorSpace,i);let e=`mat3( ${bc.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case Xi:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ip(i.getShaderSource(e),o)}else return r}function Dp(i,e){let t=Lp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Np={[ho]:"Linear",[uo]:"Reinhard",[fo]:"Cineon",[cs]:"ACESFilmic",[mo]:"AgX",[go]:"Neutral",[po]:"Custom"};function Up(i,e){let t=Np[e];return t===void 0?(we("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _a=new O;function Fp(){He.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Op(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Bp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ms(i){return i!==""}function Ac(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ec(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(Vp,Gp)}var kp=new Map;function Gp(i,e){let t=Be[e];if(t===void 0){let n=kp.get(e);if(n!==void 0)t=Be[n],we('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yo(t)}var Hp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(i){return i.replace(Hp,Wp)}function Wp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Xp={[ls]:"SHADOWMAP_TYPE_PCF",[Li]:"SHADOWMAP_TYPE_VSM"};function qp(i){return Xp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yp={[Hn]:"ENVMAP_TYPE_CUBE",[si]:"ENVMAP_TYPE_CUBE",[hs]:"ENVMAP_TYPE_CUBE_UV"};function Zp(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Yp[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var $p={[si]:"ENVMAP_MODE_REFRACTION"};function Jp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$p[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kp={[co]:"ENVMAP_BLENDING_MULTIPLY",[Yl]:"ENVMAP_BLENDING_MIX",[Zl]:"ENVMAP_BLENDING_ADD"};function Qp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kp[i.combine]||"ENVMAP_BLENDING_NONE"}function jp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function em(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qp(t),c=Zp(t),u=Jp(t),d=Qp(t),h=jp(t),p=Op(t),_=Bp(r),S=s.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ms).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ms).join(`
`),f.length>0&&(f+=`
`)):(m=[Cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),f=[Cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jt?"#define TONE_MAPPING":"",t.toneMapping!==Jt?Be.tonemapping_pars_fragment:"",t.toneMapping!==Jt?Up("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Dp("linearToOutputTexel",t.outputColorSpace),Fp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),a=Yo(a),a=Ac(a,t),a=Ec(a,t),o=Yo(o),o=Ac(o,t),o=Ec(o,t),a=wc(a),o=wc(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=y+m+a,T=y+f+o,C=Sc(s,s.VERTEX_SHADER,b),A=Sc(s,s.FRAGMENT_SHADER,T);s.attachShader(S,C),s.attachShader(S,A),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function P(w){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(S)||"",H=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(A)||"",N=U.trim(),k=H.trim(),z=W.trim(),J=!0,j=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,C,A);else{let le=Tc(s,C,"vertex"),ge=Tc(s,A,"fragment");Pe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+le+`
`+ge)}else N!==""?we("WebGLProgram: Program Info Log:",N):(k===""||z==="")&&(j=!1);j&&(w.diagnostics={runnable:J,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:f}})}s.deleteShader(C),s.deleteShader(A),x=new Fi(s,S),E=zp(s,S)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(S,Rp)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pp++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=C,this.fragmentShader=A,this}var tm=0,Zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $o(e),t.set(e,n)),n}},$o=class{constructor(e){this.id=tm++,this.code=e,this.usedTimes=0}};function nm(i){return i===Xn||i===gs||i===_s}function im(i,e,t,n,s,r){let a=new Zi,o=new Zo,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function S(x,E,I,w,U,H){let W=w.fog,N=U.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||k,z),j=J&&J.mapping===hs?J.image.height:null,le=p[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&we("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let ge=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Me=ge!==void 0?ge.length:0,ke=0;N.morphAttributes.position!==void 0&&(ke=1),N.morphAttributes.normal!==void 0&&(ke=2),N.morphAttributes.color!==void 0&&(ke=3);let $e,Re,Y,ce;if(le){let Ue=pn[le];$e=Ue.vertexShader,Re=Ue.fragmentShader}else $e=x.vertexShader,Re=x.fragmentShader,o.update(x),Y=o.getVertexShaderID(x),ce=o.getFragmentShaderID(x);let ie=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Ce=U.isBatchedMesh===!0,se=!!x.map,ye=!!x.matcap,Xe=!!J,je=!!x.aoMap,Le=!!x.lightMap,ot=!!x.bumpMap,nt=!!x.normalMap,wt=!!x.displacementMap,L=!!x.emissiveMap,mt=!!x.metalnessMap,Ge=!!x.roughnessMap,it=x.anisotropy>0,he=x.clearcoat>0,lt=x.dispersion>0,M=x.iridescence>0,g=x.sheen>0,F=x.transmission>0,Z=it&&!!x.anisotropyMap,Q=he&&!!x.clearcoatMap,ee=he&&!!x.clearcoatNormalMap,oe=he&&!!x.clearcoatRoughnessMap,X=M&&!!x.iridescenceMap,$=M&&!!x.iridescenceThicknessMap,pe=g&&!!x.sheenColorMap,xe=g&&!!x.sheenRoughnessMap,re=!!x.specularMap,te=!!x.specularColorMap,De=!!x.specularIntensityMap,Oe=F&&!!x.transmissionMap,Ye=F&&!!x.thicknessMap,R=!!x.gradientMap,ne=!!x.alphaMap,q=x.alphaTest>0,me=!!x.alphaHash,ae=!!x.extensions,K=Jt;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(K=i.toneMapping);let be={shaderID:le,shaderType:x.type,shaderName:x.name,vertexShader:$e,fragmentShader:Re,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Ce,batchingColor:Ce&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:ye,envMap:Xe,envMapMode:Xe&&J.mapping,envMapCubeUVHeight:j,aoMap:je,lightMap:Le,bumpMap:ot,normalMap:nt,displacementMap:wt,emissiveMap:L,normalMapObjectSpace:nt&&x.normalMapType===Kl,normalMapTangentSpace:nt&&x.normalMapType===Ao,packedNormalMap:nt&&x.normalMapType===Ao&&nm(x.normalMap.format),metalnessMap:mt,roughnessMap:Ge,anisotropy:it,anisotropyMap:Z,clearcoat:he,clearcoatMap:Q,clearcoatNormalMap:ee,clearcoatRoughnessMap:oe,dispersion:lt,iridescence:M,iridescenceMap:X,iridescenceThicknessMap:$,sheen:g,sheenColorMap:pe,sheenRoughnessMap:xe,specularMap:re,specularColorMap:te,specularIntensityMap:De,transmission:F,transmissionMap:Oe,thicknessMap:Ye,gradientMap:R,opaque:x.transparent===!1&&x.blending===ei&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:q,alphaHash:me,combine:x.combine,mapUv:se&&_(x.map.channel),aoMapUv:je&&_(x.aoMap.channel),lightMapUv:Le&&_(x.lightMap.channel),bumpMapUv:ot&&_(x.bumpMap.channel),normalMapUv:nt&&_(x.normalMap.channel),displacementMapUv:wt&&_(x.displacementMap.channel),emissiveMapUv:L&&_(x.emissiveMap.channel),metalnessMapUv:mt&&_(x.metalnessMap.channel),roughnessMapUv:Ge&&_(x.roughnessMap.channel),anisotropyMapUv:Z&&_(x.anisotropyMap.channel),clearcoatMapUv:Q&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:$&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(x.sheenRoughnessMap.channel),specularMapUv:re&&_(x.specularMap.channel),specularColorMapUv:te&&_(x.specularColorMap.channel),specularIntensityMapUv:De&&_(x.specularIntensityMap.channel),transmissionMapUv:Oe&&_(x.transmissionMap.channel),thicknessMapUv:Ye&&_(x.thicknessMap.channel),alphaMapUv:ne&&_(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(nt||it),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(se||ne),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:ke,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&He.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:L&&x.emissiveMap.isVideoTexture===!0&&He.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===Pt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function m(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)E.push(I),E.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(f(E,x),y(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function f(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function y(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function b(x){let E=p[x.type],I;if(E){let w=pn[E];I=cc.clone(w.uniforms)}else I=x.uniforms;return I}function T(x,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new em(i,E,x,s),c.push(I),u.set(E,I)),I}function C(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function P(){o.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:b,acquireProgram:T,releaseProgram:C,releaseShaderCache:A,programs:c,dispose:P}}function sm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,_,S,m,f){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:p,material:_,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:f},i[e]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=_,y.materialVariant=a(h),y.groupOrder=S,y.renderOrder=h.renderOrder,y.z=m,y.group=f),e++,y}function l(h,p,_,S,m,f){let y=o(h,p,_,S,m,f);_.transmission>0?n.push(y):_.transparent===!0?s.push(y):t.push(y)}function c(h,p,_,S,m,f){let y=o(h,p,_,S,m,f);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,p){t.length>1&&t.sort(h||rm),n.length>1&&n.sort(p||Rc),s.length>1&&s.sort(p||Rc)}function d(){for(let h=e,p=i.length;h<p;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function am(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pc,i.set(n,[a])):s>=r.length?(a=new Pc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function om(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ze};break;case"SpotLight":t={position:new O,direction:new O,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function lm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cm=0;function hm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function um(i){let e=new om,t=lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new ft,a=new ft;function o(c){let u=0,d=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,_=0,S=0,m=0,f=0,y=0,b=0,T=0,C=0,A=0,P=0;c.sort(hm);for(let E=0,I=c.length;E<I;E++){let w=c[E],U=w.color,H=w.intensity,W=w.distance,N=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Xn?N=w.shadow.map.texture:N=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=U.r*H,d+=U.g*H,h+=U.b*H;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],H);P++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,J=t.get(w);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=w.shadow.matrix,y++}n.directional[p]=k,p++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(U).multiplyScalar(H),k.distance=W,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[S]=k;let z=w.shadow;if(w.map&&(n.spotLightMap[C]=w.map,C++,z.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[S]=z.matrix,w.castShadow){let J=t.get(w);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.spotShadow[S]=J,n.spotShadowMap[S]=N,T++}S++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(U).multiplyScalar(H),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=k,m++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let z=w.shadow,J=t.get(w);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,J.shadowCameraNear=z.camera.near,J.shadowCameraFar=z.camera.far,n.pointShadow[_]=J,n.pointShadowMap[_]=N,n.pointShadowMatrix[_]=w.shadow.matrix,b++}n.point[_]=k,_++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(H),k.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let x=n.hash;(x.directionalLength!==p||x.pointLength!==_||x.spotLength!==S||x.rectAreaLength!==m||x.hemiLength!==f||x.numDirectionalShadows!==y||x.numPointShadows!==b||x.numSpotShadows!==T||x.numSpotMaps!==C||x.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=T+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,x.directionalLength=p,x.pointLength=_,x.spotLength=S,x.rectAreaLength=m,x.hemiLength=f,x.numDirectionalShadows=y,x.numPointShadows=b,x.numSpotShadows=T,x.numSpotMaps=C,x.numLightProbes=P,n.version=cm++)}function l(c,u){let d=0,h=0,p=0,_=0,S=0,m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let b=c[f];if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(b.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let T=n.hemi[S];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:n}}function Ic(i){let e=new um(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function dm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ic(i),e.set(s,[o])):r>=a.length?(o=new Ic(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mm=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],gm=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Lc=new ft,ys=new O,Go=new O;function _m(i,e,t){let n=new es,s=new We,r=new We,a=new at,o=new pr,l=new mr,c={},u=t.maxTextureSize,d={[Tn]:Pt,[Pt]:Tn,[hn]:hn},h=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:fm,fragmentShader:pm}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let _=new cn;_.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Lt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let f=this.type;this.render=function(A,P,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Cl&&(we("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ls);let E=i.getRenderTarget(),I=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(un),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=f!==this.type;H&&P.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(N=>N.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,N=A.length;W<N;W++){let k=A[W],z=k.shadow;if(z===void 0){we("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=j,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Li){if(k.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Bt(s.x,s.y,{format:Xn,type:Xt,minFilter:gt,magFilter:gt,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new An(s.x,s.y,Qt),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=an,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else k.isPointLight?(z.map=new va(s.x),z.map.depthTexture=new ur(s.x,Kt)):(z.map=new Bt(s.x,s.y),z.map.depthTexture=new An(s.x,s.y,Kt)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=an,this.type===ls?(z.map.depthTexture.compareFunction=j?ma:pa,z.map.depthTexture.minFilter=gt,z.map.depthTexture.magFilter=gt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}let le=z.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<le;ge++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(z.map),i.clear());let Me=z.getViewport(ge);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),U.viewport(a)}if(k.isPointLight){let Me=z.camera,ke=z.matrix,$e=k.distance||Me.far;$e!==Me.far&&(Me.far=$e,Me.updateProjectionMatrix()),ys.setFromMatrixPosition(k.matrixWorld),Me.position.copy(ys),Go.copy(Me.position),Go.add(mm[ge]),Me.up.copy(gm[ge]),Me.lookAt(Go),Me.updateMatrixWorld(),ke.makeTranslation(-ys.x,-ys.y,-ys.z),Lc.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Lc,Me.coordinateSystem,Me.reversedDepth)}else z.updateMatrices(k);n=z.getFrustum(),T(P,x,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===Li&&y(z,x),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,I,w)};function y(A,P){let x=e.update(S);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bt(s.x,s.y,{format:Xn,type:Xt})),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,x,h,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,x,p,S,null)}function b(A,P,x,E){let I=null,w=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)I=w;else if(I=x.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let U=I.uuid,H=P.uuid,W=c[U];W===void 0&&(W={},c[U]=W);let N=W[H];N===void 0&&(N=I.clone(),W[H]=N,P.addEventListener("dispose",C)),I=N}if(I.visible=P.visible,I.wireframe=P.wireframe,E===Li?I.side=P.shadowSide!==null?P.shadowSide:P.side:I.side=P.shadowSide!==null?P.shadowSide:d[P.side],I.alphaMap=P.alphaMap,I.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,I.map=P.map,I.clipShadows=P.clipShadows,I.clippingPlanes=P.clippingPlanes,I.clipIntersection=P.clipIntersection,I.displacementMap=P.displacementMap,I.displacementScale=P.displacementScale,I.displacementBias=P.displacementBias,I.wireframeLinewidth=P.wireframeLinewidth,I.linewidth=P.linewidth,x.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=x}return I}function T(A,P,x,E,I){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Li)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let H=e.update(A),W=A.material;if(Array.isArray(W)){let N=H.groups;for(let k=0,z=N.length;k<z;k++){let J=N[k],j=W[J.materialIndex];if(j&&j.visible){let le=b(A,j,E,I);A.onBeforeShadow(i,A,P,x,H,le,J),i.renderBufferDirect(x,null,H,le,A,J),A.onAfterShadow(i,A,P,x,H,le,J)}}}else if(W.visible){let N=b(A,W,E,I);A.onBeforeShadow(i,A,P,x,H,N,null),i.renderBufferDirect(x,null,H,N,A,null),A.onAfterShadow(i,A,P,x,H,N,null)}}let U=A.children;for(let H=0,W=U.length;H<W;H++)T(U[H],P,x,E,I)}function C(A){A.target.removeEventListener("dispose",C);for(let x in c){let E=c[x],I=A.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function xm(i,e){function t(){let R=!1,ne=new at,q=null,me=new at(0,0,0,0);return{setMask:function(ae){q!==ae&&!R&&(i.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){R=ae},setClear:function(ae,K,be,Ue,ht){ht===!0&&(ae*=Ue,K*=Ue,be*=Ue),ne.set(ae,K,be,Ue),me.equals(ne)===!1&&(i.clearColor(ae,K,be,Ue),me.copy(ne))},reset:function(){R=!1,q=null,me.set(-1,0,0,0)}}}function n(){let R=!1,ne=!1,q=null,me=null,ae=null;return{setReversed:function(K){if(ne!==K){let be=e.get("EXT_clip_control");K?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ne=K;let Ue=ae;ae=null,this.setClear(Ue)}},getReversed:function(){return ne},setTest:function(K){K?ie(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(K){q!==K&&!R&&(i.depthMask(K),q=K)},setFunc:function(K){if(ne&&(K=oc[K]),me!==K){switch(K){case $s:i.depthFunc(i.NEVER);break;case Js:i.depthFunc(i.ALWAYS);break;case Ks:i.depthFunc(i.LESS);break;case ti:i.depthFunc(i.LEQUAL);break;case Qs:i.depthFunc(i.EQUAL);break;case js:i.depthFunc(i.GEQUAL);break;case er:i.depthFunc(i.GREATER);break;case tr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=K}},setLocked:function(K){R=K},setClear:function(K){ae!==K&&(ae=K,ne&&(K=1-K),i.clearDepth(K))},reset:function(){R=!1,q=null,me=null,ae=null,ne=!1}}}function s(){let R=!1,ne=null,q=null,me=null,ae=null,K=null,be=null,Ue=null,ht=null;return{setTest:function(Ke){R||(Ke?ie(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Ke){ne!==Ke&&!R&&(i.stencilMask(Ke),ne=Ke)},setFunc:function(Ke,gn,en){(q!==Ke||me!==gn||ae!==en)&&(i.stencilFunc(Ke,gn,en),q=Ke,me=gn,ae=en)},setOp:function(Ke,gn,en){(K!==Ke||be!==gn||Ue!==en)&&(i.stencilOp(Ke,gn,en),K=Ke,be=gn,Ue=en)},setLocked:function(Ke){R=Ke},setClear:function(Ke){ht!==Ke&&(i.clearStencil(Ke),ht=Ke)},reset:function(){R=!1,ne=null,q=null,me=null,ae=null,K=null,be=null,Ue=null,ht=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h={},p=new WeakMap,_=[],S=null,m=!1,f=null,y=null,b=null,T=null,C=null,A=null,P=null,x=new Ze(0,0,0),E=0,I=!1,w=null,U=null,H=null,W=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=J>=1):j.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=J>=2);let le=null,ge={},Me=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),$e=new at().fromArray(Me),Re=new at().fromArray(ke);function Y(R,ne,q,me){let ae=new Uint8Array(4),K=i.createTexture();i.bindTexture(R,K),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<q;be++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ne+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return K}let ce={};ce[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ti),ot(!1),nt(ro),ie(i.CULL_FACE),je(un);function ie(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function Ee(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function Ie(R,ne){return h[R]!==ne?(i.bindFramebuffer(R,ne),h[R]=ne,R===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ne),R===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ce(R,ne){let q=_,me=!1;if(R){q=p.get(ne),q===void 0&&(q=[],p.set(ne,q));let ae=R.textures;if(q.length!==ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let K=0,be=ae.length;K<be;K++)q[K]=i.COLOR_ATTACHMENT0+K;q.length=ae.length,me=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,me=!0);me&&i.drawBuffers(q)}function se(R){return S!==R?(i.useProgram(R),S=R,!0):!1}let ye={[On]:i.FUNC_ADD,[Pl]:i.FUNC_SUBTRACT,[Il]:i.FUNC_REVERSE_SUBTRACT};ye[Ll]=i.MIN,ye[Dl]=i.MAX;let Xe={[Nl]:i.ZERO,[Ul]:i.ONE,[Fl]:i.SRC_COLOR,[Ys]:i.SRC_ALPHA,[Gl]:i.SRC_ALPHA_SATURATE,[Vl]:i.DST_COLOR,[Bl]:i.DST_ALPHA,[Ol]:i.ONE_MINUS_SRC_COLOR,[Zs]:i.ONE_MINUS_SRC_ALPHA,[kl]:i.ONE_MINUS_DST_COLOR,[zl]:i.ONE_MINUS_DST_ALPHA,[Hl]:i.CONSTANT_COLOR,[Wl]:i.ONE_MINUS_CONSTANT_COLOR,[Xl]:i.CONSTANT_ALPHA,[ql]:i.ONE_MINUS_CONSTANT_ALPHA};function je(R,ne,q,me,ae,K,be,Ue,ht,Ke){if(R===un){m===!0&&(Ee(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),R!==Rl){if(R!==f||Ke!==I){if((y!==On||C!==On)&&(i.blendEquation(i.FUNC_ADD),y=On,C=On),Ke)switch(R){case ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.ONE,i.ONE);break;case oo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",R);break}else switch(R){case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oo:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lo:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",R);break}b=null,T=null,A=null,P=null,x.set(0,0,0),E=0,f=R,I=Ke}return}ae=ae||ne,K=K||q,be=be||me,(ne!==y||ae!==C)&&(i.blendEquationSeparate(ye[ne],ye[ae]),y=ne,C=ae),(q!==b||me!==T||K!==A||be!==P)&&(i.blendFuncSeparate(Xe[q],Xe[me],Xe[K],Xe[be]),b=q,T=me,A=K,P=be),(Ue.equals(x)===!1||ht!==E)&&(i.blendColor(Ue.r,Ue.g,Ue.b,ht),x.copy(Ue),E=ht),f=R,I=!1}function Le(R,ne){R.side===hn?Ee(i.CULL_FACE):ie(i.CULL_FACE);let q=R.side===Pt;ne&&(q=!q),ot(q),R.blending===ei&&R.transparent===!1?je(un):je(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let me=R.stencilWrite;o.setTest(me),me&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),L(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(R){w!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),w=R)}function nt(R){R!==El?(ie(i.CULL_FACE),R!==U&&(R===ro?i.cullFace(i.BACK):R===wl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),U=R}function wt(R){R!==H&&(z&&i.lineWidth(R),H=R)}function L(R,ne,q){R?(ie(i.POLYGON_OFFSET_FILL),(W!==ne||N!==q)&&(W=ne,N=q,a.getReversed()&&(ne=-ne),i.polygonOffset(ne,q))):Ee(i.POLYGON_OFFSET_FILL)}function mt(R){R?ie(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Ge(R){R===void 0&&(R=i.TEXTURE0+k-1),le!==R&&(i.activeTexture(R),le=R)}function it(R,ne,q){q===void 0&&(le===null?q=i.TEXTURE0+k-1:q=le);let me=ge[q];me===void 0&&(me={type:void 0,texture:void 0},ge[q]=me),(me.type!==R||me.texture!==ne)&&(le!==q&&(i.activeTexture(q),le=q),i.bindTexture(R,ne||ce[R]),me.type=R,me.texture=ne)}function he(){let R=ge[le];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(R){Pe("WebGLState:",R)}}function M(){try{i.compressedTexImage3D(...arguments)}catch(R){Pe("WebGLState:",R)}}function g(){try{i.texSubImage2D(...arguments)}catch(R){Pe("WebGLState:",R)}}function F(){try{i.texSubImage3D(...arguments)}catch(R){Pe("WebGLState:",R)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Pe("WebGLState:",R)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Pe("WebGLState:",R)}}function ee(){try{i.texStorage2D(...arguments)}catch(R){Pe("WebGLState:",R)}}function oe(){try{i.texStorage3D(...arguments)}catch(R){Pe("WebGLState:",R)}}function X(){try{i.texImage2D(...arguments)}catch(R){Pe("WebGLState:",R)}}function $(){try{i.texImage3D(...arguments)}catch(R){Pe("WebGLState:",R)}}function pe(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function xe(R,ne){d[R]!==ne&&(i.pixelStorei(R,ne),d[R]=ne)}function re(R){$e.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),$e.copy(R))}function te(R){Re.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Re.copy(R))}function De(R,ne){let q=c.get(ne);q===void 0&&(q=new WeakMap,c.set(ne,q));let me=q.get(R);me===void 0&&(me=i.getUniformBlockIndex(ne,R.name),q.set(R,me))}function Oe(R,ne){let me=c.get(ne).get(R);l.get(ne)!==me&&(i.uniformBlockBinding(ne,me,R.__bindingPointIndex),l.set(ne,me))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},le=null,ge={},h={},p=new WeakMap,_=[],S=null,m=!1,f=null,y=null,b=null,T=null,C=null,A=null,P=null,x=new Ze(0,0,0),E=0,I=!1,w=null,U=null,H=null,W=null,N=null,$e.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ee,bindFramebuffer:Ie,drawBuffers:Ce,useProgram:se,setBlending:je,setMaterial:Le,setFlipSided:ot,setCullFace:nt,setLineWidth:wt,setPolygonOffset:L,setScissorTest:mt,activeTexture:Ge,bindTexture:it,unbindTexture:he,compressedTexImage2D:lt,compressedTexImage3D:M,texImage2D:X,texImage3D:$,pixelStorei:xe,getParameter:pe,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:ee,texStorage3D:oe,texSubImage2D:g,texSubImage3D:F,compressedTexSubImage2D:Z,compressedTexSubImage3D:Q,scissor:re,viewport:te,reset:Ye}}function vm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,d=new Set,h,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(M,g){return _?new OffscreenCanvas(M,g):Ti("canvas")}function m(M,g,F){let Z=1,Q=lt(M);if((Q.width>F||Q.height>F)&&(Z=F/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let ee=Math.floor(Z*Q.width),oe=Math.floor(Z*Q.height);h===void 0&&(h=S(ee,oe));let X=g?S(ee,oe):h;return X.width=ee,X.height=oe,X.getContext("2d").drawImage(M,0,0,ee,oe),we("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ee+"x"+oe+")."),X}else return"data"in M&&we("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),M;return M}function f(M){return M.generateMipmaps}function y(M){i.generateMipmap(M)}function b(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(M,g,F,Z,Q,ee=!1){if(M!==null){if(i[M]!==void 0)return i[M];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let oe;Z&&(oe=e.get("EXT_texture_norm16"),oe||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=g;if(g===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8),F===i.UNSIGNED_SHORT&&oe&&(X=oe.R16_EXT),F===i.SHORT&&oe&&(X=oe.R16_SNORM_EXT)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),g===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8),F===i.UNSIGNED_SHORT&&oe&&(X=oe.RG16_EXT),F===i.SHORT&&oe&&(X=oe.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),g===i.RGB&&(F===i.UNSIGNED_SHORT&&oe&&(X=oe.RGB16_EXT),F===i.SHORT&&oe&&(X=oe.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),g===i.RGBA){let $=ee?Xi:He.getTransfer(Q);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=$===Je?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&oe&&(X=oe.RGBA16_EXT),F===i.SHORT&&oe&&(X=oe.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function C(M,g){let F;return M?g===null||g===Kt||g===Ni?F=i.DEPTH24_STENCIL8:g===Qt?F=i.DEPTH32F_STENCIL8:g===Di&&(F=i.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Kt||g===Ni?F=i.DEPTH_COMPONENT24:g===Qt?F=i.DEPTH_COMPONENT32F:g===Di&&(F=i.DEPTH_COMPONENT16),F}function A(M,g){return f(M)===!0||M.isFramebufferTexture&&M.minFilter!==yt&&M.minFilter!==gt?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function P(M){let g=M.target;g.removeEventListener("dispose",P),E(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&d.delete(g)}function x(M){let g=M.target;g.removeEventListener("dispose",x),w(g)}function E(M){let g=n.get(M);if(g.__webglInit===void 0)return;let F=M.source,Z=p.get(F);if(Z){let Q=Z[g.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&I(M),Object.keys(Z).length===0&&p.delete(F)}n.remove(M)}function I(M){let g=n.get(M);i.deleteTexture(g.__webglTexture);let F=M.source,Z=p.get(F);delete Z[g.__cacheKey],a.memory.textures--}function w(M){let g=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let Q=0;Q<g.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(g.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=M.textures;for(let Z=0,Q=F.length;Z<Q;Z++){let ee=n.get(F[Z]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(F[Z])}n.remove(M)}let U=0;function H(){U=0}function W(){return U}function N(M){U=M}function k(){let M=U;return M>=s.maxTextures&&we("WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),U+=1,M}function z(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function J(M,g){let F=n.get(M);if(M.isVideoTexture&&it(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&F.__version!==M.version){let Z=M.image;if(Z===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(F,M,g);return}}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function j(M,g){let F=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){Ee(F,M,g);return}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function le(M,g){let F=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){Ee(F,M,g);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function ge(M,g){let F=n.get(M);if(M.isCubeDepthTexture!==!0&&M.version>0&&F.__version!==M.version){Ie(F,M,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}let Me={[nr]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[ir]:i.MIRRORED_REPEAT},ke={[yt]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[us]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},$e={[Ql]:i.NEVER,[ic]:i.ALWAYS,[jl]:i.LESS,[pa]:i.LEQUAL,[ec]:i.EQUAL,[ma]:i.GEQUAL,[tc]:i.GREATER,[nc]:i.NOTEQUAL};function Re(M,g){if(g.type===Qt&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===gt||g.magFilter===Ir||g.magFilter===us||g.magFilter===dn||g.minFilter===gt||g.minFilter===Ir||g.minFilter===us||g.minFilter===dn)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,Me[g.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Me[g.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Me[g.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ke[g.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ke[g.minFilter]),g.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,$e[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===yt||g.minFilter!==us&&g.minFilter!==dn||g.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Y(M,g){let F=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",P));let Z=g.source,Q=p.get(Z);Q===void 0&&(Q={},p.set(Z,Q));let ee=z(g);if(ee!==M.__cacheKey){Q[ee]===void 0&&(Q[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[ee].usedTimes++;let oe=Q[M.__cacheKey];oe!==void 0&&(Q[M.__cacheKey].usedTimes--,oe.usedTimes===0&&I(g)),M.__cacheKey=ee,M.__webglTexture=Q[ee].texture}return F}function ce(M,g,F){return Math.floor(Math.floor(M/F)/g)}function ie(M,g,F,Z){let ee=M.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,F,Z,g.data);else{ee.sort((xe,re)=>xe.start-re.start);let oe=0;for(let xe=1;xe<ee.length;xe++){let re=ee[oe],te=ee[xe],De=re.start+re.count,Oe=ce(te.start,g.width,4),Ye=ce(re.start,g.width,4);te.start<=De+1&&Oe===Ye&&ce(te.start+te.count-1,g.width,4)===Oe?re.count=Math.max(re.count,te.start+te.count-re.start):(++oe,ee[oe]=te)}ee.length=oe+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let xe=0,re=ee.length;xe<re;xe++){let te=ee[xe],De=Math.floor(te.start/4),Oe=Math.ceil(te.count/4),Ye=De%g.width,R=Math.floor(De/g.width),ne=Oe,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,Ye,R,ne,q,F,Z,g.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Ee(M,g,F){let Z=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Z=i.TEXTURE_3D);let Q=Y(M,g),ee=g.source;t.bindTexture(Z,M.__webglTexture,i.TEXTURE0+F);let oe=n.get(ee);if(ee.version!==oe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let q=He.getPrimaries(He.workingColorSpace),me=g.colorSpace===jt?null:He.getPrimaries(g.colorSpace),ae=g.colorSpace===jt||q===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let $=m(g.image,!1,s.maxTextureSize);$=he(g,$);let pe=r.convert(g.format,g.colorSpace),xe=r.convert(g.type),re=T(g.internalFormat,pe,xe,g.normalized,g.colorSpace,g.isVideoTexture);Re(Z,g);let te,De=g.mipmaps,Oe=g.isVideoTexture!==!0,Ye=oe.__version===void 0||Q===!0,R=ee.dataReady,ne=A(g,$);if(g.isDepthTexture)re=C(g.format===Wn,g.type),Ye&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,re,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,re,$.width,$.height,0,pe,xe,null));else if(g.isDataTexture)if(De.length>0){Oe&&Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],Oe?R&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,xe,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,xe,te.data);g.generateMipmaps=!1}else Oe?(Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,$.width,$.height),R&&ie(g,$,pe,xe)):t.texImage2D(i.TEXTURE_2D,0,re,$.width,$.height,0,pe,xe,$.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Oe&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,De[0].width,De[0].height,$.depth);for(let q=0,me=De.length;q<me;q++)if(te=De[q],g.format!==Dt)if(pe!==null)if(Oe){if(R)if(g.layerUpdates.size>0){let ae=Io(te.width,te.height,g.format,g.type);for(let K of g.layerUpdates){let be=te.data.subarray(K*ae/te.data.BYTES_PER_ELEMENT,(K+1)*ae/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,K,te.width,te.height,1,pe,be)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,$.depth,pe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,$.depth,0,te.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?R&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,$.depth,pe,xe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,$.depth,0,pe,xe,te.data)}else{Oe&&Ye&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],g.format!==Dt?pe!==null?Oe?R&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,te.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?R&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,xe,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,xe,te.data)}else if(g.isDataArrayTexture)if(Oe){if(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,$.width,$.height,$.depth),R)if(g.layerUpdates.size>0){let q=Io($.width,$.height,g.format,g.type);for(let me of g.layerUpdates){let ae=$.data.subarray(me*q/$.data.BYTES_PER_ELEMENT,(me+1)*q/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,$.width,$.height,1,pe,xe,ae)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pe,xe,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,$.width,$.height,$.depth,0,pe,xe,$.data);else if(g.isData3DTexture)Oe?(Ye&&t.texStorage3D(i.TEXTURE_3D,ne,re,$.width,$.height,$.depth),R&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pe,xe,$.data)):t.texImage3D(i.TEXTURE_3D,0,re,$.width,$.height,$.depth,0,pe,xe,$.data);else if(g.isFramebufferTexture){if(Ye)if(Oe)t.texStorage2D(i.TEXTURE_2D,ne,re,$.width,$.height);else{let q=$.width,me=$.height;for(let ae=0;ae<ne;ae++)t.texImage2D(i.TEXTURE_2D,ae,re,q,me,0,pe,xe,null),q>>=1,me>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),$.parentNode!==q){q.appendChild($),d.add(g),q.onpaint=Ue=>{let ht=Ue.changedElements;for(let Ke of d)ht.includes(Ke.image)&&(Ke.needsUpdate=!0)},q.requestPaint();return}let me=0,ae=i.RGBA,K=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,me,ae,K,be,$),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Oe&&Ye){let q=lt(De[0]);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}for(let q=0,me=De.length;q<me;q++)te=De[q],Oe?R&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,xe,te):t.texImage2D(i.TEXTURE_2D,q,re,pe,xe,te);g.generateMipmaps=!1}else if(Oe){if(Ye){let q=lt($);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}R&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,xe,$)}else t.texImage2D(i.TEXTURE_2D,0,re,pe,xe,$);f(g)&&y(Z),oe.__version=ee.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Ie(M,g,F){if(g.image.length!==6)return;let Z=Y(M,g),Q=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+F);let ee=n.get(Q);if(Q.version!==ee.__version||Z===!0){t.activeTexture(i.TEXTURE0+F);let oe=He.getPrimaries(He.workingColorSpace),X=g.colorSpace===jt?null:He.getPrimaries(g.colorSpace),$=g.colorSpace===jt||oe===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pe=g.isCompressedTexture||g.image[0].isCompressedTexture,xe=g.image[0]&&g.image[0].isDataTexture,re=[];for(let K=0;K<6;K++)!pe&&!xe?re[K]=m(g.image[K],!0,s.maxCubemapSize):re[K]=xe?g.image[K].image:g.image[K],re[K]=he(g,re[K]);let te=re[0],De=r.convert(g.format,g.colorSpace),Oe=r.convert(g.type),Ye=T(g.internalFormat,De,Oe,g.normalized,g.colorSpace),R=g.isVideoTexture!==!0,ne=ee.__version===void 0||Z===!0,q=Q.dataReady,me=A(g,te);Re(i.TEXTURE_CUBE_MAP,g);let ae;if(pe){R&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,te.width,te.height);for(let K=0;K<6;K++){ae=re[K].mipmaps;for(let be=0;be<ae.length;be++){let Ue=ae[be];g.format!==Dt?De!==null?R?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Ue.width,Ue.height,De,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,Ye,Ue.width,Ue.height,0,Ue.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Ue.width,Ue.height,De,Oe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,Ye,Ue.width,Ue.height,0,De,Oe,Ue.data)}}}else{if(ae=g.mipmaps,R&&ne){ae.length>0&&me++;let K=lt(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ye,K.width,K.height)}for(let K=0;K<6;K++)if(xe){R?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,re[K].width,re[K].height,De,Oe,re[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,re[K].width,re[K].height,0,De,Oe,re[K].data);for(let be=0;be<ae.length;be++){let ht=ae[be].image[K].image;R?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,ht.width,ht.height,De,Oe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,Ye,ht.width,ht.height,0,De,Oe,ht.data)}}else{R?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,De,Oe,re[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ye,De,Oe,re[K]);for(let be=0;be<ae.length;be++){let Ue=ae[be];R?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,De,Oe,Ue.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,Ye,De,Oe,Ue.image[K])}}}f(g)&&y(i.TEXTURE_CUBE_MAP),ee.__version=Q.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Ce(M,g,F,Z,Q,ee){let oe=r.convert(F.format,F.colorSpace),X=r.convert(F.type),$=T(F.internalFormat,oe,X,F.normalized,F.colorSpace),pe=n.get(g),xe=n.get(F);if(xe.__renderTarget=g,!pe.__hasExternalTextures){let re=Math.max(1,g.width>>ee),te=Math.max(1,g.height>>ee);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ee,$,re,te,g.depth,0,oe,X,null):t.texImage2D(Q,ee,$,re,te,0,oe,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),Ge(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,xe.__webglTexture,0,mt(g)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,xe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(M,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,M),g.depthBuffer){let Z=g.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,ee=C(g.stencilBuffer,Q),oe=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ge(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(g),ee,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(g),ee,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ee,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,M)}else{let Z=g.textures;for(let Q=0;Q<Z.length;Q++){let ee=Z[Q],oe=r.convert(ee.format,ee.colorSpace),X=r.convert(ee.type),$=T(ee.internalFormat,oe,X,ee.normalized,ee.colorSpace);Ge(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(g),$,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(g),$,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,$,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(M,g,F){let Z=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(g.depthTexture);if(Q.__renderTarget=g,(!Q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,g.depthTexture.addEventListener("dispose",P)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g.depthTexture);let pe=r.convert(g.depthTexture.format),xe=r.convert(g.depthTexture.type),re;g.depthTexture.format===an?re=i.DEPTH_COMPONENT24:g.depthTexture.format===Wn&&(re=i.DEPTH24_STENCIL8);for(let te=0;te<6;te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,re,g.width,g.height,0,pe,xe,null)}}else J(g.depthTexture,0);let ee=Q.__webglTexture,oe=mt(g),X=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,$=g.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===an)Ge(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,$,X,ee,0);else if(g.depthTexture.format===Wn)Ge(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,$,X,ee,0);else throw new Error("Unknown depthTexture format")}function Xe(M){let g=n.get(M),F=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){let Z=M.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Z){let Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=Z}if(M.depthTexture&&!g.__autoAllocateDepthBuffer)if(F)for(let Z=0;Z<6;Z++)ye(g.__webglFramebuffer[Z],M,Z);else{let Z=M.texture.mipmaps;Z&&Z.length>0?ye(g.__webglFramebuffer[0],M,0):ye(g.__webglFramebuffer,M,0)}else if(F){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=i.createRenderbuffer(),se(g.__webglDepthbuffer[Z],M,!1);else{let Q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ee)}}else{let Z=M.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),se(g.__webglDepthbuffer,M,!1);else{let Q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(M,g,F){let Z=n.get(M);g!==void 0&&Ce(Z.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xe(M)}function Le(M){let g=M.texture,F=n.get(M),Z=n.get(g);M.addEventListener("dispose",x);let Q=M.textures,ee=M.isWebGLCubeRenderTarget===!0,oe=Q.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=g.version,a.memory.textures++),ee){F.__webglFramebuffer=[];for(let X=0;X<6;X++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[X]=[];for(let $=0;$<g.mipmaps.length;$++)F.__webglFramebuffer[X][$]=i.createFramebuffer()}else F.__webglFramebuffer[X]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let X=0;X<g.mipmaps.length;X++)F.__webglFramebuffer[X]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(oe)for(let X=0,$=Q.length;X<$;X++){let pe=n.get(Q[X]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&Ge(M)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let X=0;X<Q.length;X++){let $=Q[X];F.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[X]);let pe=r.convert($.format,$.colorSpace),xe=r.convert($.type),re=T($.internalFormat,pe,xe,$.normalized,$.colorSpace,M.isXRRenderTarget===!0),te=mt(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,F.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),se(F.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g);for(let X=0;X<6;X++)if(g.mipmaps&&g.mipmaps.length>0)for(let $=0;$<g.mipmaps.length;$++)Ce(F.__webglFramebuffer[X][$],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else Ce(F.__webglFramebuffer[X],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);f(g)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let X=0,$=Q.length;X<$;X++){let pe=Q[X],xe=n.get(pe),re=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(re=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,xe.__webglTexture),Re(re,pe),Ce(F.__webglFramebuffer,M,pe,i.COLOR_ATTACHMENT0+X,re,0),f(pe)&&y(re)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(X=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Z.__webglTexture),Re(X,g),g.mipmaps&&g.mipmaps.length>0)for(let $=0;$<g.mipmaps.length;$++)Ce(F.__webglFramebuffer[$],M,g,i.COLOR_ATTACHMENT0,X,$);else Ce(F.__webglFramebuffer,M,g,i.COLOR_ATTACHMENT0,X,0);f(g)&&y(X),t.unbindTexture()}M.depthBuffer&&Xe(M)}function ot(M){let g=M.textures;for(let F=0,Z=g.length;F<Z;F++){let Q=g[F];if(f(Q)){let ee=b(M),oe=n.get(Q).__webglTexture;t.bindTexture(ee,oe),y(ee),t.unbindTexture()}}}let nt=[],wt=[];function L(M){if(M.samples>0){if(Ge(M)===!1){let g=M.textures,F=M.width,Z=M.height,Q=i.COLOR_BUFFER_BIT,ee=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(M),X=g.length>1;if(X)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let $=M.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let xe=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,Q,i.NEAREST),l===!0&&(nt.length=0,wt.length=0,nt.push(i.COLOR_ATTACHMENT0+pe),M.depthBuffer&&M.resolveDepthBuffer===!1&&(nt.push(ee),wt.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let xe=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let g=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function mt(M){return Math.min(s.maxSamples,M.samples)}function Ge(M){let g=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function it(M){let g=a.render.frame;u.get(M)!==g&&(u.set(M,g),M.update())}function he(M,g){let F=M.colorSpace,Z=M.format,Q=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||F!==Wi&&F!==jt&&(He.getTransfer(F)===Je?(Z!==Dt||Q!==Vt)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",F)),g}function lt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=H,this.getTextureUnits=W,this.setTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=le,this.setTextureCube=ge,this.rebindTextures=je,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ge,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ym(i,e){function t(n,s=jt){let r,a=He.getTransfer(s);if(n===Vt)return i.UNSIGNED_BYTE;if(n===Dr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xo)return i.BYTE;if(n===vo)return i.SHORT;if(n===Di)return i.UNSIGNED_SHORT;if(n===Lr)return i.INT;if(n===Kt)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===Xt)return i.HALF_FLOAT;if(n===So)return i.ALPHA;if(n===bo)return i.RGB;if(n===Dt)return i.RGBA;if(n===an)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===To)return i.RED;if(n===Ur)return i.RED_INTEGER;if(n===Xn)return i.RG;if(n===Fr)return i.RG_INTEGER;if(n===Or)return i.RGBA_INTEGER;if(n===ds||n===fs||n===ps||n===ms)if(a===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ms)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Br||n===zr||n===Vr||n===kr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gr||n===Hr||n===Wr||n===Xr||n===qr||n===gs||n===Yr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gr||n===Hr)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xr)return r.COMPRESSED_R11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gs)return r.COMPRESSED_RG11_EAC;if(n===Yr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zr||n===$r||n===Jr||n===Kr||n===Qr||n===jr||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa||n===oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$r)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ea)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===ca||n===ha)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===da||n===_s||n===fa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_s)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sm=`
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

}`,Jo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:Mm,fragmentShader:Sm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ko=class extends on{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,_=null,S=typeof XRWebGLBinding<"u",m=new Jo,f={},y=t.getContextAttributes(),b=null,T=null,C=[],A=[],P=new We,x=null,E=new Tt;E.viewport=new at;let I=new Tt;I.viewport=new at;let w=[E,I],U=new wr,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=C[Y];return ce===void 0&&(ce=new wi,C[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=C[Y];return ce===void 0&&(ce=new wi,C[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=C[Y];return ce===void 0&&(ce=new wi,C[Y]=ce),ce.getHandSpace()};function N(Y){let ce=A.indexOf(Y.inputSource);if(ce===-1)return;let ie=C[ce];ie!==void 0&&(ie.update(Y.inputSource,Y.frame,c||a),ie.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<C.length;Y++){let ce=A[Y];ce!==null&&(A[Y]=null,C[Y].disconnect(ce))}H=null,W=null,m.reset();for(let Y in f)delete f[Y];e.setRenderTarget(b),p=null,h=null,d=null,s=null,T=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(P),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Ee=null,Ie=null;y.depth&&(Ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=y.stencil?Wn:an,Ee=y.stencil?Ni:Kt);let Ce={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Bt(h.textureWidth,h.textureHeight,{format:Dt,type:Vt,depthTexture:new An(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Bt(p.framebufferWidth,p.framebufferHeight,{format:Dt,type:Vt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Y){for(let ce=0;ce<Y.removed.length;ce++){let ie=Y.removed[ce],Ee=A.indexOf(ie);Ee>=0&&(A[Ee]=null,C[Ee].disconnect(ie))}for(let ce=0;ce<Y.added.length;ce++){let ie=Y.added[ce],Ee=A.indexOf(ie);if(Ee===-1){for(let Ce=0;Ce<C.length;Ce++)if(Ce>=A.length){A.push(ie),Ee=Ce;break}else if(A[Ce]===null){A[Ce]=ie,Ee=Ce;break}if(Ee===-1)break}let Ie=C[Ee];Ie&&Ie.connect(ie)}}let J=new O,j=new O;function le(Y,ce,ie){J.setFromMatrixPosition(ce.matrixWorld),j.setFromMatrixPosition(ie.matrixWorld);let Ee=J.distanceTo(j),Ie=ce.projectionMatrix.elements,Ce=ie.projectionMatrix.elements,se=Ie[14]/(Ie[10]-1),ye=Ie[14]/(Ie[10]+1),Xe=(Ie[9]+1)/Ie[5],je=(Ie[9]-1)/Ie[5],Le=(Ie[8]-1)/Ie[0],ot=(Ce[8]+1)/Ce[0],nt=se*Le,wt=se*ot,L=Ee/(-Le+ot),mt=L*-Le;if(ce.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(mt),Y.translateZ(L),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ie[10]===-1)Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Ge=se+L,it=ye+L,he=nt-mt,lt=wt+(Ee-mt),M=Xe*ye/it*Ge,g=je*ye/it*Ge;Y.projectionMatrix.makePerspective(he,lt,M,g,Ge,it),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ge(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ce=Y.near,ie=Y.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),U.near=I.near=E.near=ce,U.far=I.far=E.far=ie,(H!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,W=U.far),U.layers.mask=Y.layers.mask|6,E.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let Ee=Y.parent,Ie=U.cameras;ge(U,Ee);for(let Ce=0;Ce<Ie.length;Ce++)ge(Ie[Ce],Ee);Ie.length===2?le(U,E,I):U.projectionMatrix.copy(E.projectionMatrix),Me(Y,U,Ee)};function Me(Y,ce,ie){ie===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(ie.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ar*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return f[Y]};let ke=null;function $e(Y,ce){if(u=ce.getViewerPose(c||a),_=ce,u!==null){let ie=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Ee=!1;ie.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let ye=0;ye<ie.length;ye++){let Xe=ie[ye],je=null;if(p!==null)je=p.getViewport(Xe);else{let ot=d.getViewSubImage(h,Xe);je=ot.viewport,ye===0&&(e.setRenderTargetTextures(T,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(T))}let Le=w[ye];Le===void 0&&(Le=new Tt,Le.layers.enable(ye),Le.viewport=new at,w[ye]=Le),Le.matrix.fromArray(Xe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Xe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(je.x,je.y,je.width,je.height),ye===0&&(U.matrix.copy(Le.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(Le)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let ye=d.getDepthInformation(ie[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(Ie&&Ie.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<ie.length;ye++){let Xe=ie[ye].camera;if(Xe){let je=f[Xe];je||(je=new ns,f[Xe]=je);let Le=d.getCameraImage(Xe);je.sourceTexture=Le}}}}for(let ie=0;ie<C.length;ie++){let Ee=A[ie],Ie=C[ie];Ee!==null&&Ie!==void 0&&Ie.update(Ee,ce,c||a)}ke&&ke(Y,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),_=null}let Re=new Dc;Re.setAnimationLoop($e),this.setAnimationLoop=function(Y){ke=Y},this.dispose=function(){}}},bm=new ft,zc=new Ne;zc.set(-1,0,0,0,1,0,0,0,1);function Tm(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Co(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,b,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,T)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),S(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Pt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Pt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),b=y.envMap,T=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(bm.makeRotationFromEuler(T)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zc),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Am(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let T=b.program;n.uniformBlockBinding(y,T)}function c(y,b){let T=s[y.id];T===void 0&&(_(y),T=u(y),s[y.id]=T,y.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(y,C);let A=e.render.frame;r[y.id]!==A&&(h(y),r[y.id]=A)}function u(y){let b=d();y.__bindingPointIndex=b;let T=i.createBuffer(),C=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,T),T}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let b=s[y.id],T=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,P=T.length;A<P;A++){let x=Array.isArray(T[A])?T[A]:[T[A]];for(let E=0,I=x.length;E<I;E++){let w=x[E];if(p(w,A,E,C)===!0){let U=w.__offset,H=Array.isArray(w.value)?w.value:[w.value],W=0;for(let N=0;N<H.length;N++){let k=H[N],z=S(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+W,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):ArrayBuffer.isView(k)?w.__data.set(new k.constructor(k.buffer,k.byteOffset,w.__data.length)):(k.toArray(w.__data,W),W+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,T,C){let A=y.value,P=b+"_"+T;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:ArrayBuffer.isView(A)?C[P]=A.slice():C[P]=A.clone(),!0;{let x=C[P];if(typeof A=="number"||typeof A=="boolean"){if(x!==A)return C[P]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(x.equals(A)===!1)return x.copy(A),!0}}return!1}function _(y){let b=y.uniforms,T=0,C=16;for(let P=0,x=b.length;P<x;P++){let E=Array.isArray(b[P])?b[P]:[b[P]];for(let I=0,w=E.length;I<w;I++){let U=E[I],H=Array.isArray(U.value)?U.value:[U.value];for(let W=0,N=H.length;W<N;W++){let k=H[W],z=S(k),J=T%C,j=J%z.boundary,le=J+j;T+=j,le!==0&&C-le<z.storage&&(T+=C-le),U.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=z.storage}}}let A=T%C;return A>0&&(T+=C-A),y.__size=T,y.__cache={},this}function S(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):we("WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let T=a.indexOf(b.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Em=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fn=null;function wm(){return fn===null&&(fn=new Ri(Em,16,16,Xn,Xt),fn.name="DFG_LUT",fn.minFilter=gt,fn.magFilter=gt,fn.wrapS=rn,fn.wrapT=rn,fn.generateMipmaps=!1,fn.needsUpdate=!0),fn}var ya=class{constructor(e={}){let{canvas:t=sc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Vt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=p,m=new Set([Or,Fr,Ur]),f=new Set([Vt,Kt,Di,Ni,Dr,Nr]),y=new Uint32Array(4),b=new Int32Array(4),T=new O,C=null,A=null,P=[],x=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,w=!1,U=null;this._outputColorSpace=Ct;let H=0,W=0,N=null,k=-1,z=null,J=new at,j=new at,le=null,ge=new Ze(0),Me=0,ke=t.width,$e=t.height,Re=1,Y=null,ce=null,ie=new at(0,0,ke,$e),Ee=new at(0,0,ke,$e),Ie=!1,Ce=new es,se=!1,ye=!1,Xe=new ft,je=new O,Le=new at,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function wt(){return N===null?Re:1}let L=n;function mt(v,D){return t.getContext(v,D)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),L===null){let D="webgl2";if(L=mt(D,v),L===null)throw mt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw Pe("WebGLRenderer: "+v.message),v}let Ge,it,he,lt,M,g,F,Z,Q,ee,oe,X,$,pe,xe,re,te,De,Oe,Ye,R,ne,q;function me(){Ge=new Nf(L),Ge.init(),R=new ym(L,Ge),it=new Ef(L,Ge,e,R),he=new xm(L,Ge),it.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),lt=new Of(L),M=new sm,g=new vm(L,Ge,he,M,it,R,lt),F=new Df(I),Z=new Vh(L),ne=new Tf(L,Z),Q=new Uf(L,Z,lt,ne),ee=new zf(L,Q,Z,ne,lt),De=new Bf(L,it,g),xe=new wf(M),oe=new im(I,F,Ge,it,ne,xe),X=new Tm(I,M),$=new am,pe=new dm(Ge),te=new bf(I,F,he,ee,_,l),re=new _m(I,ee,it),q=new Am(L,lt,it,he),Oe=new Af(L,Ge,lt),Ye=new Ff(L,Ge,lt),lt.programs=oe.programs,I.capabilities=it,I.extensions=Ge,I.properties=M,I.renderLists=$,I.shadowMap=re,I.state=he,I.info=lt}me(),S!==Vt&&(E=new kf(S,t.width,t.height,s,r));let ae=new Ko(I,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Ge.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ge.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(v){v!==void 0&&(Re=v,this.setSize(ke,$e,!1))},this.getSize=function(v){return v.set(ke,$e)},this.setSize=function(v,D,G=!0){if(ae.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=v,$e=D,t.width=Math.floor(v*Re),t.height=Math.floor(D*Re),G===!0&&(t.style.width=v+"px",t.style.height=D+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(ke*Re,$e*Re).floor()},this.setDrawingBufferSize=function(v,D,G){ke=v,$e=D,Re=G,t.width=Math.floor(v*G),t.height=Math.floor(D*G),this.setViewport(0,0,v,D)},this.setEffects=function(v){if(S===Vt){Pe("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){we("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(J)},this.getViewport=function(v){return v.copy(ie)},this.setViewport=function(v,D,G,B){v.isVector4?ie.set(v.x,v.y,v.z,v.w):ie.set(v,D,G,B),he.viewport(J.copy(ie).multiplyScalar(Re).round())},this.getScissor=function(v){return v.copy(Ee)},this.setScissor=function(v,D,G,B){v.isVector4?Ee.set(v.x,v.y,v.z,v.w):Ee.set(v,D,G,B),he.scissor(j.copy(Ee).multiplyScalar(Re).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(v){he.setScissorTest(Ie=v)},this.setOpaqueSort=function(v){Y=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,G=!0){let B=0;if(v){let V=!1;if(N!==null){let fe=N.texture.format;V=m.has(fe)}if(V){let fe=N.texture.type,ve=f.has(fe),de=te.getClearColor(),Se=te.getClearAlpha(),Te=de.r,Fe=de.g,ze=de.b;ve?(y[0]=Te,y[1]=Fe,y[2]=ze,y[3]=Se,L.clearBufferuiv(L.COLOR,0,y)):(b[0]=Te,b[1]=Fe,b[2]=ze,b[3]=Se,L.clearBufferiv(L.COLOR,0,b))}else B|=L.COLOR_BUFFER_BIT}D&&(B|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),te.dispose(),$.dispose(),pe.dispose(),M.dispose(),F.dispose(),ee.dispose(),ne.dispose(),q.dispose(),oe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qo),ae.removeEventListener("sessionend",jo),Yn.stop()};function K(v){v.preventDefault(),wo("WebGLRenderer: Context Lost."),w=!0}function be(){wo("WebGLRenderer: Context Restored."),w=!1;let v=lt.autoReset,D=re.enabled,G=re.autoUpdate,B=re.needsUpdate,V=re.type;me(),lt.autoReset=v,re.enabled=D,re.autoUpdate=G,re.needsUpdate=B,re.type=V}function Ue(v){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ht(v){let D=v.target;D.removeEventListener("dispose",ht),Ke(D)}function Ke(v){gn(v),M.remove(v)}function gn(v){let D=M.get(v).programs;D!==void 0&&(D.forEach(function(G){oe.releaseProgram(G)}),v.isShaderMaterial&&oe.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,G,B,V,fe){D===null&&(D=ot);let ve=V.isMesh&&V.matrixWorld.determinant()<0,de=Kc(v,D,G,B,V);he.setMaterial(B,ve);let Se=G.index,Te=1;if(B.wireframe===!0){if(Se=Q.getWireframeAttribute(G),Se===void 0)return;Te=2}let Fe=G.drawRange,ze=G.attributes.position,Ae=Fe.start*Te,Qe=(Fe.start+Fe.count)*Te;fe!==null&&(Ae=Math.max(Ae,fe.start*Te),Qe=Math.min(Qe,(fe.start+fe.count)*Te)),Se!==null?(Ae=Math.max(Ae,0),Qe=Math.min(Qe,Se.count)):ze!=null&&(Ae=Math.max(Ae,0),Qe=Math.min(Qe,ze.count));let ut=Qe-Ae;if(ut<0||ut===1/0)return;ne.setup(V,B,de,G,Se);let ct,et=Oe;if(Se!==null&&(ct=Z.get(Se),et=Ye,et.setIndex(ct)),V.isMesh)B.wireframe===!0?(he.setLineWidth(B.wireframeLinewidth*wt()),et.setMode(L.LINES)):et.setMode(L.TRIANGLES);else if(V.isLine){let Mt=B.linewidth;Mt===void 0&&(Mt=1),he.setLineWidth(Mt*wt()),V.isLineSegments?et.setMode(L.LINES):V.isLineLoop?et.setMode(L.LINE_LOOP):et.setMode(L.LINE_STRIP)}else V.isPoints?et.setMode(L.POINTS):V.isSprite&&et.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))et.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Mt=V._multiDrawStarts,_e=V._multiDrawCounts,Nt=V._multiDrawCount,qe=Se?Z.get(Se).bytesPerElement:1,kt=M.get(B).currentProgram.getUniforms();for(let tn=0;tn<Nt;tn++)kt.setValue(L,"_gl_DrawID",tn),et.render(Mt[tn]/qe,_e[tn])}else if(V.isInstancedMesh)et.renderInstances(Ae,ut,V.count);else if(G.isInstancedBufferGeometry){let Mt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,_e=Math.min(G.instanceCount,Mt);et.renderInstances(Ae,ut,_e)}else et.render(Ae,ut)};function en(v,D,G){v.transparent===!0&&v.side===hn&&v.forceSinglePass===!1?(v.side=Pt,v.needsUpdate=!0,Ts(v,D,G),v.side=Tn,v.needsUpdate=!0,Ts(v,D,G),v.side=hn):Ts(v,D,G)}this.compile=function(v,D,G=null){G===null&&(G=v),A=pe.get(G),A.init(D),x.push(A),G.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),v!==G&&v.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights();let B=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let fe=V.material;if(fe)if(Array.isArray(fe))for(let ve=0;ve<fe.length;ve++){let de=fe[ve];en(de,G,V),B.add(de)}else en(fe,G,V),B.add(fe)}),A=x.pop(),B},this.compileAsync=function(v,D,G=null){let B=this.compile(v,D,G);return new Promise(V=>{function fe(){if(B.forEach(function(ve){M.get(ve).currentProgram.isReady()&&B.delete(ve)}),B.size===0){V(v);return}setTimeout(fe,10)}Ge.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ea=null;function $c(v){Ea&&Ea(v)}function Qo(){Yn.stop()}function jo(){Yn.start()}let Yn=new Dc;Yn.setAnimationLoop($c),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(v){Ea=v,ae.setAnimationLoop(v),v===null?Yn.stop():Yn.start()},ae.addEventListener("sessionstart",Qo),ae.addEventListener("sessionend",jo),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;U!==null&&U.renderStart(v,D);let G=ae.enabled===!0&&ae.isPresenting===!0,B=E!==null&&(N===null||G)&&E.begin(I,N);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,D,N),A=pe.get(v,x.length),A.init(D),A.state.textureUnits=g.getTextureUnits(),x.push(A),Xe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ce.setFromProjectionMatrix(Xe,$t,D.reversedDepth),ye=this.localClippingEnabled,se=xe.init(this.clippingPlanes,ye),C=$.get(v,P.length),C.init(),P.push(C),ae.enabled===!0&&ae.isPresenting===!0){let ve=I.xr.getDepthSensingMesh();ve!==null&&wa(ve,D,-1/0,I.sortObjects)}wa(v,D,0,I.sortObjects),C.finish(),I.sortObjects===!0&&C.sort(Y,ce),nt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,nt&&te.addToRenderList(C,v),this.info.render.frame++,se===!0&&xe.beginShadows();let V=A.state.shadowsArray;if(re.render(V,v,D),se===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(B&&E.hasRenderPass())===!1){let ve=C.opaque,de=C.transmissive;if(A.setupLights(),D.isArrayCamera){let Se=D.cameras;if(de.length>0)for(let Te=0,Fe=Se.length;Te<Fe;Te++){let ze=Se[Te];tl(ve,de,v,ze)}nt&&te.render(v);for(let Te=0,Fe=Se.length;Te<Fe;Te++){let ze=Se[Te];el(C,v,ze,ze.viewport)}}else de.length>0&&tl(ve,de,v,D),nt&&te.render(v),el(C,v,D)}N!==null&&W===0&&(g.updateMultisampleRenderTarget(N),g.updateRenderTargetMipmap(N)),B&&E.end(I),v.isScene===!0&&v.onAfterRender(I,v,D),ne.resetDefaultState(),k=-1,z=null,x.pop(),x.length>0?(A=x[x.length-1],g.setTextureUnits(A.state.textureUnits),se===!0&&xe.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,P.pop(),P.length>0?C=P[P.length-1]:C=null,U!==null&&U.renderEnd()};function wa(v,D,G,B){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLightProbeGrid)A.pushLightProbeGrid(v);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Ce.intersectsSprite(v)){B&&Le.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Xe);let ve=ee.update(v),de=v.material;de.visible&&C.push(v,ve,de,G,Le.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Ce.intersectsObject(v))){let ve=ee.update(v),de=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Le.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Le.copy(ve.boundingSphere.center)),Le.applyMatrix4(v.matrixWorld).applyMatrix4(Xe)),Array.isArray(de)){let Se=ve.groups;for(let Te=0,Fe=Se.length;Te<Fe;Te++){let ze=Se[Te],Ae=de[ze.materialIndex];Ae&&Ae.visible&&C.push(v,ve,Ae,G,Le.z,ze)}}else de.visible&&C.push(v,ve,de,G,Le.z,null)}}let fe=v.children;for(let ve=0,de=fe.length;ve<de;ve++)wa(fe[ve],D,G,B)}function el(v,D,G,B){let{opaque:V,transmissive:fe,transparent:ve}=v;A.setupLightsView(G),se===!0&&xe.setGlobalState(I.clippingPlanes,G),B&&he.viewport(J.copy(B)),V.length>0&&bs(V,D,G),fe.length>0&&bs(fe,D,G),ve.length>0&&bs(ve,D,G),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function tl(v,D,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let Ae=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new Bt(1,1,{generateMipmaps:!0,type:Ae?Xt:Vt,minFilter:dn,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace})}let fe=A.state.transmissionRenderTarget[B.id],ve=B.viewport||J;fe.setSize(ve.z*I.transmissionResolutionScale,ve.w*I.transmissionResolutionScale);let de=I.getRenderTarget(),Se=I.getActiveCubeFace(),Te=I.getActiveMipmapLevel();I.setRenderTarget(fe),I.getClearColor(ge),Me=I.getClearAlpha(),Me<1&&I.setClearColor(16777215,.5),I.clear(),nt&&te.render(G);let Fe=I.toneMapping;I.toneMapping=Jt;let ze=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),se===!0&&xe.setGlobalState(I.clippingPlanes,B),bs(v,G,B),g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Qe=0,ut=D.length;Qe<ut;Qe++){let ct=D[Qe],{object:et,geometry:Mt,material:_e,group:Nt}=ct;if(_e.side===hn&&et.layers.test(B.layers)){let qe=_e.side;_e.side=Pt,_e.needsUpdate=!0,nl(et,G,B,Mt,_e,Nt),_e.side=qe,_e.needsUpdate=!0,Ae=!0}}Ae===!0&&(g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe))}I.setRenderTarget(de,Se,Te),I.setClearColor(ge,Me),ze!==void 0&&(B.viewport=ze),I.toneMapping=Fe}function bs(v,D,G){let B=D.isScene===!0?D.overrideMaterial:null;for(let V=0,fe=v.length;V<fe;V++){let ve=v[V],{object:de,geometry:Se,group:Te}=ve,Fe=ve.material;Fe.allowOverride===!0&&B!==null&&(Fe=B),de.layers.test(G.layers)&&nl(de,D,G,Se,Fe,Te)}}function nl(v,D,G,B,V,fe){v.onBeforeRender(I,D,G,B,V,fe),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(I,D,G,B,v,fe),V.transparent===!0&&V.side===hn&&V.forceSinglePass===!1?(V.side=Pt,V.needsUpdate=!0,I.renderBufferDirect(G,D,B,V,v,fe),V.side=Tn,V.needsUpdate=!0,I.renderBufferDirect(G,D,B,V,v,fe),V.side=hn):I.renderBufferDirect(G,D,B,V,v,fe),v.onAfterRender(I,D,G,B,V,fe)}function Ts(v,D,G){D.isScene!==!0&&(D=ot);let B=M.get(v),V=A.state.lights,fe=A.state.shadowsArray,ve=V.state.version,de=oe.getParameters(v,V.state,fe,D,G,A.state.lightProbeGridArray),Se=oe.getProgramCacheKey(de),Te=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let Fe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=F.get(v.envMap||B.environment,Fe),B.envMapRotation=B.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Te===void 0&&(v.addEventListener("dispose",ht),Te=new Map,B.programs=Te);let ze=Te.get(Se);if(ze!==void 0){if(B.currentProgram===ze&&B.lightsStateVersion===ve)return sl(v,de),ze}else de.uniforms=oe.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,G,de),v.onBeforeCompile(de,I),ze=oe.acquireProgram(de,Se),Te.set(Se,ze),B.uniforms=de.uniforms;let Ae=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ae.clippingPlanes=xe.uniform),sl(v,de),B.needsLights=jc(v),B.lightsStateVersion=ve,B.needsLights&&(Ae.ambientLightColor.value=V.state.ambient,Ae.lightProbe.value=V.state.probe,Ae.directionalLights.value=V.state.directional,Ae.directionalLightShadows.value=V.state.directionalShadow,Ae.spotLights.value=V.state.spot,Ae.spotLightShadows.value=V.state.spotShadow,Ae.rectAreaLights.value=V.state.rectArea,Ae.ltc_1.value=V.state.rectAreaLTC1,Ae.ltc_2.value=V.state.rectAreaLTC2,Ae.pointLights.value=V.state.point,Ae.pointLightShadows.value=V.state.pointShadow,Ae.hemisphereLights.value=V.state.hemi,Ae.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ae.spotLightMatrix.value=V.state.spotLightMatrix,Ae.spotLightMap.value=V.state.spotLightMap,Ae.pointShadowMatrix.value=V.state.pointShadowMatrix),B.lightProbeGrid=A.state.lightProbeGridArray.length>0,B.currentProgram=ze,B.uniformsList=null,ze}function il(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Fi.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function sl(v,D){let G=M.get(v);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Jc(v,D){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;T.setFromMatrixPosition(D.matrixWorld);for(let G=0,B=v.length;G<B;G++){let V=v[G];if(V.texture!==null&&V.boundingBox.containsPoint(T))return V}return null}function Kc(v,D,G,B,V){D.isScene!==!0&&(D=ot),g.resetTextureUnits();let fe=D.fog,ve=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,de=N===null?I.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:He.workingColorSpace,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Te=F.get(B.envMap||ve,Se),Fe=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ae=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,ct=Jt;B.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ct=I.toneMapping);let et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=et!==void 0?et.length:0,_e=M.get(B),Nt=A.state.lights;if(se===!0&&(ye===!0||v!==z)){let st=v===z&&B.id===k;xe.setState(B,v,st)}let qe=!1;B.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==Nt.state.version||_e.outputColorSpace!==de||V.isBatchedMesh&&_e.batching===!1||!V.isBatchedMesh&&_e.batching===!0||V.isBatchedMesh&&_e.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&_e.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&_e.instancing===!1||!V.isInstancedMesh&&_e.instancing===!0||V.isSkinnedMesh&&_e.skinning===!1||!V.isSkinnedMesh&&_e.skinning===!0||V.isInstancedMesh&&_e.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&_e.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&_e.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&_e.instancingMorph===!1&&V.morphTexture!==null||_e.envMap!==Te||B.fog===!0&&_e.fog!==fe||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==xe.numPlanes||_e.numIntersection!==xe.numIntersection)||_e.vertexAlphas!==Fe||_e.vertexTangents!==ze||_e.morphTargets!==Ae||_e.morphNormals!==Qe||_e.morphColors!==ut||_e.toneMapping!==ct||_e.morphTargetsCount!==Mt||!!_e.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(qe=!0):(qe=!0,_e.__version=B.version);let kt=_e.currentProgram;qe===!0&&(kt=Ts(B,D,V),U&&B.isNodeMaterial&&U.onUpdateProgram(B,kt,_e));let tn=!1,wn=!1,li=!1,tt=kt.getUniforms(),dt=_e.uniforms;if(he.useProgram(kt.program)&&(tn=!0,wn=!0,li=!0),B.id!==k&&(k=B.id,wn=!0),_e.needsLights){let st=Jc(A.state.lightProbeGridArray,V);_e.lightProbeGrid!==st&&(_e.lightProbeGrid=st,wn=!0)}if(tn||z!==v){he.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),tt.setValue(L,"projectionMatrix",v.projectionMatrix),tt.setValue(L,"viewMatrix",v.matrixWorldInverse);let Rn=tt.map.cameraPosition;Rn!==void 0&&Rn.setValue(L,je.setFromMatrixPosition(v.matrixWorld)),it.logarithmicDepthBuffer&&tt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&tt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),z!==v&&(z=v,wn=!0,li=!0)}if(_e.needsLights&&(Nt.state.directionalShadowMap.length>0&&tt.setValue(L,"directionalShadowMap",Nt.state.directionalShadowMap,g),Nt.state.spotShadowMap.length>0&&tt.setValue(L,"spotShadowMap",Nt.state.spotShadowMap,g),Nt.state.pointShadowMap.length>0&&tt.setValue(L,"pointShadowMap",Nt.state.pointShadowMap,g)),V.isSkinnedMesh){tt.setOptional(L,V,"bindMatrix"),tt.setOptional(L,V,"bindMatrixInverse");let st=V.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),tt.setValue(L,"boneTexture",st.boneTexture,g))}V.isBatchedMesh&&(tt.setOptional(L,V,"batchingTexture"),tt.setValue(L,"batchingTexture",V._matricesTexture,g),tt.setOptional(L,V,"batchingIdTexture"),tt.setValue(L,"batchingIdTexture",V._indirectTexture,g),tt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&tt.setValue(L,"batchingColorTexture",V._colorsTexture,g));let Cn=G.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&De.update(V,G,kt),(wn||_e.receiveShadow!==V.receiveShadow)&&(_e.receiveShadow=V.receiveShadow,tt.setValue(L,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(dt.envMapIntensity.value=D.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=wm()),wn){if(tt.setValue(L,"toneMappingExposure",I.toneMappingExposure),_e.needsLights&&Qc(dt,li),fe&&B.fog===!0&&X.refreshFogUniforms(dt,fe),X.refreshMaterialUniforms(dt,B,Re,$e,A.state.transmissionRenderTarget[v.id]),_e.needsLights&&_e.lightProbeGrid){let st=_e.lightProbeGrid;dt.probesSH.value=st.texture,dt.probesMin.value.copy(st.boundingBox.min),dt.probesMax.value.copy(st.boundingBox.max),dt.probesResolution.value.copy(st.resolution)}Fi.upload(L,il(_e),dt,g)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Fi.upload(L,il(_e),dt,g),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&tt.setValue(L,"center",V.center),tt.setValue(L,"modelViewMatrix",V.modelViewMatrix),tt.setValue(L,"normalMatrix",V.normalMatrix),tt.setValue(L,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){let st=B.uniformsGroups;for(let Rn=0,ci=st.length;Rn<ci;Rn++){let rl=st[Rn];q.update(rl,kt),q.bind(rl,kt)}}return kt}function Qc(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function jc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(v,D,G){let B=M.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),M.get(v.texture).__webglTexture=D,M.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let G=M.get(v);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0};let eh=L.createFramebuffer();this.setRenderTarget=function(v,D=0,G=0){N=v,H=D,W=G;let B=null,V=!1,fe=!1;if(v){let de=M.get(v);if(de.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(L.FRAMEBUFFER,de.__webglFramebuffer),J.copy(v.viewport),j.copy(v.scissor),le=v.scissorTest,he.viewport(J),he.scissor(j),he.setScissorTest(le),k=-1;return}else if(de.__webglFramebuffer===void 0)g.setupRenderTarget(v);else if(de.__hasExternalTextures)g.rebindTextures(v,M.get(v.texture).__webglTexture,M.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Fe=v.depthTexture;if(de.__boundDepthTexture!==Fe){if(Fe!==null&&M.has(Fe)&&(v.width!==Fe.image.width||v.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(v)}}let Se=v.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(fe=!0);let Te=M.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Te[D])?B=Te[D][G]:B=Te[D],V=!0):v.samples>0&&g.useMultisampledRTT(v)===!1?B=M.get(v).__webglMultisampledFramebuffer:Array.isArray(Te)?B=Te[G]:B=Te,J.copy(v.viewport),j.copy(v.scissor),le=v.scissorTest}else J.copy(ie).multiplyScalar(Re).floor(),j.copy(Ee).multiplyScalar(Re).floor(),le=Ie;if(G!==0&&(B=eh),he.bindFramebuffer(L.FRAMEBUFFER,B)&&he.drawBuffers(v,B),he.viewport(J),he.scissor(j),he.setScissorTest(le),V){let de=M.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,G)}else if(fe){let de=D;for(let Se=0;Se<v.textures.length;Se++){let Te=M.get(v.textures[Se]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Se,Te.__webglTexture,G,de)}}else if(v!==null&&G!==0){let de=M.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,de.__webglTexture,G)}k=-1},this.readRenderTargetPixels=function(v,D,G,B,V,fe,ve,de=0){if(!(v&&v.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=M.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){he.bindFramebuffer(L.FRAMEBUFFER,Se);try{let Te=v.textures[de],Fe=Te.format,ze=Te.type;if(v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+de),!it.textureFormatReadable(Fe)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ze)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-B&&G>=0&&G<=v.height-V&&L.readPixels(D,G,B,V,R.convert(Fe),R.convert(ze),fe)}finally{let Te=N!==null?M.get(N).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(v,D,G,B,V,fe,ve,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=M.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(D>=0&&D<=v.width-B&&G>=0&&G<=v.height-V){he.bindFramebuffer(L.FRAMEBUFFER,Se);let Te=v.textures[de],Fe=Te.format,ze=Te.type;if(v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+de),!it.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,fe.byteLength,L.STREAM_READ),L.readPixels(D,G,B,V,R.convert(Fe),R.convert(ze),0);let Qe=N!==null?M.get(N).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,Qe);let ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ac(L,ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,fe),L.deleteBuffer(Ae),L.deleteSync(ut),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,G=0){let B=Math.pow(2,-G),V=Math.floor(v.image.width*B),fe=Math.floor(v.image.height*B),ve=D!==null?D.x:0,de=D!==null?D.y:0;g.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ve,de,V,fe),he.unbindTexture()};let th=L.createFramebuffer(),nh=L.createFramebuffer();this.copyTextureToTexture=function(v,D,G=null,B=null,V=0,fe=0){let ve,de,Se,Te,Fe,ze,Ae,Qe,ut,ct=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(G!==null)ve=G.max.x-G.min.x,de=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,Fe=G.min.y,ze=G.isBox3?G.min.z:0;else{let dt=Math.pow(2,-V);ve=Math.floor(ct.width*dt),de=Math.floor(ct.height*dt),v.isDataArrayTexture?Se=ct.depth:v.isData3DTexture?Se=Math.floor(ct.depth*dt):Se=1,Te=0,Fe=0,ze=0}B!==null?(Ae=B.x,Qe=B.y,ut=B.z):(Ae=0,Qe=0,ut=0);let et=R.convert(D.format),Mt=R.convert(D.type),_e;D.isData3DTexture?(g.setTexture3D(D,0),_e=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(g.setTexture2DArray(D,0),_e=L.TEXTURE_2D_ARRAY):(g.setTexture2D(D,0),_e=L.TEXTURE_2D),he.activeTexture(L.TEXTURE0),he.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),he.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),he.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let Nt=he.getParameter(L.UNPACK_ROW_LENGTH),qe=he.getParameter(L.UNPACK_IMAGE_HEIGHT),kt=he.getParameter(L.UNPACK_SKIP_PIXELS),tn=he.getParameter(L.UNPACK_SKIP_ROWS),wn=he.getParameter(L.UNPACK_SKIP_IMAGES);he.pixelStorei(L.UNPACK_ROW_LENGTH,ct.width),he.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ct.height),he.pixelStorei(L.UNPACK_SKIP_PIXELS,Te),he.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(L.UNPACK_SKIP_IMAGES,ze);let li=v.isDataArrayTexture||v.isData3DTexture,tt=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let dt=M.get(v),Cn=M.get(D),st=M.get(dt.__renderTarget),Rn=M.get(Cn.__renderTarget);he.bindFramebuffer(L.READ_FRAMEBUFFER,st.__webglFramebuffer),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let ci=0;ci<Se;ci++)li&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,M.get(v).__webglTexture,V,ze+ci),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,M.get(D).__webglTexture,fe,ut+ci)),L.blitFramebuffer(Te,Fe,ve,de,Ae,Qe,ve,de,L.DEPTH_BUFFER_BIT,L.NEAREST);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||M.has(v)){let dt=M.get(v),Cn=M.get(D);he.bindFramebuffer(L.READ_FRAMEBUFFER,th),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,nh);for(let st=0;st<Se;st++)li?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dt.__webglTexture,V,ze+st):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,V),tt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Cn.__webglTexture,fe,ut+st):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Cn.__webglTexture,fe),V!==0?L.blitFramebuffer(Te,Fe,ve,de,Ae,Qe,ve,de,L.COLOR_BUFFER_BIT,L.NEAREST):tt?L.copyTexSubImage3D(_e,fe,Ae,Qe,ut+st,Te,Fe,ve,de):L.copyTexSubImage2D(_e,fe,Ae,Qe,Te,Fe,ve,de);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else tt?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(_e,fe,Ae,Qe,ut,ve,de,Se,et,Mt,ct.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(_e,fe,Ae,Qe,ut,ve,de,Se,et,ct.data):L.texSubImage3D(_e,fe,Ae,Qe,ut,ve,de,Se,et,Mt,ct):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,fe,Ae,Qe,ve,de,et,Mt,ct.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,fe,Ae,Qe,ct.width,ct.height,et,ct.data):L.texSubImage2D(L.TEXTURE_2D,fe,Ae,Qe,ve,de,et,Mt,ct);he.pixelStorei(L.UNPACK_ROW_LENGTH,Nt),he.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe),he.pixelStorei(L.UNPACK_SKIP_PIXELS,kt),he.pixelStorei(L.UNPACK_SKIP_ROWS,tn),he.pixelStorei(L.UNPACK_SKIP_IMAGES,wn),fe===0&&D.generateMipmaps&&L.generateMipmap(_e),he.unbindTexture()},this.initRenderTarget=function(v){M.get(v).__webglFramebuffer===void 0&&g.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?g.setTextureCube(v,0):v.isData3DTexture?g.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?g.setTexture2DArray(v,0):g.setTexture2D(v,0),he.unbindTexture()},this.resetState=function(){H=0,W=0,N=null,he.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var Mx=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});var mn=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),oi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Vc=(i,e,t)=>(t=oi((t-i)/(e-i)),t*t*(3-2*t));function kc(i,e,t={}){let n=t.box||i.parentElement,s=t.track||n,r=matchMedia("(prefers-reduced-motion: reduce)"),a={t:t.still??0,dt:0,px:0,py:0,drag:0,p:0,w:1,h:1},o={frames:0,ms:0,ok:!1,running:!1,state:a};(window.__stage??(window.__stage=[])).push(o);let l,c,u,d,h=0,p=0,_=!1,S=!0,m,f=0,y=0,b=0,T=0,C=0,A=0,P=1,x=0,E=!1,I=!1,w=!1,U=!1,H=()=>innerWidth<769,W=!!navigator.connection?.saveData||(navigator.deviceMemory??8)<=2,N=t.idle??(W?2500:7e3),k=(se,ye)=>Math.min(se,Math.sqrt(ye/Math.max(1,a.w*a.h))),z=(se=900)=>{let ye=performance.now();C=Math.max(C,ye+se),A=Math.max(A,ye+se+N),Re()},J=()=>{A=Math.max(A,performance.now()+N),Re()};function j(se){o.error=String(se&&se.message||se),Y(),i.style.opacity=0,i.style.pointerEvents="none",n.classList.add("no-webgl")}function le(){let se=n.clientWidth,ye=n.clientHeight;!se||!ye||(a.w=se,a.h=ye,ge(k(m,H()?9e5:22e5)),u.aspect=se/ye,u.updateProjectionMatrix(),d?.resize?.(se,ye),S=!0,Re())}function ge(se){l.setPixelRatio(se),l.setSize(a.w,a.h,!1),o.px=l.domElement.width*l.domElement.height}function Me(){let se=s.getBoundingClientRect(),ye=se.height-innerHeight;a.p=ye>40?oi(-se.top/ye):oi((innerHeight-se.top)/(innerHeight+se.height))}function ke(){let se=performance.now();d.update(a),l.render(c,u),o.ms=o.ms*.9+(performance.now()-se)*.1,o.frames++,o.calls=l.info.render.calls,o.tris=l.info.render.triangles,U||(U=!0,i.style.opacity=1,n.classList.add("scene-on"),z(600))}function $e(se){if(h=0,!_||w)return;let ye=x?se-x:16;if(x=se,!(se<C||S||r.matches)&&p&&se-p<30)return Re();E&&(E=!1,ge(k(m,H()?9e5:22e5)));let je=p?se-p:16;p=se;let Le=Math.min(je/1e3,.05);P=se<A?Math.min(1,P+Le*3):Math.max(0,P-Le/1.2),a.dt=r.matches?Le:Le*Math.max(P,.001);let ot=r.matches?1e3:5;a.px=mn(a.px,f,ot,Le),a.py=mn(a.py,y,ot,Le),a.drag=mn(a.drag,b,ot,Le),Me(),r.matches||(a.t+=a.dt,ye>26&&ye<200?++T>45&&m>.75&&(m=Math.max(.75,m-.25),T=0,le()):T=Math.max(0,T-1));let nt=!r.matches&&P<=0;try{nt&&(E=!0,ge(W?k(m,9e5):k(Math.min(devicePixelRatio||1,2),H()?16e5:52e5))),ke()}catch(wt){return j(wt)}S=!1,nt?Y():r.matches||Re()}function Re(){!h&&_&&!w&&I&&(h=requestAnimationFrame($e)),o.running=!!h}function Y(){cancelAnimationFrame(h),h=0,p=0,x=0,o.running=!1}let ce=()=>{S=!0,z(2500)};async function ie(){if(!(d||o.error))try{l=new ya({canvas:i,antialias:t.antialias??!0,alpha:t.alpha??!0,powerPreference:"low-power"}),l.outputColorSpace=Ct,t.tone!==!1&&(l.toneMapping=cs,l.toneMappingExposure=t.exposure??1),m=Math.min(devicePixelRatio||1,t.maxDpr??1.5),c=new $i,u=new Tt(t.fov??35,1,.1,200),d=await e({renderer:l,scene:c,camera:u,canvas:i,state:a,invalidate:ce,reduced:r.matches,small:H()}),o.ok=!0,o.renderer=l,o.snap=()=>(d.update(a),l.render(c,u),i.toDataURL("image/webp",.9)),o.set=(ye,Xe)=>{a[ye]=Xe,ye==="px"&&(f=Xe),ye==="py"&&(y=Xe),ye==="drag"&&(b=Xe)},le(),Me(),d.update(a),l.compileAsync&&await Promise.race([l.compileAsync(c,u),new Promise(ye=>setTimeout(ye,4e3))]),I=!0,z(600)}catch(se){j(se)}}addEventListener("pointermove",se=>{if(se.pointerType==="touch"&&!Ee||(f=se.clientX/innerWidth*2-1,y=se.clientY/innerHeight*2-1,r.matches||!_||!d))return;let ye=n.getBoundingClientRect();se.clientY>ye.top&&se.clientY<ye.bottom&&J()},{passive:!0});let Ee=0,Ie=0,Ce=0;if(t.drag){i.style.touchAction="pan-y",i.style.cursor="grab",i.addEventListener("pointerdown",se=>{Ee=1,Ie=se.clientX,Ce=b,i.setPointerCapture(se.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",se=>{Ee&&(b=Ce+(se.clientX-Ie)*.008,ce())});for(let se of["pointerup","pointercancel"])i.addEventListener(se,()=>{Ee=0,i.style.cursor="grab"})}i.addEventListener("webglcontextlost",se=>{se.preventDefault(),w=!0,Y(),i.style.opacity=0,n.classList.remove("scene-on")}),i.addEventListener("webglcontextrestored",()=>{w=!1,U=!1,S=!0,z()}),r.addEventListener("change",()=>{p=0,ce()}),addEventListener("scroll",()=>{!_||!d||(r.matches?t.scrollWhenReduced&&ce():z())},{passive:!0});for(let se of["input","change","click","pointerdown","keydown"])addEventListener(se,()=>{_&&d&&!r.matches&&z(2500)},{passive:!0,capture:!0});return new ResizeObserver(()=>d&&le()).observe(n),new IntersectionObserver(se=>{_=se[se.length-1].isIntersecting&&!document.hidden,_?(ie(),d&&(r.matches?Re():z(300))):Y()},{rootMargin:"80px"}).observe(n),document.addEventListener("visibilitychange",()=>{let se=n.getBoundingClientRect();_=!document.hidden&&se.bottom>-80&&se.top<innerHeight+80,_?d&&!r.matches?z(300):Re():Y()}),{state:a,invalidate:ce,get stats(){return o},setDrag:se=>{b=se,ce()}}}var Gc="data:image/webp;base64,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";var En={wine:"red",swirl:0},ba={red:[1.72,8,6],white:[.03,.075,.42],rose:[.02,.42,.58]},Ta=10,Pm=1.9,Im=2.3,Ss=1.1,qc=1.3,Aa=-3.4,Yc=2.7,Lm=[[0,.03],[.16,.036],[.34,.075],[.56,.17],[.77,.35],[.9,.59],[.955,.87],[.94,1.17],[.885,1.54],[.81,1.93],[.735,2.3]],Dm=[[.763,2.3],[.84,1.92],[.916,1.53],[.972,1.17],[.988,.86],[.935,.57],[.805,.32],[.6,.125],[.39,.01],[.235,-.075],[.145,-.19],[.093,-.36],[.069,-.62],[.06,-1],[.058,-2.2],[.075,-2.75],[.16,-2.98],[.8,-3.08]];function Hc(i,e){let t=new is(i.map(s=>new We(...s))),n=t.getPoints(e);return n.map((s,r)=>{let a=n[Math.max(r-1,0)],o=n[Math.min(r+1,e)],l=o.y-a.y,c=a.x-o.x,u=Math.hypot(l,c)||1;return[Math.max(s.x,0),s.y,l/u,c/u]})}function Wc(i,e,t,n){let s=i.length,r=new Float32Array(t*n*3),a=[...i,...e],o=a.length;for(let l=0;l<n;l++)for(let c=0;c<t;c++){let u=(c+.5)/t*qc,d=Aa+(l+.5)/n*(Yc-Aa),h=1e9,p=0,_=1;for(let y=1;y<s;y++){let b=i[y-1],T=i[y],C=T[0]-b[0],A=T[1]-b[1],P=Math.min(1,Math.max(0,((u-b[0])*C+(d-b[1])*A)/(C*C+A*A||1))),x=u-b[0]-C*P,E=d-b[1]-A*P,I=x*x+E*E;I<h&&(h=I,p=b[2]+(T[2]-b[2])*P,_=b[3]+(T[3]-b[3])*P)}let S=!1;for(let y=0,b=o-1;y<o;b=y++){let T=a[y],C=a[b];T[1]>d!=C[1]>d&&u<(C[0]-T[0])*(d-T[1])/(C[1]-T[1])+T[0]&&(S=!S)}let m=Math.hypot(p,_)||1,f=(l*t+c)*3;r[f]=(S?-1:1)*Math.sqrt(h),r[f+1]=p/m,r[f+2]=_/m}return r}function Nm(){let t=Ji.toHalfFloat,n=a=>{let o=new Uint16Array(203008);for(let c=0;c<104*488;c++)o[c*4]=t(a[c*3]),o[c*4+1]=t(a[c*3+1]),o[c*4+2]=t(a[c*3+2]),o[c*4+3]=t(1);let l=new Ri(o,104,488,Dt,Xt);return l.minFilter=l.magFilter=gt,l.needsUpdate=!0,l},s=Hc([...Lm,[.66,2.67],[.585,3.04]],170),r=Hc([...Dm].reverse().concat([[.688,2.67],[.613,3.04]]),260);return[n(Wc(r,[[0,3.04],[0,-3.08]],104,488)),n(Wc(s,[[0,3.04]],104,488))]}var Zc=`precision highp float;
uniform sampler2D A;uniform vec2 R,K,C0,P;uniform vec3 V;uniform float t,ar;uniform vec2 sunP;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 photo(vec2 s,float lod){ // s: 0..1 on screen, y up; the picture carries on past its edges, mirrored
 vec2 u=C0+(s-.5)*K;float near=smoothstep(.5,.1,u.y);u.x-=P.x*.005*(near*1.4-.3);
 u+=vec2(no(u*34.+vec2(t*.8,0.))-.5,no(u*30.+vec2(7.,t*.7))-.5)*.0022*near*(.3+no(vec2(u.x*5.-t*.35,u.y*4.)));
 float up=max(u.y-.985,0.),dn=max(.015-u.y,0.);u.x=1.-abs(1.-mod(u.x,2.));u=clamp(u,.004,.996);u.y=clamp(u.y+dn*.55,.015,.985);
 vec3 c=pow(texture2D(A,u,lod).rgb,vec3(2.2));return c*mix(vec3(1.),vec3(.45,.62,.9),1.-exp(-up*1.3))/(1.+dn*1.6);}
vec3 veil(vec2 s){vec2 d=(s-sunP)*vec2(R.x/R.y,1.);float g=exp(-dot(d,d)*2.6);return vec3(1.,.74,.42)*g*(.075+.02*sin(t*.35));}
vec4 fin(vec3 c,vec2 s,float a){c+=veil(s);c=mix(c,1.-exp(-(c-.8)/.2)*.2,step(.8,c));return vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(h1(gl_FragCoord.xy+fract(t*7.)*91.)-.5)*.013,a);}
`,Um="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Fm=Zc+`uniform sampler2D S,S2;uniform vec3 sig;uniform vec4 pl;uniform float rip,str,sty,aa;
vec2 uvp(vec3 p){return vec2(length(p.xz)/${qc.toFixed(2)},(p.y-(${Aa}))/${(Yc-Aa).toFixed(2)});}
vec2 sd(vec3 p){vec2 u=uvp(p);return vec2(texture2D(S,u).r,texture2D(S2,u).r);}
float gl(vec3 p){vec2 q=sd(p);float w=max(q.x,-q.y),c=p.y-TOPY,h=max(.012-abs(w-c),0.)/.012;return max(w,c)+h*h*.003;}
vec3 nrm(vec3 p){float r=max(length(p.xz),1e-4);vec2 u=uvp(p);vec3 a=texture2D(S,u).rgb,b=texture2D(S2,u).rgb;vec2 n=normalize(a.x>-b.x?a.yz:-b.yz);float w=max(a.x,-b.x),c=p.y-TOPY,k=clamp(.5+(c-w)/.024,0.,1.);n=normalize(mix(n,vec2(0.,1.),k));
 float s=clamp(.5+(a.x+b.x)/.02,0.,1.);if(k>.01){vec2 e=normalize(mix(-b.yz,a.yz,s));n=normalize(mix(e,vec2(0.,1.),k));}return vec3(p.x/r*n.x,n.y,p.z/r*n.x);}
vec3 env(vec3 d,float lod){float th=atan(d.x,-d.z),el=asin(clamp(d.y,-1.,1.));
 vec2 s=vec2(V.x+th*${Ta.toFixed(1)}/V.z*R.y/R.x,1.-V.y+el*${Ta.toFixed(1)}/V.z);vec3 c=photo(s,lod);
 vec3 fr=mix(vec3(.03,.042,.016),mix(vec3(.62,.66,.68),vec3(.13,.27,.56),smoothstep(.02,.8,el)),smoothstep(-.06,.07,el));c=mix(c,fr,smoothstep(1.35,1.9,abs(th)));
 vec2 q=(s-sunP)*vec2(R.x/R.y,1.);c+=vec3(1.,.78,.48)*(26.*smoothstep(.055,.03,length(q))+1.6*exp(-dot(q,q)*70.));return c;}
float fres(float c,float a,float b){float s=a/b*sqrt(max(0.,1.-c*c));if(s>=1.)return 1.;float k=sqrt(1.-s*s),x=(a*c-b*k)/(a*c+b*k),y=(a*k-b*c)/(a*k+b*c);return .5*(x*x+y*y);}
vec4 trace(vec2 s){
 vec3 o=vec3(0.,${Pm},${Ta.toFixed(1)}),d=normalize(vec3((s.x-V.x)*V.z*R.x/R.y,(s.y-1.+V.y)*V.z,-${Ta.toFixed(1)}));
 float a=dot(d.xz,d.xz),b=dot(o.xz,d.xz),c=dot(o.xz,o.xz)-1.04*1.04,q=b*b-a*c;if(q<0.)return vec4(0.);
 o+=d*((-b-sqrt(q))/a);vec3 T_=vec3(1.),L_=vec3(0.);float hit=0.,wet=0.,sl=.6,ior[3];ior[0]=1.;ior[1]=1.5;ior[2]=1.34;int m=0;
 for(int ev=0;ev<11;ev++){
  float tt=0.;bool ok=false;for(int i=0;i<90;i++){vec3 p=o+d*tt;float g=abs(gl(p));if(g<.0007){ok=true;break;}tt+=max(g*.97,.0009);if(dot(p.xz,p.xz)>1.12&&dot(p.xz,d.xz)>0.||p.y>2.62&&d.y>=0.||p.y<-3.3)break;}
  if(!ok)tt=50.;bool surf=false,st=false;
  if(m!=1){float f0=o.y-pl.x-pl.y*o.x-pl.z*o.z,fd=d.y-pl.y*d.x-pl.z*d.z,tp=-f0/(abs(fd)<1e-6?1e-6:fd);vec3 pp=o+d*tp;if(tp>.0005&&tp<tt+.004&&pp.y<2.2&&sd(pp).y<.002){tt=tp;surf=true;ok=true;}}
  if(m==0&&str>.01){vec2 so=vec2(.05,.1)+vec2(sin(t*5.+o.y*3.),0.)*.008;float rr=.036*str*(1.+.1*sin((o.y+d.y*tt)*9.+t*17.)),sa=dot(d.xz,d.xz),sb=dot(o.xz-so,d.xz),sc=dot(o.xz-so,o.xz-so)-rr*rr,sq=sb*sb-sa*sc;if(sq>0.){float ts=(-sb-sqrt(sq))/sa,yy=o.y+d.y*ts;if(ts>0.&&ts<tt&&yy>sty&&yy>pl.x-.02){tt=ts;st=true;ok=true;}}}
  if(!ok)break;hit=1.;vec3 p=o+d*tt;if(m==2){T_*=exp(-sig*tt);wet=1.;}if(p.y<-.12)sl=.5;
  if(st){vec2 so=vec2(.05,.1);vec3 n=normalize(vec3(p.x-so.x,0.,p.z-so.y));float cs=max(dot(-d,n),0.),F=fres(cs,1.,1.34);L_+=T_*(F*env(reflect(d,n),1.)+(1.-F)*exp(-sig*.34*cs)*env(refract(refract(d,n,1./1.34),-normalize(vec3(-n.x,0.,n.z)),1.34)+vec3(0.,0.,-.001),2.));return vec4(L_,1.);}
  vec3 n;float n1=ior[m],n2;int m2;
  if(surf){n=normalize(vec3(-pl.y,1.,-pl.z));float ed=-sd(p).y,r=max(length(p.xz),.001);n=normalize(n-vec3(p.x/r,0.,p.z/r)*1.5*exp(-max(ed,0.)/.016));
   if(rip>.004)n=normalize(n+vec3(no(p.xz*7.+t*3.)-.5,0.,no(p.zx*8.-t*2.6)-.5)*rip*.5+vec3(p.x,0.,p.z)/r*sin(r*20.-t*13.)*rip*.09);
   if(dot(n,d)>0.)n=-n;m2=m==0?2:0;}
  else{n=nrm(p);if(dot(n,d)>0.)n=-n;if(m==1){float ln=pl.x+pl.y*p.x+pl.z*p.z-p.y;if(p.z>0.&&d.z<0.&&sd(p).y<.012)L_+=T_*(exp(-sig*.2)*vec3(.27,.23,.19)*(1.-smoothstep(.003,.012,abs(ln-.008))));}if(m==1)m2=(sd(p).y<.012&&p.y<TOPY&&p.y<pl.x+pl.y*p.x+pl.z*p.z)?2:0;else m2=1;}
  n2=ior[m2];float cs=clamp(dot(-d,n),0.,1.),F=fres(cs,n1,n2);vec3 rd=reflect(d,n),fd=refract(d,n,n1/n2);
  if(F>.995||dot(fd,fd)<.5){d=rd;o=p+n*.0022;T_*=.985;}
  else{if(m==0){vec3 e=env(rd,1.5);if(!surf){float rk=smoothstep(TOPY-.03,TOPY-.006,p.y);
     // the low sun on the left: a glint on the rim, a fine line down the stem, a soft sheen on the shoulder
     float gz=pow(max(dot(n,normalize(vec3(-.8,.5,.33))),0.),30.);L_+=T_*vec3(1.,.86,.62)*gz*rk*2.6;L_+=T_*rk*vec3(.3,.33,.35);T_*=1.-.45*rk;
     if(d.z<0.&&p.z>0.){float sh=1.-smoothstep(.02,.15,abs(n.x+.58));L_+=T_*vec3(1.,.9,.72)*(sh*(1.-smoothstep(-.6,-.15,p.y))*.62+smoothstep(.16,.0,abs(n.x+.66))*smoothstep(.3,.75,p.y)*smoothstep(1.95,1.2,p.y)*.045);}}L_+=T_*F*(surf?e*mix(vec3(.2,.13,.14),vec3(.44,.36,.38),smoothstep(-.9,.75,p.z-p.x*.35)):min(e,vec3(14.)));}else if(m==1&&m2==0){L_+=T_*F*.35*env(rd,3.);}
   T_*=1.-F;d=fd;o=p-n*.0022;m=m2;}
  if(max(T_.r,max(T_.g,T_.b))<.004)break;
 }
 if(hit<.5)return vec4(0.);vec3 e=min(env(d,sl),vec3(6.));if(wet>.5){float l=dot(e,vec3(.3,.55,.15));e=mix(e,l*vec3(1.12,1.02,.8)*1.12,.72);} // light that has crossed the wine is warmed, as a camera set for dawn sees it
 else if(sl>2.){float l=dot(e,vec3(.33));e=mix(e,l*vec3(1.04,1.02,.97),.42);e=e*(.3+1.25*smoothstep(.0,.4,l));}return vec4(L_+T_*e,1.);}
void main(){vec2 s=gl_FragCoord.xy/R;vec3 c=vec3(0.);float a=0.;for(int i=0;i<AA;i++){if(float(i)>=aa)break;vec2 j=aa<1.5?vec2(0.):vec2(fract(float(i)*.5+.125+.25*floor(float(i)*.5))-.5,(float(i)+.5)/float(AA)-.5);vec2 q=s+j*1.3/R;vec4 k=trace(q);vec3 e=k.rgb;e=e/(1.+max(max(max(e.r,e.g),e.b)-1.,0.)*.55);c+=e*k.a;a+=k.a;}
 if(a<.01)discard;a/=min(aa,float(AA));c/=min(aa,float(AA))*a;gl_FragColor=fin(c,s,a);}`.replaceAll("TOPY",Im.toFixed(2));async function Om({renderer:i,scene:e,camera:t,canvas:n,small:s}){let r=await new Promise((I,w)=>new rs().load(Gc,U=>{U.colorSpace=jt,U.generateMipmaps=!0,U.minFilter=dn,I(U)},void 0,w)),a=Nm(),o=()=>({value:new We}),l={A:{value:r},S:{value:a[0]},S2:{value:a[1]},R:o(),K:o(),C0:o(),P:o(),V:{value:new O(.7,.4,5.6)},t:{value:0},ar:{value:1600/1168},sunP:o(),sig:{value:new O},pl:{value:new at(.1,0,0,0)},rip:{value:0},str:{value:0},sty:{value:0},aa:{value:4}},c=0,u=0,d=()=>new ii(2,2),h=(I,w,U)=>{let H=new Lt(U||d(),I);return H.frustumCulled=!1,H.renderOrder=w,e.add(H),H};h(new At({uniforms:l,vertexShader:Um,fragmentShader:Zc+"varying vec2 v;void main(){vec2 s=gl_FragCoord.xy/R;gl_FragColor=fin(photo(s,0.),s,1.);}",depthTest:!1,depthWrite:!1}),0);let p=h(new At({uniforms:l,defines:{AA:i.getPixelRatio()>1.4?2:4},vertexShader:"uniform vec3 V;uniform vec2 R;varying vec2 v;void main(){v=uv;float w=1.1/V.z*R.y/R.x;gl_Position=vec4((V.x+position.x*w)*2.-1.,position.y,0.,1.);}",fragmentShader:Fm,transparent:!0,depthTest:!1,depthWrite:!1}),1),_=matchMedia("(prefers-reduced-motion: reduce)"),S=-1,m="",f=Ss,y="full",b=0,T=0,C=0,A=0,P=0,x=0,E=[...ba.red];return{resize(I,w){let U=I/w<1.15,H=U?1.12:1.02,W=l.K.value,N=I/w;N>l.ar.value?W.set(1,l.ar.value/N):W.set(N/l.ar.value,1),W.multiplyScalar(1/H);let k=U?.29:.5,z=1-(U?.56:.545);l.C0.value.set(oi(k,W.x*.5+.004,.996-W.x*.5),oi(z,W.y*.5+.004,.996-W.y*.5));let J=l.C0.value,j=(ge,Me,ke)=>ke.set((ge-J.x)/W.x+.5,(Me-J.y)/W.y+.5);j(.09,.745,l.sunP.value);let le=j(0,1-.433,new We).y;l.V.value.set(U?.6:.71,1-le,U?4.3:5.5)},update(I){l.R.value.set(n.width,n.height);let w=Math.min(I.dt||0,.05),U=_.matches;if(l.t.value=I.t,I.dt>0&&++u>20&&(c=c*.95+(I.dt>.055?.05:0),c>.6&&I.dt<.5&&l.aa.value>1&&u>90&&(l.aa.value=i.getPixelRatio()<=1.4?2:1,c=0,u=0)),l.P.value.set(I.px,I.py),I.t-S>2&&S>0&&(y="full",f=Ss,x=T=0,b=9,l.rip.value=0),S=I.t,m||(m=En.wine,E=[...ba[m]]),U)m!==En.wine&&(m=En.wine,E=[...ba[m]]),f=Ss,A=P=0,x=0,l.rip.value=0;else{if(m!==En.wine&&y!=="out"&&(y="out"),y==="out")f=mn(f,-.06,9,w),f<.05&&(m=En.wine,E=[...ba[m]],y="pour",b=0);else if(y==="pour"){b+=w;let W=oi((b-.28)/1.9);f=.04+(Ss-.04)*(1-Math.pow(1-W,1.55)),W>=1&&(y="full",T=Math.max(T,.3))}else f=Ss;x=mn(x,y==="pour"&&b<1.95?1:0,16,w),l.rip.value=mn(l.rip.value,y==="pour"&&b>.25?.35:0,2.6,w),l.rip.value<.006&&(l.rip.value=0),En.swirl&&(En.swirl=0,T=1),T=mn(T,0,.75,w),C+=w*(3.2+3.4*T);let H=.22*T*Vc(.2,.9,f);A=mn(A,Math.cos(C)*H+.003*Math.sin(I.t*.9),12,w),P=mn(P,Math.sin(C)*H*.8+.003*Math.cos(I.t*.7),12,w)}l.str.value=x,l.sty.value=y==="pour"&&b<.28?Math.max(f,3-(3-f)*b/.28):f-.05,l.sig.value.set(...E),l.pl.value.set(f,A,P,0)}}}var Xc=kc(document.querySelector("canvas[data-scene]"),Om,{tone:!1,fov:22,still:6});window.__glass={pour(i){En.wine=i,Xc.invalidate()},swirl(){En.swirl=1,Xc.invalidate()}};})();
