var GL=(()=>{var Qr=Object.defineProperty;var Zh=Object.getOwnPropertyDescriptor;var Jh=Object.getOwnPropertyNames;var Qh=Object.prototype.hasOwnProperty;var $h=(i,e)=>{for(var t in e)Qr(i,t,{get:e[t],enumerable:!0})},eu=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Jh(e))!Qh.call(i,s)&&s!==t&&Qr(i,s,{get:()=>e[s],enumerable:!(n=Zh(e,s))||n.enumerable});return i};var tu=i=>eu(Qr({},"__esModule",{value:!0}),i);var Xc=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,s=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[t.charCodeAt(r++)],c=i[t.charCodeAt(r++)],l=i[t.charCodeAt(r++)],h=i[t.charCodeAt(r++)];s[a++]=o<<2|c>>4,s[a++]=c<<4|l>>2,s[a++]=l<<6|h}return s}})();var B9={};$h(B9,{make:()=>F9});var nu=0,jc=1,iu=2;var uh=1,Go=2,An=3,dn=0,Ft=1,vt=2,Xn=0,Bi=1,mr=2,Yc=3,Kc=4,su=5,li=100,ru=101,au=102,ou=103,cu=104,lu=200,hu=201,uu=202,du=203,Ia=204,La=205,fu=206,pu=207,mu=208,gu=209,_u=210,bu=211,xu=212,vu=213,yu=214,Da=0,Ua=1,Na=2,Vi=3,Fa=4,Oa=5,Ba=6,za=7,dh=0,Mu=1,Su=2,jn=0,Au=1,wu=2,Tu=3,Eu=4,Ru=5,Wo=6,Cu=7,Zc="attached",Pu="detached",fh=300,Gi=301,Wi=302,vs=303,ka=304,Gr=306,di=1e3,sn=1001,ys=1002,Tt=1003,qo=1004;var Fi=1005;var ht=1006,gs=1007;var rn=1008;var Cn=1009,ph=1010,mh=1011,Ms=1012,Xo=1013,fi=1014,Pt=1015,Kt=1016,jo=1017,Yo=1018,qi=1020,gh=35902,_h=1021,bh=1022,Nt=1023,xh=1024,vh=1025,zi=1026,Xi=1027,Ko=1028,Zo=1029,yh=1030,Jo=1031;var Qo=1033,hr=33776,ur=33777,dr=33778,fr=33779,Ha=35840,Va=35841,Ga=35842,Wa=35843,qa=36196,Xa=37492,ja=37496,Ya=37808,Ka=37809,Za=37810,Ja=37811,Qa=37812,$a=37813,eo=37814,to=37815,no=37816,io=37817,so=37818,ro=37819,ao=37820,oo=37821,pr=36492,co=36494,lo=36495,Mh=36283,ho=36284,uo=36285,fo=36286;var ji=2300,Yi=2301,$r=2302,Jc=2400,Qc=2401,$c=2402,Iu=2500;var Sh=0,Wr=1,Ls=2,Lu=3200,Du=3201;var Ah=0,Uu=1,Wn="",ct="srgb",ft="srgb-linear",qr="linear",tt="srgb";var yi=7680;var el=519,Nu=512,Fu=513,Ou=514,wh=515,Bu=516,zu=517,ku=518,Hu=519,po=35044;var tl="300 es",En=2e3,gr=2001,Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nl=1234567,_s=Math.PI/180,Ki=180/Math.PI;function an(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function $o(i,e){return(i%e+e)%e}function Vu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gu(i,e,t){return i!==e?(t-i)/(e-i):0}function bs(i,e,t){return(1-t)*i+t*e}function Wu(i,e,t,n){return bs(i,e,1-Math.exp(-t*n))}function qu(i,e=1){return e-Math.abs($o(i,e*2)-e)}function Xu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ku(i,e){return i+Math.random()*(e-i)}function Zu(i){return i*(.5-Math.random())}function Ju(i){i!==void 0&&(nl=i);let e=nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qu(i){return i*_s}function $u(i){return i*Ki}function ed(i){return(i&i-1)===0&&i!==0}function td(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function id(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Th={DEG2RAD:_s,RAD2DEG:Ki,generateUUID:an,clamp:Mt,euclideanModulo:$o,mapLinear:Vu,inverseLerp:Gu,lerp:bs,damp:Wu,pingpong:qu,smoothstep:Xu,smootherstep:ju,randInt:Yu,randFloat:Ku,randFloatSpread:Zu,seededRandom:Ju,degToRad:Qu,radToDeg:$u,isPowerOfTwo:ed,ceilPowerOfTwo:td,floorPowerOfTwo:nd,setQuaternionFromProperEuler:id,normalize:et,denormalize:nn},Xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],S=s[1],A=s[4],x=s[7],U=s[2],E=s[5],R=s[8];return r[0]=a*_+o*S+c*U,r[3]=a*m+o*A+c*E,r[6]=a*f+o*x+c*R,r[1]=l*_+h*S+u*U,r[4]=l*m+h*A+u*E,r[7]=l*f+h*x+u*R,r[2]=d*_+p*S+g*U,r[5]=d*m+p*A+g*E,r[8]=d*f+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ea.makeScale(e,t)),this}rotate(e){return this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ea=new ze;function Eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Ss("canvas");return i.style.display="block",i}var il={};function ps(i){i in il||(il[i]=!0,console.warn(i))}function rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ad(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function od(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var We={enabled:!0,workingColorSpace:ft,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sl=[.64,.33,.3,.6,.15,.06],rl=[.2126,.7152,.0722],al=[.3127,.329],ol=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[ft]:{primaries:sl,whitePoint:al,transfer:qr,toXYZ:ol,fromXYZ:cl,luminanceCoefficients:rl,workingColorSpaceConfig:{unpackColorSpace:ct},outputColorSpaceConfig:{drawingBufferColorSpace:ct}},[ct]:{primaries:sl,whitePoint:al,transfer:tt,toXYZ:ol,fromXYZ:cl,luminanceCoefficients:rl,outputColorSpaceConfig:{drawingBufferColorSpace:ct}}});var Mi,mo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mi===void 0&&(Mi=Ss("canvas")),Mi.width=e.width,Mi.height=e.height;let n=Mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cd=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ta(s[a].image)):r.push(ta(s[a]))}else r=ta(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,yt=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=sn,s=sn,r=ht,a=rn,o=Nt,c=Cn,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=an(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null;yt.DEFAULT_MAPPING=fh;yt.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,x=(p+1)/2,U=(f+1)/2,E=(h+d)/4,R=(u+_)/4,P=(g+m)/4;return A>x&&A>U?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=R/n):x>U?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=P/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=R/r,s=P/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends Yn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new yt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _r(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*_,S=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){let U=Math.sqrt(A),E=Math.atan2(U,f*S);m=Math.sin(m*E)/U,o=Math.sin(o*E)/U}let x=o*S;if(c=c*m+d*x,l=l*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-o){let U=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=U,l*=U,h*=U,u*=U}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-o*p,e[t+2]=l*g+h*p+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ll.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return na.copy(this).projectOnVector(e),this.sub(na)}reflect(e){return this.sub(na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},na=new I,ll=new Lt,Ot=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(r,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Bs.subVectors(this.max,as),Si.subVectors(e.a,as),Ai.subVectors(e.b,as),wi.subVectors(e.c,as),Bn.subVectors(Ai,Si),zn.subVectors(wi,Ai),ni.subVectors(Si,wi);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ni.z,ni.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ni.z,0,-ni.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ni.y,ni.x,0];return!ia(t,Si,Ai,wi,Bs)||(t=[1,0,0,0,1,0,0,0,1],!ia(t,Si,Ai,wi,Bs))?!1:(zs.crossVectors(Bn,zn),t=[zs.x,zs.y,zs.z],ia(t,Si,Ai,wi,Bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bn=[new I,new I,new I,new I,new I,new I,new I,new I],$t=new I,Os=new Ot,Si=new I,Ai=new I,wi=new I,Bn=new I,zn=new I,ni=new I,as=new I,Bs=new I,zs=new I,ii=new I;function ia(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ii.fromArray(i,r);let o=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=e.dot(ii),l=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var hd=new Ot,os=new I,sa=new I,Wt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(sa)),this.expandByPoint(os.copy(e.center).sub(sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xn=new I,ra=new I,ks=new I,kn=new I,aa=new I,Hs=new I,oa=new I,Zi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ra.copy(e).add(t).multiplyScalar(.5),ks.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(ra);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ks),o=kn.dot(this.direction),c=-kn.dot(ks),l=kn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ra).addScaledVector(ks,d),p}intersectSphere(e,t){xn.subVectors(e.center,this.origin);let n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,s,r){aa.subVectors(t,e),Hs.subVectors(n,e),oa.crossVectors(aa,Hs);let a=this.direction.dot(oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,e);let c=o*this.direction.dot(Hs.crossVectors(kn,Hs));if(c<0)return null;let l=o*this.direction.dot(aa.cross(kn));if(l<0||c+l>a)return null;let h=-o*kn.dot(oa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,_,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),a=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,dd)}lookAt(e,t,n){let s=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Hn.crossVectors(n,Ht),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Hn.crossVectors(n,Ht)),Hn.normalize(),Vs.crossVectors(Ht,Hn),s[0]=Hn.x,s[4]=Vs.x,s[8]=Ht.x,s[1]=Hn.y,s[5]=Vs.y,s[9]=Ht.y,s[2]=Hn.z,s[6]=Vs.z,s[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],S=n[3],A=n[7],x=n[11],U=n[15],E=s[0],R=s[4],P=s[8],M=s[12],v=s[1],C=s[5],W=s[9],B=s[13],z=s[2],K=s[6],H=s[10],ee=s[14],X=s[3],oe=s[7],ce=s[11],L=s[15];return r[0]=a*E+o*v+c*z+l*X,r[4]=a*R+o*C+c*K+l*oe,r[8]=a*P+o*W+c*H+l*ce,r[12]=a*M+o*B+c*ee+l*L,r[1]=h*E+u*v+d*z+p*X,r[5]=h*R+u*C+d*K+p*oe,r[9]=h*P+u*W+d*H+p*ce,r[13]=h*M+u*B+d*ee+p*L,r[2]=g*E+_*v+m*z+f*X,r[6]=g*R+_*C+m*K+f*oe,r[10]=g*P+_*W+m*H+f*ce,r[14]=g*M+_*B+m*ee+f*L,r[3]=S*E+A*v+x*z+U*X,r[7]=S*R+A*C+x*K+U*oe,r[11]=S*P+A*W+x*H+U*ce,r[15]=S*M+A*B+x*ee+U*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+_*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],S=u*m*l-_*d*l+_*c*p-o*m*p-u*c*f+o*d*f,A=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,x=h*_*l-g*u*l+g*o*p-a*_*p-h*o*f+a*u*f,U=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,E=t*S+n*A+s*x+r*U;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=S*R,e[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*R,e[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*f+n*c*f)*R,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*R,e[4]=A*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*f-t*c*f)*R,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*R,e[8]=x*R,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*f-t*u*f)*R,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*f+t*o*f)*R,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*R,e[12]=U*R,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*_*s-g*n*c+t*_*c+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,S=c*l,A=c*h,x=c*u,U=n.x,E=n.y,R=n.z;return s[0]=(1-(_+f))*U,s[1]=(p+x)*U,s[2]=(g-A)*U,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(d+f))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+A)*R,s[9]=(m-S)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ti.set(s[0],s[1],s[2]).length(),a=Ti.set(s[4],s[5],s[6]).length(),o=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],en.copy(this);let l=1/r,h=1/a,u=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,t.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=En){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===En)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===gr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=En){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,p=(n+s)*h,g,_;if(o===En)g=(a+r)*u,_=-2*u;else if(o===gr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ti=new I,en=new Fe,ud=new I(0,0,0),dd=new I(1,1,1),Hn=new I,Vs=new I,Ht=new I,hl=new Fe,ul=new Lt,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,dl=new I,Ei=new Lt,vn=new Fe,Gs=new I,cs=new I,pd=new I,md=new Lt,fl=new I(1,0,0),pl=new I(0,1,0),ml=new I(0,0,1),gl={type:"added"},gd={type:"removed"},Ri={type:"childadded",child:null},ca={type:"childremoved",child:null},ut=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new fn,n=new Lt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new ze}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(cs,Gs,this.up):vn.lookAt(Gs,cs,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(vn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gd),ca.child=e,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ut.DEFAULT_UP=new I(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new I,yn=new I,la=new I,Mn=new I,Ci=new I,Pi=new I,_l=new I,ha=new I,ua=new I,da=new I,fa=new Ze,pa=new Ze,ma=new Ze,hi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){tn.subVectors(s,t),yn.subVectors(n,t),la.subVectors(e,t);let a=tn.dot(tn),o=tn.dot(yn),c=tn.dot(la),l=yn.dot(yn),h=yn.dot(la),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mn.x),c.addScaledVector(a,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(pa,r.y),a.addScaledVector(ma,r.z),a}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),yn.subVectors(e,t),tn.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),tn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ci.subVectors(s,n),Pi.subVectors(r,n),ha.subVectors(e,n);let c=Ci.dot(ha),l=Pi.dot(ha);if(c<=0&&l<=0)return t.copy(n);ua.subVectors(e,s);let h=Ci.dot(ua),u=Pi.dot(ua);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ci,a);da.subVectors(e,r);let p=Ci.dot(da),g=Pi.dot(da);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Pi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return _l.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(_l,o);let f=1/(m+_+d);return a=_*f,o=d*f,t.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function ga(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=$o(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ga(a,r,e+1/3),this.g=ga(a,r,e),this.b=ga(a,r,e-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=Rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return We.fromWorkingColorSpace(wt.copy(this),e),Math.round(Mt(wt.r*255,0,255))*65536+Math.round(Mt(wt.g*255,0,255))*256+Math.round(Mt(wt.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(wt.copy(this),t);let n=wt.r,s=wt.g,r=wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=ct){We.fromWorkingColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,s=wt.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Ws);let n=bs(Vn.h,Ws.h,t),s=bs(Vn.s,Ws.s,t),r=bs(Vn.l,Ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Pe;Pe.NAMES=Rh;var _d=0,Bt=class extends Yn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=an(),this.name="",this.blending=Bi,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=La,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Et=class extends Bt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tn=bd();function bd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function xd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Mt(i,-65504,65504),Tn.floatView[0]=i;let e=Tn.uint32View[0],t=e>>23&511;return Tn.baseTable[t]+((e&8388607)>>Tn.shiftTable[t])}function vd(i){let e=i>>10;return Tn.uint32View[0]=Tn.mantissaTable[Tn.offsetTable[e]+(i&1023)]+Tn.exponentTable[e],Tn.floatView[0]}var Ds={toHalfFloat:xd,fromHalfFloat:vd},dt=new I,qs=new Xe,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=po,this.updateRanges=[],this.gpuType=Pt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==po&&(e.usage=this.usage),e}};var vr=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yd=0,jt=new Fe,_a=new ut,Ii=new I,Vt=new Ot,ls=new Ot,xt=new I,zt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?yr:vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return _a.lookAt(e),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vt.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Vt.min,ls.min),Vt.expandByPoint(xt),xt.addVectors(Vt.max,ls.max),Vt.expandByPoint(xt)):(Vt.expandByPoint(ls.min),Vt.expandByPoint(ls.max))}Vt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xt.fromBufferAttribute(o,l),c&&(Ii.fromBufferAttribute(e,l),xt.add(Ii)),s=Math.max(s,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new I,c[P]=new I;let l=new I,h=new I,u=new I,d=new Xe,p=new Xe,g=new Xe,_=new I,m=new I;function f(P,M,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(_),o[M].add(_),o[v].add(_),c[P].add(m),c[M].add(m),c[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,M=S.length;P<M;++P){let v=S[P],C=v.start,W=v.count;for(let B=C,z=C+W;B<z;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let A=new I,x=new I,U=new I,E=new I;function R(P){U.fromBufferAttribute(s,P),E.copy(U);let M=o[P];A.copy(M),A.sub(U.multiplyScalar(U.dot(M))).normalize(),x.crossVectors(E,M);let C=x.dot(c[P])<0?-1:1;a.setXYZW(P,A.x,A.y,A.z,C)}for(let P=0,M=S.length;P<M;++P){let v=S[P],C=v.start,W=v.count;for(let B=C,z=C+W;B<z;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bl=new Fe,si=new Zi,Xs=new Wt,xl=new I,js=new I,Ys=new I,Ks=new I,ba=new I,Zs=new I,vl=new I,Js=new I,ot=class extends ut{constructor(e=new zt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Zs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(ba.fromBufferAttribute(u,e),a?Zs.addScaledVector(ba,h):Zs.addScaledVector(ba.sub(t),h))}t.add(Zs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(Xs.containsPoint(si.origin)===!1&&(si.intersectSphere(Xs,xl)===null||si.origin.distanceToSquared(xl)>(e.far-e.near)**2))&&(bl.copy(r).invert(),si.copy(e.ray).applyMatrix4(bl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,U=A;x<U;x+=3){let E=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);s=Qs(this,f,e,n,l,h,u,E,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let S=o.getX(m),A=o.getX(m+1),x=o.getX(m+2);s=Qs(this,a,e,n,l,h,u,S,A,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,U=A;x<U;x+=3){let E=x,R=x+1,P=x+2;s=Qs(this,f,e,n,l,h,u,E,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let S=m,A=m+1,x=m+2;s=Qs(this,a,e,n,l,h,u,S,A,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Md(i,e,t,n,s,r,a,o){let c;if(e.side===Ft?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===dn,o),c===null)return null;Js.copy(o),Js.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Js);return l<t.near||l>t.far?null:{distance:l,point:Js.clone(),object:i}}function Qs(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,js),i.getVertexPosition(c,Ys),i.getVertexPosition(l,Ks);let h=Md(i,e,t,n,js,Ys,Ks,vl);if(h){let u=new I;hi.getBarycoord(vl,js,Ys,Ks,u),s&&(h.uv=hi.getInterpolatedAttribute(s,o,c,l,u,new Xe)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,c,l,u,new Xe)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};hi.getNormal(js,Ys,Ks,d.normal),h.face=d,h.barycoord=u}return h}var pi=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function g(_,m,f,S,A,x,U,E,R,P,M){let v=x/R,C=U/P,W=x/2,B=U/2,z=E/2,K=R+1,H=P+1,ee=0,X=0,oe=new I;for(let ce=0;ce<H;ce++){let L=ce*C-B;for(let j=0;j<K;j++){let ne=j*v-W;oe[_]=ne*S,oe[m]=L*A,oe[f]=z,l.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[f]=E>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(j/R),u.push(1-ce/P),ee+=1}}for(let ce=0;ce<P;ce++)for(let L=0;L<R;L++){let j=d+L+K*ce,ne=d+L+K*(ce+1),O=d+(L+1)+K*(ce+1),q=d+(L+1)+K*ce;c.push(j,ne,q),c.push(ne,O,q),X+=6}o.addGroup(p,X,M),p+=X,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ct(i){let e={};for(let t=0;t<i.length;t++){let n=Ji(i[t]);for(let s in n)e[s]=n[s]}return e}function Sd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var Ad={clone:Ji,merge:Ct},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Bt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=Sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=En}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new I,yl=new Xe,Ml=new Xe,pt=class extends Mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,yl,Ml),t.subVectors(Ml,yl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Di=1,bo=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pt(Li,Di,e,t);s.layers=this.layers,this.add(s);let r=new pt(Li,Di,e,t);r.layers=this.layers,this.add(r);let a=new pt(Li,Di,e,t);a.layers=this.layers,this.add(a);let o=new pt(Li,Di,e,t);o.layers=this.layers,this.add(o);let c=new pt(Li,Di,e,t);c.layers=this.layers,this.add(c);let l=new pt(Li,Di,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sr=class extends yt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Gi,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xo=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Xn});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===rn&&(t.minFilter=ht),new bo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},xa=new I,Ed=new I,Rd=new ze,wn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xa.subVectors(n,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),s=this.coplanarPoint(xa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new Wt,$s=new I,As=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],S=s[13],A=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,m-p,x-f).normalize(),n[1].setComponents(c+r,d+l,m+p,x+f).normalize(),n[2].setComponents(c+a,d+h,m+g,x+S).normalize(),n[3].setComponents(c-a,d-h,m-g,x-S).normalize(),n[4].setComponents(c-o,d-u,m-_,x-A).normalize(),t===En)n[5].setComponents(c+o,d+u,m+_,x+A).normalize();else if(t===gr)n[5].setComponents(o,u,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($s.x=s.normal.x>0?e.max.x:e.min.x,$s.y=s.normal.y>0?e.max.y:e.min.y,$s.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ph(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cd(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var on=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let S=f*d-a;for(let A=0;A<l;A++){let x=A*u-r;g.push(x,-S,0),_.push(0,0,1),m.push(A/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<o;S++){let A=S+l*f,x=S+l*(f+1),U=S+1+l*(f+1),E=S+1+l*f;p.push(A,x,E),p.push(x,U,E)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(_,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
#endif`,zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Wd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,C0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mf=`float getShadowMask() {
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
}`,gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_f=`#ifdef USE_SKINNING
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
#endif`,bf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xf=`#ifdef USE_SKINNING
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
#endif`,vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Af=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#ifdef USE_TRANSMISSION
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,If=`uniform sampler2D t2D;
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`#include <common>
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
}`,Of=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bf=`#define DISTANCE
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
}`,zf=`#define DISTANCE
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`uniform float scale;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,qf=`uniform vec3 diffuse;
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
}`,Xf=`#define LAMBERT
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
}`,jf=`#define LAMBERT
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
}`,Yf=`#define MATCAP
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
}`,Kf=`#define MATCAP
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
}`,Zf=`#define NORMAL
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
}`,Jf=`#define NORMAL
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
}`,Qf=`#define PHONG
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
}`,$f=`#define PHONG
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
}`,ep=`#define STANDARD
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
}`,tp=`#define STANDARD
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
}`,np=`#define TOON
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
}`,ip=`#define TOON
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
}`,sp=`uniform float size;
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#include <common>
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
}`,op=`uniform vec3 color;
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
}`,cp=`uniform float rotation;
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
}`,lp=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Pd,alphahash_pars_fragment:Id,alphamap_fragment:Ld,alphamap_pars_fragment:Dd,alphatest_fragment:Ud,alphatest_pars_fragment:Nd,aomap_fragment:Fd,aomap_pars_fragment:Od,batching_pars_vertex:Bd,batching_vertex:zd,begin_vertex:kd,beginnormal_vertex:Hd,bsdfs:Vd,iridescence_fragment:Gd,bumpmap_pars_fragment:Wd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:jd,clipping_planes_vertex:Yd,color_fragment:Kd,color_pars_fragment:Zd,color_pars_vertex:Jd,color_vertex:Qd,common:$d,cube_uv_reflection_fragment:e0,defaultnormal_vertex:t0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:a0,colorspace_pars_fragment:o0,envmap_fragment:c0,envmap_common_pars_fragment:l0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:M0,envmap_vertex:d0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:b0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:v0,lights_pars_begin:y0,lights_toon_fragment:S0,lights_toon_pars_fragment:A0,lights_phong_fragment:w0,lights_phong_pars_fragment:T0,lights_physical_fragment:E0,lights_physical_pars_fragment:R0,lights_fragment_begin:C0,lights_fragment_maps:P0,lights_fragment_end:I0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:N0,map_fragment:F0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:H0,morphinstance_vertex:V0,morphcolor_vertex:G0,morphnormal_vertex:W0,morphtarget_pars_vertex:q0,morphtarget_vertex:X0,normal_fragment_begin:j0,normal_fragment_maps:Y0,normal_pars_fragment:K0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:ef,clearcoat_pars_fragment:tf,iridescence_pars_fragment:nf,opaque_fragment:sf,packing:rf,premultiplied_alpha_fragment:af,project_vertex:of,dithering_fragment:cf,dithering_pars_fragment:lf,roughnessmap_fragment:hf,roughnessmap_pars_fragment:uf,shadowmap_pars_fragment:df,shadowmap_pars_vertex:ff,shadowmap_vertex:pf,shadowmask_pars_fragment:mf,skinbase_vertex:gf,skinning_pars_vertex:_f,skinning_vertex:bf,skinnormal_vertex:xf,specularmap_fragment:vf,specularmap_pars_fragment:yf,tonemapping_fragment:Mf,tonemapping_pars_fragment:Sf,transmission_fragment:Af,transmission_pars_fragment:wf,uv_pars_fragment:Tf,uv_pars_vertex:Ef,uv_vertex:Rf,worldpos_vertex:Cf,background_vert:Pf,background_frag:If,backgroundCube_vert:Lf,backgroundCube_frag:Df,cube_vert:Uf,cube_frag:Nf,depth_vert:Ff,depth_frag:Of,distanceRGBA_vert:Bf,distanceRGBA_frag:zf,equirect_vert:kf,equirect_frag:Hf,linedashed_vert:Vf,linedashed_frag:Gf,meshbasic_vert:Wf,meshbasic_frag:qf,meshlambert_vert:Xf,meshlambert_frag:jf,meshmatcap_vert:Yf,meshmatcap_frag:Kf,meshnormal_vert:Zf,meshnormal_frag:Jf,meshphong_vert:Qf,meshphong_frag:$f,meshphysical_vert:ep,meshphysical_frag:tp,meshtoon_vert:np,meshtoon_frag:ip,points_vert:sp,points_frag:rp,shadow_vert:ap,shadow_frag:op,sprite_vert:cp,sprite_frag:lp},le={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},un={basic:{uniforms:Ct([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Ct([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Pe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Ct([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Ct([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Ct([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Pe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Ct([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Ct([le.points,le.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Ct([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Ct([le.common,le.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Ct([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Ct([le.sprite,le.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Ct([le.common,le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Ct([le.lights,le.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};un.physical={uniforms:Ct([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var er={r:0,b:0,g:0},ai=new fn,hp=new Fe;function up(i,e,t,n,s,r,a){let o=new Pe(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(S){let A=S.isScene===!0?S.background:null;return A&&A.isTexture&&(A=(S.backgroundBlurriness>0?t:e).get(A)),A}function _(S){let A=!1,x=g(S);x===null?f(o,c):x&&x.isColor&&(f(x,1),A=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,A){let x=g(A);x&&(x.isCubeTexture||x.mapping===Gr)?(h===void 0&&(h=new ot(new pi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ji(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(A.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hp.makeRotationFromEuler(ai)),h.material.toneMapped=We.getTransfer(x.colorSpace)!==tt,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ot(new on(2,2),new pn({name:"BackgroundMaterial",uniforms:Ji(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=We.getTransfer(x.colorSpace)!==tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,A){S.getRGB(er,Ch(i)),n.buffers.color.setClear(er.r,er.g,er.b,A,a)}return{getClearColor:function(){return o},setClearColor:function(S,A=1){o.set(S),c=A,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(o,c)},render:_,addToRenderList:m}}function dp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,C,W,B,z){let K=!1,H=u(B,W,C);r!==H&&(r=H,l(r.object)),K=p(v,B,W,z),K&&g(v,B,W,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(v,C,W,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,W){let B=W.wireframe===!0,z=n[v.id];z===void 0&&(z={},n[v.id]=z);let K=z[C.id];K===void 0&&(K={},z[C.id]=K);let H=K[B];return H===void 0&&(H=d(c()),K[B]=H),H}function d(v){let C=[],W=[],B=[];for(let z=0;z<t;z++)C[z]=0,W[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:W,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,C,W,B){let z=r.attributes,K=C.attributes,H=0,ee=W.getAttributes();for(let X in ee)if(ee[X].location>=0){let ce=z[X],L=K[X];if(L===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(L=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(L=v.instanceColor)),ce===void 0||ce.attribute!==L||L&&ce.data!==L.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(v,C,W,B){let z={},K=C.attributes,H=0,ee=W.getAttributes();for(let X in ee)if(ee[X].location>=0){let ce=K[X];ce===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));let L={};L.attribute=ce,ce&&ce.data&&(L.data=ce.data),z[X]=L,H++}r.attributes=z,r.attributesNum=H,r.index=B}function _(){let v=r.newAttributes;for(let C=0,W=v.length;C<W;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){let W=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;W[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),z[v]!==C&&(i.vertexAttribDivisor(v,C),z[v]=C)}function S(){let v=r.newAttributes,C=r.enabledAttributes;for(let W=0,B=C.length;W<B;W++)C[W]!==v[W]&&(i.disableVertexAttribArray(W),C[W]=0)}function A(v,C,W,B,z,K,H){H===!0?i.vertexAttribIPointer(v,C,W,z,K):i.vertexAttribPointer(v,C,W,B,z,K)}function x(v,C,W,B){_();let z=B.attributes,K=W.getAttributes(),H=C.defaultAttributeValues;for(let ee in K){let X=K[ee];if(X.location>=0){let oe=z[ee];if(oe===void 0&&(ee==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),ee==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor)),oe!==void 0){let ce=oe.normalized,L=oe.itemSize,j=e.get(oe);if(j===void 0)continue;let ne=j.buffer,O=j.type,q=j.bytesPerElement,ie=O===i.INT||O===i.UNSIGNED_INT||oe.gpuType===Xo;if(oe.isInterleavedBufferAttribute){let te=oe.data,he=te.stride,ge=oe.offset;if(te.isInstancedInterleavedBuffer){for(let re=0;re<X.locationSize;re++)f(X.location+re,te.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<X.locationSize;re++)m(X.location+re);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let re=0;re<X.locationSize;re++)A(X.location+re,L/X.locationSize,O,ce,he*q,(ge+L/X.locationSize*re)*q,ie)}else{if(oe.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)f(X.location+te,oe.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let te=0;te<X.locationSize;te++)m(X.location+te);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let te=0;te<X.locationSize;te++)A(X.location+te,L/X.locationSize,O,ce,L*q,L/X.locationSize*te*q,ie)}}else if(H!==void 0){let ce=H[ee];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(X.location,ce);break;case 3:i.vertexAttrib3fv(X.location,ce);break;case 4:i.vertexAttrib4fv(X.location,ce);break;default:i.vertexAttrib1fv(X.location,ce)}}}}S()}function U(){P();for(let v in n){let C=n[v];for(let W in C){let B=C[W];for(let z in B)h(B[z].object),delete B[z];delete C[W]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let W in C){let B=C[W];for(let z in B)h(B[z].object),delete B[z];delete C[W]}delete n[v.id]}function R(v){for(let C in n){let W=n[C];if(W[v.id]===void 0)continue;let B=W[v.id];for(let z in B)h(B[z].object),delete B[z];delete W[v.id]}}function P(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function fp(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function pp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Nt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pt&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:x,vertexTextures:U,maxSamples:E}}function mp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wn,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,A=S*4,x=f.clippingState||null;c.value=x,x=h(g,d,A,p);for(let U=0;U!==A;++U)x[U]=t[U];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=p+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,x=p;A!==_;++A,x+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function gp(i){let e=new WeakMap;function t(a,o){return o===vs?a.mapping=Gi:o===ka&&(a.mapping=Wi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===vs||o===ka)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new xo(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qi=class extends Mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oi=4,Sl=[.125,.215,.35,.446,.526,.582],ui=20,va=new Qi,Al=new Pe,ya=null,Ma=0,Sa=0,Aa=!1,ci=(1+Math.sqrt(5))/2,Ui=1/ci,wl=[new I(-ci,Ui,0),new I(ci,Ui,0),new I(-Ui,0,ci),new I(Ui,0,ci),new I(0,ci,-Ui),new I(0,ci,Ui),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],$i=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ya,Ma,Sa),this._renderer.xr.enabled=Aa,e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ht,minFilter:ht,generateMipmaps:!1,type:Kt,format:Nt,colorSpace:ft,depthBuffer:!1},s=Tl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_p(r)),this._blurMaterial=bp(r,e,t)}return s}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,va)}_sceneToCubeUV(e,t,n,s){let o=new pt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Al),h.toneMapping=jn,h.autoClear=!1;let p=new Et({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new ot(new pi,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Al),_=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):S===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let A=this._cubeSize;tr(s,S*A,f>2?A:0,A,A),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Gi||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;tr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,va)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wl[(s-r-1)%wl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ot(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ui-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);let f=[],S=0;for(let R=0;R<ui;++R){let P=R/_,M=Math.exp(-P*P/2);f.push(M),R===0?S+=M:R<m&&(S+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:A}=this;d.dTheta.value=g,d.mipInt.value=A-n;let x=this._sizeLods[s],U=3*x*(s>A-Oi?s-A+Oi:0),E=4*(this._cubeSize-x);tr(t,U,E,3*x,2*x),c.setRenderTarget(t),c.render(u,va)}};function _p(i){let e=[],t=[],n=[],s=i,r=i-Oi+1+Sl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Oi?c=Sl[a-i+Oi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,S=new Float32Array(_*g*p),A=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,P=E>2?0:-1,M=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];S.set(M,_*g*E),A.set(d,m*g*E);let v=[E,E,E,E,E,E];x.set(v,f*g*E)}let U=new zt;U.setAttribute("position",new mt(S,_)),U.setAttribute("uv",new mt(A,m)),U.setAttribute("faceIndex",new mt(x,f)),e.push(U),s>Oi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tl(i,e,t){let n=new Pn(i,e,t);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bp(i,e,t){let n=new Float32Array(ui),s=new I(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ec(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function El(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Rl(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ec(){return`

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
	`}function xp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===vs||c===ka,h=c===Gi||c===Wi;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new $i(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new $i(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function vp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yp(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let S=p.array;_=p.version;for(let A=0,x=S.length;A<x;A+=3){let U=S[A+0],E=S[A+1],R=S[A+2];d.push(U,E,E,R,R,U)}}else if(g!==void 0){let S=g.array;_=g.version;for(let A=0,x=S.length/3-1;A<x;A+=3){let U=A+0,E=A+1,R=A+2;d.push(U,E,E,R,R,U)}}else return;let m=new(Eh(d)?yr:vr)(d,1);m.version=_;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Mp(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*_[S];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ap(i,e,t){let n=new WeakMap,s=new Ze;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;p===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let x=o.attributes.position.count*A,U=1;x>e.maxTextureSize&&(U=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*U*4*u),R=new br(E,x,U,u);R.type=Pt,R.needsUpdate=!0;let P=A*4;for(let v=0;v<u;v++){let C=m[v],W=f[v],B=S[v],z=x*U*4*v;for(let K=0;K<C.count;K++){let H=K*P;p===!0&&(s.fromBufferAttribute(C,K),E[z+H+0]=s.x,E[z+H+1]=s.y,E[z+H+2]=s.z,E[z+H+3]=0),g===!0&&(s.fromBufferAttribute(W,K),E[z+H+4]=s.x,E[z+H+5]=s.y,E[z+H+6]=s.z,E[z+H+7]=0),_===!0&&(s.fromBufferAttribute(B,K),E[z+H+8]=s.x,E[z+H+9]=s.y,E[z+H+10]=s.z,E[z+H+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Xe(x,U)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wp(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Ar=class extends yt{constructor(e,t,n,s,r,a,o,c,l,h=zi){if(h!==zi&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=fi),n===void 0&&h===Xi&&(n=qi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tt,this.minFilter=c!==void 0?c:Tt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ih=new yt,Cl=new Ar(1,1),Lh=new br,Dh=new _o,Uh=new Sr,Pl=[],Il=[],Ll=new Float32Array(16),Dl=new Float32Array(9),Ul=new Float32Array(4);function ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pl[s];if(r===void 0&&(r=new Float32Array(s),Pl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xr(i,e){let t=Il[e];t===void 0&&(t=new Int32Array(e),Il[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2fv(this.addr,e),_t(t,e)}}function Rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;i.uniform3fv(this.addr,e),_t(t,e)}}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4fv(this.addr,e),_t(t,e)}}function Pp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;Ul.set(n),i.uniformMatrix2fv(this.addr,!1,Ul),_t(t,n)}}function Ip(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;Dl.set(n),i.uniformMatrix3fv(this.addr,!1,Dl),_t(t,n)}}function Lp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_t(t,e)}else{if(gt(t,n))return;Ll.set(n),i.uniformMatrix4fv(this.addr,!1,Ll),_t(t,n)}}function Dp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2iv(this.addr,e),_t(t,e)}}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3iv(this.addr,e),_t(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4iv(this.addr,e),_t(t,e)}}function Op(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2uiv(this.addr,e),_t(t,e)}}function zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3uiv(this.addr,e),_t(t,e)}}function kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4uiv(this.addr,e),_t(t,e)}}function Hp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cl.compareFunction=wh,r=Cl):r=Ih,t.setTexture2D(e||r,s)}function Vp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dh,s)}function Gp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Uh,s)}function Wp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lh,s)}function qp(i){switch(i){case 5126:return Tp;case 35664:return Ep;case 35665:return Rp;case 35666:return Cp;case 35674:return Pp;case 35675:return Ip;case 35676:return Lp;case 5124:case 35670:return Dp;case 35667:case 35671:return Up;case 35668:case 35672:return Np;case 35669:case 35673:return Fp;case 5125:return Op;case 36294:return Bp;case 36295:return zp;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Wp}}function Xp(i,e){i.uniform1fv(this.addr,e)}function jp(i,e){let t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function Yp(i,e){let t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function Kp(i,e){let t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function Zp(i,e){let t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jp(i,e){let t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qp(i,e){let t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $p(i,e){i.uniform1iv(this.addr,e)}function e1(i,e){i.uniform2iv(this.addr,e)}function t1(i,e){i.uniform3iv(this.addr,e)}function n1(i,e){i.uniform4iv(this.addr,e)}function i1(i,e){i.uniform1uiv(this.addr,e)}function s1(i,e){i.uniform2uiv(this.addr,e)}function r1(i,e){i.uniform3uiv(this.addr,e)}function a1(i,e){i.uniform4uiv(this.addr,e)}function o1(i,e,t){let n=this.cache,s=e.length,r=Xr(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ih,r[a])}function c1(i,e,t){let n=this.cache,s=e.length,r=Xr(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dh,r[a])}function l1(i,e,t){let n=this.cache,s=e.length,r=Xr(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Uh,r[a])}function h1(i,e,t){let n=this.cache,s=e.length,r=Xr(t,s);gt(n,r)||(i.uniform1iv(this.addr,r),_t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lh,r[a])}function u1(i){switch(i){case 5126:return Xp;case 35664:return jp;case 35665:return Yp;case 35666:return Kp;case 35674:return Zp;case 35675:return Jp;case 35676:return Qp;case 5124:case 35670:return $p;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return h1}}var vo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qp(t.type)}},yo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},Mo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wa=/(\w+)(\])?(\[|\.)?/g;function Nl(i,e){i.seq.push(e),i.map[e.id]=e}function d1(i,e,t){let n=i.name,s=n.length;for(wa.lastIndex=0;;){let r=wa.exec(n),a=wa.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nl(t,l===void 0?new vo(o,i,e):new yo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Mo(o),Nl(t,u)),t=u}}}var Hi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);d1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f1=37297,p1=0;function m1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ol=new ze;function g1(i){We._getMatrix(Ol,We.workingColorSpace,i);let e=`mat3( ${Ol.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+m1(i.getShaderSource(e),a)}else return s}function _1(i,e){let t=g1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function b1(i,e){let t;switch(e){case Au:t="Linear";break;case wu:t="Reinhard";break;case Tu:t="Cineon";break;case Eu:t="ACESFilmic";break;case Wo:t="AgX";break;case Cu:t="Neutral";break;case Ru:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nr=new I;function x1(){We.getLuminanceCoefficients(nr);let i=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function y1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ms(i){return i!==""}function zl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(i){return i.replace(S1,w1)}var A1=new Map;function w1(i,e){let t=He[e];if(t===void 0){let n=A1.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return So(t)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(i){return i.replace(T1,E1)}function E1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function R1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Go?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function C1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:e="ENVMAP_TYPE_CUBE";break;case Gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Wi&&(e="ENVMAP_MODE_REFRACTION"),e}function I1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Mu:e="ENVMAP_BLENDING_MIX";break;case Su:e="ENVMAP_BLENDING_ADD";break}return e}function L1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function D1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=R1(t),l=C1(t),h=P1(t),u=I1(t),d=L1(t),p=v1(t),g=y1(r),_=s.createProgram(),m,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ms).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ms).join(`
`),f.length>0&&(f+=`
`)):(m=[Vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),f=[Vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?He.tonemapping_pars_fragment:"",t.toneMapping!==jn?b1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,_1("linearToOutputTexel",t.outputColorSpace),x1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ms).join(`
`)),a=So(a),a=zl(a,t),a=kl(a,t),o=So(o),o=zl(o,t),o=kl(o,t),a=Hl(a),o=Hl(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=S+m+a,x=S+f+o,U=Fl(s,s.VERTEX_SHADER,A),E=Fl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,U),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(C){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(U).trim(),z=s.getShaderInfoLog(E).trim(),K=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,U,E);else{let ee=Bl(s,U,"vertex"),X=Bl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+ee+`
`+X)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||z==="")&&(H=!1);H&&(C.diagnostics={runnable:K,programLog:W,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:f}})}s.deleteShader(U),s.deleteShader(E),P=new Hi(s,_),M=M1(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,f1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=E,this}var U1=0,Ao=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wo(e),t.set(e,n)),n}},wo=class{constructor(e){this.id=U1++,this.code=e,this.usedTimes=0}};function N1(i,e,t,n,s,r,a){let o=new xr,c=new Ao,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,C,W,B){let z=W.fog,K=B.geometry,H=M.isMeshStandardMaterial?W.environment:null,ee=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),X=ee&&ee.mapping===Gr?ee.image.height:null,oe=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ce=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,L=ce!==void 0?ce.length:0,j=0;K.morphAttributes.position!==void 0&&(j=1),K.morphAttributes.normal!==void 0&&(j=2),K.morphAttributes.color!==void 0&&(j=3);let ne,O,q,ie;if(oe){let $e=un[oe];ne=$e.vertexShader,O=$e.fragmentShader}else ne=M.vertexShader,O=M.fragmentShader,c.update(M),q=c.getVertexShaderID(M),ie=c.getFragmentShaderID(M);let te=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,re=B.isBatchedMesh===!0,Me=!!M.map,ye=!!M.matcap,Ve=!!ee,T=!!M.aoMap,Se=!!M.lightMap,Ue=!!M.bumpMap,Le=!!M.normalMap,Ae=!!M.displacementMap,Ye=!!M.emissiveMap,Ce=!!M.metalnessMap,w=!!M.roughnessMap,b=M.anisotropy>0,k=M.clearcoat>0,J=M.dispersion>0,$=M.iridescence>0,Z=M.sheen>0,ve=M.transmission>0,ue=b&&!!M.anisotropyMap,_e=k&&!!M.clearcoatMap,qe=k&&!!M.clearcoatNormalMap,se=k&&!!M.clearcoatRoughnessMap,be=$&&!!M.iridescenceMap,Ie=$&&!!M.iridescenceThicknessMap,De=Z&&!!M.sheenColorMap,xe=Z&&!!M.sheenRoughnessMap,je=!!M.specularMap,ke=!!M.specularColorMap,nt=!!M.specularIntensityMap,D=ve&&!!M.transmissionMap,de=ve&&!!M.thicknessMap,Y=!!M.gradientMap,Q=!!M.alphaMap,me=M.alphaTest>0,fe=!!M.alphaHash,Oe=!!M.extensions,lt=jn;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(lt=i.toneMapping);let St={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:ne,fragmentShader:O,defines:M.defines,customVertexShaderID:q,customFragmentShaderID:ie,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:re,batchingColor:re&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ft,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:ye,envMap:Ve,envMapMode:Ve&&ee.mapping,envMapCubeUVHeight:X,aoMap:T,lightMap:Se,bumpMap:Ue,normalMap:Le,displacementMap:d&&Ae,emissiveMap:Ye,normalMapObjectSpace:Le&&M.normalMapType===Uu,normalMapTangentSpace:Le&&M.normalMapType===Ah,metalnessMap:Ce,roughnessMap:w,anisotropy:b,anisotropyMap:ue,clearcoat:k,clearcoatMap:_e,clearcoatNormalMap:qe,clearcoatRoughnessMap:se,dispersion:J,iridescence:$,iridescenceMap:be,iridescenceThicknessMap:Ie,sheen:Z,sheenColorMap:De,sheenRoughnessMap:xe,specularMap:je,specularColorMap:ke,specularIntensityMap:nt,transmission:ve,transmissionMap:D,thicknessMap:de,gradientMap:Y,opaque:M.transparent===!1&&M.blending===Bi&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:me,alphaHash:fe,combine:M.combine,mapUv:Me&&_(M.map.channel),aoMapUv:T&&_(M.aoMap.channel),lightMapUv:Se&&_(M.lightMap.channel),bumpMapUv:Ue&&_(M.bumpMap.channel),normalMapUv:Le&&_(M.normalMap.channel),displacementMapUv:Ae&&_(M.displacementMap.channel),emissiveMapUv:Ye&&_(M.emissiveMap.channel),metalnessMapUv:Ce&&_(M.metalnessMap.channel),roughnessMapUv:w&&_(M.roughnessMap.channel),anisotropyMapUv:ue&&_(M.anisotropyMap.channel),clearcoatMapUv:_e&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(M.sheenRoughnessMap.channel),specularMapUv:je&&_(M.specularMap.channel),specularColorMapUv:ke&&_(M.specularColorMap.channel),specularIntensityMapUv:nt&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:de&&_(M.thicknessMap.channel),alphaMapUv:Q&&_(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Le||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(Me||Q),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:he,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:j,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&We.getTransfer(M.map.colorSpace)===tt,decodeVideoTextureEmissive:Ye&&M.emissiveMap.isVideoTexture===!0&&We.getTransfer(M.emissiveMap.colorSpace)===tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===vt,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function f(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(S(v,M),A(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function A(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let v=g[M.type],C;if(v){let W=un[v];C=Ad.clone(W.uniforms)}else C=M.uniforms;return C}function U(M,v){let C;for(let W=0,B=h.length;W<B;W++){let z=h[W];if(z.cacheKey===v){C=z,++C.usedTimes;break}}return C===void 0&&(C=new D1(i,v,M,r),h.push(C)),C}function E(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:U,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:P}}function F1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wl(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function o(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||O1),n.length>1&&n.sort(d||Gl),s.length>1&&s.sort(d||Gl)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function B1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wl,i.set(n,[a])):s>=r.length?(a=new Wl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function k1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var H1=0;function V1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G1(i){let e=new z1,t=k1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Fe,a=new Fe;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,S=0,A=0,x=0,U=0,E=0,R=0;l.sort(V1);for(let M=0,v=l.length;M<v;M++){let C=l[M],W=C.color,B=C.intensity,z=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=W.r*B,u+=W.g*B,d+=W.b*B;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],B);R++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,X=t.get(C);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=C.shadow.matrix,S++}n.directional[p]=H,p++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(W).multiplyScalar(B),H.distance=z,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[_]=H;let ee=C.shadow;if(C.map&&(n.spotLightMap[U]=C.map,U++,ee.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=ee.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=K,x++}_++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(W).multiplyScalar(B),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let ee=C.shadow,X=t.get(C);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=C.shadow.matrix,A++}n.point[g]=H,g++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(B),H.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[f]=H,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==S||P.numPointShadows!==A||P.numSpotShadows!==x||P.numSpotMaps!==U||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=x+U-E,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=S,P.numPointShadows=A,P.numSpotShadows=x,P.numSpotMaps=U,P.numLightProbes=R,n.version=H1++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let A=l[f];if(A.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(A.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(A.width*.5,0,0),x.halfHeight.set(0,A.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(A.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(A.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function ql(i){let e=new G1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function W1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ql(i),e.set(s,[o])):r>=a.length?(o=new ql(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var To=class extends Bt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends Bt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;function j1(i,e,t){let n=new As,s=new Xe,r=new Xe,a=new Ze,o=new To({depthPacking:Du}),c=new Eo,l={},h=t.maxTextureSize,u={[dn]:Ft,[Ft]:dn,[vt]:vt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:q1,fragmentShader:X1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new zt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ot(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let f=this.type;this.render=function(E,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Xn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let B=f!==An&&this.type===An,z=f===An&&this.type!==An;for(let K=0,H=E.length;K<H;K++){let ee=E[K],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let oe=X.getFrameExtents();if(s.multiply(oe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,X.mapSize.y=r.y)),X.map===null||B===!0||z===!0){let L=this.type!==An?{minFilter:Tt,magFilter:Tt}:{};X.map!==null&&X.map.dispose(),X.map=new Pn(s.x,s.y,L),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ce=X.getViewportCount();for(let L=0;L<ce;L++){let j=X.getViewport(L);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),W.viewport(a),X.updateMatrices(ee,L),n=X.getFrustum(),x(R,P,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===An&&S(X,P),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,C)};function S(E,R){let P=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Pn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,P,p,_,null)}function A(E,R,P,M){let v=null,C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)v=C;else if(v=P.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let W=v.uuid,B=R.uuid,z=l[W];z===void 0&&(z={},l[W]=z);let K=z[B];K===void 0&&(K=v.clone(),z[B]=K,R.addEventListener("dispose",U)),v=K}if(v.visible=R.visible,v.wireframe=R.wireframe,M===An?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let W=i.properties.get(v);W.light=P}return v}function x(E,R,P,M,v){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===An)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let B=e.update(E),z=E.material;if(Array.isArray(z)){let K=B.groups;for(let H=0,ee=K.length;H<ee;H++){let X=K[H],oe=z[X.materialIndex];if(oe&&oe.visible){let ce=A(E,oe,M,v);E.onBeforeShadow(i,E,R,P,B,ce,X),i.renderBufferDirect(P,null,B,ce,E,X),E.onAfterShadow(i,E,R,P,B,ce,X)}}}else if(z.visible){let K=A(E,z,M,v);E.onBeforeShadow(i,E,R,P,B,K,null),i.renderBufferDirect(P,null,B,K,E,null),E.onAfterShadow(i,E,R,P,B,K,null)}}let W=E.children;for(let B=0,z=W.length;B<z;B++)x(W[B],R,P,M,v)}function U(E){E.target.removeEventListener("dispose",U);for(let P in l){let M=l[P],v=E.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Y1={[Da]:Ua,[Na]:Ba,[Fa]:za,[Vi]:Oa,[Ua]:Da,[Ba]:Na,[za]:Fa,[Oa]:Vi};function K1(i,e){function t(){let D=!1,de=new Ze,Y=null,Q=new Ze(0,0,0,0);return{setMask:function(me){Y!==me&&!D&&(i.colorMask(me,me,me,me),Y=me)},setLocked:function(me){D=me},setClear:function(me,fe,Oe,lt,St){St===!0&&(me*=lt,fe*=lt,Oe*=lt),de.set(me,fe,Oe,lt),Q.equals(de)===!1&&(i.clearColor(me,fe,Oe,lt),Q.copy(de))},reset:function(){D=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,de=!1,Y=null,Q=null,me=null;return{setReversed:function(fe){if(de!==fe){let Oe=e.get("EXT_clip_control");de?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let lt=me;me=null,this.setClear(lt)}de=fe},getReversed:function(){return de},setTest:function(fe){fe?te(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(fe){Y!==fe&&!D&&(i.depthMask(fe),Y=fe)},setFunc:function(fe){if(de&&(fe=Y1[fe]),Q!==fe){switch(fe){case Da:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=fe}},setLocked:function(fe){D=fe},setClear:function(fe){me!==fe&&(de&&(fe=1-fe),i.clearDepth(fe),me=fe)},reset:function(){D=!1,Y=null,Q=null,me=null,de=!1}}}function s(){let D=!1,de=null,Y=null,Q=null,me=null,fe=null,Oe=null,lt=null,St=null;return{setTest:function($e){D||($e?te(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function($e){de!==$e&&!D&&(i.stencilMask($e),de=$e)},setFunc:function($e,Jt,gn){(Y!==$e||Q!==Jt||me!==gn)&&(i.stencilFunc($e,Jt,gn),Y=$e,Q=Jt,me=gn)},setOp:function($e,Jt,gn){(fe!==$e||Oe!==Jt||lt!==gn)&&(i.stencilOp($e,Jt,gn),fe=$e,Oe=Jt,lt=gn)},setLocked:function($e){D=$e},setClear:function($e){St!==$e&&(i.clearStencil($e),St=$e)},reset:function(){D=!1,de=null,Y=null,Q=null,me=null,fe=null,Oe=null,lt=null,St=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,S=null,A=null,x=null,U=null,E=null,R=new Pe(0,0,0),P=0,M=!1,v=null,C=null,W=null,B=null,z=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=ee>=2);let oe=null,ce={},L=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),ne=new Ze().fromArray(L),O=new Ze().fromArray(j);function q(D,de,Y,Q){let me=new Uint8Array(4),fe=i.createTexture();i.bindTexture(D,fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Y;Oe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(de+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return fe}let ie={};ie[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(Vi),Ue(!1),Le(jc),te(i.CULL_FACE),T(Xn);function te(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function he(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ge(D,de){return u[D]!==de?(i.bindFramebuffer(D,de),u[D]=de,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function re(D,de){let Y=p,Q=!1;if(D){Y=d.get(de),Y===void 0&&(Y=[],d.set(de,Y));let me=D.textures;if(Y.length!==me.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Oe=me.length;fe<Oe;fe++)Y[fe]=i.COLOR_ATTACHMENT0+fe;Y.length=me.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function Me(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let ye={[li]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};ye[ou]=i.MIN,ye[cu]=i.MAX;let Ve={[lu]:i.ZERO,[hu]:i.ONE,[uu]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[_u]:i.SRC_ALPHA_SATURATE,[mu]:i.DST_COLOR,[fu]:i.DST_ALPHA,[du]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[gu]:i.ONE_MINUS_DST_COLOR,[pu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[xu]:i.ONE_MINUS_CONSTANT_COLOR,[vu]:i.CONSTANT_ALPHA,[yu]:i.ONE_MINUS_CONSTANT_ALPHA};function T(D,de,Y,Q,me,fe,Oe,lt,St,$e){if(D===Xn){_===!0&&(he(i.BLEND),_=!1);return}if(_===!1&&(te(i.BLEND),_=!0),D!==su){if(D!==m||$e!==M){if((f!==li||x!==li)&&(i.blendEquation(i.FUNC_ADD),f=li,x=li),$e)switch(D){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,A=null,U=null,E=null,R.set(0,0,0),P=0,m=D,M=$e}return}me=me||de,fe=fe||Y,Oe=Oe||Q,(de!==f||me!==x)&&(i.blendEquationSeparate(ye[de],ye[me]),f=de,x=me),(Y!==S||Q!==A||fe!==U||Oe!==E)&&(i.blendFuncSeparate(Ve[Y],Ve[Q],Ve[fe],Ve[Oe]),S=Y,A=Q,U=fe,E=Oe),(lt.equals(R)===!1||St!==P)&&(i.blendColor(lt.r,lt.g,lt.b,St),R.copy(lt),P=St),m=D,M=!1}function Se(D,de){D.side===vt?he(i.CULL_FACE):te(i.CULL_FACE);let Y=D.side===Ft;de&&(Y=!Y),Ue(Y),D.blending===Bi&&D.transparent===!1?T(Xn):T(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Q=D.stencilWrite;o.setTest(Q),Q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ye(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){v!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),v=D)}function Le(D){D!==nu?(te(i.CULL_FACE),D!==C&&(D===jc?i.cullFace(i.BACK):D===iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),C=D}function Ae(D){D!==W&&(H&&i.lineWidth(D),W=D)}function Ye(D,de,Y){D?(te(i.POLYGON_OFFSET_FILL),(B!==de||z!==Y)&&(i.polygonOffset(de,Y),B=de,z=Y)):he(i.POLYGON_OFFSET_FILL)}function Ce(D){D?te(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function w(D){D===void 0&&(D=i.TEXTURE0+K-1),oe!==D&&(i.activeTexture(D),oe=D)}function b(D,de,Y){Y===void 0&&(oe===null?Y=i.TEXTURE0+K-1:Y=oe);let Q=ce[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ce[Y]=Q),(Q.type!==D||Q.texture!==de)&&(oe!==Y&&(i.activeTexture(Y),oe=Y),i.bindTexture(D,de||ie[D]),Q.type=D,Q.texture=de)}function k(){let D=ce[oe];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(D){ne.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ne.copy(D))}function xe(D){O.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),O.copy(D))}function je(D,de){let Y=l.get(de);Y===void 0&&(Y=new WeakMap,l.set(de,Y));let Q=Y.get(D);Q===void 0&&(Q=i.getUniformBlockIndex(de,D.name),Y.set(D,Q))}function ke(D,de){let Q=l.get(de).get(D);c.get(de)!==Q&&(i.uniformBlockBinding(de,Q,D.__bindingPointIndex),c.set(de,Q))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,ce={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,S=null,A=null,x=null,U=null,E=null,R=new Pe(0,0,0),P=0,M=!1,v=null,C=null,W=null,B=null,z=null,ne.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:he,bindFramebuffer:ge,drawBuffers:re,useProgram:Me,setBlending:T,setMaterial:Se,setFlipSided:Ue,setCullFace:Le,setLineWidth:Ae,setPolygonOffset:Ye,setScissorTest:Ce,activeTexture:w,bindTexture:b,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:$,texImage2D:be,texImage3D:Ie,updateUBOMapping:je,uniformBlockBinding:ke,texStorage2D:qe,texStorage3D:se,texSubImage2D:Z,texSubImage3D:ve,compressedTexSubImage2D:ue,compressedTexSubImage3D:_e,scissor:De,viewport:xe,reset:nt}}function Xl(i,e,t,n){let s=Z1(n);switch(t){case _h:return i*e;case xh:return i*e;case vh:return i*e*2;case Ko:return i*e/s.components*s.byteLength;case Zo:return i*e/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case Jo:return i*e*2/s.components*s.byteLength;case bh:return i*e*3/s.components*s.byteLength;case Nt:return i*e*4/s.components*s.byteLength;case Qo:return i*e*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Wa:return Math.max(i,16)*Math.max(e,8)/4;case Ha:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case qa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pr:case co:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mh:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uo:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z1(i){switch(i){case Cn:case ph:return{byteLength:1,components:1};case Ms:case mh:case Kt:return{byteLength:2,components:1};case jo:case Yo:return{byteLength:2,components:4};case fi:case Xo:case Pt:return{byteLength:4,components:1};case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function J1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return p?new OffscreenCanvas(w,b):Ss("canvas")}function _(w,b,k){let J=1,$=Ce(w);if(($.width>k||$.height>k)&&(J=k/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Z=Math.floor(J*$.width),ve=Math.floor(J*$.height);u===void 0&&(u=g(Z,ve));let ue=b?g(Z,ve):u;return ue.width=Z,ue.height=ve,ue.getContext("2d").drawImage(w,0,0,Z,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Z+"x"+ve+")."),ue}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,b,k,J,$=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=b;if(b===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),b===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){let ve=$?qr:We.getTransfer(J);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=ve===tt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(w,b){let k;return w?b===null||b===fi||b===qi?k=i.DEPTH24_STENCIL8:b===Pt?k=i.DEPTH32F_STENCIL8:b===Ms&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===qi?k=i.DEPTH_COMPONENT24:b===Pt?k=i.DEPTH_COMPONENT32F:b===Ms&&(k=i.DEPTH_COMPONENT16),k}function U(w,b){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Tt&&w.minFilter!==ht?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function E(w){let b=w.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&h.delete(b)}function R(w){let b=w.target;b.removeEventListener("dispose",R),v(b)}function P(w){let b=n.get(w);if(b.__webglInit===void 0)return;let k=w.source,J=d.get(k);if(J){let $=J[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(w),Object.keys(J).length===0&&d.delete(k)}n.remove(w)}function M(w){let b=n.get(w);i.deleteTexture(b.__webglTexture);let k=w.source,J=d.get(k);delete J[b.__cacheKey],a.memory.textures--}function v(w){let b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let $=0;$<b.__webglFramebuffer[J].length;$++)i.deleteFramebuffer(b.__webglFramebuffer[J][$]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=w.textures;for(let J=0,$=k.length;J<$;J++){let Z=n.get(k[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(w)}let C=0;function W(){C=0}function B(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function z(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function K(w,b){let k=n.get(w);if(w.isVideoTexture&&Ae(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(k,w,b);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function H(w,b){let k=n.get(w);if(w.version>0&&k.__version!==w.version){O(k,w,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function ee(w,b){let k=n.get(w);if(w.version>0&&k.__version!==w.version){O(k,w,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function X(w,b){let k=n.get(w);if(w.version>0&&k.__version!==w.version){q(k,w,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let oe={[di]:i.REPEAT,[sn]:i.CLAMP_TO_EDGE,[ys]:i.MIRRORED_REPEAT},ce={[Tt]:i.NEAREST,[qo]:i.NEAREST_MIPMAP_NEAREST,[Fi]:i.NEAREST_MIPMAP_LINEAR,[ht]:i.LINEAR,[gs]:i.LINEAR_MIPMAP_NEAREST,[rn]:i.LINEAR_MIPMAP_LINEAR},L={[Nu]:i.NEVER,[Hu]:i.ALWAYS,[Fu]:i.LESS,[wh]:i.LEQUAL,[Ou]:i.EQUAL,[ku]:i.GEQUAL,[Bu]:i.GREATER,[zu]:i.NOTEQUAL};function j(w,b){if(b.type===Pt&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ht||b.magFilter===gs||b.magFilter===Fi||b.magFilter===rn||b.minFilter===ht||b.minFilter===gs||b.minFilter===Fi||b.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,oe[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,oe[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,oe[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ce[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ce[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,L[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tt||b.minFilter!==Fi&&b.minFilter!==rn||b.type===Pt&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ne(w,b){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",E));let J=b.source,$=d.get(J);$===void 0&&($={},d.set(J,$));let Z=z(b);if(Z!==w.__cacheKey){$[Z]===void 0&&($[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),$[Z].usedTimes++;let ve=$[w.__cacheKey];ve!==void 0&&($[w.__cacheKey].usedTimes--,ve.usedTimes===0&&M(b)),w.__cacheKey=Z,w.__webglTexture=$[Z].texture}return k}function O(w,b,k){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let $=ne(w,b),Z=b.source;t.bindTexture(J,w.__webglTexture,i.TEXTURE0+k);let ve=n.get(Z);if(Z.version!==ve.__version||$===!0){t.activeTexture(i.TEXTURE0+k);let ue=We.getPrimaries(We.workingColorSpace),_e=b.colorSpace===Wn?null:We.getPrimaries(b.colorSpace),qe=b.colorSpace===Wn||ue===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let se=_(b.image,!1,s.maxTextureSize);se=Ye(b,se);let be=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),De=A(b.internalFormat,be,Ie,b.colorSpace,b.isVideoTexture);j(J,b);let xe,je=b.mipmaps,ke=b.isVideoTexture!==!0,nt=ve.__version===void 0||$===!0,D=Z.dataReady,de=U(b,se);if(b.isDepthTexture)De=x(b.format===Xi,b.type),nt&&(ke?t.texStorage2D(i.TEXTURE_2D,1,De,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,De,se.width,se.height,0,be,Ie,null));else if(b.isDataTexture)if(je.length>0){ke&&nt&&t.texStorage2D(i.TEXTURE_2D,de,De,je[0].width,je[0].height);for(let Y=0,Q=je.length;Y<Q;Y++)xe=je[Y],ke?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,be,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,Y,De,xe.width,xe.height,0,be,Ie,xe.data);b.generateMipmaps=!1}else ke?(nt&&t.texStorage2D(i.TEXTURE_2D,de,De,se.width,se.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,be,Ie,se.data)):t.texImage2D(i.TEXTURE_2D,0,De,se.width,se.height,0,be,Ie,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ke&&nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,De,je[0].width,je[0].height,se.depth);for(let Y=0,Q=je.length;Y<Q;Y++)if(xe=je[Y],b.format!==Nt)if(be!==null)if(ke){if(D)if(b.layerUpdates.size>0){let me=Xl(xe.width,xe.height,b.format,b.type);for(let fe of b.layerUpdates){let Oe=xe.data.subarray(fe*me/xe.data.BYTES_PER_ELEMENT,(fe+1)*me/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,fe,xe.width,xe.height,1,be,Oe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,se.depth,be,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,De,xe.width,xe.height,se.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,se.depth,be,Ie,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,De,xe.width,xe.height,se.depth,0,be,Ie,xe.data)}else{ke&&nt&&t.texStorage2D(i.TEXTURE_2D,de,De,je[0].width,je[0].height);for(let Y=0,Q=je.length;Y<Q;Y++)xe=je[Y],b.format!==Nt?be!==null?ke?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,be,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,De,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,xe.width,xe.height,be,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,Y,De,xe.width,xe.height,0,be,Ie,xe.data)}else if(b.isDataArrayTexture)if(ke){if(nt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,De,se.width,se.height,se.depth),D)if(b.layerUpdates.size>0){let Y=Xl(se.width,se.height,b.format,b.type);for(let Q of b.layerUpdates){let me=se.data.subarray(Q*Y/se.data.BYTES_PER_ELEMENT,(Q+1)*Y/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,be,Ie,me)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,Ie,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,se.width,se.height,se.depth,0,be,Ie,se.data);else if(b.isData3DTexture)ke?(nt&&t.texStorage3D(i.TEXTURE_3D,de,De,se.width,se.height,se.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,Ie,se.data)):t.texImage3D(i.TEXTURE_3D,0,De,se.width,se.height,se.depth,0,be,Ie,se.data);else if(b.isFramebufferTexture){if(nt)if(ke)t.texStorage2D(i.TEXTURE_2D,de,De,se.width,se.height);else{let Y=se.width,Q=se.height;for(let me=0;me<de;me++)t.texImage2D(i.TEXTURE_2D,me,De,Y,Q,0,be,Ie,null),Y>>=1,Q>>=1}}else if(je.length>0){if(ke&&nt){let Y=Ce(je[0]);t.texStorage2D(i.TEXTURE_2D,de,De,Y.width,Y.height)}for(let Y=0,Q=je.length;Y<Q;Y++)xe=je[Y],ke?D&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,be,Ie,xe):t.texImage2D(i.TEXTURE_2D,Y,De,be,Ie,xe);b.generateMipmaps=!1}else if(ke){if(nt){let Y=Ce(se);t.texStorage2D(i.TEXTURE_2D,de,De,Y.width,Y.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ie,se)}else t.texImage2D(i.TEXTURE_2D,0,De,be,Ie,se);m(b)&&f(J),ve.__version=Z.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function q(w,b,k){if(b.image.length!==6)return;let J=ne(w,b),$=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let Z=n.get($);if($.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let ve=We.getPrimaries(We.workingColorSpace),ue=b.colorSpace===Wn?null:We.getPrimaries(b.colorSpace),_e=b.colorSpace===Wn||ve===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let qe=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,be=[];for(let Q=0;Q<6;Q++)!qe&&!se?be[Q]=_(b.image[Q],!0,s.maxCubemapSize):be[Q]=se?b.image[Q].image:b.image[Q],be[Q]=Ye(b,be[Q]);let Ie=be[0],De=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),je=A(b.internalFormat,De,xe,b.colorSpace),ke=b.isVideoTexture!==!0,nt=Z.__version===void 0||J===!0,D=$.dataReady,de=U(b,Ie);j(i.TEXTURE_CUBE_MAP,b);let Y;if(qe){ke&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,je,Ie.width,Ie.height);for(let Q=0;Q<6;Q++){Y=be[Q].mipmaps;for(let me=0;me<Y.length;me++){let fe=Y[me];b.format!==Nt?De!==null?ke?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,fe.width,fe.height,De,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,je,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,fe.width,fe.height,De,xe,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,je,fe.width,fe.height,0,De,xe,fe.data)}}}else{if(Y=b.mipmaps,ke&&nt){Y.length>0&&de++;let Q=Ce(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,je,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be[Q].width,be[Q].height,De,xe,be[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,je,be[Q].width,be[Q].height,0,De,xe,be[Q].data);for(let me=0;me<Y.length;me++){let Oe=Y[me].image[Q].image;ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Oe.width,Oe.height,De,xe,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,je,Oe.width,Oe.height,0,De,xe,Oe.data)}}else{ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,xe,be[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,je,De,xe,be[Q]);for(let me=0;me<Y.length;me++){let fe=Y[me];ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,De,xe,fe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,je,De,xe,fe.image[Q])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),Z.__version=$.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ie(w,b,k,J,$,Z){let ve=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),_e=A(k.internalFormat,ve,ue,k.colorSpace),qe=n.get(b),se=n.get(k);if(se.__renderTarget=b,!qe.__hasExternalTextures){let be=Math.max(1,b.width>>Z),Ie=Math.max(1,b.height>>Z);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,Z,_e,be,Ie,b.depth,0,ve,ue,null):t.texImage2D($,Z,_e,be,Ie,0,ve,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Le(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,$,se.__webglTexture,0,Ue(b)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,$,se.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(w,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){let J=b.depthTexture,$=J&&J.isDepthTexture?J.type:null,Z=x(b.stencilBuffer,$),ve=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Ue(b);Le(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Z,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,w)}else{let J=b.textures;for(let $=0;$<J.length;$++){let Z=J[$],ve=r.convert(Z.format,Z.colorSpace),ue=r.convert(Z.type),_e=A(Z.internalFormat,ve,ue,Z.colorSpace),qe=Ue(b);k&&Le(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,_e,b.width,b.height):Le(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);let $=J.__webglTexture,Z=Ue(b);if(b.depthTexture.format===zi)Le(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(b.depthTexture.format===Xi)Le(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function ge(w){let b=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=J}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");he(b.__webglFramebuffer,w)}else if(k){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),te(b.__webglDepthbuffer[J],w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),te(b.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(w,b,k){let J=n.get(w);b!==void 0&&ie(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ge(w)}function Me(w){let b=w.texture,k=n.get(w),J=n.get(b);w.addEventListener("dispose",R);let $=w.textures,Z=w.isWebGLCubeRenderTarget===!0,ve=$.length>1;if(ve||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),Z){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let _e=0;_e<b.mipmaps.length;_e++)k.__webglFramebuffer[ue][_e]=i.createFramebuffer()}else k.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)k.__webglFramebuffer[ue]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ue=0,_e=$.length;ue<_e;ue++){let qe=n.get($[ue]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Le(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<$.length;ue++){let _e=$[ue];k.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);let qe=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),be=A(_e.internalFormat,qe,se,_e.colorSpace,w.isXRRenderTarget===!0),Ie=Ue(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,be,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),te(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),j(i.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ie(k.__webglFramebuffer[ue][_e],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e);else ie(k.__webglFramebuffer[ue],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(b)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ue=0,_e=$.length;ue<_e;ue++){let qe=$[ue],se=n.get(qe);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),j(i.TEXTURE_2D,qe),ie(k.__webglFramebuffer,w,qe,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),m(qe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),j(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ie(k.__webglFramebuffer[_e],w,b,i.COLOR_ATTACHMENT0,ue,_e);else ie(k.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,ue,0);m(b)&&f(ue),t.unbindTexture()}w.depthBuffer&&ge(w)}function ye(w){let b=w.textures;for(let k=0,J=b.length;k<J;k++){let $=b[k];if(m($)){let Z=S(w),ve=n.get($).__webglTexture;t.bindTexture(Z,ve),f(Z),t.unbindTexture()}}}let Ve=[],T=[];function Se(w){if(w.samples>0){if(Le(w)===!1){let b=w.textures,k=w.width,J=w.height,$=i.COLOR_BUFFER_BIT,Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(w),ue=b.length>1;if(ue)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let qe=n.get(b[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,$,i.NEAREST),c===!0&&(Ve.length=0,T.length=0,Ve.push(i.COLOR_ATTACHMENT0+_e),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ve.push(Z),T.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let qe=n.get(b[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ue(w){return Math.min(s.maxSamples,w.samples)}function Le(w){let b=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(w){let b=a.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function Ye(w,b){let k=w.colorSpace,J=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==ft&&k!==Wn&&(We.getTransfer(k)===tt?(J!==Nt||$!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ce(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=re,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Le}function Q1(i,e){function t(n,s=Wn){let r,a=We.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Pt)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===bh)return i.RGB;if(n===Nt)return i.RGBA;if(n===xh)return i.LUMINANCE;if(n===vh)return i.LUMINANCE_ALPHA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Va||n===Ga||n===Wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Xa||n===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Xa)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Ka||n===Za||n===Ja||n===Qa||n===$a||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===no)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===io)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===co||n===lo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pr)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===ho||n===uo||n===fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ro=class extends pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Gt=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},$1={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},e9=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t9=`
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

}`,Co=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new yt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:e9,fragmentShader:t9,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Po=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,_=new Co,m=t.getContextAttributes(),f=null,S=null,A=[],x=[],U=new Xe,E=null,R=new pt;R.viewport=new Ze;let P=new pt;P.viewport=new Ze;let M=[R,P],v=new Ro,C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let q=A[O];return q===void 0&&(q=new xs,A[O]=q),q.getTargetRaySpace()},this.getControllerGrip=function(O){let q=A[O];return q===void 0&&(q=new xs,A[O]=q),q.getGripSpace()},this.getHand=function(O){let q=A[O];return q===void 0&&(q=new xs,A[O]=q),q.getHandSpace()};function B(O){let q=x.indexOf(O.inputSource);if(q===-1)return;let ie=A[q];ie!==void 0&&(ie.update(O.inputSource,O.frame,l||a),ie.dispatchEvent({type:O.type,data:O.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let O=0;O<A.length;O++){let q=x[O];q!==null&&(x[O]=null,A[O].disconnect(q))}C=null,W=null,_.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,S=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Pn(p.framebufferWidth,p.framebufferHeight,{format:Nt,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,ie=null,te=null;m.depth&&(te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=m.stencil?Xi:zi,ie=m.stencil?qi:fi);let he={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(he),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Pn(d.textureWidth,d.textureHeight,{format:Nt,type:Cn,depthTexture:new Ar(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(O){for(let q=0;q<O.removed.length;q++){let ie=O.removed[q],te=x.indexOf(ie);te>=0&&(x[te]=null,A[te].disconnect(ie))}for(let q=0;q<O.added.length;q++){let ie=O.added[q],te=x.indexOf(ie);if(te===-1){for(let ge=0;ge<A.length;ge++)if(ge>=x.length){x.push(ie),te=ge;break}else if(x[ge]===null){x[ge]=ie,te=ge;break}if(te===-1)break}let he=A[te];he&&he.connect(ie)}}let H=new I,ee=new I;function X(O,q,ie){H.setFromMatrixPosition(q.matrixWorld),ee.setFromMatrixPosition(ie.matrixWorld);let te=H.distanceTo(ee),he=q.projectionMatrix.elements,ge=ie.projectionMatrix.elements,re=he[14]/(he[10]-1),Me=he[14]/(he[10]+1),ye=(he[9]+1)/he[5],Ve=(he[9]-1)/he[5],T=(he[8]-1)/he[0],Se=(ge[8]+1)/ge[0],Ue=re*T,Le=re*Se,Ae=te/(-T+Se),Ye=Ae*-T;if(q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ye),O.translateZ(Ae),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),he[10]===-1)O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Ce=re+Ae,w=Me+Ae,b=Ue-Ye,k=Le+(te-Ye),J=ye*Me/w*Ce,$=Ve*Me/w*Ce;O.projectionMatrix.makePerspective(b,k,J,$,Ce,w),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function oe(O,q){q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let q=O.near,ie=O.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(ie=_.depthFar)),v.near=P.near=R.near=q,v.far=P.far=R.far=ie,(C!==v.near||W!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,W=v.far),R.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;let te=O.parent,he=v.cameras;oe(v,te);for(let ge=0;ge<he.length;ge++)oe(he[ge],te);he.length===2?X(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),ce(O,v,te)};function ce(O,q,ie){ie===null?O.matrix.copy(q.matrixWorld):(O.matrix.copy(ie.matrixWorld),O.matrix.invert(),O.matrix.multiply(q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ki*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let L=null;function j(O,q){if(h=q.getViewerPose(l||a),g=q,h!==null){let ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let te=!1;ie.length!==v.cameras.length&&(v.cameras.length=0,te=!0);for(let ge=0;ge<ie.length;ge++){let re=ie[ge],Me=null;if(p!==null)Me=p.getViewport(re);else{let Ve=u.getViewSubImage(d,re);Me=Ve.viewport,ge===0&&(e.setRenderTargetTextures(S,Ve.colorTexture,d.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(S))}let ye=M[ge];ye===void 0&&(ye=new pt,ye.layers.enable(ge),ye.viewport=new Ze,M[ge]=ye),ye.matrix.fromArray(re.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(re.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Me.x,Me.y,Me.width,Me.height),ge===0&&(v.matrix.copy(ye.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),te===!0&&v.cameras.push(ye)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")){let ge=u.getDepthInformation(ie[0]);ge&&ge.isValid&&ge.texture&&_.init(e,ge,s.renderState)}}for(let ie=0;ie<A.length;ie++){let te=x[ie],he=A[ie];te!==null&&he!==void 0&&he.update(te,q,l||a)}L&&L(O,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let ne=new Ph;ne.setAnimationLoop(j),this.setAnimationLoop=function(O){L=O},this.dispose=function(){}}},oi=new fn,n9=new Fe;function i9(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ch(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,A,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,S,A):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ft&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ft&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=e.get(f),A=S.envMap,x=S.envMapRotation;A&&(m.envMap.value=A,oi.copy(x),oi.x*=-1,oi.y*=-1,oi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(n9.makeRotationFromEuler(oi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,S,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s9(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,A){let x=A.program;n.uniformBlockBinding(S,x)}function l(S,A){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let U=A.program;n.updateUBOMapping(S,U);let E=e.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function h(S){let A=u();S.__bindingPointIndex=A;let x=i.createBuffer(),U=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,U,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let A=s[S.id],x=S.uniforms,U=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,R=x.length;E<R;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,v=P.length;M<v;M++){let C=P[M];if(p(C,E,M,U)===!0){let W=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],z=0;for(let K=0;K<B.length;K++){let H=B[K],ee=_(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,W+z,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,z),z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,A,x,U){let E=S.value,R=A+"_"+x;if(U[R]===void 0)return typeof E=="number"||typeof E=="boolean"?U[R]=E:U[R]=E.clone(),!0;{let P=U[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return U[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(S){let A=S.uniforms,x=0,U=16;for(let R=0,P=A.length;R<P;R++){let M=Array.isArray(A[R])?A[R]:[A[R]];for(let v=0,C=M.length;v<C;v++){let W=M[v],B=Array.isArray(W.value)?W.value:[W.value];for(let z=0,K=B.length;z<K;z++){let H=B[z],ee=_(H),X=x%U,oe=X%ee.boundary,ce=X+oe;x+=oe,ce!==0&&U-ce<ee.storage&&(x+=U-ce),W.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=ee.storage}}}let E=x%U;return E>0&&(x+=U-E),S.__size=x,S.__cache={},this}function _(S){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),A}function m(S){let A=S.target;A.removeEventListener("dispose",m);let x=a.indexOf(A.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var wr=class{constructor(e={}){let{canvas:t=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,S=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ct,this.toneMapping=jn,this.toneMappingExposure=1;let x=this,U=!1,E=0,R=0,P=null,M=-1,v=null,C=new Ze,W=new Ze,B=null,z=new Pe(0),K=0,H=t.width,ee=t.height,X=1,oe=null,ce=null,L=new Ze(0,0,H,ee),j=new Ze(0,0,H,ee),ne=!1,O=new As,q=!1,ie=!1,te=new Fe,he=new Fe,ge=new I,re=new Ze,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ve(){return P===null?X:1}let T=n;function Se(y,N){return t.getContext(y,N)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),T===null){let N="webgl2";if(T=Se(N,y),T===null)throw Se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ue,Le,Ae,Ye,Ce,w,b,k,J,$,Z,ve,ue,_e,qe,se,be,Ie,De,xe,je,ke,nt,D;function de(){Ue=new vp(T),Ue.init(),ke=new Q1(T,Ue),Le=new pp(T,Ue,e,ke),Ae=new K1(T,Ue),Le.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),Ye=new Sp(T),Ce=new F1,w=new J1(T,Ue,Ae,Ce,Le,ke,Ye),b=new gp(x),k=new xp(x),J=new Cd(T),nt=new dp(T,J),$=new yp(T,J,Ye,nt),Z=new wp(T,$,J,Ye),De=new Ap(T,Le,w),se=new mp(Ce),ve=new N1(x,b,k,Ue,Le,nt,se),ue=new i9(x,Ce),_e=new B1,qe=new W1(Ue),Ie=new up(x,b,k,Ae,Z,p,c),be=new j1(x,Z,Le),D=new s9(T,Ye,Le,Ae),xe=new fp(T,Ue,Ye),je=new Mp(T,Ue,Ye),Ye.programs=ve.programs,x.capabilities=Le,x.extensions=Ue,x.properties=Ce,x.renderLists=_e,x.shadowMap=be,x.state=Ae,x.info=Ye}de();let Y=new Po(x,T);this.xr=Y,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let y=Ue.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ue.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(H,ee,!1))},this.getSize=function(y){return y.set(H,ee)},this.setSize=function(y,N,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,ee=N,t.width=Math.floor(y*X),t.height=Math.floor(N*X),V===!0&&(t.style.width=y+"px",t.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(H*X,ee*X).floor()},this.setDrawingBufferSize=function(y,N,V){H=y,ee=N,X=V,t.width=Math.floor(y*V),t.height=Math.floor(N*V),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(C)},this.getViewport=function(y){return y.copy(L)},this.setViewport=function(y,N,V,G){y.isVector4?L.set(y.x,y.y,y.z,y.w):L.set(y,N,V,G),Ae.viewport(C.copy(L).multiplyScalar(X).round())},this.getScissor=function(y){return y.copy(j)},this.setScissor=function(y,N,V,G){y.isVector4?j.set(y.x,y.y,y.z,y.w):j.set(y,N,V,G),Ae.scissor(W.copy(j).multiplyScalar(X).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){Ae.setScissorTest(ne=y)},this.setOpaqueSort=function(y){oe=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(y=!0,N=!0,V=!0){let G=0;if(y){let F=!1;if(P!==null){let ae=P.texture.format;F=ae===Qo||ae===Jo||ae===Zo}if(F){let ae=P.texture.type,pe=ae===Cn||ae===fi||ae===Ms||ae===qi||ae===jo||ae===Yo,we=Ie.getClearColor(),Te=Ie.getClearAlpha(),Ne=we.r,Be=we.g,Ee=we.b;pe?(g[0]=Ne,g[1]=Be,g[2]=Ee,g[3]=Te,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Ne,_[1]=Be,_[2]=Ee,_[3]=Te,T.clearBufferiv(T.COLOR,0,_))}else G|=T.COLOR_BUFFER_BIT}N&&(G|=T.DEPTH_BUFFER_BIT),V&&(G|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),_e.dispose(),qe.dispose(),Ce.dispose(),b.dispose(),k.dispose(),Z.dispose(),nt.dispose(),D.dispose(),ve.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Bc),Y.removeEventListener("sessionend",zc),ti.stop()};function Q(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let y=Ye.autoReset,N=be.enabled,V=be.autoUpdate,G=be.needsUpdate,F=be.type;de(),Ye.autoReset=y,be.enabled=N,be.autoUpdate=V,be.needsUpdate=G,be.type=F}function fe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Oe(y){let N=y.target;N.removeEventListener("dispose",Oe),lt(N)}function lt(y){St(y),Ce.remove(y)}function St(y){let N=Ce.get(y).programs;N!==void 0&&(N.forEach(function(V){ve.releaseProgram(V)}),y.isShaderMaterial&&ve.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,V,G,F,ae){N===null&&(N=Me);let pe=F.isMesh&&F.matrixWorld.determinant()<0,we=jh(y,N,V,G,F);Ae.setMaterial(G,pe);let Te=V.index,Ne=1;if(G.wireframe===!0){if(Te=$.getWireframeAttribute(V),Te===void 0)return;Ne=2}let Be=V.drawRange,Ee=V.attributes.position,Ke=Be.start*Ne,it=(Be.start+Be.count)*Ne;ae!==null&&(Ke=Math.max(Ke,ae.start*Ne),it=Math.min(it,(ae.start+ae.count)*Ne)),Te!==null?(Ke=Math.max(Ke,0),it=Math.min(it,Te.count)):Ee!=null&&(Ke=Math.max(Ke,0),it=Math.min(it,Ee.count));let rt=it-Ke;if(rt<0||rt===1/0)return;nt.setup(F,G,we,V,Te);let Ut,Je=xe;if(Te!==null&&(Ut=J.get(Te),Je=je,Je.setIndex(Ut)),F.isMesh)G.wireframe===!0?(Ae.setLineWidth(G.wireframeLinewidth*Ve()),Je.setMode(T.LINES)):Je.setMode(T.TRIANGLES);else if(F.isLine){let Re=G.linewidth;Re===void 0&&(Re=1),Ae.setLineWidth(Re*Ve()),F.isLineSegments?Je.setMode(T.LINES):F.isLineLoop?Je.setMode(T.LINE_LOOP):Je.setMode(T.LINE_STRIP)}else F.isPoints?Je.setMode(T.POINTS):F.isSprite&&Je.setMode(T.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Je.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Je.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Re=F._multiDrawStarts,_n=F._multiDrawCounts,Qe=F._multiDrawCount,Qt=Te?J.get(Te).bytesPerElement:1,vi=Ce.get(G).currentProgram.getUniforms();for(let kt=0;kt<Qe;kt++)vi.setValue(T,"_gl_DrawID",kt),Je.render(Re[kt]/Qt,_n[kt])}else if(F.isInstancedMesh)Je.renderInstances(Ke,rt,F.count);else if(V.isInstancedBufferGeometry){let Re=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_n=Math.min(V.instanceCount,Re);Je.renderInstances(Ke,rt,_n)}else Je.render(Ke,rt)};function $e(y,N,V){y.transparent===!0&&y.side===vt&&y.forceSinglePass===!1?(y.side=Ft,y.needsUpdate=!0,Fs(y,N,V),y.side=dn,y.needsUpdate=!0,Fs(y,N,V),y.side=vt):Fs(y,N,V)}this.compile=function(y,N,V=null){V===null&&(V=y),f=qe.get(V),f.init(N),A.push(f),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),y!==V&&y.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let G=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ae=F.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){let we=ae[pe];$e(we,V,F),G.add(we)}else $e(ae,V,F),G.add(ae)}),A.pop(),f=null,G},this.compileAsync=function(y,N,V=null){let G=this.compile(y,N,V);return new Promise(F=>{function ae(){if(G.forEach(function(pe){Ce.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){F(y);return}setTimeout(ae,10)}Ue.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Jt=null;function gn(y){Jt&&Jt(y)}function Bc(){ti.stop()}function zc(){ti.start()}let ti=new Ph;ti.setAnimationLoop(gn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(y){Jt=y,Y.setAnimationLoop(y),y===null?ti.stop():ti.start()},Y.addEventListener("sessionstart",Bc),Y.addEventListener("sessionend",zc),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,N,P),f=qe.get(y,A.length),f.init(N),A.push(f),he.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),O.setFromProjectionMatrix(he),ie=this.localClippingEnabled,q=se.init(this.clippingPlanes,ie),m=_e.get(y,S.length),m.init(),S.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ae=x.xr.getDepthSensingMesh();ae!==null&&Jr(ae,N,-1/0,x.sortObjects)}Jr(y,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(oe,ce),ye=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ye&&Ie.addToRenderList(m,y),this.info.render.frame++,q===!0&&se.beginShadows();let V=f.state.shadowsArray;be.render(V,y,N),q===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){let ae=N.cameras;if(F.length>0)for(let pe=0,we=ae.length;pe<we;pe++){let Te=ae[pe];Hc(G,F,y,Te)}ye&&Ie.render(y);for(let pe=0,we=ae.length;pe<we;pe++){let Te=ae[pe];kc(m,y,Te,Te.viewport)}}else F.length>0&&Hc(G,F,y,N),ye&&Ie.render(y),kc(m,y,N);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(x,y,N),nt.resetDefaultState(),M=-1,v=null,A.pop(),A.length>0?(f=A[A.length-1],q===!0&&se.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Jr(y,N,V,G){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||O.intersectsSprite(y)){G&&re.setFromMatrixPosition(y.matrixWorld).applyMatrix4(he);let pe=Z.update(y),we=y.material;we.visible&&m.push(y,pe,we,V,re.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||O.intersectsObject(y))){let pe=Z.update(y),we=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),re.copy(y.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),re.copy(pe.boundingSphere.center)),re.applyMatrix4(y.matrixWorld).applyMatrix4(he)),Array.isArray(we)){let Te=pe.groups;for(let Ne=0,Be=Te.length;Ne<Be;Ne++){let Ee=Te[Ne],Ke=we[Ee.materialIndex];Ke&&Ke.visible&&m.push(y,pe,Ke,V,re.z,Ee)}}else we.visible&&m.push(y,pe,we,V,re.z,null)}}let ae=y.children;for(let pe=0,we=ae.length;pe<we;pe++)Jr(ae[pe],N,V,G)}function kc(y,N,V,G){let F=y.opaque,ae=y.transmissive,pe=y.transparent;f.setupLightsView(V),q===!0&&se.setGlobalState(x.clippingPlanes,V),G&&Ae.viewport(C.copy(G)),F.length>0&&Ns(F,N,V),ae.length>0&&Ns(ae,N,V),pe.length>0&&Ns(pe,N,V),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Hc(y,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new Pn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Kt:Cn,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let ae=f.state.transmissionRenderTarget[G.id],pe=G.viewport||C;ae.setSize(pe.z,pe.w);let we=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(z),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),ye&&Ie.render(V);let Te=x.toneMapping;x.toneMapping=jn;let Ne=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),q===!0&&se.setGlobalState(x.clippingPlanes,G),Ns(y,V,G),w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ee=0,Ke=N.length;Ee<Ke;Ee++){let it=N[Ee],rt=it.object,Ut=it.geometry,Je=it.material,Re=it.group;if(Je.side===vt&&rt.layers.test(G.layers)){let _n=Je.side;Je.side=Ft,Je.needsUpdate=!0,Vc(rt,V,G,Ut,Je,Re),Je.side=_n,Je.needsUpdate=!0,Be=!0}}Be===!0&&(w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae))}x.setRenderTarget(we),x.setClearColor(z,K),Ne!==void 0&&(G.viewport=Ne),x.toneMapping=Te}function Ns(y,N,V){let G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ae=y.length;F<ae;F++){let pe=y[F],we=pe.object,Te=pe.geometry,Ne=G===null?pe.material:G,Be=pe.group;we.layers.test(V.layers)&&Vc(we,N,V,Te,Ne,Be)}}function Vc(y,N,V,G,F,ae){y.onBeforeRender(x,N,V,G,F,ae),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(x,N,V,G,y,ae),F.transparent===!0&&F.side===vt&&F.forceSinglePass===!1?(F.side=Ft,F.needsUpdate=!0,x.renderBufferDirect(V,N,G,F,y,ae),F.side=dn,F.needsUpdate=!0,x.renderBufferDirect(V,N,G,F,y,ae),F.side=vt):x.renderBufferDirect(V,N,G,F,y,ae),y.onAfterRender(x,N,V,G,F,ae)}function Fs(y,N,V){N.isScene!==!0&&(N=Me);let G=Ce.get(y),F=f.state.lights,ae=f.state.shadowsArray,pe=F.state.version,we=ve.getParameters(y,F.state,ae,N,V),Te=ve.getProgramCacheKey(we),Ne=G.programs;G.environment=y.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(y.isMeshStandardMaterial?k:b).get(y.envMap||G.environment),G.envMapRotation=G.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",Oe),Ne=new Map,G.programs=Ne);let Be=Ne.get(Te);if(Be!==void 0){if(G.currentProgram===Be&&G.lightsStateVersion===pe)return Wc(y,we),Be}else we.uniforms=ve.getUniforms(y),y.onBeforeCompile(we,x),Be=ve.acquireProgram(we,Te),Ne.set(Te,Be),G.uniforms=we.uniforms;let Ee=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ee.clippingPlanes=se.uniform),Wc(y,we),G.needsLights=Kh(y),G.lightsStateVersion=pe,G.needsLights&&(Ee.ambientLightColor.value=F.state.ambient,Ee.lightProbe.value=F.state.probe,Ee.directionalLights.value=F.state.directional,Ee.directionalLightShadows.value=F.state.directionalShadow,Ee.spotLights.value=F.state.spot,Ee.spotLightShadows.value=F.state.spotShadow,Ee.rectAreaLights.value=F.state.rectArea,Ee.ltc_1.value=F.state.rectAreaLTC1,Ee.ltc_2.value=F.state.rectAreaLTC2,Ee.pointLights.value=F.state.point,Ee.pointLightShadows.value=F.state.pointShadow,Ee.hemisphereLights.value=F.state.hemi,Ee.directionalShadowMap.value=F.state.directionalShadowMap,Ee.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ee.spotShadowMap.value=F.state.spotShadowMap,Ee.spotLightMatrix.value=F.state.spotLightMatrix,Ee.spotLightMap.value=F.state.spotLightMap,Ee.pointShadowMap.value=F.state.pointShadowMap,Ee.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Be,G.uniformsList=null,Be}function Gc(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Hi.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Wc(y,N){let V=Ce.get(y);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function jh(y,N,V,G,F){N.isScene!==!0&&(N=Me),w.resetTextureUnits();let ae=N.fog,pe=G.isMeshStandardMaterial?N.environment:null,we=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ft,Te=(G.isMeshStandardMaterial?k:b).get(G.envMap||pe),Ne=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Be=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ee=!!V.morphAttributes.position,Ke=!!V.morphAttributes.normal,it=!!V.morphAttributes.color,rt=jn;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(rt=x.toneMapping);let Ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Je=Ut!==void 0?Ut.length:0,Re=Ce.get(G),_n=f.state.lights;if(q===!0&&(ie===!0||y!==v)){let Xt=y===v&&G.id===M;se.setState(G,y,Xt)}let Qe=!1;G.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==_n.state.version||Re.outputColorSpace!==we||F.isBatchedMesh&&Re.batching===!1||!F.isBatchedMesh&&Re.batching===!0||F.isBatchedMesh&&Re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Re.instancing===!1||!F.isInstancedMesh&&Re.instancing===!0||F.isSkinnedMesh&&Re.skinning===!1||!F.isSkinnedMesh&&Re.skinning===!0||F.isInstancedMesh&&Re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Re.instancingMorph===!1&&F.morphTexture!==null||Re.envMap!==Te||G.fog===!0&&Re.fog!==ae||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==se.numPlanes||Re.numIntersection!==se.numIntersection)||Re.vertexAlphas!==Ne||Re.vertexTangents!==Be||Re.morphTargets!==Ee||Re.morphNormals!==Ke||Re.morphColors!==it||Re.toneMapping!==rt||Re.morphTargetsCount!==Je)&&(Qe=!0):(Qe=!0,Re.__version=G.version);let Qt=Re.currentProgram;Qe===!0&&(Qt=Fs(G,N,F));let vi=!1,kt=!1,ss=!1,at=Qt.getUniforms(),hn=Re.uniforms;if(Ae.useProgram(Qt.program)&&(vi=!0,kt=!0,ss=!0),G.id!==M&&(M=G.id,kt=!0),vi||v!==y){Ae.buffers.depth.getReversed()?(te.copy(y.projectionMatrix),ad(te),od(te),at.setValue(T,"projectionMatrix",te)):at.setValue(T,"projectionMatrix",y.projectionMatrix),at.setValue(T,"viewMatrix",y.matrixWorldInverse);let Fn=at.map.cameraPosition;Fn!==void 0&&Fn.setValue(T,ge.setFromMatrixPosition(y.matrixWorld)),Le.logarithmicDepthBuffer&&at.setValue(T,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&at.setValue(T,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,kt=!0,ss=!0)}if(F.isSkinnedMesh){at.setOptional(T,F,"bindMatrix"),at.setOptional(T,F,"bindMatrixInverse");let Xt=F.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),at.setValue(T,"boneTexture",Xt.boneTexture,w))}F.isBatchedMesh&&(at.setOptional(T,F,"batchingTexture"),at.setValue(T,"batchingTexture",F._matricesTexture,w),at.setOptional(T,F,"batchingIdTexture"),at.setValue(T,"batchingIdTexture",F._indirectTexture,w),at.setOptional(T,F,"batchingColorTexture"),F._colorsTexture!==null&&at.setValue(T,"batchingColorTexture",F._colorsTexture,w));let rs=V.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&De.update(F,V,Qt),(kt||Re.receiveShadow!==F.receiveShadow)&&(Re.receiveShadow=F.receiveShadow,at.setValue(T,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(hn.envMap.value=Te,hn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),kt&&(at.setValue(T,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&Yh(hn,ss),ae&&G.fog===!0&&ue.refreshFogUniforms(hn,ae),ue.refreshMaterialUniforms(hn,G,X,ee,f.state.transmissionRenderTarget[y.id]),Hi.upload(T,Gc(Re),hn,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Hi.upload(T,Gc(Re),hn,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&at.setValue(T,"center",F.center),at.setValue(T,"modelViewMatrix",F.modelViewMatrix),at.setValue(T,"normalMatrix",F.normalMatrix),at.setValue(T,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Xt=G.uniformsGroups;for(let Fn=0,On=Xt.length;Fn<On;Fn++){let qc=Xt[Fn];D.update(qc,Qt),D.bind(qc,Qt)}}return Qt}function Yh(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Kh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,N,V){Ce.get(y.texture).__webglTexture=N,Ce.get(y.depthTexture).__webglTexture=V;let G=Ce.get(y);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){let V=Ce.get(y);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,V=0){P=y,E=N,R=V;let G=!0,F=null,ae=!1,pe=!1;if(y){let Te=Ce.get(y);if(Te.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(T.FRAMEBUFFER,null),G=!1;else if(Te.__webglFramebuffer===void 0)w.setupRenderTarget(y);else if(Te.__hasExternalTextures)w.rebindTextures(y,Ce.get(y.texture).__webglTexture,Ce.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ee=y.depthTexture;if(Te.__boundDepthTexture!==Ee){if(Ee!==null&&Ce.has(Ee)&&(y.width!==Ee.image.width||y.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(y)}}let Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(pe=!0);let Be=Ce.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?F=Be[N][V]:F=Be[N],ae=!0):y.samples>0&&w.useMultisampledRTT(y)===!1?F=Ce.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[V]:F=Be,C.copy(y.viewport),W.copy(y.scissor),B=y.scissorTest}else C.copy(L).multiplyScalar(X).floor(),W.copy(j).multiplyScalar(X).floor(),B=ne;if(Ae.bindFramebuffer(T.FRAMEBUFFER,F)&&G&&Ae.drawBuffers(y,F),Ae.viewport(C),Ae.scissor(W),Ae.setScissorTest(B),ae){let Te=Ce.get(y.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,V)}else if(pe){let Te=Ce.get(y.texture),Ne=N||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.__webglTexture,V||0,Ne)}M=-1},this.readRenderTargetPixels=function(y,N,V,G,F,ae,pe){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ce.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pe!==void 0&&(we=we[pe]),we){Ae.bindFramebuffer(T.FRAMEBUFFER,we);try{let Te=y.texture,Ne=Te.format,Be=Te.type;if(!Le.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-G&&V>=0&&V<=y.height-F&&T.readPixels(N,V,G,F,ke.convert(Ne),ke.convert(Be),ae)}finally{let Te=P!==null?Ce.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(T.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(y,N,V,G,F,ae,pe){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ce.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pe!==void 0&&(we=we[pe]),we){let Te=y.texture,Ne=Te.format,Be=Te.type;if(!Le.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-G&&V>=0&&V<=y.height-F){Ae.bindFramebuffer(T.FRAMEBUFFER,we);let Ee=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ee),T.bufferData(T.PIXEL_PACK_BUFFER,ae.byteLength,T.STREAM_READ),T.readPixels(N,V,G,F,ke.convert(Ne),ke.convert(Be),0);let Ke=P!==null?Ce.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(T.FRAMEBUFFER,Ke);let it=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await rd(T,it,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ee),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ae),T.deleteBuffer(Ee),T.deleteSync(it),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,V=0){y.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);let G=Math.pow(2,-V),F=Math.floor(y.image.width*G),ae=Math.floor(y.image.height*G),pe=N!==null?N.x:0,we=N!==null?N.y:0;w.setTexture2D(y,0),T.copyTexSubImage2D(T.TEXTURE_2D,V,0,0,pe,we,F,ae),Ae.unbindTexture()},this.copyTextureToTexture=function(y,N,V=null,G=null,F=0){y.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,y=arguments[1],N=arguments[2],F=arguments[3]||0,V=null);let ae,pe,we,Te,Ne,Be,Ee,Ke,it,rt=y.isCompressedTexture?y.mipmaps[F]:y.image;V!==null?(ae=V.max.x-V.min.x,pe=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,Te=V.min.x,Ne=V.min.y,Be=V.isBox3?V.min.z:0):(ae=rt.width,pe=rt.height,we=rt.depth||1,Te=0,Ne=0,Be=0),G!==null?(Ee=G.x,Ke=G.y,it=G.z):(Ee=0,Ke=0,it=0);let Ut=ke.convert(N.format),Je=ke.convert(N.type),Re;N.isData3DTexture?(w.setTexture3D(N,0),Re=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Re=T.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Re=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);let _n=T.getParameter(T.UNPACK_ROW_LENGTH),Qe=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Qt=T.getParameter(T.UNPACK_SKIP_PIXELS),vi=T.getParameter(T.UNPACK_SKIP_ROWS),kt=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,rt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,rt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Te),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ne),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Be);let ss=y.isDataArrayTexture||y.isData3DTexture,at=N.isDataArrayTexture||N.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let hn=Ce.get(y),rs=Ce.get(N),Xt=Ce.get(hn.__renderTarget),Fn=Ce.get(rs.__renderTarget);Ae.bindFramebuffer(T.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<we;On++)ss&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ce.get(y).__webglTexture,F,Be+On),y.isDepthTexture?(at&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,F,it+On),T.blitFramebuffer(Te,Ne,ae,pe,Ee,Ke,ae,pe,T.DEPTH_BUFFER_BIT,T.NEAREST)):at?T.copyTexSubImage3D(Re,F,Ee,Ke,it+On,Te,Ne,ae,pe):T.copyTexSubImage2D(Re,F,Ee,Ke,it+On,Te,Ne,ae,pe);Ae.bindFramebuffer(T.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else at?y.isDataTexture||y.isData3DTexture?T.texSubImage3D(Re,F,Ee,Ke,it,ae,pe,we,Ut,Je,rt.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(Re,F,Ee,Ke,it,ae,pe,we,Ut,rt.data):T.texSubImage3D(Re,F,Ee,Ke,it,ae,pe,we,Ut,Je,rt):y.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,F,Ee,Ke,ae,pe,Ut,Je,rt.data):y.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,F,Ee,Ke,rt.width,rt.height,Ut,rt.data):T.texSubImage2D(T.TEXTURE_2D,F,Ee,Ke,ae,pe,Ut,Je,rt);T.pixelStorei(T.UNPACK_ROW_LENGTH,_n),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Qe),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Qt),T.pixelStorei(T.UNPACK_SKIP_ROWS,vi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,kt),F===0&&N.generateMipmaps&&T.generateMipmap(Re),Ae.unbindTexture()},this.copyTextureToTexture3D=function(y,N,V=null,G=null,F=0){return y.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,y=arguments[2],N=arguments[3],F=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,V,G,F)},this.initRenderTarget=function(y){Ce.get(y).__webglFramebuffer===void 0&&w.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?w.setTextureCube(y,0):y.isData3DTexture?w.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?w.setTexture2DArray(y,0):w.setTexture2D(y,0),Ae.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,Ae.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var Tr=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=po,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rt=new I,Ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),s=et(s,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var jl=new I,Yl=new Ze,Kl=new Ze,r9=new I,Zl=new Fe,ir=new I,Ta=new Wt,Jl=new Fe,Ea=new Zi,Er=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zc,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ot),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ir),this.boundingBox.expandByPoint(ir)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ir),this.boundingSphere.expandByPoint(ir)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(s),e.ray.intersectsSphere(Ta)!==!1&&(Jl.copy(s).invert(),Ea.copy(e.ray).applyMatrix4(Jl),!(this.boundingBox!==null&&Ea.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ea)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Yl.fromBufferAttribute(s.attributes.skinIndex,e),Kl.fromBufferAttribute(s.attributes.skinWeight,e),jl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Kl.getComponent(r);if(a!==0){let o=Yl.getComponent(r);Zl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(r9.copy(jl).applyMatrix4(Zl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Es=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},mi=class extends yt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Tt,h=Tt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ql=new Fe,a9=new Fe,Rr=class i{constructor(e=[],t=[]){this.uuid=an(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:a9;Ql.multiplyMatrices(o,t[r]),Ql.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mi(t,e,e,Nt,Pt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Es),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},gi=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ni=new Fe,$l=new Fe,sr=[],eh=new Ot,o9=new Fe,hs=new ot,us=new Wt,Cr=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o9)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),eh.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),us.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),e.ray.intersectsSphere(us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ni),$l.multiplyMatrices(n,Ni),hs.matrixWorld=$l,hs.raycast(e,sr);for(let a=0,o=sr.length;a<o;a++){let c=sr[a];c.instanceId=r,c.object=this,t.push(c)}sr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(s*this.count),s,this.count,Ko,Pt));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rs=class extends Bt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pr=new I,Ir=new I,th=new Fe,ds=new Zi,rr=new Wt,Ra=new I,nh=new I,es=class extends ut{constructor(e=new zt,t=new Rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pr.fromBufferAttribute(t,s-1),Ir.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pr.distanceTo(Ir);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=r,e.ray.intersectsSphere(rr)===!1)return;th.copy(s).invert(),ds.copy(e.ray).applyMatrix4(th);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){let f=h.getX(_),S=h.getX(_+1),A=ar(this,e,ds,c,f,S);A&&t.push(A)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=ar(this,e,ds,c,_,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){let f=ar(this,e,ds,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=ar(this,e,ds,c,g-1,p);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ar(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Pr.fromBufferAttribute(a,s),Ir.fromBufferAttribute(a,r),t.distanceSqToSegment(Pr,Ir,Ra,nh)>n)return;Ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ra);if(!(c<e.near||c>e.far))return{distance:c,point:nh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ih=new I,sh=new I,Lr=class extends es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ih.fromBufferAttribute(t,s),sh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ih.distanceTo(sh);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dr=class extends es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Cs=class extends Bt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rh=new Fe,Io=new Zi,or=new Wt,cr=new I,Ur=class extends ut{constructor(e=new zt,t=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(s),or.radius+=r,e.ray.intersectsSphere(or)===!1)return;rh.copy(s).invert(),Io.copy(e.ray).applyMatrix4(rh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,_=p;g<_;g++){let m=l.getX(g);cr.fromBufferAttribute(u,m),ah(cr,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)cr.fromBufferAttribute(u,g),ah(cr,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ah(i,e,t,n,s,r,a){let o=Io.distanceSqToPoint(i);if(o<t){let c=new I;Io.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Nr=class extends yt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fr=class extends Bt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var In=class extends Bt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qt=class extends In{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function lr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function c9(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function l9(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function oh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Nh(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Kn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-n;break;case $c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,c=2*n-t;break;case $c:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,A=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let U=0;U!==o;++U)r[U]=f*a[h+U]+S*a[l+U]+A*a[c+U]+x*a[u+U];return r}},Do=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Uo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ji:t=this.InterpolantFactoryMethodDiscrete;break;case Yi:t=this.InterpolantFactoryMethodLinear;break;case $r:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ji;case this.InterpolantFactoryMethodLinear:return Yi;case this.InterpolantFactoryMethodSmooth:return $r}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&c9(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$r,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yt.prototype.TimeBufferType=Float32Array;Yt.prototype.ValueBufferType=Float32Array;Yt.prototype.DefaultInterpolation=Yi;var Zn=class extends Yt{constructor(e,t,n){super(e,t,n)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=ji;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Yt{};Or.prototype.ValueTypeName="color";var Ln=class extends Yt{};Ln.prototype.ValueTypeName="number";var No=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Lt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Dn=class extends Yt{InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};Dn.prototype.ValueTypeName="quaternion";Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Yt{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=ji;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Un=class extends Yt{};Un.prototype.ValueTypeName="vector";var Br=class{constructor(e="",t=-1,n=[],s=Iu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=an(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(u9(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Yt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=l9(c);c=oh(c,1,h),l=oh(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ln(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,_){if(p.length!==0){let m=[],f=[];Nh(p,m,f,g),m.length!==0&&_.push(new u(d,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)p[d[g].morphTargets[_]]=-1;for(let _ in p){let m=[],f=[];for(let S=0;S!==d[g].morphTargets.length;++S){let A=d[g];m.push(A.time),f.push(A.morphTarget===_?1:0)}s.push(new Ln(".morphTargetInfluence["+_+"]",m,f))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n(Un,p+".position",d,"pos",s),n(Dn,p+".quaternion",d,"rot",s),n(Un,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function h9(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ln;case"vector":case"vector2":case"vector3":case"vector4":return Un;case"color":return Or;case"quaternion":return Dn;case"bool":case"boolean":return Zn;case"string":return Jn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function u9(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=h9(i.type);if(i.times===void 0){let t=[],n=[];Nh(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var qn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},d9=new Fo,mn=class{constructor(e){this.manager=e!==void 0?e:d9,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sn={},Oo=class extends Error{constructor(e,t){super(e),this.response=t}},ts=class extends mn{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Sn[e]!==void 0){Sn[e].push({onLoad:t,onProgress:n,onError:s});return}Sn[e]=[],Sn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Sn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,_=0,m=new ReadableStream({start(f){S();function S(){u.read().then(({done:A,value:x})=>{if(A)f.close();else{_+=x.byteLength;let U=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let E=0,R=h.length;E<R;E++){let P=h[E];P.onProgress&&P.onProgress(U)}f.enqueue(x),S()}},A=>{f.error(A)})}}});return new Response(m)}else throw new Oo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{qn.add(e,l);let h=Sn[e];delete Sn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Sn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Sn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Bo=class extends mn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qn.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ss("img");function c(){h(),qn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var zr=class extends mn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new mi,o=new ts(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:sn,a.wrapT=l.wrapT!==void 0?l.wrapT:sn,a.magFilter=l.magFilter!==void 0?l.magFilter:ht,a.minFilter=l.minFilter!==void 0?l.minFilter:ht,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=rn),l.mipmapCount===1&&(a.minFilter=ht),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,s),a}},Qn=class extends mn{constructor(e){super(e)}load(e,t,n,s){let r=new yt,a=new Bo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ps=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ca=new Fe,ch=new I,lh=new I,Is=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(ch),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),Ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zo=class extends Is{constructor(){super(new pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ki*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},kr=class extends Ps{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},hh=new Fe,fs=new I,Pa=new I,ko=class extends Is{constructor(){super(new pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fs.setFromMatrixPosition(e.matrixWorld),n.position.copy(fs),Pa.copy(n.position),Pa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pa),n.updateMatrixWorld(),s.makeTranslation(-fs.x,-fs.y,-fs.z),hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh)}},Hr=class extends Ps{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ko}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ho=class extends Is{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Ho}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $n=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vr=class extends mn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qn.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return qn.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),qn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});qn.add(e,c),r.manager.itemStart(e)}};var tc="\\[\\]\\.:\\/",f9=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",p9="[^"+tc.replace("\\.","")+"]",m9=/((?:WC+[\/:])*)/.source.replace("WC",nc),g9=/(WCOD+)?/.source.replace("WCOD",p9),_9=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),b9=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),x9=new RegExp("^"+m9+g9+_9+b9+"$"),v9=["material","materials","bones","map"],Vo=class{constructor(e,t,n){let s=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f9,"")}static parseTrackName(e){let t=x9.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v9.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Vo;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k9=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function ic(i,e){if(e===Sh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ls||e===Wr){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ls)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var jr=class extends mn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hc(t)}),this.register(function(t){return new uc(t)}),this.register(function(t){return new vc(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new mc(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new lc(t)}),this.register(function(t){return new _c(t)}),this.register(function(t){return new dc(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new bc(t)}),this.register(function(t){return new oc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new Ac(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=$n.extractUrlBase(e);a=$n.resolveURL(l,this.path)}else a=$n.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ts(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===kh){try{a[Ge.KHR_BINARY_GLTF]=new wc(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Ge.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Lc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ge.KHR_MATERIALS_UNLIT:a[u]=new cc;break;case Ge.KHR_DRACO_MESH_COMPRESSION:a[u]=new Tc(r,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:a[u]=new Ec;break;case Ge.KHR_MESH_QUANTIZATION:a[u]=new Rc;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function y9(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},oc=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ft);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new _i(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hr(h),l.distance=u;break;case"spot":l=new kr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Nn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},cc=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Et}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ft),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ct))}return Promise.all(s)}},lc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},hc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Xe(o,o)}return Promise.all(r)}},uc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},dc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},fc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],ft)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ct)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},pc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},mc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(o[0],o[1],o[2],ft),Promise.all(r)}},gc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},_c=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(o[0],o[1],o[2],ft),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,ct)),Promise.all(r)}},bc=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},xc=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},vc=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},yc=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mc=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Sc=class{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},Ac=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Zt.TRIANGLES&&l.mode!==Zt.TRIANGLE_STRIP&&l.mode!==Zt.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let g of u){let _=new Fe,m=new I,f=new Lt,S=new I(1,1,1),A=new Cr(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,x),c.SCALE&&S.fromBufferAttribute(c.SCALE,x),A.setMatrixAt(x,_.compose(m,f,S));for(let x in c)if(x==="_COLOR_0"){let U=c[x];A.instanceColor=new gi(U.array,U.itemSize,U.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);ut.prototype.copy.call(A,g),this.parser.assignFinalMaterial(A),p.push(A)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},kh="glTF",Us=12,Fh={JSON:1313821514,BIN:5130562},wc=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Us),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Us,r=new DataView(e,Us),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Fh.JSON){let l=new Uint8Array(e,Us+a,o);this.content=n.decode(l)}else if(c===Fh.BIN){let l=Us+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Pc[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Pc[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=is[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let _=p.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(p)},o,l,ft,d)})})}},Ec=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Rc=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},Yr=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,g=e*l,_=g-l,m=-2*p+3*d,f=p-d,S=1-m,A=f-d+u;for(let x=0;x!==o;x++){let U=a[_+x+o],E=a[_+x+c]*h,R=a[g+x+o],P=a[g+x]*h;r[x]=S*U+A*E+m*R+f*P}return r}},M9=new Lt,Cc=class extends Yr{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return M9.fromArray(r).normalize().toArray(r),r}},Zt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Oh={9728:Tt,9729:ht,9984:qo,9985:gs,9986:Fi,9987:rn},Bh={33071:sn,33648:ys,10497:di},sc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S9={CUBICSPLINE:void 0,LINEAR:Yi,STEP:ji},rc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A9(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new In({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dn})),i.DefaultMaterial}function bi(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Nn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function w9(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function T9(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function E9(i){let e,t=i.extensions&&i.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ac(t.attributes):e=i.indices+":"+ac(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ac(i.targets[n]);return e}function ac(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ic(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R9(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var C9=new Fe,Lc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new y9,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Qn(this.options.manager):this.textureLoader=new Vr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ts(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return bi(r,o,s),Nn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load($n.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=sc[s.type],o=is[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new mt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=sc[s.type],l=is[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(p&&p!==u){let f=Math.floor(d/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,A=t.cache.get(S);A||(_=new l(o,f*p,s.count*p/h),A=new ws(_,p/h),t.cache.add(S,A)),m=new Ts(A,c,d%p/h,g)}else o===null?_=new l(s.count*c):_=new l(o,d,s.count*c),m=new mt(_,c,g);if(s.sparse!==void 0){let f=sc.SCALAR,S=is[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,U=new S(a[1],A,s.sparse.count*f),E=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,P=U.length;R<P;R++){let M=U[R];if(m.setX(M,E[R*c]),c>=2&&m.setY(M,E[R*c+1]),c>=3&&m.setZ(M,E[R*c+2]),c>=4&&m.setW(M,E[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Oh[d.magFilter]||ht,h.minFilter=Oh[d.minFilter]||rn,h.wrapS=Bh[d.wrapS]||di,h.wrapT=Bh[d.wrapT]||di,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tt&&h.minFilter!==ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new yt(_);m.needsUpdate=!0,d(m)}),t.load($n.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Nn(u,a),u.userData.mimeType=a.mimeType||R9(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Cs,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Rs,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return In}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ge.KHR_MATERIALS_UNLIT]){let u=s[Ge.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ft),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,ct)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=vt);let h=r.alphaMode||rc.OPAQUE;if(h===rc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===rc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Et&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Et&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Et){let u=r.emissiveFactor;o.emissive=new Pe().setRGB(u[0],u[1],u[2],ft)}return r.emissiveTexture!==void 0&&a!==Et&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ct)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Nn(u,r),t.associations.set(u,{materials:e}),r.extensions&&bi(s,u,r),u})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return zh(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=E9(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=zh(new zt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?A9(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let _=h[p],m=a[p],f,S=l[p];if(m.mode===Zt.TRIANGLES||m.mode===Zt.TRIANGLE_STRIP||m.mode===Zt.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Er(_,S):new ot(_,S),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Zt.TRIANGLE_STRIP?f.geometry=ic(f.geometry,Wr):m.mode===Zt.TRIANGLE_FAN&&(f.geometry=ic(f.geometry,Ls));else if(m.mode===Zt.LINES)f=new Lr(_,S);else if(m.mode===Zt.LINE_STRIP)f=new es(_,S);else if(m.mode===Zt.LINE_LOOP)f=new Dr(_,S);else if(m.mode===Zt.POINTS)f=new Ur(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&T9(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Nn(f,r),m.extensions&&bi(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&bi(s,u[0],r),u[0];let d=new Gt;r.extensions&&bi(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pt(Th.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Qi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Nn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Fe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Rr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],_=p.target,m=_.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",S)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],_=u[3],m=u[4],f=[];for(let S=0,A=d.length;S<A;S++){let x=d[S],U=p[S],E=g[S],R=_[S],P=m[S];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let M=n._createAnimationTracks(x,U,E,R,P);if(M)for(let v=0;v<M.length;v++)f.push(M[v])}return new Br(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,C9)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Es:l.length>1?h=new Gt:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Nn(h,r),r.extensions&&bi(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Gt;n.name&&(r.name=s.createUniqueName(n.name)),Nn(r,n),n.extensions&&bi(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Bt||d instanceof yt)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];ei[r.path]===ei.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(ei[r.path]){case ei.weights:l=Ln;break;case ei.rotation:l=Dn;break;case ei.position:case ei.scale:l=Un;break;default:n.itemSize===1?l=Ln:l=Un;break}let h=s.interpolation!==void 0?S9[s.interpolation]:Yi,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+ei[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ic(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Dn?Cc:Yr;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function P9(i,e,t){let n=e.attributes,s=new Ot;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=Ic(is[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let _=Ic(is[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Wt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function zh(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Pc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return We.workingColorSpace!==ft&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),Nn(i,e),P9(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?w9(i,e.targets,t):i})}var Kr=class extends zr{constructor(e){super(e),this.type=Kt}parse(e){let a=function(P,M){switch(P){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},u=function(P,M,v){M=M||1024;let W=P.pos,B=-1,z=0,K="",H=String.fromCharCode.apply(null,new Uint16Array(P.subarray(W,W+128)));for(;0>(B=H.indexOf(`
`))&&z<M&&W<P.byteLength;)K+=H,z+=H.length,W+=128,H+=String.fromCharCode.apply(null,new Uint16Array(P.subarray(W,W+128)));return-1<B?(v!==!1&&(P.pos+=z+B+1),K+H.slice(0,B)):!1},d=function(P){let M=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,W=/^\s*FORMAT=(\S+)\s*$/,B=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,z={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},K,H;for((P.pos>=P.byteLength||!(K=u(P)))&&a(1,"no header found"),(H=K.match(M))||a(3,"bad initial token"),z.valid|=1,z.programtype=H[1],z.string+=K+`
`;K=u(P),K!==!1;){if(z.string+=K+`
`,K.charAt(0)==="#"){z.comments+=K+`
`;continue}if((H=K.match(v))&&(z.gamma=parseFloat(H[1])),(H=K.match(C))&&(z.exposure=parseFloat(H[1])),(H=K.match(W))&&(z.valid|=2,z.format=H[1]),(H=K.match(B))&&(z.valid|=4,z.height=parseInt(H[1],10),z.width=parseInt(H[2],10)),z.valid&2&&z.valid&4)break}return z.valid&2||a(3,"missing format specifier"),z.valid&4||a(3,"missing image size specifier"),z},p=function(P,M,v){let C=M;if(C<8||C>32767||P[0]!==2||P[1]!==2||P[2]&128)return new Uint8Array(P);C!==(P[2]<<8|P[3])&&a(3,"wrong scanline width");let W=new Uint8Array(4*M*v);W.length||a(4,"unable to allocate buffer space");let B=0,z=0,K=4*C,H=new Uint8Array(4),ee=new Uint8Array(K),X=v;for(;X>0&&z<P.byteLength;){z+4>P.byteLength&&a(1),H[0]=P[z++],H[1]=P[z++],H[2]=P[z++],H[3]=P[z++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=C)&&a(3,"bad rgbe scanline format");let oe=0,ce;for(;oe<K&&z<P.byteLength;){ce=P[z++];let j=ce>128;if(j&&(ce-=128),(ce===0||oe+ce>K)&&a(3,"bad scanline data"),j){let ne=P[z++];for(let O=0;O<ce;O++)ee[oe++]=ne}else ee.set(P.subarray(z,z+ce),oe),oe+=ce,z+=ce}let L=C;for(let j=0;j<L;j++){let ne=0;W[B]=ee[j+ne],ne+=C,W[B+1]=ee[j+ne],ne+=C,W[B+2]=ee[j+ne],ne+=C,W[B+3]=ee[j+ne],B+=4}X--}return W},g=function(P,M,v,C){let W=P[M+3],B=Math.pow(2,W-128)/255;v[C+0]=P[M+0]*B,v[C+1]=P[M+1]*B,v[C+2]=P[M+2]*B,v[C+3]=1},_=function(P,M,v,C){let W=P[M+3],B=Math.pow(2,W-128)/255;v[C+0]=Ds.toHalfFloat(Math.min(P[M+0]*B,65504)),v[C+1]=Ds.toHalfFloat(Math.min(P[M+1]*B,65504)),v[C+2]=Ds.toHalfFloat(Math.min(P[M+2]*B,65504)),v[C+3]=Ds.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let f=d(m),S=f.width,A=f.height,x=p(m.subarray(m.pos),S,A),U,E,R;switch(this.type){case Pt:R=x.length/4;let P=new Float32Array(R*4);for(let v=0;v<R;v++)g(x,v*4,P,v*4);U=P,E=Pt;break;case Kt:R=x.length/4;let M=new Uint16Array(R*4);for(let v=0;v<R;v++)_(x,v*4,M,v*4);U=M,E=Kt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:S,height:A,data:U,header:f.string,gamma:f.gamma,exposure:f.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case Pt:case Kt:a.colorSpace=ft,a.minFilter=ht,a.magFilter=ht,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}};var Hh=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var S=new Uint8Array(f.length),A=0;A<f.length;++A){var x=f.charCodeAt(A);S[A]=x>96?x-97:x>64?x-39:x+4}for(var U=0,A=0;A<f.length;++A)S[U++]=S[A]<60?n[S[A]]:(S[A]-60)*64+S[++A];return S.buffer.slice(0,U)}function c(f,S,A,x,U,E){var R=r.exports.sbrk,P=A+3&-4,M=R(P*x),v=R(U.length),C=new Uint8Array(r.exports.memory.buffer);C.set(U,v);var W=f(M,A,x,v,U.length);if(W==0&&E&&E(M,P,x),S.set(C.subarray(M,M+A*x)),R(M-R(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var S={object:new Worker(f),pending:0,requests:{}};return S.object.onmessage=function(A){var x=A.data;S.pending-=x.count,S.requests[x.id][x.action](x.value),delete S.requests[x.id]},S}function g(f){for(var S="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),A=new Blob([S],{type:"text/javascript"}),x=URL.createObjectURL(A),U=0;U<f;++U)u[U]=p(x);URL.revokeObjectURL(x)}function _(f,S,A,x,U){for(var E=u[0],R=1;R<u.length;++R)u[R].pending<E.pending&&(E=u[R]);return new Promise(function(P,M){var v=new Uint8Array(A),C=d++;E.pending+=f,E.requests[C]={resolve:P,reject:M},E.object.postMessage({id:C,count:f,size:S,source:v,mode:x,filter:U},[v.buffer])})}function m(f){a.then(function(){var S=f.data;try{var A=new Uint8Array(S.count*S.size);c(r.exports[S.mode],A,S.count,S.size,S.source,r.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:A},[A.buffer])}catch(x){self.postMessage({id:S.id,count:S.count,action:"reject",value:x})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,S,A,x,U){c(r.exports.meshopt_decodeVertexBuffer,f,S,A,x,r.exports[l[U]])},decodeIndexBuffer:function(f,S,A,x){c(r.exports.meshopt_decodeIndexBuffer,f,S,A,x)},decodeIndexSequence:function(f,S,A,x){c(r.exports.meshopt_decodeIndexSequence,f,S,A,x)},decodeGltfBuffer:function(f,S,A,x,U,E){c(r.exports[h[U]],f,S,A,x,r.exports[l[E]])},decodeGltfBufferAsync:function(f,S,A,x,U){return u.length>0?_(f,S,A,h[x],l[U]):a.then(function(){var E=new Uint8Array(f*S);return c(r.exports[h[x]],E,f,S,A,r.exports[l[U]]),E})}}})();var Dc={m_walk_neutral_01:{q:{Bip01_Pelvis:[7546,6560,-13,15,-7514,-6597,-15,17,-7476,-6640,-48,53,-7437,-6682,-80,90,-7404,-6718,-108,122,-7380,-6744,-126,141,-7371,-6754,-131,143,-7382,-6742,-113,119,-7411,-6712,-76,70,-7449,-6671,-30,10,7488,6626,-16,50,7523,6586,-52,96,7545,6560,-68,116,7555,6549,-58,101,7558,6546,-29,61,7557,6548,11,8,-7552,-6553,-51,47,-7548,-6557,-83,90,-7546,-6559,-96,111,-7546,-6559,-86,101,-7546,-6560,-59,70,-7546,-6560,-22,28,7546,6560,-14,15,7546,6560,-41,47,7546,6560,-51,58,7546,6560,-37,43,7546,6560,-6,7,-7546,-6560,-34,39,-7546,-6560,-74,85,-7545,-6559,-106,122,-7545,-6559,-120,139,-7545,-6559,-116,133,-7545,-6559,-99,113,-7546,-6560,-73,84,-7546,-6560,-43,49,-7546,-6560,-13,15,7546,6560,-13,15],Bip01_Spine:[217,-37,-220,9994,149,-63,-209,9996,72,-95,-196,9996,-4,-129,-185,9996,-72,-157,-175,9996,-121,-170,-169,9995,-144,-161,-169,9995,-130,-116,-175,9996,-85,-39,-187,9997,-21,53,-202,9997,48,141,-220,9995,109,205,-236,9994,147,230,-246,9992,158,201,-250,9993,152,131,-247,9994,138,38,-242,9995,120,-56,-238,9995,107,-132,-238,9995,105,-170,-245,9994,117,-160,-263,9994,139,-117,-291,9993,165,-55,-324,9992,189,9,-354,9991,205,59,-377,9990,207,79,-385,9989,189,61,-374,9990,155,18,-349,9992,113,-40,-316,9993,71,-99,-281,9994,39,-147,-251,9995,27,-173,-230,9995,37,-172,-220,9995,63,-156,-216,9995,99,-129,-215,9995,140,-97,-217,9995,181,-64,-220,9995,217,-37,-220,9994],Bip01_L_Thigh:[207,9994,223,30,215,9996,118,40,140,9998,25,60,2,9998,-70,87,-189,9995,-174,117,-183,9996,-57,120,-193,9996,35,117,-241,9995,92,108,-320,9993,121,95,-396,9990,131,80,-429,9989,138,61,-349,9992,149,30,-34,9998,95,14,510,9986,83,17,1266,9918,108,49,1987,9798,154,76,2368,9712,201,68,2571,9659,244,56,2723,9617,260,58,2757,9607,278,58,2856,9576,336,56,2938,9549,410,65,2894,9559,479,89,2723,9606,525,120,2463,9675,535,141,2439,9682,526,133,2329,9712,459,123,2208,9744,385,111,2090,9773,310,98,1922,9806,342,100,1800,9828,361,98,1645,9856,356,96,1450,9887,339,90,1221,9919,313,82,951,9949,281,69,629,9976,250,51,207,9994,224,30],Bip01_L_Calf:[0,0,-925,9956,0,0,-1281,9917,0,0,-1456,9892,0,0,-1504,9885,0,0,-1464,9891,0,0,-1807,9834,0,0,-2143,9767,0,0,-2446,9695,0,0,-2715,9623,0,0,-2967,9549,0,0,-3212,9469,0,0,-3458,9382,0,0,-4420,8969,0,0,-5281,8491,0,0,-5942,8042,0,0,-6257,7799,0,0,-6060,7953,0,0,-5530,8330,0,0,-4777,8784,0,0,-3938,9191,0,0,-3412,9399,0,0,-2857,9582,0,0,-2149,9765,0,0,-1398,9901,0,0,-949,9954,0,0,-1370,9905,0,0,-1613,9868,0,0,-1827,9831,0,0,-2052,9786,0,0,-2143,9767,0,0,-2289,9733,0,0,-2329,9724,0,0,-2261,9740,0,0,-2099,9776,0,0,-1845,9827,0,0,-1481,9889,0,0,-925,9956],Bip01_L_Foot:[543,67,707,9959,415,94,1050,9935,295,119,1302,9909,173,144,1493,9884,45,174,1625,9864,70,197,1715,9849,74,226,1699,9851,52,257,1582,9870,7,287,1357,9902,-51,310,975,9946,-100,316,350,9987,-107,266,-761,9966,-147,96,-662,9976,-141,-43,-794,9966,-168,-74,-374,9990,-195,-52,90,9997,-201,-23,497,9985,-163,31,729,9971,-14,124,652,9977,135,171,536,9982,190,171,698,9971,229,160,873,9957,246,141,901,9954,242,123,746,9967,172,113,450,9987,49,107,364,9992,1,95,271,9995,-31,75,182,9997,-60,46,103,9998,-2,53,311,9994,61,62,542,9984,128,71,716,9972,205,79,828,9962,288,85,887,9955,374,87,897,9951,460,82,850,9952,544,67,707,9959],Bip01_L_Toe0:[8,-3,7098,7043,-26,-27,7112,7028,-61,-68,7109,7031,-96,-110,7103,7036,-129,-134,7124,7014,-109,-185,7306,6823,-93,-235,7541,6561,-80,-283,7816,6230,-68,-330,8125,5818,-54,-372,8484,5279,-29,-399,8900,4539,31,-371,9397,3397,-30,-280,8537,5199,-141,-149,7308,6822,-115,-68,7207,6930,-101,-4,6809,7322,-47,23,6778,7351,-28,49,6713,7410,-32,83,6714,7409,3,112,6796,7334,10,131,6484,7611,46,162,6576,7530,101,174,6765,7360,159,156,6748,7375,109,78,6794,7335,-53,-55,7087,7054,-68,-66,7103,7037,-98,-87,7134,7004,-113,-98,7150,6988,-116,-88,7159,6979,-105,-77,7156,6982,-81,-64,7143,6996,-52,-50,7124,7015,-23,-37,7106,7035,0,-24,7092,7048,11,-12,7088,7052,8,-3,7098,7043],Bip01_R_Thigh:[-2359,-9697,622,13,-2502,-9668,506,19,2724,9611,-431,4,2988,9528,-516,28,3131,9472,-670,13,-3003,-9501,826,49,-2654,-9585,1024,136,-2465,-9595,1342,199,-2030,-9659,1582,260,-2083,-9660,1516,176,-1976,-9709,1344,110,-1915,-9725,1315,59,-1855,-9742,1273,13,1710,9777,-1214,18,1488,9821,-1145,40,1214,9867,-1067,57,914,9908,-986,71,600,9940,-904,83,279,9960,-827,92,215,9966,-769,119,48,9972,-717,136,-85,9975,-668,152,-213,9976,-616,166,-325,9977,-558,177,-408,9977,-489,185,-473,9978,-405,188,-533,9978,-311,186,-580,9978,-210,174,-594,9980,-117,151,-509,9984,-110,146,-407,9989,-134,140,-135,9995,-189,127,666,9972,-286,108,1495,9878,-392,85,1952,9795,-481,44,-2072,-9766,556,4,-2359,-9697,622,13],Bip01_R_Calf:[0,0,-4774,8786,0,0,-4102,9119,0,0,-3487,9371,0,0,-3082,9512,0,0,-2589,9658,0,0,-1953,9806,0,0,-1169,9930,0,0,-966,9952,0,0,-445,9989,0,0,-976,9951,0,0,-1198,9927,0,0,-1649,9862,0,0,-2045,9788,0,0,-2219,9750,0,0,-2212,9751,0,0,-2083,9780,0,0,-1887,9819,0,0,-1659,9860,0,0,-1427,9897,0,0,-1677,9857,0,0,-1742,9846,0,0,-1868,9823,0,0,-1997,9798,0,0,-2144,9767,0,0,-2322,9726,0,0,-2523,9675,0,0,-2721,9622,0,0,-2909,9566,0,0,-3090,9510,0,0,-3550,9348,0,0,-4051,9142,0,0,-4599,8879,0,0,-5321,8465,0,0,-5920,8058,0,0,-5875,8091,0,0,-5338,8455,0,0,-4774,8786],Bip01_R_Foot:[-63,-210,585,9979,130,-250,743,9967,244,-251,467,9982,245,-192,736,9967,169,-99,944,9952,43,43,1046,9944,-186,128,864,9959,-659,-76,451,9967,-1100,-326,-295,9929,-1176,-433,-483,9908,-1162,-459,-848,9884,-1112,-414,-334,9923,-1066,-368,106,9935,-1025,-311,415,9933,-988,-245,628,9927,-950,-174,772,9922,-908,-101,871,9919,-860,-29,950,9916,-807,41,1040,9912,-788,70,1188,9897,-776,119,1349,9876,-766,165,1490,9856,-756,210,1579,9842,-740,251,1589,9841,-713,283,1488,9858,-673,310,1287,9888,-622,336,1006,9923,-556,358,617,9958,-472,363,62,9981,-374,386,-103,9984,-272,413,-195,9985,-174,412,-238,9986,-78,311,-215,9992,18,186,-113,9997,40,51,312,9994,22,-99,989,9949,-63,-210,585,9979],Bip01_R_Toe0:[17,-5,6772,7357,20,-18,6606,7506,-7,-103,6766,7361,-37,-106,6687,7434,-88,-155,6678,7440,-154,-110,6706,7414,-98,-52,6989,7150,-10,45,7036,7104,144,140,7270,6862,142,147,7309,6820,117,118,7368,6758,88,106,7334,6795,71,92,7313,6818,63,79,7292,6841,59,66,7265,6870,56,52,7238,6898,47,38,7222,6915,31,24,7215,6922,3,9,7215,6923,-12,-16,7339,6791,-23,-43,7400,6725,-33,-72,7492,6622,-42,-100,7612,6482,-51,-127,7778,6283,-61,-150,8001,5995,-73,-166,8263,5627,-88,-178,8540,5197,-103,-181,8833,4682,-114,-164,9146,4037,-73,-133,8852,4648,-11,-84,8335,5523,51,-34,7731,6341,34,4,7367,6761,16,42,6981,7159,31,47,6781,7348,-28,24,6683,7437,17,-5,6772,7357],Bip01_Spine1:[-66,-97,-163,9997,-53,-104,-196,9996,-39,-114,-232,9996,-24,-125,-268,9995,-11,-132,-301,9994,0,-135,-326,9993,6,-131,-340,9992,4,-118,-340,9993,-7,-97,-329,9993,-21,-72,-310,9994,-32,-44,-288,9995,-34,-18,-266,9995,-21,5,-248,9996,13,28,-231,9996,64,52,-212,9996,123,76,-194,9996,184,96,-178,9995,238,110,-168,9994,277,114,-165,9993,302,105,-175,9992,319,86,-196,9992,329,60,-222,9991,334,32,-247,9990,334,5,-267,9990,331,-17,-275,9990,324,-35,-268,9990,314,-53,-250,9991,299,-69,-227,9992,279,-83,-202,9993,254,-94,-179,9994,224,-103,-165,9995,186,-107,-158,9995,141,-108,-156,9996,90,-105,-157,9997,37,-102,-160,9997,-16,-99,-162,9997,-66,-97,-163,9997],Bip01_Spine2:[-42,-70,469,9988,-62,-72,441,9989,-84,-76,410,9990,-107,-80,380,9991,-126,-82,352,9992,-139,-79,330,9992,-141,-69,317,9993,-133,-47,315,9993,-116,-13,321,9993,-92,26,333,9993,-64,63,349,9993,-31,91,365,9992,3,105,380,9991,42,99,397,9991,90,78,417,9990,141,49,438,9988,191,18,457,9987,235,-10,470,9985,269,-28,476,9984,293,-36,468,9984,310,-39,450,9984,321,-37,426,9985,327,-34,403,9985,328,-31,385,9986,326,-31,377,9987,321,-32,383,9986,310,-33,398,9986,296,-35,419,9986,277,-37,441,9985,253,-39,460,9985,225,-42,473,9985,190,-46,478,9986,148,-50,479,9986,101,-55,477,9987,53,-60,474,9987,4,-65,471,9988,-42,-70,469,9988],Bip01_Neck:[159,112,1542,9877,150,118,1538,9878,141,128,1531,9879,132,137,1525,9880,123,144,1520,9881,114,145,1520,9881,106,139,1527,9880,98,119,1544,9878,88,87,1571,9874,79,50,1603,9869,71,15,1633,9864,68,-12,1656,9861,69,-24,1666,9859,80,-16,1659,9860,100,8,1640,9863,123,39,1613,9867,145,72,1585,9871,159,99,1559,9875,159,112,1542,9877,142,108,1533,9879,111,93,1527,9881,72,72,1525,9882,32,49,1525,9882,-2,30,1528,9881,-22,20,1534,9881,-30,18,1546,9879,-29,23,1564,9876,-23,31,1584,9873,-12,40,1604,9869,2,51,1619,9867,17,60,1625,9866,35,68,1621,9866,57,76,1610,9868,82,85,1594,9870,108,94,1576,9873,134,103,1558,9875,159,112,1542,9877],Bip01_Head:[-388,127,-375,9984,-349,100,-373,9985,-306,71,-374,9987,-262,45,-374,9988,-221,21,-373,9990,-188,1,-367,9991,-166,-15,-354,9991,-155,-26,-329,9992,-152,-32,-291,9994,-158,-34,-250,9995,-174,-34,-211,9995,-199,-35,-182,9995,-236,-39,-171,9995,-294,-52,-179,9993,-377,-72,-202,9990,-469,-96,-234,9985,-558,-119,-273,9979,-630,-135,-312,9973,-669,-139,-349,9970,-672,-124,-390,9968,-648,-96,-439,9968,-607,-59,-491,9968,-557,-20,-537,9969,-507,16,-571,9970,-464,43,-585,9971,-421,59,-574,9973,-370,69,-543,9977,-318,74,-498,9981,-271,74,-450,9985,-236,73,-408,9988,-218,75,-380,9989,-223,81,-368,9989,-244,88,-364,9989,-277,98,-366,9988,-316,108,-370,9987,-355,118,-374,9985,-388,127,-375,9984],Bip01_L_Clavicle:[5734,-1555,8009,740,5710,-1554,8026,737,5681,-1549,8048,734,5652,-1544,8070,732,5625,-1542,8088,731,5606,-1545,8101,730,5599,-1556,8104,732,5608,-1583,8092,736,5633,-1624,8066,742,5668,-1673,8031,746,5707,-1724,7993,746,5743,-1771,7957,739,5772,-1806,7930,721,5789,-1823,7916,694,5795,-1823,7915,661,5794,-1812,7921,626,5791,-1802,7928,589,5794,-1801,7929,547,5805,-1817,7920,506,5824,-1849,7901,465,5847,-1890,7876,424,5869,-1931,7852,389,5885,-1967,7832,365,5894,-1993,7819,352,5894,-2005,7816,354,5884,-2005,7823,372,5869,-1998,7834,402,5852,-1985,7848,440,5835,-1966,7864,482,5818,-1938,7881,525,5803,-1902,7897,563,5791,-1856,7915,597,5779,-1801,7933,628,5768,-1740,7953,657,5757,-1677,7972,685,5746,-1614,7991,712,5734,-1555,8009,740],Bip01_L_UpperArm:[2888,4793,-1752,8099,2792,4800,-1818,8114,2685,4797,-1901,8133,2573,4787,-1991,8153,2465,4778,-2081,8170,2369,4777,-2160,8178,2292,4794,-2219,8174,2239,4842,-2245,8154,2213,4925,-2215,8119,2216,5029,-2135,8076,2247,5139,-2010,8030,2305,5240,-1846,7987,2386,5319,-1649,7954,2481,5364,-1450,7934,2578,5378,-1287,7922,2664,5367,-1173,7918,2737,5345,-1098,7919,2802,5323,-1033,7920,2860,5310,-966,7916,2925,5303,-884,7907,3004,5293,-789,7894,3085,5283,-685,7879,3154,5284,-576,7860,3197,5303,-476,7837,3204,5334,-407,7817,3172,5371,-386,7805,3110,5403,-416,7806,3038,5415,-501,7822,2968,5401,-629,7849,2908,5367,-775,7882,2872,5312,-927,7916,2859,5239,-1076,7950,2857,5156,-1223,7983,2863,5066,-1365,8016,2873,4974,-1501,8046,2883,4881,-1631,8074,2888,4793,-1752,8099],Bip01_L_Forearm:[0,0,-2765,9609,0,0,-2749,9614,0,0,-2742,9616,0,0,-2737,9617,0,0,-2727,9620,0,0,-2707,9626,0,0,-2669,9636,0,0,-2608,9653,0,0,-2518,9677,0,0,-2403,9706,0,0,-2271,9738,0,0,-2130,9770,0,0,-1987,9800,0,0,-1850,9826,0,0,-1727,9849,0,0,-1626,9866,0,0,-1552,9878,0,0,-1499,9886,0,0,-1463,9891,0,0,-1439,9895,0,0,-1419,9898,0,0,-1401,9900,0,0,-1372,9904,0,0,-1337,9909,0,0,-1307,9913,0,0,-1296,9915,0,0,-1316,9912,0,0,-1382,9903,0,0,-1487,9888,0,0,-1616,9868,0,0,-1763,9842,0,0,-1924,9812,0,0,-2094,9777,0,0,-2267,9739,0,0,-2440,9697,0,0,-2608,9653,0,0,-2765,9609],Bip01_L_Hand:[-6734,-410,23,7380,-6731,-390,-15,7383,-6731,-369,-60,7385,-6731,-348,-107,7386,-6729,-327,-151,7387,-6725,-309,-185,7391,-6717,-294,-203,7398,-6704,-283,-202,7410,-6685,-279,-176,7428,-6661,-279,-133,7451,-6633,-282,-76,7477,-6602,-287,-10,7504,-6570,-293,59,7532,-6538,-296,126,7558,-6508,-297,187,7583,-6481,-293,235,7605,-6457,-283,272,7624,-6434,-266,300,7644,-6412,-245,322,7661,-6394,-224,340,7677,-6379,-205,357,7689,-6368,-190,374,7698,-6360,-178,395,7704,-6353,-166,420,7708,-6350,-155,443,7709,-6353,-149,459,7706,-6363,-150,463,7697,-6383,-159,450,7681,-6412,-176,421,7659,-6446,-199,384,7632,-6484,-225,340,7601,-6525,-254,290,7567,-6568,-285,237,7531,-6611,-317,182,7493,-6654,-349,126,7455,-6695,-381,73,7417,-6734,-410,23,7380],Bip01_R_Clavicle:[-6196,1398,7673,866,-6205,1393,7667,865,-6216,1388,7660,861,-6228,1383,7652,856,-6237,1380,7645,853,-6241,1379,7642,853,-6239,1381,7643,860,-6224,1386,7652,876,-6198,1394,7669,904,-6166,1400,7689,937,-6134,1401,7710,974,-6108,1393,7728,1008,-6094,1376,7738,1035,-6097,1353,7738,1045,-6113,1329,7730,1042,-6137,1305,7717,1029,-6164,1276,7702,1017,-6186,1239,7691,1015,-6196,1195,7688,1027,-6192,1144,7695,1056,-6175,1087,7712,1094,-6149,1033,7734,1133,-6113,983,7763,1173,-6072,941,7795,1209,-6035,914,7823,1237,-6007,908,7842,1256,-5990,920,7851,1269,-5988,951,7849,1272,-5999,995,7836,1264,-6016,1044,7820,1245,-6036,1095,7802,1214,-6060,1146,7783,1170,-6087,1198,7762,1115,-6116,1250,7740,1054,-6145,1301,7717,989,-6172,1351,7695,925,-6196,1398,7673,866],Bip01_R_UpperArm:[-1487,-5949,451,7885,-1631,-5935,674,7851,-1739,-5930,871,7812,-1842,-5920,1084,7770,-1928,-5902,1294,7730,-1984,-5881,1485,7698,-1997,-5859,1638,7680,-1959,-5836,1736,7686,-1886,-5812,1761,7716,-1798,-5790,1705,7766,-1743,-5773,1489,7836,-1742,-5752,1098,7916,-1783,-5720,612,7982,-1823,-5682,105,8023,-1819,-5640,-351,8046,-1753,-5604,-679,8065,-1622,-5570,-885,8095,-1454,-5526,-1031,8140,-1285,-5469,-1126,8195,-1147,-5409,-1167,8249,-1059,-5358,-1163,8294,-1034,-5321,-1138,8325,-1073,-5286,-1108,8347,-1147,-5245,-1080,8366,-1229,-5205,-1061,8382,-1301,-5170,-1056,8393,-1352,-5154,-1050,8396,-1371,-5168,-1023,8387,-1367,-5215,-965,8366,-1361,-5284,-871,8333,-1362,-5374,-732,8289,-1373,-5476,-552,8234,-1393,-5582,-350,8170,-1421,-5686,-132,8100,-1456,-5782,90,8026,-1493,-5866,307,7952,-1532,-5938,511,7882],Bip01_R_Forearm:[0,0,-1840,9828,0,0,-1825,9831,0,0,-1819,9832,0,0,-1816,9833,0,0,-1813,9833,0,0,-1807,9834,0,0,-1792,9837,0,0,-1765,9842,0,0,-1721,9850,0,0,-1657,9861,0,0,-1526,9882,0,0,-1317,9912,0,0,-1079,9941,0,0,-863,9962,0,0,-719,9973,0,0,-698,9975,0,0,-838,9964,0,0,-1104,9938,0,0,-1443,9894,0,0,-1796,9836,0,0,-2110,9774,0,0,-2331,9723,0,0,-2465,9690,0,0,-2556,9667,0,0,-2609,9653,0,0,-2631,9647,0,0,-2628,9648,0,0,-2604,9654,0,0,-2561,9666,0,0,-2498,9682,0,0,-2420,9702,0,0,-2330,9724,0,0,-2233,9747,0,0,-2131,9769,0,0,-2029,9791,0,0,-1931,9811,0,0,-1840,9828],Bip01_R_Hand:[6099,351,-66,7915,6083,331,-52,7929,6060,308,-33,7948,6033,282,-13,7969,6007,257,7,7989,5984,233,25,8008,5966,214,39,8021,5959,201,48,8027,5963,195,50,8023,5984,200,42,8008,6037,227,15,7967,6127,277,-32,7897,6237,342,-91,7808,6349,408,-155,7712,6449,467,-216,7624,6522,507,-266,7558,6567,527,-305,7515,6599,535,-339,7486,6619,534,-371,7466,6633,530,-400,7452,6645,525,-428,7441,6658,524,-455,7428,6676,527,-488,7409,6698,531,-526,7387,6716,536,-564,7366,6727,537,-592,7354,6723,535,-604,7357,6700,527,-593,7380,6659,514,-560,7420,6607,498,-516,7471,6545,480,-461,7530,6477,459,-399,7593,6403,438,-333,7660,6327,415,-264,7727,6249,393,-195,7794,6172,371,-128,7857,6099,351,-66,7915]},p:[0,.8979,0,0,.8932,.0331,0,.8882,.0656,0,.8832,.0982,0,.8785,.1313,0,.8744,.1654,0,.8711,.201,0,.8686,.2388,0,.8665,.2785,0,.865,.3193,0,.8643,.3601,0,.8646,.4001,0,.866,.4384,0,.8695,.4746,0,.8753,.5095,0,.8821,.5435,0,.8886,.5772,0,.8935,.6114,0,.8956,.6464,0,.8941,.6829,0,.89,.7203,0,.8843,.7582,0,.8782,.7957,0,.8727,.8321,0,.8691,.867,0,.867,.9,0,.8655,.9319,0,.8648,.9628,0,.8648,.9929,0,.8656,1.0223,0,.8675,1.0514,0,.8707,1.0798,0,.8753,1.1072,0,.8807,1.1341,0,.8866,1.1606,0,.8925,1.1872,0,.8979,1.214],n:37,dur:1.2000000141561031,r:[-366,-6893,403,7223,-314,-6873,356,7247,-253,-6849,303,7275,-192,-6824,250,7302,-139,-6803,203,7324,-104,-6790,168,7338,-94,-6789,151,7339,-122,-6805,157,7323,-182,-6834,183,7295,-258,-6870,220,7257,-337,-6910,262,7215,-402,-6948,302,7173,-439,-6982,333,7137,-444,-7012,358,7106,-430,-7042,384,7075,-401,-7072,407,7046,-367,-7101,426,7018,-332,-7127,435,6992,-304,-7152,433,6968,-278,-7175,411,6946,-246,-7200,370,6924,-215,-7222,319,6904,-189,-7240,271,6888,-173,-7252,236,6877,-173,-7256,223,6874,-195,-7250,240,6879,-236,-7237,280,6890,-288,-7217,332,6906,-341,-7193,387,6927,-385,-7164,433,6951,-413,-7134,461,6979,-422,-7101,468,7011,-419,-7063,463,7050,-407,-7022,450,7093,-392,-6979,433,7137,-377,-6935,416,7181,-366,-6893,403,7223]},f_walk_neutral_01:{q:{Bip01_Pelvis:[7847,6195,-102,129,7826,6221,-108,135,7805,6247,-116,144,7784,6273,-126,154,7763,6298,-135,164,7742,6324,-143,173,7720,6350,-149,179,7699,6376,-152,182,7677,6403,-150,179,7655,6429,-143,170,7632,6457,-127,151,7609,6486,-103,123,7584,6515,-73,88,7560,6544,-40,50,7535,6573,-6,10,-7511,-6601,-27,28,-7487,-6627,-56,61,-7464,-6653,-78,87,-7442,-6676,-91,102,-7418,-6703,-94,107,-7390,-6734,-91,104,-7359,-6768,-83,95,-7329,-6801,-71,82,-7303,-6829,-55,65,-7283,-6851,-39,46,-7272,-6863,-22,28,-7273,-6862,-7,10,7289,6845,-5,4,7321,6810,-16,18,7369,6759,-27,31,7428,6694,-37,45,7495,6618,-48,59,7567,6535,-59,73,7642,6448,-70,87,7715,6360,-80,101,7784,6274,-91,115,7847,6195,-102,129],Bip01_Spine:[348,-36,640,9972,352,-42,651,9971,358,-44,662,9971,363,-44,665,9970,365,-40,650,9971,366,-35,626,9973,366,-32,609,9974,362,-29,594,9975,355,-28,582,9976,343,-28,574,9977,324,-32,570,9977,298,-39,572,9978,267,-48,576,9979,234,-58,583,9979,199,-69,591,9979,166,-79,598,9979,137,-87,604,9979,113,-92,608,9979,97,-93,609,9980,89,-89,607,9980,84,-80,601,9980,84,-67,593,9981,87,-53,585,9981,92,-37,577,9982,101,-22,570,9982,111,-8,566,9982,124,2,565,9982,137,8,569,9982,154,9,577,9981,175,8,590,9980,198,3,606,9979,224,-4,624,9977,252,-14,644,9975,280,-19,668,9973,308,-25,692,9970,334,-31,704,9969,348,-36,640,9972],Bip01_L_Thigh:[-2656,-9629,-249,374,-2984,-9528,-431,314,-3346,-9399,-602,278,-3659,-9272,-748,257,-3849,-9185,-860,250,-3982,-9119,-947,266,-3836,-9174,-1026,241,-3547,-9282,-1095,190,-3372,-9342,-1145,141,-3237,-9385,-1187,89,-3067,-9437,-1229,29,2992,9458,1256,10,2820,9509,1268,56,2496,9601,1251,115,2128,9693,1210,169,1736,9776,1157,219,1350,9843,1099,260,1e3,9891,1030,286,734,9923,940,292,563,9944,839,281,438,9959,732,258,331,9972,619,226,222,9982,501,187,84,9990,381,143,-127,9995,241,102,-381,9991,98,61,-591,9981,-20,10,753,-9970,100,48,821,-9964,147,98,700,-9972,170,132,382,-9989,173,153,-108,-9996,159,174,-632,-9976,125,201,-1191,-9925,58,219,-1770,-9838,-31,242,-2300,-9726,-118,293,-2711,-9614,-250,373],Bip01_L_Calf:[0,0,-5510,8344,0,0,-5203,8538,0,0,-4734,8808,0,0,-4249,9051,0,0,-3749,9270,0,0,-3192,9476,0,0,-2370,9714,0,0,-1516,9883,0,0,-1295,9915,0,0,-1352,9907,0,0,-1437,9895,0,0,-1884,9820,0,0,-2219,9750,0,0,-2184,9758,0,0,-2076,9781,0,0,-1917,9814,0,0,-1758,9843,0,0,-1653,9861,0,0,-1676,9858,0,0,-1854,9826,0,0,-2109,9774,0,0,-2384,9711,0,0,-2639,9645,0,0,-2824,9592,0,0,-2847,9585,0,0,-2767,9609,0,0,-2754,9612,0,0,-2841,9587,0,0,-2995,9540,0,0,-3286,9444,0,0,-3822,9240,0,0,-4489,8935,0,0,-4985,8668,0,0,-5282,8490,0,0,-5431,8395,0,0,-5480,8364,0,0,-5511,8343],Bip01_L_Foot:[-548,32,95,9983,-594,116,913,9939,-532,94,892,9944,-461,57,668,9966,-407,84,1007,9939,-349,108,1334,9903,-400,58,1216,9916,-487,9,897,9947,-604,-54,651,9959,-713,-127,430,9963,-747,-165,217,9967,-643,-109,206,9976,-501,1,179,9985,-456,32,194,9987,-436,38,286,9985,-419,31,373,9983,-400,14,461,9980,-390,-19,602,9973,-391,-66,791,9960,-377,-120,1028,9938,-339,-175,1299,9907,-286,-231,1568,9868,-226,-287,1810,9827,-169,-341,2015,9786,-129,-427,2187,9747,-112,-514,2284,9720,-127,-516,2237,9731,-196,-371,1849,9818,-325,-135,1096,9933,-478,84,345,9981,-683,296,-27,9971,-899,471,-377,9940,-1003,513,-612,9916,-998,456,-474,9927,-917,329,-141,9950,-767,143,-25,9968,-454,98,85,9988],Bip01_L_Toe0:[-15,35,6778,7351,49,26,6196,7848,-18,43,6632,7483,-5,120,6705,7417,34,150,6444,7644,18,102,6740,7385,42,101,6621,7492,78,73,6751,7375,96,43,6882,7253,-13,-20,7136,7004,-68,-85,7416,6706,-45,-82,7365,6762,-84,-81,7307,6824,-97,-95,7386,6739,-42,-87,7334,6796,-15,-92,7321,6810,32,-80,7317,6814,141,-30,7250,6885,196,1,7238,6895,209,19,7281,6850,242,58,7308,6820,282,108,7337,6786,312,154,7383,6735,321,186,7446,6663,366,255,7464,6638,436,348,7475,6618,411,350,7630,6440,371,279,7805,6233,394,206,7941,6060,303,67,8286,5588,169,-65,8250,5646,156,-92,7738,6330,167,-92,7474,6639,119,-139,7374,6751,37,-156,7087,7052,19,14,6805,7326,-15,35,6778,7351],Bip01_R_Thigh:[-1163,-9897,-413,715,-1044,-9909,-435,715,-881,-9924,-461,705,-712,-9938,-488,684,-565,-9948,-513,654,-423,-9957,-537,612,-202,-9966,-563,556,74,-9969,-589,488,290,-9967,-616,422,368,-9965,-645,369,333,-9966,-672,324,217,-9969,-685,283,116,-9971,-694,235,-42,-9973,-693,183,-224,-9975,-648,130,-520,-9972,-521,84,-920,-9950,-347,45,-1369,-9903,-199,17,1792,9836,117,1,2084,9779,61,14,2367,9715,-9,46,2547,9668,-125,47,3094,9504,-251,99,3084,9503,-391,114,3021,9516,-549,92,2963,9527,-660,50,-2817,-9570,684,16,-2518,-9653,664,116,-2234,-9724,618,219,-2301,-9711,548,290,-2392,-9692,450,360,-2336,-9705,361,444,-2146,-9746,327,528,-1893,-9797,253,592,-1628,-9845,59,641,-1338,-9884,-179,676,-1207,-9893,-410,702],Bip01_R_Calf:[0,0,-1343,9908,0,0,-1558,9877,0,0,-1672,9858,0,0,-1782,9839,0,0,-1968,9803,0,0,-2178,9759,0,0,-2234,9746,0,0,-2192,9756,0,0,-2247,9743,0,0,-2513,9678,0,0,-2885,9574,0,0,-3297,9440,0,0,-3774,9259,0,0,-4297,9029,0,0,-4675,8839,0,0,-4982,8670,0,0,-5253,8508,0,0,-5423,8400,0,0,-5314,8470,0,0,-4837,8751,0,0,-4322,9017,0,0,-3731,9277,0,0,-3510,9363,0,0,-2340,9721,0,0,-1645,9863,0,0,-1314,9912,0,0,-1255,9920,0,0,-1058,9943,0,0,-858,9962,0,0,-1295,9915,0,0,-1761,9843,0,0,-1928,9811,0,0,-1888,9819,0,0,-1730,9848,0,0,-1491,9887,0,0,-1216,9925,0,0,-1357,9906],Bip01_R_Foot:[1317,-421,555,9887,1248,-383,973,9866,1175,-339,1297,9839,1095,-284,1569,9810,1001,-218,1832,9776,893,-144,2044,9746,762,-76,2172,9730,620,-12,2215,9731,500,60,2111,9761,382,167,1664,9851,272,294,825,9957,246,392,-113,9988,343,479,-705,9957,511,557,-1298,9886,672,594,-1617,9826,835,533,-1545,9829,1013,406,-1194,9867,1148,290,-780,9898,1220,196,-453,9912,1254,92,-149,9918,1213,90,71,9925,1192,44,871,9889,1047,257,859,9904,969,345,822,9912,911,436,807,9915,882,478,781,9918,898,419,605,9931,927,299,225,9949,955,133,-160,9951,1004,-79,-210,9946,1085,-329,-239,9932,1135,-532,-285,9916,1080,-577,-74,9923,1034,-538,217,9928,1095,-508,297,9921,1191,-473,316,9912,1425,-412,568,9872],Bip01_R_Toe0:[3,11,7089,7051,-25,-5,7041,7100,-76,-26,7003,7137,-133,-52,6991,7148,-177,-85,7018,7120,-190,-129,7104,7033,-217,-187,6982,7152,-264,-254,6650,7458,-256,-329,6681,7428,-227,-439,7015,7108,-211,-554,7371,6730,-186,-582,7935,6054,-87,-523,8032,5932,56,-391,7649,6427,37,-244,7453,6661,-18,-170,7570,6530,-2,-188,7605,6489,-59,-207,7315,6814,-87,-126,7170,6968,-10,-1,7336,6795,-28,-99,7067,7073,-74,-80,6466,7626,2,32,7087,7054,-49,-50,6845,7289,-79,-96,6760,7367,-42,-40,6952,7187,-44,-71,7044,7096,-23,-86,7174,6964,71,-7,7409,6714,103,40,7415,6707,2,-14,7105,7035,-1,35,7020,7120,26,73,7036,7104,-2,44,6966,7173,-1,36,6994,7146,1,23,7046,7095,3,11,7089,7051],Bip01_Spine1:[344,79,-298,9988,364,81,-305,9987,383,84,-313,9986,402,86,-320,9985,421,86,-326,9984,439,86,-331,9984,453,84,-334,9983,463,81,-335,9982,467,75,-333,9982,463,65,-327,9983,449,50,-316,9984,427,30,-300,9985,398,6,-280,9987,365,-19,-258,9989,329,-45,-236,9991,293,-70,-213,9992,258,-92,-192,9993,228,-108,-173,9994,203,-118,-159,9995,182,-122,-147,9996,160,-121,-136,9996,140,-116,-126,9997,121,-108,-117,9997,104,-97,-110,9997,92,-85,-106,9998,84,-72,-105,9998,82,-59,-107,9998,87,-47,-113,9998,100,-35,-124,9998,120,-22,-140,9997,147,-7,-160,9997,178,8,-182,9996,213,24,-207,9995,249,40,-233,9993,286,57,-259,9991,320,72,-284,9990,344,79,-298,9988],Bip01_Spine2:[296,-3,-404,9986,319,-1,-401,9986,341,1,-398,9985,364,3,-390,9985,386,4,-370,9985,408,5,-345,9985,427,5,-321,9985,440,3,-295,9985,447,0,-267,9985,446,-6,-237,9986,434,-15,-202,9988,415,-28,-163,9989,388,-43,-121,9991,356,-60,-78,9992,321,-77,-34,9993,286,-93,9,9994,251,-107,50,9995,220,-118,88,9995,195,-124,122,9996,171,-125,156,9996,147,-123,196,9995,122,-118,237,9995,98,-111,276,9994,77,-102,309,9993,60,-92,334,9993,48,-83,347,9993,42,-74,344,9993,44,-66,322,9993,55,-59,279,9995,74,-52,215,9996,99,-44,135,9998,130,-37,42,9998,164,-30,-58,9997,200,-22,-164,9996,236,-14,-271,9993,270,-7,-367,9989,296,-3,-404,9986],Bip01_Neck:[-535,318,1295,9895,-514,291,1287,9898,-494,265,1279,9901,-472,236,1272,9904,-446,199,1268,9906,-420,159,1265,9908,-397,125,1263,9910,-378,94,1264,9911,-363,69,1267,9912,-354,51,1274,9911,-352,40,1286,9910,-355,37,1302,9907,-363,39,1321,9905,-375,45,1343,9901,-389,54,1365,9898,-404,64,1388,9894,-419,75,1410,9890,-434,84,1431,9886,-447,91,1448,9883,-459,96,1465,9880,-473,99,1484,9876,-488,102,1503,9873,-503,106,1521,9869,-518,110,1538,9866,-532,115,1550,9863,-544,123,1559,9861,-554,132,1561,9860,-561,145,1556,9860,-565,161,1542,9862,-567,180,1520,9865,-566,201,1492,9869,-563,224,1460,9873,-560,249,1424,9878,-557,276,1386,9883,-553,302,1349,9888,-548,324,1314,9892,-535,318,1295,9895],Bip01_Head:[-79,-72,-552,9983,-56,-67,-559,9983,-33,-62,-567,9983,-9,-55,-577,9982,19,-46,-597,9981,48,-35,-621,9980,74,-20,-640,9978,98,-2,-656,9977,117,20,-669,9976,132,47,-677,9975,141,77,-679,9975,145,108,-674,9975,154,129,-664,9975,172,135,-652,9975,193,131,-641,9976,210,121,-634,9976,217,109,-633,9976,208,102,-641,9976,185,95,-660,9975,155,90,-696,9973,119,90,-751,9970,78,94,-817,9965,36,101,-888,9959,-5,109,-957,9952,-43,119,-1020,9946,-74,127,-1068,9941,-96,133,-1097,9937,-109,133,-1101,9937,-117,126,-1079,9939,-120,114,-1035,9944,-119,96,-975,9950,-115,74,-903,9957,-109,47,-823,9964,-105,12,-738,9971,-100,-27,-654,9977,-94,-62,-579,9982,-79,-72,-552,9983],Bip01_L_Clavicle:[5474,-1658,8193,374,5502,-1656,8175,365,5532,-1655,8156,355,5563,-1654,8135,348,5597,-1649,8112,347,5629,-1641,8092,352,5649,-1631,8080,361,5658,-1623,8074,373,5661,-1617,8073,387,5659,-1615,8074,401,5655,-1618,8075,416,5656,-1626,8072,430,5658,-1639,8067,444,5658,-1652,8064,459,5651,-1663,8065,478,5634,-1670,8075,503,5601,-1668,8096,535,5559,-1656,8124,575,5516,-1637,8154,616,5478,-1618,8180,656,5451,-1606,8198,692,5435,-1598,8207,724,5426,-1589,8212,754,5422,-1582,8214,780,5421,-1579,8214,797,5420,-1584,8213,803,5422,-1598,8210,795,5425,-1616,8206,773,5430,-1633,8203,740,5434,-1647,8201,699,5437,-1654,8201,655,5438,-1656,8203,609,5440,-1656,8205,559,5441,-1655,8208,507,5442,-1655,8211,454,5447,-1655,8210,404,5474,-1658,8193,374],Bip01_L_UpperArm:[-551,5417,482,8372,-598,5405,645,8366,-654,5390,813,8357,-705,5371,980,8347,-739,5344,1139,8341,-748,5312,1282,8340,-730,5276,1416,8343,-697,5235,1551,8348,-664,5197,1671,8351,-651,5167,1763,8352,-674,5152,1811,8349,-730,5148,1815,8346,-804,5152,1785,8343,-893,5166,1718,8340,-996,5190,1609,8334,-1108,5227,1455,8326,-1233,5277,1225,8314,-1361,5333,917,8298,-1469,5383,571,8278,-1550,5422,233,8253,-1602,5450,-51,8229,-1617,5473,-300,8205,-1605,5496,-545,8180,-1574,5515,-759,8155,-1534,5530,-916,8137,-1494,5539,-991,8129,-1455,5542,-963,8137,-1409,5542,-853,8158,-1349,5538,-697,8186,-1273,5531,-531,8215,-1183,5523,-385,8242,-1083,5515,-257,8266,-977,5504,-121,8289,-867,5494,20,8309,-756,5482,165,8327,-646,5462,314,8344,-551,5417,482,8372],Bip01_L_Forearm:[0,0,-1312,9913,0,0,-1240,9922,0,0,-1162,9931,0,0,-1087,9940,0,0,-1023,9946,0,0,-980,9951,0,0,-969,9952,0,0,-985,9950,0,0,-1010,9948,0,0,-1025,9946,0,0,-1012,9948,0,0,-951,9954,0,0,-856,9962,0,0,-754,9970,0,0,-676,9976,0,0,-649,9978,0,0,-679,9976,0,0,-747,9971,0,0,-845,9963,0,0,-964,9952,0,0,-1097,9939,0,0,-1268,9918,0,0,-1482,9888,0,0,-1702,9853,0,0,-1889,9819,0,0,-2006,9796,0,0,-2037,9789,0,0,-2009,9795,0,0,-1943,9808,0,0,-1863,9824,0,0,-1789,9838,0,0,-1721,9850,0,0,-1645,9863,0,0,-1563,9876,0,0,-1479,9889,0,0,-1394,9901,0,0,-1312,9913],Bip01_L_Hand:[-5277,413,413,8473,-5150,534,223,8551,-5017,666,10,8623,-4881,792,-191,8688,-4745,894,-351,8749,-4611,953,-436,8810,-4477,966,-415,8879,-4339,945,-307,8953,-4207,896,-164,9025,-4090,826,-33,9087,-3998,741,33,9135,-3927,619,21,9175,-3871,455,-38,9208,-3835,283,-119,9229,-3829,141,-198,9233,-3862,65,-253,9219,-3950,61,-272,9181,-4088,108,-271,9120,-4250,191,-266,9045,-4409,299,-273,8965,-4542,419,-308,8893,-4648,577,-394,8825,-4743,782,-519,8752,-4825,994,-649,8677,-4895,1173,-752,8607,-4956,1278,-795,8553,-5007,1297,-765,8523,-5048,1254,-685,8512,-5081,1173,-573,8512,-5110,1077,-448,8515,-5140,987,-328,8514,-5169,903,-214,8509,-5194,811,-93,8505,-5218,713,32,8500,-5239,612,160,8493,-5258,511,288,8484,-5277,413,413,8473],Bip01_R_Clavicle:[-5524,473,8227,1248,-5518,471,8233,1238,-5515,469,8236,1229,-5508,469,8242,1220,-5488,474,8256,1211,-5456,481,8279,1202,-5405,486,8312,1195,-5340,488,8355,1192,-5279,493,8393,1191,-5242,504,8416,1192,-5238,524,8417,1194,-5254,549,8405,1197,-5283,580,8384,1201,-5315,613,8361,1207,-5349,650,8336,1211,-5387,692,8307,1212,-5428,738,8277,1209,-5468,788,8247,1201,-5513,848,8214,1183,-5559,914,8179,1159,-5599,978,8148,1137,-5622,1030,8127,1124,-5621,1069,8123,1119,-5605,1099,8131,1119,-5585,1120,8141,1121,-5573,1132,8147,1124,-5573,1137,8146,1124,-5581,1128,8142,1126,-5592,1094,8138,1134,-5607,1033,8133,1152,-5626,954,8127,1174,-5640,867,8123,1194,-5645,782,8127,1209,-5634,700,8140,1218,-5611,618,8161,1225,-5579,537,8188,1233,-5524,472,8227,1248],Bip01_R_UpperArm:[-13,-4577,-191,8888,163,-4590,-398,8873,348,-4595,-625,8852,527,-4595,-840,8825,689,-4594,-1007,8797,822,-4598,-1099,8773,925,-4606,-1094,8758,998,-4622,-1005,8753,1031,-4653,-873,8747,1012,-4706,-740,8733,923,-4793,-603,8706,772,-4902,-447,8669,586,-5011,-292,8628,397,-5101,-157,8589,197,-5164,-50,8560,-20,-5207,49,8536,-216,-5241,159,8511,-356,-5279,302,8479,-422,-5330,502,8434,-440,-5385,743,8381,-437,-5430,987,8327,-431,-5453,1203,8283,-413,-5454,1391,8254,-373,-5441,1566,8233,-321,-5425,1718,8215,-271,-5415,1836,8199,-222,-5423,1921,8175,-174,-5442,1949,8157,-136,-5451,1870,8170,-117,-5447,1666,8217,-106,-5428,1387,8282,-92,-5380,1081,8358,-68,-5293,799,8445,-34,-5155,546,8550,-5,-4973,298,8669,11,-4769,54,8788,-13,-4577,-191,8888],Bip01_R_Forearm:[0,0,-2057,9785,0,0,-2239,9745,0,0,-2418,9702,0,0,-2598,9656,0,0,-2778,9605,0,0,-2960,9551,0,0,-3190,9477,0,0,-3450,9385,0,0,-3653,9308,0,0,-3711,9285,0,0,-3571,9340,0,0,-3287,9443,0,0,-2939,9557,0,0,-2611,9652,0,0,-2298,9731,0,0,-1965,9804,0,0,-1652,9862,0,0,-1400,9900,0,0,-1228,9923,0,0,-1112,9937,0,0,-1030,9946,0,0,-959,9953,0,0,-905,9958,0,0,-876,9961,0,0,-854,9962,0,0,-821,9965,0,0,-755,9970,0,0,-680,9976,0,0,-654,9978,0,0,-676,9976,0,0,-720,9973,0,0,-803,9967,0,0,-944,9954,0,0,-1166,9931,0,0,-1451,9893,0,0,-1762,9843,0,0,-2057,9785],Bip01_R_Hand:[6621,-621,626,7441,6580,-603,585,7482,6536,-586,545,7525,6492,-568,505,7566,6453,-549,461,7604,6421,-528,412,7635,6407,-506,356,7652,6407,-482,292,7656,6403,-454,224,7663,6376,-417,157,7690,6310,-367,86,7748,6218,-307,12,7825,6123,-246,-59,7901,6052,-196,-118,7957,6015,-158,-162,7984,6e3,-128,-194,7995,5990,-103,-222,8002,5967,-81,-253,8019,5930,-61,-290,8046,5885,-45,-328,8077,5834,-33,-364,8113,5777,-23,-395,8152,5713,-17,-423,8195,5641,-16,-448,8244,5567,-16,-467,8293,5495,-16,-476,8340,5409,-11,-477,8396,5324,-6,-463,8451,5300,-21,-411,8469,5339,-56,-316,8448,5410,-101,-195,8406,5517,-157,-61,8337,5666,-226,73,8235,5871,-312,207,8085,6120,-413,346,7889,6380,-519,487,7666,6621,-621,626,7441]},p:[0,.9167,0,0,.912,.0374,0,.9074,.0748,0,.902,.1122,0,.8949,.1494,0,.8873,.1867,0,.881,.2243,0,.876,.2624,0,.8726,.3009,0,.8713,.3401,0,.8729,.3798,0,.8775,.4195,0,.8842,.4592,0,.8921,.4991,0,.9004,.539,0,.9084,.579,0,.915,.6191,0,.9196,.6593,0,.9212,.6995,0,.9194,.7399,0,.9146,.7803,0,.9076,.8208,0,.8995,.8614,0,.8909,.9021,0,.8827,.9429,0,.8759,.9838,0,.8712,1.0248,0,.8695,1.0659,0,.8709,1.1071,0,.8744,1.1483,0,.8796,1.1904,0,.8861,1.2337,0,.8935,1.2778,0,.9015,1.3225,0,.9096,1.3674,0,.9165,1.4122,0,.9167,1.4565],n:37,dur:1.2000000141561031,r:[-1018,-7234,768,6784,-974,-7304,738,6718,-931,-7374,708,6651,-887,-7443,678,6583,-841,-7514,646,6511,-796,-7584,614,6438,-755,-7644,587,6375,-720,-7691,566,6324,-694,-7722,553,6290,-677,-7733,549,6278,-673,-7724,560,6290,-682,-7695,584,6321,-701,-7652,617,6369,-726,-7596,656,6429,-753,-7531,698,6498,-779,-7460,739,6571,-801,-7387,774,6646,-815,-7316,801,6720,-818,-7250,817,6788,-808,-7180,819,6863,-785,-7098,812,6951,-755,-7008,798,7047,-720,-6916,778,7144,-684,-6826,756,7235,-652,-6745,735,7316,-628,-6680,715,7380,-615,-6635,700,7422,-617,-6619,693,7437,-635,-6633,693,7423,-666,-6675,697,7383,-707,-6737,704,7321,-755,-6814,714,7244,-808,-6901,725,7154,-862,-6989,736,7061,-916,-7076,748,6965,-970,-7162,759,6867,-970,-7162,759,6867]},m_walk_slow_01:{q:{Bip01_Pelvis:[7770,6292,-46,57,7771,6292,-34,43,7771,6293,-20,25,7771,6293,-12,14,7771,6293,-17,21,7770,6292,-46,57,7770,6292,-92,113,7769,6291,-138,170,7768,6290,-168,207,7768,6290,-178,220,7768,6290,-178,220,7768,6290,-168,208,7768,6291,-151,186,7769,6291,-120,148,7770,6292,-76,94,7771,6292,-33,40,7771,6293,-1,1,-7771,-6293,-17,21,-7771,-6293,-27,34,-7771,-6293,-31,38,-7771,-6293,-29,36,-7771,-6293,-17,21,7771,6293,-3,4,7771,6293,-23,28,7771,6292,-32,39,7771,6293,-26,32,7771,6293,-11,13,-7771,-6293,-9,12,-7771,-6293,-31,38,-7770,-6292,-58,71,-7770,-6292,-91,113,-7769,-6291,-120,148,-7769,-6291,-132,163,-7769,-6291,-123,152,-7770,-6292,-99,122,-7770,-6292,-67,83,-7771,-6292,-35,43,7771,6293,-4,5,7770,6292,-49,61,7770,6292,-90,111,7769,6292,-113,139,7769,6292,-111,137,7770,6292,-93,114,7770,6292,-68,83,7770,6292,-46,57],Bip01_Spine:[-267,22,160,9994,-267,10,158,9994,-267,-3,158,9994,-266,-14,153,9994,-261,-16,132,9995,-250,-5,94,9995,-236,17,43,9996,-221,38,-10,9996,-208,47,-60,9997,-195,40,-100,9997,-182,22,-129,9996,-173,1,-145,9996,-173,-15,-147,9996,-190,-8,-132,9996,-214,-14,-114,9996,-241,-39,-95,9996,-267,-67,-74,9995,-291,-79,-49,9994,-313,-81,-24,9994,-333,-76,1,9993,-350,-64,23,9993,-360,-37,39,9992,-362,6,48,9992,-359,46,46,9992,-353,66,33,9992,-349,63,12,9993,-347,47,-12,9993,-348,28,-36,9993,-354,13,-55,9993,-372,6,-69,9992,-399,6,-81,9991,-424,9,-91,9990,-439,12,-98,9989,-441,21,-101,9989,-435,32,-95,9989,-422,46,-84,9990,-405,59,-70,9990,-379,73,-61,9991,-345,90,-54,9992,-311,103,-44,9994,-287,105,-21,9994,-275,93,17,9995,-270,72,64,9995,-269,46,114,9995,-267,22,160,9994],Bip01_L_Thigh:[-2229,-9719,-628,390,-2349,-9697,-566,337,-2478,-9670,-492,282,-2588,-9645,-442,231,-2648,-9629,-453,189,-2647,-9624,-573,158,-2604,-9622,-770,137,-2540,-9623,-960,125,-2476,-9629,-1058,121,-2422,-9647,-1017,130,-2373,-9671,-890,150,-2318,-9697,-747,162,-2252,-9719,-649,153,-2151,-9744,-636,89,-2065,-9762,-648,22,1943,9786,666,33,1799,9812,677,70,1680,9831,710,86,1518,9855,738,102,1326,9881,764,117,1117,9904,793,132,915,9927,759,140,735,9944,727,149,577,9958,686,156,418,9969,639,161,410,9970,619,160,367,9973,599,163,297,9976,580,169,213,9979,564,179,55,9984,496,208,-92,9986,436,244,-240,9986,369,275,-402,9982,299,283,-515,9979,258,259,-625,9975,220,218,-715,9970,177,167,-763,9968,131,111,355,-9991,-178,23,-52,-9995,-211,166,-463,-9981,-244,300,-881,-9948,-284,402,-1318,-9896,-348,446,-1713,-9831,-433,447,-1994,-9775,-528,421,-2229,-9719,-628,390],Bip01_L_Calf:[0,0,-5639,8257,0,0,-5115,8592,0,0,-4577,8890,0,0,-4009,9160,0,0,-3393,9406,0,0,-2644,9643,0,0,-1795,9836,0,0,-1020,9947,0,0,-498,9987,0,0,-329,9994,0,0,-405,9991,0,0,-596,9981,0,0,-769,9969,0,0,-896,9959,0,0,-1119,9936,0,0,-1282,9916,0,0,-1377,9904,0,0,-1488,9888,0,0,-1510,9884,0,0,-1469,9891,0,0,-1384,9903,0,0,-1285,9916,0,0,-1213,9925,0,0,-1159,9932,0,0,-1073,9941,0,0,-1235,9922,0,0,-1326,9911,0,0,-1368,9905,0,0,-1400,9901,0,0,-1395,9901,0,0,-1441,9895,0,0,-1480,9889,0,0,-1507,9885,0,0,-1711,9851,0,0,-1915,9814,0,0,-2117,9772,0,0,-2319,9726,0,0,-3170,9483,0,0,-4015,9157,0,0,-4790,8777,0,0,-5439,8390,0,0,-5844,8114,0,0,-5989,8007,0,0,-5871,8094,0,0,-5639,8257],Bip01_L_Foot:[-376,30,-98,9991,-338,9,-44,9993,-302,-10,12,9994,-270,-20,67,9995,-235,-21,116,9996,-182,-27,172,9996,-107,-72,228,9996,-37,-159,259,9994,6,-237,247,9993,16,-258,170,9994,4,-237,46,9996,-13,-198,-83,9997,-26,-155,-173,9996,-13,-93,-219,9996,-14,-13,-201,9997,-15,77,-208,9997,-12,162,-252,9994,2,203,-34,9997,15,243,140,9995,29,282,281,9991,50,321,400,9986,16,276,509,9982,-13,232,632,9976,-44,190,763,9968,-75,148,878,9959,-74,143,996,9948,-68,138,1085,9939,-57,133,1147,9932,-38,128,1185,9928,-47,117,1230,9922,-32,106,1278,9916,-20,95,1293,9915,-18,84,1267,9918,-14,86,1184,9928,-13,88,1030,9945,-16,88,762,9970,-17,86,311,9994,-39,9,134,9998,-51,-52,-47,9999,-57,-88,-223,9996,-74,-102,-384,9991,-128,-97,-538,9983,-211,-74,-581,9980,-301,-29,-383,9987,-376,30,-98,9991],Bip01_L_Toe0:[12,4,6880,7256,11,7,6854,7280,6,15,6792,7338,1,22,6729,7396,-1,25,6703,7419,22,41,6714,7410,77,79,6739,7386,132,116,6764,7362,155,132,6775,7351,133,111,6857,7275,81,62,7053,7087,28,13,7244,6893,6,-7,7321,6811,-6,-17,7295,6838,-35,-40,7232,6904,-63,-63,7169,6970,-75,-73,7143,6997,-78,-79,7134,7005,-44,-45,7108,7032,-10,-10,7082,7059,-12,-17,7073,7067,-1,-9,7077,7064,-3,-9,7087,7054,-6,-8,7096,7044,5,0,7100,7040,3,-2,7135,7005,4,0,7112,7028,5,1,7091,7050,2,0,7134,7006,-1,2,7219,6918,4,3,7317,6815,10,4,7431,6690,6,9,7564,6540,7,-1,7790,6269,28,-6,8022,5969,48,-6,8297,5580,48,-2,8645,5024,32,-14,8534,5211,-7,-42,8249,5651,-45,-71,7941,6076,-61,-83,7806,6247,-43,-61,7588,6511,-24,-39,7361,6767,-6,-18,7125,7016,12,4,6880,7256],Bip01_R_Thigh:[-582,-9975,212,311,-494,-9980,180,310,-353,-9987,146,306,-186,-9992,112,307,-26,-9993,77,322,71,-9992,22,362,159,-9989,-34,419,277,-9983,-90,475,455,-9974,-148,513,565,-9967,-202,531,749,-9953,-258,534,903,-9939,-317,523,1039,-9925,-378,499,980,-9935,-362,435,879,-9948,-347,363,750,-9960,-336,311,554,-9974,-329,280,101,-9996,-177,147,-370,-9992,-18,13,823,9964,-125,101,1226,9919,-232,174,1599,9864,-286,192,1958,9799,-307,172,2270,9732,-320,124,2498,9675,-354,72,2586,9650,-404,21,-2561,-9655,453,31,-2491,-9671,502,73,-2433,-9683,539,101,-2425,-9683,578,109,-2477,-9667,618,95,-2528,-9654,627,77,-2517,-9659,593,69,-2450,-9682,487,68,-2350,-9713,328,69,-2239,-9744,150,74,-2138,-9767,-12,83,-2126,-9769,27,128,-1972,-9801,73,186,-1750,-9841,112,245,-1501,-9880,143,290,-1309,-9907,166,310,-1103,-9931,181,314,-870,-9954,198,311,-582,-9975,212,311],Bip01_R_Calf:[0,0,-896,9959,0,0,-959,9953,0,0,-918,9957,0,0,-824,9965,0,0,-743,9971,0,0,-775,9969,0,0,-812,9966,0,0,-802,9967,0,0,-710,9974,0,0,-849,9963,0,0,-857,9962,0,0,-917,9957,0,0,-985,9950,0,0,-1444,9894,0,0,-1938,9809,0,0,-2386,9710,0,0,-2801,9599,0,0,-3559,9344,0,0,-4364,8996,0,0,-5040,8636,0,0,-5444,8387,0,0,-5576,8300,0,0,-5527,8332,0,0,-5308,8474,0,0,-4915,8707,0,0,-4200,9074,0,0,-3167,9484,0,0,-2075,9781,0,0,-1199,9927,0,0,-675,9976,0,0,-457,9989,0,0,-391,9991,0,0,-370,9992,0,0,-457,9989,0,0,-672,9976,0,0,-938,9955,0,0,-1178,9929,0,0,-1597,9871,0,0,-1731,9848,0,0,-1726,9849,0,0,-1664,9860,0,0,-1546,9879,0,0,-1399,9901,0,0,-1201,9927,0,0,-896,9959],Bip01_R_Foot:[363,-306,460,9977,369,-301,596,9970,374,-298,680,9964,376,-296,737,9960,368,-294,800,9956,380,-276,927,9945,384,-258,1057,9932,380,-240,1163,9921,372,-222,1216,9915,370,-169,1324,9903,356,-117,1369,9898,348,-60,1386,9896,359,-1,1350,9901,328,36,1254,9915,299,75,1022,9942,279,118,548,9979,265,163,-312,9989,401,235,-351,9982,543,288,-387,9973,674,311,-402,9963,762,300,-374,9958,778,263,-262,9962,725,209,-86,9970,644,155,89,9977,573,109,199,9980,531,73,208,9982,488,49,153,9986,433,50,80,9989,381,84,22,9991,351,170,31,9991,348,292,128,9988,355,388,211,9983,352,399,209,9983,338,293,109,9988,328,114,-59,9993,331,-80,-261,9990,343,-243,-455,9980,356,-235,-103,9989,364,-233,109,9989,369,-235,251,9986,359,-242,362,9983,372,-257,425,9980,375,-272,472,9977,368,-289,493,9976,363,-306,460,9977],Bip01_R_Toe0:[0,2,7103,7038,-1,-1,7113,7028,-2,-2,7103,7038,-2,-3,7092,7048,-3,-6,7102,7038,-13,-10,7111,7029,-7,-9,7103,7038,-1,-8,7095,7046,-11,-12,7111,7029,-34,-23,7196,6942,-28,-29,7277,6857,-23,-34,7390,6735,-46,-45,7537,6570,-82,-60,7852,6189,-149,-109,8239,5662,-206,-166,8681,4954,-218,-196,9174,3967,-184,-155,8938,4477,-99,-53,8253,5644,-13,49,7415,6708,23,91,7027,7113,24,84,7010,7129,24,68,6969,7170,25,53,6928,7210,26,46,6911,7226,16,29,6875,7260,-7,-11,6788,7342,-30,-51,6700,7422,-40,-68,6663,7455,-35,-62,6732,7393,-23,-48,6897,7239,-11,-33,7059,7082,-6,-27,7125,7016,1,-15,7148,6992,16,13,7203,6935,32,41,7258,6878,38,53,7280,6854,45,46,7262,6873,35,45,7159,6981,27,45,7054,7087,33,38,7035,7106,24,41,7044,7097,17,20,7069,7072,10,-1,7093,7047,0,2,7103,7038],Bip01_Spine1:[131,159,-114,9996,159,144,-119,9996,189,128,-124,9996,216,116,-130,9995,237,113,-143,9995,251,126,-166,9994,258,152,-197,9993,264,177,-227,9991,277,192,-245,9990,301,194,-247,9990,331,189,-239,9989,359,177,-227,9988,374,159,-215,9988,372,121,-203,9989,366,80,-190,9990,342,53,-180,9991,299,42,-170,9993,249,34,-159,9995,194,29,-148,9996,138,27,-138,9997,84,26,-131,9998,36,25,-128,9998,-4,24,-130,9998,-33,25,-142,9998,-53,28,-162,9998,-66,33,-188,9997,-77,37,-214,9996,-89,39,-239,9996,-104,39,-256,9995,-124,30,-262,9995,-145,14,-257,9995,-166,1,-251,9994,-181,2,-245,9994,-188,19,-240,9994,-190,48,-235,9994,-187,83,-229,9994,-177,118,-220,9994,-160,158,-210,9994,-136,205,-197,9994,-105,245,-184,9994,-69,265,-170,9994,-26,256,-156,9994,25,228,-142,9995,79,191,-128,9996,131,159,-114,9996],Bip01_Spine2:[102,128,-85,9997,126,119,-87,9997,150,109,-88,9997,172,101,-92,9997,190,99,-100,9996,202,105,-116,9996,210,117,-139,9995,217,130,-161,9995,227,137,-175,9994,245,141,-178,9993,266,142,-174,9993,286,139,-167,9993,296,128,-161,9992,298,99,-156,9993,296,66,-151,9993,279,44,-145,9994,246,35,-138,9995,207,28,-130,9996,164,23,-121,9997,120,21,-113,9998,77,19,-107,9998,38,18,-103,9998,5,17,-103,9998,-21,18,-109,9998,-41,21,-120,9998,-57,25,-134,9998,-70,28,-150,9998,-83,31,-164,9997,-97,31,-175,9997,-111,25,-181,9997,-122,13,-183,9997,-133,3,-183,9996,-141,4,-183,9996,-145,17,-181,9996,-147,38,-177,9996,-145,64,-172,9996,-138,90,-167,9996,-126,119,-162,9996,-111,153,-156,9996,-90,182,-149,9996,-63,197,-140,9996,-28,192,-128,9996,14,173,-114,9997,59,149,-99,9997,102,128,-85,9997],Bip01_Neck:[-326,17,1527,9876,-332,10,1511,9879,-339,3,1496,9881,-344,-3,1481,9883,-343,-9,1467,9885,-333,-14,1455,9887,-316,-19,1444,9889,-298,-23,1433,9891,-280,-25,1422,9893,-266,-24,1407,9896,-253,-21,1390,9899,-239,-17,1377,9901,-223,-16,1373,9902,-207,-18,1392,9899,-190,-21,1416,9896,-165,-26,1433,9894,-129,-33,1442,9894,-87,-42,1450,9893,-43,-50,1457,9892,1,-59,1463,9891,42,-68,1467,9890,77,-77,1469,9890,104,-84,1470,9890,120,-91,1467,9890,127,-97,1461,9890,127,-102,1453,9892,123,-107,1443,9893,118,-113,1433,9894,113,-118,1424,9896,104,-124,1415,9897,89,-131,1405,9898,73,-137,1397,9900,56,-140,1393,9900,38,-140,1394,9900,18,-139,1400,9900,-3,-135,1407,9899,-29,-130,1415,9898,-58,-122,1421,9897,-91,-113,1428,9895,-126,-101,1437,9894,-163,-85,1448,9892,-202,-63,1465,9889,-243,-38,1485,9885,-284,-10,1506,9881,-326,17,1527,9876],Bip01_Head:[-337,-145,-191,9990,-346,-154,-216,9990,-357,-163,-243,9988,-365,-173,-263,9987,-363,-180,-267,9987,-348,-184,-252,9988,-324,-185,-225,9990,-298,-183,-192,9991,-277,-179,-159,9992,-264,-174,-133,9993,-252,-168,-116,9994,-241,-163,-106,9994,-227,-159,-99,9995,-215,-160,-84,9995,-203,-162,-68,9995,-179,-162,-63,9996,-140,-159,-71,9997,-94,-155,-84,9997,-45,-151,-98,9997,4,-148,-114,9997,50,-144,-129,9997,90,-142,-144,9997,120,-140,-156,9996,139,-138,-167,9996,149,-137,-177,9995,153,-136,-186,9995,151,-135,-193,9995,148,-135,-199,9995,146,-136,-202,9995,138,-139,-198,9995,122,-143,-185,9996,105,-148,-173,9996,89,-152,-161,9996,73,-157,-150,9996,57,-161,-144,9996,39,-165,-140,9997,15,-170,-135,9997,-13,-177,-120,9997,-45,-184,-99,9997,-81,-190,-83,9997,-121,-190,-82,9996,-169,-184,-101,9995,-223,-173,-131,9994,-281,-159,-164,9992,-337,-145,-191,9990],Bip01_L_Clavicle:[6043,-1267,7807,953,6046,-1262,7808,938,6049,-1258,7808,922,6051,-1252,7809,908,6052,-1241,7810,899,6053,-1223,7813,898,6052,-1200,7816,903,6051,-1175,7820,909,6049,-1151,7825,913,6044,-1127,7832,914,6038,-1102,7841,912,6032,-1079,7848,912,6032,-1063,7850,920,6038,-1066,7842,942,6048,-1074,7831,965,6061,-1071,7818,988,6074,-1049,7807,1017,6085,-1014,7799,1054,6094,-971,7791,1097,6101,-925,7785,1139,6108,-881,7779,1178,6113,-843,7774,1211,6116,-810,7771,1236,6118,-782,7770,1254,6118,-757,7770,1265,6117,-731,7772,1275,6115,-704,7775,1283,6111,-677,7779,1289,6108,-654,7783,1295,6104,-636,7787,1296,6100,-624,7792,1292,6095,-617,7797,1285,6089,-620,7803,1277,6080,-636,7810,1267,6069,-662,7819,1254,6059,-695,7827,1239,6050,-731,7832,1222,6046,-766,7835,1204,6043,-803,7837,1185,6041,-849,7836,1162,6041,-908,7834,1133,6041,-985,7830,1096,6042,-1077,7823,1050,6043,-1174,7815,1001,6043,-1267,7807,953],Bip01_L_UpperArm:[2620,5132,-1712,7991,2632,5120,-1683,8e3,2640,5106,-1653,8013,2645,5099,-1617,8023,2646,5106,-1568,8028,2649,5131,-1508,8023,2652,5167,-1442,8010,2649,5210,-1368,7996,2635,5254,-1282,7986,2606,5299,-1183,7981,2565,5345,-1078,7979,2508,5389,-980,7981,2434,5426,-901,7988,2313,5467,-825,8004,2176,5507,-750,8022,2043,5541,-692,8039,1950,5556,-686,8052,1950,5532,-772,8061,2021,5475,-926,8066,2101,5400,-1106,8073,2132,5326,-1270,8090,2100,5256,-1421,8120,2050,5179,-1576,8153,2011,5103,-1723,8181,2e3,5034,-1846,8200,2002,4964,-1955,8216,1996,4893,-2054,8236,1985,4836,-2129,8254,1972,4809,-2165,8263,1943,4820,-2159,8265,1901,4862,-2121,8260,1866,4921,-2056,8249,1854,4981,-1985,8234,1881,5046,-1906,8207,1934,5116,-1818,8171,2008,5176,-1736,8133,2099,5210,-1677,8100,2241,5203,-1657,8071,2431,5161,-1667,8041,2606,5111,-1685,8014,2725,5074,-1703,7994,2759,5064,-1713,7987,2731,5076,-1716,7988,2673,5102,-1716,7992,2620,5132,-1712,7991],Bip01_L_Forearm:[0,0,-1671,9858,0,0,-1813,9833,0,0,-1965,9804,0,0,-2097,9777,0,0,-2178,9759,0,0,-2196,9755,0,0,-2168,9761,0,0,-2112,9773,0,0,-2046,9787,0,0,-1971,9803,0,0,-1879,9821,0,0,-1774,9840,0,0,-1657,9861,0,0,-1515,9883,0,0,-1352,9907,0,0,-1196,9927,0,0,-1077,9941,0,0,-999,9949,0,0,-948,9954,0,0,-925,9956,0,0,-932,9955,0,0,-972,9952,0,0,-1043,9944,0,0,-1139,9934,0,0,-1254,9920,0,0,-1401,9900,0,0,-1580,9873,0,0,-1759,9843,0,0,-1909,9815,0,0,-2036,9789,0,0,-2153,9764,0,0,-2235,9746,0,0,-2260,9740,0,0,-2202,9753,0,0,-2080,9780,0,0,-1938,9809,0,0,-1821,9832,0,0,-1732,9848,0,0,-1650,9862,0,0,-1586,9872,0,0,-1549,9878,0,0,-1552,9878,0,0,-1586,9872,0,0,-1631,9865,0,0,-1671,9858],Bip01_L_Hand:[-6353,85,-251,7717,-6468,94,-264,7621,-6587,103,-278,7517,-6705,113,-289,7411,-6815,124,-293,7310,-6916,138,-287,7215,-7008,152,-275,7126,-7087,166,-260,7047,-7151,178,-246,6983,-7204,188,-235,6928,-7245,196,-227,6885,-7257,204,-214,6873,-7222,211,-192,6909,-7113,220,-152,7023,-6946,231,-99,7188,-6776,240,-46,7349,-6664,247,-9,7451,-6631,253,12,7480,-6647,258,21,7465,-6692,258,19,7425,-6746,251,4,7376,-6815,231,-28,7314,-6904,201,-77,7229,-6998,169,-130,7138,-7081,144,-177,7056,-7160,125,-219,6975,-7239,109,-261,6891,-7304,98,-297,6822,-7337,92,-322,6785,-7328,95,-334,6794,-7290,104,-337,6835,-7243,108,-340,6884,-7207,97,-351,6922,-7178,73,-368,6951,-7145,42,-385,6985,-7107,13,-394,7023,-7065,-6,-390,7065,-7006,-2,-346,7126,-6926,27,-267,7206,-6841,61,-190,7290,-6743,94,-140,7382,-6638,112,-136,7476,-6537,114,-166,7564,-6441,103,-210,7645,-6353,85,-251,7717],Bip01_R_Clavicle:[-6032,928,7827,1217,-6009,887,7847,1229,-5986,843,7867,1243,-5964,803,7886,1254,-5942,770,7905,1261,-5921,746,7923,1264,-5900,729,7940,1263,-5880,717,7957,1258,-5863,710,7971,1248,-5846,706,7987,1232,-5830,706,8002,1211,-5818,714,8013,1188,-5817,736,8015,1167,-5828,779,8004,1160,-5852,832,7983,1150,-5878,890,7961,1127,-5896,951,7945,1092,-5905,1014,7936,1054,-5908,1079,7930,1013,-5912,1142,7924,971,-5919,1201,7915,928,-5934,1256,7900,886,-5953,1305,7882,846,-5973,1340,7864,811,-5988,1358,7852,786,-5996,1361,7847,772,-5999,1352,7847,766,-6e3,1339,7849,764,-6001,1328,7850,760,-6001,1316,7853,758,-6e3,1299,7856,758,-5999,1280,7860,761,-6002,1262,7859,770,-6010,1244,7855,786,-6020,1226,7847,807,-6033,1206,7838,833,-6047,1182,7828,862,-6067,1151,7813,895,-6092,1115,7794,933,-6113,1078,7778,975,-6121,1044,7771,1018,-6110,1015,7777,1065,-6087,986,7792,1115,-6058,958,7811,1166,-6032,928,7827,1217],Bip01_R_UpperArm:[-3220,-4803,-2177,7861,-3290,-4721,-2314,7843,-3327,-4608,-2499,7838,-3357,-4504,-2662,7832,-3372,-4430,-2775,7828,-3357,-4398,-2829,7834,-3318,-4395,-2841,7847,-3279,-4409,-2825,7862,-3267,-4428,-2793,7868,-3292,-4445,-2750,7863,-3337,-4464,-2693,7853,-3383,-4493,-2628,7839,-3416,-4535,-2559,7823,-3434,-4604,-2484,7799,-3441,-4701,-2381,7770,-3460,-4788,-2281,7738,-3493,-4835,-2208,7715,-3529,-4835,-2156,7714,-3561,-4808,-2107,7729,-3572,-4781,-2057,7754,-3548,-4781,-2003,7780,-3459,-4826,-1917,7813,-3320,-4904,-1796,7854,-3183,-4989,-1664,7886,-3100,-5053,-1561,7900,-3091,-5083,-1533,7889,-3126,-5093,-1564,7863,-3178,-5096,-1617,7830,-3219,-5101,-1652,7801,-3243,-5109,-1665,7784,-3260,-5113,-1674,7772,-3278,-5118,-1677,7761,-3289,-5123,-1680,7752,-3286,-5139,-1669,7745,-3269,-5159,-1653,7742,-3253,-5171,-1648,7742,-3253,-5159,-1671,7745,-3283,-5109,-1734,7752,-3335,-5030,-1824,7761,-3384,-4948,-1917,7770,-3404,-4887,-1993,7781,-3387,-4857,-2042,7794,-3347,-4844,-2078,7810,-3298,-4837,-2107,7827,-3220,-4803,-2177,7861],Bip01_R_Forearm:[0,0,-2200,9754,0,0,-2222,9749,0,0,-2245,9744,0,0,-2267,9739,0,0,-2285,9734,0,0,-2306,9729,0,0,-2330,9724,0,0,-2341,9721,0,0,-2328,9724,0,0,-2285,9734,0,0,-2220,9749,0,0,-2137,9768,0,0,-2039,9789,0,0,-1901,9817,0,0,-1731,9848,0,0,-1577,9874,0,0,-1489,9888,0,0,-1495,9887,0,0,-1565,9876,0,0,-1659,9860,0,0,-1739,9847,0,0,-1809,9834,0,0,-1884,9820,0,0,-1947,9808,0,0,-1981,9801,0,0,-1977,9802,0,0,-1944,9808,0,0,-1899,9817,0,0,-1860,9824,0,0,-1833,9829,0,0,-1809,9834,0,0,-1779,9839,0,0,-1737,9847,0,0,-1667,9859,0,0,-1578,9874,0,0,-1497,9886,0,0,-1451,9893,0,0,-1444,9894,0,0,-1461,9892,0,0,-1507,9885,0,0,-1585,9873,0,0,-1705,9853,0,0,-1863,9824,0,0,-2036,9790,0,0,-2200,9754],Bip01_R_Hand:[6842,392,-233,7277,6878,389,-235,7244,6915,386,-237,7208,6948,383,-239,7176,6972,381,-243,7153,6983,379,-250,7142,6985,378,-260,7140,6983,376,-269,7142,6981,373,-274,7143,6981,368,-275,7144,6980,363,-275,7145,6979,356,-270,7147,6978,351,-258,7149,6980,346,-234,7147,6985,342,-200,7144,6985,337,-168,7145,6976,332,-147,7154,6954,326,-142,7176,6924,319,-147,7206,6887,312,-156,7240,6850,307,-164,7276,6809,304,-172,7314,6762,303,-181,7357,6718,301,-189,7398,6683,296,-191,7429,6659,286,-184,7451,6643,273,-171,7466,6634,260,-156,7475,6629,249,-145,7480,6631,243,-137,7479,6640,238,-132,7471,6651,235,-128,7461,6662,234,-125,7452,6669,234,-122,7446,6675,238,-120,7440,6684,242,-120,7431,6701,248,-124,7416,6731,253,-135,7389,6769,258,-151,7353,6807,266,-169,7317,6833,280,-185,7292,6844,303,-198,7280,6846,331,-210,7278,6843,362,-221,7278,6842,392,-233,7277]},p:[0,.8943,0,0,.8947,.0224,0,.8953,.0445,0,.8955,.0666,0,.8945,.089,0,.8918,.112,0,.8879,.1359,0,.8838,.1612,0,.8802,.188,0,.8773,.2158,0,.8746,.2444,0,.8724,.2738,0,.871,.3042,0,.8706,.3349,0,.8705,.3655,0,.8717,.3952,0,.8745,.4236,0,.8779,.4506,0,.8816,.4769,0,.8854,.5027,0,.889,.5281,0,.8919,.5532,0,.8939,.5784,0,.8949,.6036,0,.8951,.6291,0,.8945,.6545,0,.8935,.6796,0,.8923,.7049,0,.8909,.7308,0,.8887,.7576,0,.8854,.7858,0,.8821,.816,0,.8794,.8492,0,.8767,.8865,0,.8741,.9263,0,.8722,.9663,0,.8715,1.0037,0,.8727,1.0391,0,.8751,1.0734,0,.8783,1.1051,0,.8814,1.1327,0,.8844,1.1546,0,.8876,1.172,0,.891,1.1876,0,.8943,1.2041],n:45,dur:1.4666666649281979,r:[-768,-6493,840,7518,-752,-6519,827,7499,-736,-6544,816,7479,-718,-6572,801,7459,-691,-6607,773,7433,-647,-6650,721,7404,-592,-6699,654,7371,-540,-6751,588,7333,-507,-6804,543,7289,-497,-6866,523,7233,-503,-6934,519,7167,-517,-6997,525,7105,-535,-7042,536,7058,-563,-7058,561,7038,-592,-7068,588,7023,-615,-7069,610,7019,-635,-7062,631,7022,-658,-7053,656,7027,-681,-7041,680,7034,-700,-7029,702,7043,-714,-7015,718,7053,-720,-7003,725,7064,-714,-6991,721,7077,-691,-6982,700,7090,-651,-6976,661,7104,-600,-6969,611,7119,-547,-6960,559,7137,-496,-6946,511,7158,-456,-6925,473,7183,-434,-6884,456,7224,-426,-6826,454,7280,-420,-6768,455,7335,-424,-6716,466,7381,-438,-6678,487,7414,-460,-6645,518,7439,-486,-6616,552,7462,-510,-6587,580,7483,-531,-6557,599,7506,-550,-6527,612,7530,-571,-6502,628,7549,-599,-6485,654,7559,-636,-6479,692,7557,-679,-6482,740,7547,-724,-6489,791,7532,-768,-6493,840,7518]},m_walk_fast_01:{q:{Bip01_Pelvis:[7371,6755,-85,93,7321,6809,-37,116,7264,6870,20,144,7206,6929,77,171,7154,6982,125,194,7113,7023,156,207,7090,7046,162,206,7110,7028,103,172,7168,6971,-14,108,7226,6910,-130,38,-7252,-6882,185,12,-7239,-6895,168,42,-7210,-6926,116,70,-7172,-6967,46,92,-7130,-7009,-25,107,-7094,-7046,-82,114,-7070,-7070,-109,109,-7059,-7080,-97,85,-7056,-7084,-57,43,7059,7082,3,9,7063,7077,-52,60,7068,7072,-98,100,7069,7069,-119,119,7064,7075,-96,96,7055,7086,-38,38,-7053,-7088,-22,23,-7070,-7070,-52,52,-7107,-7033,-47,46,-7154,-6985,-29,27,7208,6930,3,1,7264,6871,-28,33,7320,6811,-59,65,7371,6755,-85,93],Bip01_Spine:[-7,24,-118,9998,-50,46,-119,9998,-93,66,-128,9998,-137,86,-137,9997,-181,106,-138,9996,-228,130,-124,9995,-277,158,-88,9994,-348,212,6,9991,-432,290,150,9984,-494,359,290,9976,-502,378,374,9972,-455,335,398,9975,-377,258,397,9981,-279,163,381,9987,-174,69,357,9991,-74,-7,334,9993,7,-51,319,9994,73,-55,304,9994,135,-30,282,9994,190,10,258,9994,235,53,241,9993,267,85,238,9992,283,93,258,9991,261,56,347,9989,199,-17,496,9985,125,-89,626,9978,73,-126,660,9976,49,-124,594,9980,34,-105,482,9987,23,-76,340,9993,15,-41,182,9997,6,-6,25,9999,-7,24,-118,9998],Bip01_L_Thigh:[-392,-9960,-783,66,-105,-9965,-814,55,173,-9961,-849,51,437,-9950,-880,52,687,-9935,-896,56,915,-9917,-892,58,1116,-9899,-861,53,1267,-9887,-789,22,-1359,9883,682,36,-1235,9902,630,59,-1213,9908,575,62,-749,9953,603,16,332,-9974,-622,38,-420,-9971,-611,70,-1036,-9932,-516,55,-1615,-9860,-396,16,2060,9779,343,14,2293,9724,399,5,-2378,-9698,-516,28,-2429,-9678,-644,55,-2446,-9663,-787,57,-2412,-9658,-943,49,-2328,-9668,-1041,36,-2340,-9666,-1034,19,2406,9650,1036,9,2429,9646,1015,38,2359,9672,926,44,2158,9731,785,56,1868,9802,632,73,1641,9840,673,41,1307,9888,710,5,-871,-9933,-746,30,-392,-9960,-783,66],Bip01_L_Calf:[0,0,-1862,9824,0,0,-1910,9815,0,0,-1956,9806,0,0,-2003,9796,0,0,-2050,9787,0,0,-2097,9777,0,0,-2144,9767,0,0,-2190,9756,0,0,-2237,9746,0,0,-2675,9635,0,0,-3108,9504,0,0,-4023,9154,0,0,-4900,8716,0,0,-5592,8289,0,0,-5785,8156,0,0,-5764,8170,0,0,-5532,8329,0,0,-5019,8648,0,0,-4257,9047,0,0,-3407,9401,0,0,-2419,9702,0,0,-1424,9897,0,0,-931,9956,0,0,-1194,9927,0,0,-1591,9872,0,0,-1895,9818,0,0,-2142,9767,0,0,-2167,9761,0,0,-2030,9791,0,0,-2265,9739,0,0,-2298,9731,0,0,-2135,9768,0,0,-1862,9824],Bip01_L_Foot:[281,137,975,9946,293,137,1361,9901,320,136,1637,9858,348,134,1799,9829,364,133,1843,9820,357,133,1757,9836,315,133,1521,9877,208,127,1112,9934,46,101,477,9987,-47,27,219,9996,-135,-56,-39,9998,-133,-125,-7,9997,-135,-184,24,9996,-189,-235,-297,9990,-319,-343,-343,9982,-486,-443,-300,9973,-623,-454,-164,9968,-660,-360,121,9970,-591,-239,494,9966,-460,-150,783,9957,-278,-82,829,9960,-57,-75,798,9967,140,-116,902,9957,327,-132,758,9964,505,-128,569,9969,604,-78,398,9972,597,26,351,9975,479,162,248,9983,342,289,57,9989,322,272,430,9981,304,239,705,9967,290,193,896,9953,281,137,975,9946],Bip01_L_Toe0:[-16,-24,7133,7007,-25,-75,7106,7034,-43,-109,7155,6984,-68,-129,7280,6853,-100,-137,7478,6635,-135,-141,7744,6322,-171,-147,8072,5897,-203,-161,8451,5338,-225,-188,8871,4605,-87,-96,8730,4874,51,-4,8578,5138,310,240,7953,6048,565,481,7221,6876,801,738,6859,7193,813,783,6823,7221,835,873,6751,7276,847,919,6714,7303,767,693,6867,7194,604,240,7155,6954,522,14,7289,6825,234,-151,7216,6916,-54,-316,7133,6999,-284,-344,7198,6926,-213,-235,7238,6892,-72,-15,7312,6820,-1,94,7347,6782,-42,75,7383,6742,-46,19,7177,6961,-85,-64,7185,6953,-44,-83,7195,6943,-51,-45,7156,6983,-58,-7,7105,7035,-16,-24,7133,7007],Bip01_R_Thigh:[2176,9742,-573,66,2366,9693,-652,70,2539,9644,-720,71,2626,9618,-756,79,2607,9622,-769,107,2532,9642,-767,146,2434,9670,-719,180,2309,9711,-550,200,2198,9746,-341,217,2080,9777,-161,214,1945,9806,-39,195,1724,9848,-19,168,1345,9907,-21,135,906,9957,-37,98,440,9989,-58,60,-24,9999,-76,23,422,-9990,83,10,707,-9974,81,40,974,-9951,70,68,1217,-9924,45,90,1420,-9897,7,103,1589,-9871,-45,108,1724,-9848,-113,109,1819,-9829,-203,118,-1403,9900,-7,9,-869,9957,-245,142,-273,9987,-334,214,339,9982,-403,245,853,9946,-524,234,1304,9892,-617,197,1610,9848,-615,154,1888,9800,-595,111,2176,9742,-573,66],Bip01_R_Calf:[0,0,-5004,8657,0,0,-4376,8991,0,0,-3726,9279,0,0,-3091,9509,0,0,-2443,9696,0,0,-1821,9832,0,0,-1365,9905,0,0,-1325,9911,0,0,-1505,9885,0,0,-1722,9850,0,0,-2e3,9797,0,0,-2186,9757,0,0,-2111,9774,0,0,-1929,9811,0,0,-1681,9857,0,0,-1411,9899,0,0,-1220,9924,0,0,-1203,9926,0,0,-1196,9927,0,0,-1223,9924,0,0,-1321,9911,0,0,-1461,9892,0,0,-1611,9868,0,0,-1740,9846,0,0,-2773,9607,0,0,-3919,9199,0,0,-4883,8725,0,0,-5603,8282,0,0,-5819,8131,0,0,-5839,8117,0,0,-5600,8284,0,0,-5305,8475,0,0,-5004,8657],Bip01_R_Foot:[112,713,-19,9973,205,386,-462,9979,227,56,-897,9956,212,-161,-1030,9942,226,-185,-602,9977,279,-86,121,9994,340,-3,638,9973,379,-25,542,9977,406,-62,217,9988,395,-99,15,9991,417,-112,15,9990,465,-94,303,9983,507,-78,533,9972,545,-53,693,9960,581,-20,799,9950,617,22,871,9942,654,75,949,9932,683,140,1072,9917,699,210,1180,9902,716,295,1231,9893,740,404,1186,9893,780,537,974,9906,852,686,513,9926,1004,838,-263,9910,782,1084,-849,9873,530,1171,-1365,9822,459,1090,-1682,9785,441,913,-1820,9780,410,633,-1814,9804,343,435,-1529,9866,258,498,-1054,9927,180,608,-538,9964,112,713,-19,9973],Bip01_R_Toe0:[-309,-484,7108,7009,-225,-382,7032,7095,-57,-177,6873,7260,27,-74,6791,7339,11,-51,6838,7295,-21,-6,6932,7206,-36,17,6978,7161,7,30,7100,7041,51,43,7219,6918,120,49,7427,6694,115,84,7527,6581,87,93,7579,6521,56,81,7558,6545,22,49,7525,6585,-16,8,7491,6623,-60,-32,7469,6647,-111,-60,7482,6633,-169,-65,7541,6563,-232,-44,7640,6446,-290,-38,7778,6277,-331,-78,7958,6045,-359,-133,8218,5683,-383,-154,8586,5107,-410,-83,9049,4234,-501,-237,8814,4690,-592,-390,8553,5131,-157,-83,8029,5956,275,269,7104,7026,313,374,7274,6843,393,333,7136,6986,218,129,7136,6999,-134,-280,7123,7011,-309,-484,7108,7009],Bip01_Spine1:[-51,15,539,9984,-88,9,524,9985,-129,2,512,9985,-169,-4,499,9985,-206,-10,484,9985,-236,-15,465,9985,-256,-20,439,9986,-257,-24,389,9988,-240,-27,318,9991,-213,-29,258,9993,-181,-30,238,9994,-150,-29,264,9994,-118,-28,317,9993,-83,-26,382,9991,-44,-24,449,9989,0,-20,506,9986,51,-15,539,9984,117,-4,546,9983,198,11,537,9983,285,27,517,9982,366,41,492,9980,431,49,467,9979,469,47,449,9978,459,20,434,9979,404,-28,419,9982,330,-75,410,9985,265,-98,411,9987,213,-95,424,9987,160,-80,443,9988,107,-58,466,9987,55,-33,491,9987,2,-7,516,9986,-51,15,539,9984],Bip01_Spine2:[-41,3,494,9987,-76,-2,466,9988,-113,-6,436,9989,-151,-11,405,9990,-186,-15,377,9990,-214,-19,355,9990,-232,-22,339,9991,-235,-23,338,9990,-221,-23,351,9990,-197,-22,371,9990,-169,-20,389,9990,-142,-18,407,9990,-113,-17,429,9989,-82,-15,451,9988,-47,-12,471,9988,-6,-8,486,9987,41,-3,494,9987,103,7,489,9986,181,21,474,9986,264,35,453,9985,342,48,433,9984,406,56,420,9982,445,56,418,9980,442,37,442,9979,399,1,487,9979,337,-35,533,9979,280,-54,557,9979,230,-55,559,9981,177,-48,552,9982,123,-37,539,9984,68,-23,523,9985,13,-9,507,9986,-41,3,494,9987],Bip01_Neck:[-105,45,1762,9842,-116,42,1768,9841,-127,39,1774,9840,-138,36,1779,9838,-148,33,1785,9837,-159,30,1791,9836,-170,27,1797,9835,-181,24,1803,9833,-192,21,1809,9832,-202,18,1815,9831,-211,15,1820,9830,-219,13,1824,9829,-227,11,1828,9828,-234,9,1832,9827,-240,7,1835,9826,-243,6,1837,9826,-244,6,1838,9826,-242,7,1836,9826,-236,8,1833,9827,-228,11,1829,9828,-219,13,1824,9829,-210,16,1819,9830,-201,18,1814,9831,-193,20,1810,9832,-184,23,1805,9833,-174,26,1799,9834,-164,28,1794,9835,-155,31,1789,9836,-145,34,1783,9838,-135,36,1778,9839,-125,39,1773,9840,-115,42,1767,9841,-105,45,1762,9842],Bip01_Head:[59,44,-894,9959,117,-31,-883,9959,182,-109,-871,9959,249,-187,-861,9957,314,-260,-857,9954,370,-324,-860,9950,414,-373,-872,9945,435,-401,-905,9940,432,-408,-956,9935,409,-401,-1005,9932,373,-382,-1035,9931,328,-351,-1044,9933,276,-308,-1042,9936,220,-256,-1036,9939,160,-200,-1029,9943,98,-144,-1026,9945,35,-94,-1032,9945,-39,-51,-1045,9944,-128,-12,-1064,9941,-222,23,-1088,9937,-311,53,-1117,9931,-382,80,-1148,9925,-426,107,-1182,9919,-414,138,-1231,9913,-351,173,-1293,9907,-269,203,-1341,9903,-200,215,-1345,9904,-151,205,-1303,9911,-105,184,-1237,9920,-61,153,-1155,9931,-20,117,-1066,9941,19,79,-976,9951,59,44,-894,9959],Bip01_L_Clavicle:[5912,-1750,7825,861,5888,-1732,7844,888,5861,-1710,7865,918,5833,-1687,7887,949,5807,-1665,7908,978,5784,-1647,7925,1003,5768,-1636,7937,1021,5761,-1635,7941,1031,5767,-1648,7934,1029,5786,-1674,7917,1014,5814,-1709,7891,990,5849,-1749,7861,959,5886,-1791,7827,926,5933,-1837,7786,887,5991,-1888,7734,840,6050,-1939,7681,789,6099,-1987,7635,739,6127,-2027,7606,695,6130,-2065,7597,655,6115,-2104,7602,615,6089,-2139,7615,580,6062,-2165,7632,554,6042,-2174,7646,541,6029,-2165,7658,545,6019,-2140,7672,563,6010,-2104,7687,589,6e3,-2062,7703,621,5988,-2019,7721,654,5975,-1973,7740,690,5960,-1920,7761,731,5945,-1864,7783,774,5928,-1806,7804,818,5912,-1750,7825,861],Bip01_L_UpperArm:[998,5592,-907,8179,913,5522,-911,8235,825,5440,-922,8298,737,5349,-938,8363,653,5259,-962,8425,573,5175,-994,8478,500,5106,-1036,8520,419,5056,-1131,8542,345,5054,-1229,8533,310,5116,-1245,8495,332,5222,-1139,8444,396,5343,-946,8389,461,5445,-755,8339,512,5540,-554,8289,556,5643,-316,8230,607,5739,-65,8165,677,5820,173,8100,803,5871,370,8045,991,5892,546,7999,1202,5892,725,7956,1405,5870,886,7922,1572,5832,1008,7904,1674,5789,1068,7907,1652,5755,1075,7936,1521,5728,1051,7985,1365,5696,993,8043,1274,5655,899,8098,1246,5625,760,8137,1211,5623,533,8162,1168,5628,215,8179,1118,5630,-156,8186,1060,5620,-543,8184,998,5592,-907,8179],Bip01_L_Forearm:[0,0,-2666,9637,0,0,-2950,9554,0,0,-3268,9450,0,0,-3593,9331,0,0,-3894,9210,0,0,-4146,9099,0,0,-4323,9016,0,0,-4400,8979,0,0,-4304,9025,0,0,-4030,9151,0,0,-3651,9308,0,0,-3248,9457,0,0,-2905,9568,0,0,-2607,9653,0,0,-2297,9732,0,0,-2003,9796,0,0,-1755,9844,0,0,-1580,9873,0,0,-1489,9888,0,0,-1463,9891,0,0,-1489,9887,0,0,-1552,9878,0,0,-1637,9864,0,0,-1768,9842,0,0,-1953,9806,0,0,-2158,9763,0,0,-2348,9720,0,0,-2486,9685,0,0,-2565,9665,0,0,-2606,9653,0,0,-2626,9648,0,0,-2641,9644,0,0,-2666,9637],Bip01_L_Hand:[-6413,-245,-737,7632,-6448,-236,-780,7599,-6490,-226,-828,7558,-6534,-217,-879,7515,-6574,-207,-926,7474,-6604,-198,-966,7443,-6619,-187,-993,7426,-6615,-176,-1004,7429,-6582,-163,-991,7460,-6519,-149,-954,7520,-6433,-134,-898,7601,-6327,-119,-828,7697,-6208,-104,-749,7802,-6063,-88,-652,7924,-5885,-71,-533,8066,-5692,-54,-406,8211,-5505,-39,-287,8342,-5346,-28,-188,8448,-5215,-22,-110,8531,-5097,-19,-44,8602,-4997,-19,11,8661,-4918,-18,51,8706,-4862,-16,75,8737,-4813,-7,88,8764,-4771,8,91,8787,-4758,21,77,8794,-4800,25,40,8771,-4920,13,-26,8705,-5139,-21,-130,8576,-5438,-70,-268,8386,-5775,-129,-425,8151,-6111,-190,-586,7890,-6413,-245,-737,7632],Bip01_R_Clavicle:[-6189,1674,7620,902,-6176,1712,7625,877,-6162,1754,7630,848,-6147,1796,7635,820,-6133,1834,7640,795,-6120,1864,7645,776,-6107,1883,7652,767,-6097,1884,7659,774,-6089,1866,7667,798,-6081,1836,7677,833,-6069,1801,7691,871,-6053,1761,7708,912,-6035,1715,7726,960,-6016,1665,7746,1009,-5996,1614,7766,1058,-5975,1566,7786,1102,-5953,1524,7805,1139,-5930,1486,7825,1170,-5905,1449,7847,1198,-5879,1415,7869,1222,-5855,1385,7889,1241,-5833,1361,7907,1256,-5817,1343,7921,1265,-5804,1335,7931,1266,-5796,1340,7938,1256,-5801,1357,7934,1237,-5827,1386,7915,1207,-5872,1425,7881,1168,-5929,1472,7836,1121,-5993,1523,7785,1069,-6060,1575,7730,1013,-6127,1626,7673,957,-6189,1674,7620,902],Bip01_R_UpperArm:[-577,-5846,88,8091,-799,-5811,325,8091,-1027,-5754,590,8091,-1247,-5676,855,8092,-1445,-5584,1091,8094,-1612,-5495,1273,8097,-1740,-5426,1374,8101,-1819,-5406,1327,8105,-1846,-5432,1133,8111,-1825,-5470,869,8122,-1767,-5501,612,8137,-1680,-5533,366,8149,-1567,-5567,91,8156,-1433,-5593,-194,8162,-1284,-5602,-470,8169,-1127,-5587,-716,8184,-973,-5544,-913,8214,-804,-5464,-1058,8268,-613,-5350,-1163,8344,-421,-5215,-1236,8431,-249,-5075,-1283,8516,-114,-4951,-1311,8587,-32,-4866,-1329,8633,-57,-4851,-1327,8642,-184,-4901,-1291,8617,-336,-4990,-1217,8572,-438,-5098,-1102,8520,-479,-5220,-947,8462,-506,-5354,-763,8395,-524,-5491,-558,8321,-538,-5622,-341,8244,-554,-5742,-122,8166,-577,-5846,88,8091],Bip01_R_Forearm:[0,0,-1566,9876,0,0,-1725,9849,0,0,-1898,9817,0,0,-2070,9782,0,0,-2227,9748,0,0,-2353,9718,0,0,-2434,9698,0,0,-2410,9704,0,0,-2289,9733,0,0,-2160,9763,0,0,-2109,9774,0,0,-2132,9769,0,0,-2166,9761,0,0,-2224,9749,0,0,-2313,9728,0,0,-2444,9696,0,0,-2627,9648,0,0,-2897,9570,0,0,-3252,9455,0,0,-3643,9312,0,0,-4023,9154,0,0,-4348,9004,0,0,-4577,8890,0,0,-4696,8828,0,0,-4710,8820,0,0,-4613,8871,0,0,-4393,8982,0,0,-4055,9140,0,0,-3629,9317,0,0,-3140,9493,0,0,-2613,9652,0,0,-2078,9781,0,0,-1566,9876],Bip01_R_Hand:[5477,35,-268,8361,5417,33,-208,8402,5361,33,-146,8439,5305,33,-84,8475,5244,32,-24,8513,5173,27,29,8557,5089,18,75,8607,4925,-9,122,8701,4698,-51,166,8825,4529,-84,179,8913,4543,-85,135,8906,4767,-48,26,8790,5103,11,-123,8598,5489,81,-294,8352,5868,150,-466,8081,6191,209,-620,7825,6413,245,-737,7632,6536,257,-817,7518,6602,254,-875,7454,6627,239,-916,7427,6628,219,-946,7424,6620,199,-969,7428,6620,184,-990,7426,6627,174,-1009,7418,6620,164,-1017,7423,6584,153,-1001,7457,6504,140,-951,7534,6379,124,-867,7650,6225,107,-762,7787,6049,89,-642,7935,5859,71,-516,8086,5665,53,-388,8230,5477,35,-268,8361]},p:[0,.8893,0,0,.8842,.0507,0,.8786,.1013,0,.8731,.152,0,.8679,.2027,0,.8635,.2534,0,.8602,.3041,0,.8586,.355,0,.8587,.406,0,.8604,.4568,0,.8634,.5071,0,.8684,.5566,0,.8752,.6056,0,.8827,.6545,0,.8895,.7032,0,.8943,.752,0,.8958,.801,0,.8931,.8504,0,.887,.9004,0,.8789,.9512,0,.8703,1.004,0,.8623,1.0589,0,.8565,1.1147,0,.8529,1.1702,0,.851,1.2241,0,.8509,1.2752,0,.8529,1.3177,0,.8571,1.3537,0,.8626,1.3939,0,.869,1.4416,0,.876,1.4922,0,.8829,1.5439,0,.8893,1.5951],n:33,dur:1.0666666887700558,r:[-485,-6895,507,7207,-417,-6819,445,7288,-339,-6732,373,7376,-261,-6643,301,7462,-193,-6562,239,7538,-145,-6498,197,7596,-127,-6461,186,7628,-177,-6478,244,7611,-291,-6545,366,7544,-414,-6631,495,7456,-489,-6705,573,7379,-513,-6766,595,7320,-519,-6827,597,7262,-512,-6889,586,7205,-498,-6950,565,7149,-480,-7012,541,7092,-465,-7073,518,7034,-445,-7141,489,6967,-414,-7219,448,6891,-381,-7296,403,6815,-352,-7363,363,6746,-334,-7411,336,6695,-334,-7433,331,6672,-376,-7398,376,6706,-455,-7308,466,6793,-534,-7202,557,6893,-579,-7121,609,6969,-584,-7071,616,7018,-575,-7031,606,7061,-555,-6996,584,7099,-530,-6964,556,7134,-505,-6931,529,7170,-485,-6895,507,7207]},m_idle_neutral_01:{q:{Bip01_Pelvis:[-7068,-7068,-197,197,-7068,-7068,-195,195,-7068,-7068,-192,192,-7068,-7068,-192,192,-7068,-7068,-191,191,-7068,-7068,-192,192,-7068,-7068,-188,188,-7068,-7068,-187,187,-7068,-7068,-187,187,-7068,-7068,-185,185,-7068,-7068,-184,184,-7068,-7068,-184,184,-7068,-7068,-183,183,-7068,-7068,-178,178,-7068,-7068,-177,177,-7068,-7068,-175,175,-7068,-7068,-173,173,-7068,-7068,-172,172,-7068,-7068,-170,170,-7068,-7068,-169,169,-7068,-7068,-167,167,-7068,-7068,-167,167,-7068,-7068,-164,164,-7068,-7068,-164,164,-7069,-7069,-161,161,-7069,-7069,-160,160,-7069,-7069,-158,158,-7069,-7069,-157,157,-7069,-7069,-155,155,-7069,-7069,-153,153,-7069,-7069,-153,153,-7069,-7069,-151,151,-7069,-7069,-151,151,-7069,-7069,-150,150,-7069,-7069,-149,149,-7069,-7069,-149,149,-7069,-7069,-149,149,-7069,-7069,-150,150,-7069,-7069,-149,149,-7069,-7069,-151,151,-7069,-7069,-151,151,-7069,-7069,-152,152,-7069,-7069,-151,151,-7069,-7069,-152,152,-7069,-7069,-154,154,-7069,-7069,-153,153,-7069,-7069,-153,153,-7069,-7069,-152,152,-7069,-7069,-153,153,-7069,-7069,-152,152,-7069,-7069,-152,152,-7069,-7069,-150,150,-7069,-7069,-151,151,-7069,-7069,-152,152,-7069,-7069,-152,152,-7069,-7069,-151,151,-7069,-7069,-150,150,-7069,-7069,-153,153,-7069,-7069,-152,152,-7069,-7069,-154,154,-7069,-7069,-154,154,-7069,-7069,-155,155,-7069,-7069,-156,156,-7069,-7069,-155,155,-7069,-7069,-156,156,-7069,-7069,-157,157,-7069,-7069,-157,157,-7069,-7069,-155,155,-7069,-7069,-156,156,-7069,-7069,-155,155,-7069,-7069,-156,156,-7069,-7069,-156,156,-7069,-7069,-156,156,-7069,-7069,-157,157,-7069,-7069,-156,156,-7069,-7069,-157,157,-7069,-7069,-156,156,-7069,-7069,-159,159,-7069,-7069,-157,157,-7069,-7069,-157,157,-7069,-7069,-159,159,-7069,-7069,-158,158,-7069,-7069,-159,159,-7069,-7069,-159,159,-7069,-7069,-159,159,-7069,-7069,-158,158,-7069,-7069,-160,160,-7069,-7069,-158,158,-7069,-7069,-159,159,-7069,-7069,-160,160,-7069,-7069,-160,160],Bip01_Spine:[10,-94,-222,9996,11,-94,-221,9996,12,-93,-219,9996,12,-93,-217,9996,13,-92,-215,9996,13,-92,-213,9996,13,-91,-212,9996,13,-91,-210,9996,12,-90,-209,9996,12,-89,-206,9996,12,-88,-205,9997,11,-88,-202,9997,10,-87,-200,9997,10,-85,-198,9997,9,-84,-196,9997,9,-84,-194,9997,9,-84,-192,9997,10,-83,-190,9997,10,-83,-188,9997,10,-82,-187,9997,10,-82,-186,9997,10,-82,-184,9997,9,-81,-183,9997,8,-80,-183,9997,7,-80,-182,9997,7,-80,-181,9997,7,-79,-180,9997,7,-79,-180,9997,8,-78,-180,9997,8,-78,-179,9997,8,-78,-179,9997,8,-78,-178,9997,7,-78,-178,9997,7,-78,-178,9997,8,-77,-177,9997,8,-77,-177,9997,9,-77,-178,9997,9,-77,-178,9997,10,-77,-179,9997,9,-77,-180,9997,9,-77,-180,9997,9,-77,-180,9997,9,-77,-181,9997,9,-77,-182,9997,8,-77,-183,9997,8,-77,-183,9997,9,-77,-185,9997,9,-77,-186,9997,9,-78,-187,9997,10,-78,-188,9997,9,-78,-189,9997,10,-78,-190,9997,11,-79,-190,9997,11,-80,-191,9997,12,-80,-192,9997,12,-81,-193,9997,13,-81,-194,9997,13,-82,-195,9997,13,-82,-195,9997,13,-82,-196,9997,13,-83,-196,9997,13,-83,-196,9997,13,-83,-197,9997,13,-83,-197,9997,13,-84,-198,9997,13,-84,-198,9997,12,-84,-199,9997,13,-84,-199,9997,12,-84,-199,9997,12,-83,-199,9997,12,-84,-199,9997,12,-84,-200,9997,12,-84,-201,9997,12,-84,-203,9997,12,-84,-204,9997,13,-84,-205,9997,13,-84,-205,9997,13,-84,-204,9997,13,-84,-203,9997,13,-84,-203,9997,13,-85,-203,9997,13,-85,-204,9997,13,-85,-204,9997,13,-85,-205,9997,13,-85,-205,9997,13,-85,-205,9997,13,-84,-205,9997,12,-84,-206,9997,12,-84,-206,9997,13,-84,-206,9997,13,-84,-206,9997],Bip01_L_Thigh:[5,9985,520,91,2,9985,520,88,-1,9985,518,82,-9,9985,517,82,-13,9985,516,80,-22,9985,516,81,-23,9985,516,77,-31,9985,516,76,-42,9985,517,76,-47,9985,517,73,-54,9985,517,72,-65,9985,517,70,-73,9985,517,69,-69,9985,517,61,-75,9985,516,59,-79,9985,518,55,-83,9985,517,53,-87,9985,515,50,-91,9985,517,46,-93,9985,517,45,-92,9985,515,43,-95,9985,514,43,-93,9985,516,38,-94,9985,517,38,-90,9985,520,34,-90,9985,518,34,-90,9985,518,32,-88,9985,518,29,-88,9985,517,28,-85,9985,516,25,-85,9985,517,25,-81,9985,517,22,-82,9985,519,24,-80,9985,519,22,-78,9985,517,23,-75,9985,517,24,-73,9985,516,26,-73,9985,516,28,-71,9985,516,27,-74,9985,514,31,-77,9985,516,32,-82,9985,517,36,-81,9985,517,35,-85,9985,517,37,-89,9985,518,39,-88,9985,518,38,-86,9985,516,38,-83,9985,517,38,-81,9985,517,40,-75,9985,517,39,-71,9985,517,40,-67,9985,517,39,-66,9985,516,40,-65,9985,517,41,-61,9985,515,41,-61,9985,515,41,-61,9985,516,40,-65,9985,514,43,-67,9985,514,43,-71,9985,515,45,-72,9985,514,45,-73,9985,516,47,-73,9985,516,48,-68,9985,514,47,-68,9985,514,49,-67,9985,515,48,-67,9985,515,49,-63,9985,515,46,-63,9985,516,47,-57,9985,516,45,-57,9985,515,46,-56,9985,515,46,-48,9985,516,46,-45,9985,516,48,-40,9985,517,46,-41,9986,515,49,-38,9986,515,46,-45,9985,517,50,-43,9986,513,47,-41,9986,515,47,-42,9986,515,49,-40,9986,515,48,-41,9986,515,49,-42,9986,515,49,-42,9985,517,50,-39,9986,515,48,-40,9986,515,50,-36,9986,516,48,-36,9986,516,49,-38,9986,515,50,-35,9985,517,49],Bip01_L_Calf:[0,0,-680,9976,0,0,-690,9975,0,0,-704,9974,0,0,-704,9974,0,0,-714,9974,0,0,-714,9973,0,0,-727,9973,0,0,-728,9972,0,0,-727,9973,0,0,-734,9972,0,0,-738,9972,0,0,-740,9972,0,0,-745,9971,0,0,-772,9969,0,0,-782,9968,0,0,-794,9967,0,0,-801,9967,0,0,-808,9966,0,0,-815,9966,0,0,-820,9965,0,0,-831,9964,0,0,-832,9964,0,0,-844,9963,0,0,-847,9963,0,0,-858,9962,0,0,-861,9962,0,0,-866,9961,0,0,-874,9961,0,0,-878,9960,0,0,-885,9960,0,0,-884,9960,0,0,-891,9959,0,0,-886,9960,0,0,-889,9959,0,0,-891,9959,0,0,-891,9959,0,0,-890,9959,0,0,-888,9959,0,0,-893,9959,0,0,-887,9960,0,0,-885,9960,0,0,-878,9960,0,0,-881,9960,0,0,-876,9961,0,0,-869,9961,0,0,-869,9961,0,0,-868,9961,0,0,-868,9961,0,0,-863,9962,0,0,-869,9961,0,0,-870,9961,0,0,-875,9961,0,0,-872,9961,0,0,-870,9961,0,0,-872,9961,0,0,-872,9961,0,0,-872,9961,0,0,-862,9962,0,0,-858,9962,0,0,-849,9963,0,0,-848,9963,0,0,-844,9963,0,0,-841,9964,0,0,-845,9963,0,0,-842,9963,0,0,-843,9963,0,0,-841,9964,0,0,-847,9963,0,0,-844,9963,0,0,-851,9963,0,0,-847,9963,0,0,-846,9963,0,0,-845,9963,0,0,-839,9964,0,0,-839,9964,0,0,-832,9964,0,0,-836,9964,0,0,-827,9965,0,0,-835,9964,0,0,-838,9964,0,0,-834,9964,0,0,-835,9964,0,0,-831,9964,0,0,-831,9964,0,0,-829,9965,0,0,-834,9964,0,0,-828,9965,0,0,-834,9964,0,0,-832,9964,0,0,-828,9965,0,0,-828,9965],Bip01_L_Foot:[-352,-84,525,9979,-352,-86,535,9978,-356,-87,547,9977,-361,-87,551,9977,-366,-88,560,9976,-367,-88,564,9976,-371,-88,575,9975,-373,-88,580,9975,-372,-87,583,9975,-375,-88,590,9974,-381,-88,595,9974,-385,-89,600,9973,-387,-90,605,9973,-391,-92,623,9971,-394,-92,631,9971,-396,-93,641,9970,-399,-94,648,9970,-405,-94,654,9969,-406,-95,660,9969,-409,-95,664,9968,-414,-96,672,9967,-417,-96,674,9967,-417,-96,681,9967,-417,-96,684,9966,-416,-96,689,9966,-421,-96,692,9966,-423,-96,696,9965,-427,-97,700,9965,-430,-97,703,9964,-434,-97,708,9964,-436,-97,708,9964,-439,-97,712,9963,-437,-96,709,9964,-437,-96,711,9964,-439,-96,712,9963,-440,-95,713,9963,-441,-94,714,9963,-443,-94,715,9963,-444,-93,718,9963,-446,-93,717,9963,-444,-91,717,9963,-442,-90,715,9963,-444,-89,718,9963,-444,-89,717,9963,-443,-89,714,9963,-444,-89,714,9963,-447,-90,714,9963,-446,-89,714,9963,-446,-89,712,9963,-448,-89,716,9963,-447,-88,716,9963,-448,-88,719,9963,-448,-87,718,9963,-446,-87,717,9963,-450,-86,718,9963,-451,-86,719,9963,-450,-85,719,9963,-450,-85,714,9963,-450,-85,712,9963,-446,-84,706,9964,-446,-84,705,9964,-443,-83,702,9964,-441,-83,700,9964,-443,-83,702,9964,-443,-83,700,9964,-441,-83,699,9964,-440,-83,696,9965,-442,-83,699,9964,-440,-83,695,9965,-443,-84,697,9964,-442,-84,694,9965,-439,-84,692,9965,-438,-84,690,9965,-436,-84,685,9966,-435,-84,685,9966,-436,-84,680,9966,-438,-85,681,9966,-432,-84,675,9966,-435,-84,678,9966,-431,-84,678,9966,-428,-83,675,9967,-428,-83,675,9967,-427,-83,672,9967,-426,-83,672,9967,-423,-83,670,9967,-423,-83,672,9967,-421,-83,668,9967,-422,-84,670,9967,-419,-83,668,9967,-417,-83,665,9968,-414,-83,664,9968],Bip01_L_Toe0:[0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070],Bip01_R_Thigh:[818,9923,-714,587,811,9923,-714,585,799,9924,-717,581,794,9925,-718,582,787,9925,-720,581,781,9925,-720,583,772,9926,-721,580,764,9927,-720,580,752,9928,-720,580,741,9928,-722,579,734,9929,-723,578,724,9930,-723,578,716,9930,-723,578,704,9932,-722,571,695,9932,-723,571,686,9933,-726,569,678,9934,-724,567,671,9934,-727,565,663,9934,-728,562,660,9935,-728,562,656,9935,-729,560,653,9935,-729,560,646,9936,-729,556,644,9936,-728,556,639,9937,-728,553,638,9937,-728,552,634,9937,-727,550,632,9937,-729,548,629,9937,-730,546,625,9938,-731,543,627,9938,-731,543,625,9938,-731,539,627,9938,-728,541,626,9938,-730,539,625,9938,-731,539,628,9938,-731,540,633,9937,-731,541,635,9937,-732,543,635,9937,-732,543,637,9937,-731,547,635,9937,-731,548,634,9937,-729,552,633,9937,-731,551,633,9937,-730,553,634,9937,-731,555,634,9937,-729,554,636,9937,-729,553,639,9936,-730,553,645,9936,-729,554,647,9936,-730,552,652,9936,-729,554,652,9936,-730,552,654,9935,-730,553,658,9935,-731,554,662,9935,-731,553,662,9935,-731,553,660,9935,-732,552,662,9935,-731,555,660,9935,-732,554,660,9935,-731,557,659,9935,-731,556,660,9935,-731,558,662,9935,-731,560,665,9934,-731,558,667,9934,-731,560,667,9934,-730,559,668,9934,-728,560,666,9934,-730,556,668,9934,-729,557,671,9934,-730,555,673,9934,-730,556,673,9934,-730,555,679,9934,-729,554,687,9933,-728,556,689,9933,-729,554,693,9933,-729,555,692,9933,-730,553,691,9933,-729,557,687,9933,-730,554,687,9933,-728,554,688,9933,-729,556,688,9933,-729,556,690,9933,-729,557,689,9933,-729,556,689,9933,-729,557,688,9933,-729,555,691,9933,-728,558,691,9933,-728,555,691,9933,-728,556,691,9933,-727,557,692,9933,-728,557],Bip01_R_Calf:[0,0,-1496,9886,0,0,-1498,9886,0,0,-1495,9887,0,0,-1498,9886,0,0,-1498,9886,0,0,-1503,9885,0,0,-1498,9886,0,0,-1497,9886,0,0,-1495,9887,0,0,-1491,9887,0,0,-1491,9887,0,0,-1492,9887,0,0,-1496,9887,0,0,-1491,9887,0,0,-1494,9887,0,0,-1492,9887,0,0,-1492,9887,0,0,-1490,9887,0,0,-1486,9888,0,0,-1488,9888,0,0,-1488,9888,0,0,-1489,9887,0,0,-1483,9888,0,0,-1483,9888,0,0,-1477,9889,0,0,-1475,9890,0,0,-1472,9890,0,0,-1469,9890,0,0,-1466,9891,0,0,-1460,9892,0,0,-1460,9892,0,0,-1454,9893,0,0,-1454,9893,0,0,-1450,9893,0,0,-1448,9894,0,0,-1448,9894,0,0,-1450,9893,0,0,-1452,9893,0,0,-1452,9893,0,0,-1456,9892,0,0,-1454,9893,0,0,-1457,9892,0,0,-1454,9893,0,0,-1455,9893,0,0,-1459,9892,0,0,-1457,9892,0,0,-1456,9892,0,0,-1455,9893,0,0,-1457,9892,0,0,-1455,9893,0,0,-1458,9892,0,0,-1455,9893,0,0,-1455,9893,0,0,-1457,9892,0,0,-1458,9892,0,0,-1456,9892,0,0,-1453,9893,0,0,-1455,9893,0,0,-1452,9893,0,0,-1454,9893,0,0,-1452,9893,0,0,-1454,9893,0,0,-1455,9893,0,0,-1454,9893,0,0,-1455,9893,0,0,-1456,9892,0,0,-1456,9892,0,0,-1451,9893,0,0,-1452,9893,0,0,-1451,9893,0,0,-1452,9893,0,0,-1449,9893,0,0,-1448,9894,0,0,-1450,9893,0,0,-1446,9894,0,0,-1447,9894,0,0,-1443,9894,0,0,-1449,9894,0,0,-1444,9894,0,0,-1444,9894,0,0,-1447,9894,0,0,-1445,9894,0,0,-1447,9894,0,0,-1446,9894,0,0,-1446,9894,0,0,-1443,9894,0,0,-1446,9894,0,0,-1443,9894,0,0,-1444,9894,0,0,-1444,9894,0,0,-1443,9894],Bip01_R_Foot:[1111,349,497,9919,1110,350,503,9918,1106,350,506,9919,1100,351,510,9919,1094,352,513,9920,1092,353,518,9919,1087,354,519,9920,1087,356,522,9920,1087,357,524,9919,1081,358,525,9920,1075,358,527,9921,1070,358,530,9921,1067,358,534,9921,1063,357,535,9921,1060,358,540,9922,1054,359,542,9922,1053,359,544,9922,1047,359,544,9923,1042,359,544,9923,1038,359,546,9923,1035,359,547,9924,1033,359,549,9924,1031,359,546,9924,1031,359,547,9924,1030,359,544,9924,1027,359,544,9925,1026,359,542,9925,1021,359,541,9926,1018,358,539,9926,1014,358,536,9927,1012,358,536,9927,1009,357,533,9927,1011,358,533,9927,1010,358,531,9927,1009,359,530,9927,1009,359,530,9927,1007,360,531,9927,1005,361,533,9927,1005,362,534,9927,1005,364,537,9927,1005,365,538,9927,1008,367,540,9927,1005,368,539,9927,1004,369,540,9927,1004,369,543,9927,1005,369,542,9927,1004,368,542,9927,1004,369,542,9927,1003,369,543,9927,1002,369,542,9927,1003,370,543,9927,1003,370,541,9927,1002,371,542,9927,1002,372,543,9927,1e3,372,542,9927,1e3,373,542,9927,999,373,540,9927,1001,373,541,9927,1001,373,539,9927,1005,374,540,9927,1005,374,539,9927,1006,374,539,9927,1008,375,539,9926,1008,374,538,9926,1009,374,538,9926,1010,374,538,9926,1013,374,537,9926,1010,372,533,9927,1012,372,533,9926,1009,371,530,9927,1011,370,530,9927,1014,370,528,9927,1016,369,526,9927,1017,369,526,9926,1017,368,524,9927,1018,367,523,9926,1017,367,520,9927,1021,367,522,9926,1021,366,519,9926,1024,367,518,9926,1026,367,519,9926,1026,367,517,9926,1027,367,518,9926,1028,367,518,9926,1030,366,517,9926,1031,366,515,9926,1033,366,517,9925,1033,366,515,9925,1035,366,515,9925,1040,366,515,9925,1039,365,513,9925],Bip01_R_Toe0:[0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070],Bip01_Spine1:[-3,-184,-137,9996,-3,-183,-134,9996,-1,-181,-129,9997,2,-180,-123,9997,4,-180,-117,9997,4,-178,-112,9997,4,-176,-108,9997,2,-175,-104,9997,0,-172,-99,9997,-1,-170,-92,9997,-1,-168,-88,9997,-3,-167,-81,9997,-5,-164,-75,9997,-8,-160,-68,9997,-12,-158,-64,9998,-13,-156,-58,9998,-12,-156,-51,9998,-11,-155,-46,9998,-10,-154,-41,9998,-11,-153,-36,9998,-11,-151,-33,9998,-13,-151,-30,9998,-16,-149,-27,9998,-19,-147,-25,9998,-22,-146,-22,9998,-23,-145,-21,9998,-24,-143,-19,9998,-24,-142,-18,9998,-24,-142,-16,9998,-23,-141,-15,9998,-24,-141,-14,9998,-25,-141,-13,9998,-27,-139,-13,9998,-28,-140,-11,9998,-27,-139,-9,9998,-25,-139,-9,9998,-24,-139,-11,9998,-22,-138,-13,9998,-21,-138,-15,9998,-21,-138,-17,9998,-22,-138,-17,9998,-22,-137,-19,9998,-23,-137,-20,9998,-23,-137,-23,9998,-24,-138,-25,9998,-24,-138,-27,9998,-23,-138,-30,9998,-23,-139,-35,9998,-21,-140,-38,9998,-21,-141,-40,9998,-22,-141,-44,9998,-21,-141,-45,9998,-18,-143,-46,9998,-17,-145,-50,9998,-15,-147,-52,9998,-14,-148,-54,9998,-13,-148,-57,9998,-12,-150,-60,9998,-12,-152,-60,9998,-12,-153,-62,9998,-11,-154,-63,9998,-10,-154,-64,9998,-10,-155,-66,9998,-10,-155,-67,9998,-10,-156,-68,9998,-12,-157,-69,9998,-12,-156,-70,9998,-12,-156,-71,9998,-14,-156,-72,9998,-14,-155,-72,9998,-13,-156,-72,9998,-13,-156,-73,9998,-14,-157,-77,9997,-13,-157,-82,9997,-13,-157,-86,9997,-11,-157,-88,9997,-11,-157,-87,9997,-11,-158,-85,9997,-11,-157,-82,9997,-11,-158,-82,9997,-11,-159,-84,9997,-10,-159,-85,9997,-10,-159,-87,9997,-10,-159,-87,9997,-10,-158,-88,9997,-11,-158,-88,9997,-11,-157,-89,9997,-12,-157,-90,9997,-12,-157,-90,9997,-11,-157,-90,9997,-11,-158,-90,9997],Bip01_Spine2:[2,-129,156,9997,2,-128,158,9997,3,-126,162,9997,6,-126,166,9997,7,-125,171,9997,7,-124,175,9997,7,-123,178,9997,6,-121,181,9997,4,-119,186,9997,3,-118,190,9996,3,-116,194,9996,2,-115,199,9996,0,-113,204,9996,-2,-110,209,9996,-5,-108,213,9996,-6,-106,218,9996,-5,-106,223,9996,-4,-105,227,9996,-4,-104,231,9996,-4,-103,234,9996,-4,-102,237,9996,-6,-102,239,9996,-8,-100,242,9996,-10,-99,243,9996,-13,-98,245,9996,-14,-97,247,9995,-14,-96,248,9995,-14,-95,249,9995,-14,-94,250,9995,-14,-94,251,9995,-14,-94,252,9995,-15,-94,253,9995,-17,-93,253,9995,-17,-93,254,9995,-16,-92,256,9995,-15,-92,255,9995,-14,-92,254,9995,-13,-92,253,9995,-12,-91,251,9995,-12,-91,250,9995,-12,-91,249,9995,-12,-91,248,9996,-13,-91,247,9996,-14,-91,245,9996,-14,-92,243,9996,-14,-92,242,9996,-14,-92,239,9996,-13,-92,236,9996,-12,-93,233,9996,-12,-94,231,9996,-12,-94,228,9996,-12,-94,227,9996,-10,-95,227,9996,-8,-97,224,9996,-7,-99,222,9996,-6,-99,220,9996,-6,-100,218,9996,-5,-102,216,9996,-5,-103,215,9996,-5,-103,214,9996,-4,-104,213,9996,-4,-105,213,9996,-4,-106,212,9996,-3,-106,210,9996,-3,-106,209,9996,-5,-107,209,9996,-5,-106,208,9996,-5,-106,207,9996,-7,-106,207,9996,-7,-106,206,9996,-6,-106,206,9996,-6,-106,206,9996,-6,-107,202,9996,-6,-107,198,9996,-6,-107,196,9997,-4,-107,194,9997,-4,-107,195,9997,-4,-108,196,9996,-4,-107,198,9996,-4,-107,198,9996,-4,-108,197,9996,-4,-109,196,9996,-3,-109,195,9997,-4,-109,195,9997,-3,-108,194,9997,-4,-108,194,9997,-4,-107,193,9997,-5,-107,192,9997,-5,-107,192,9997,-4,-107,192,9997,-4,-107,192,9997],Bip01_Neck:[0,0,1684,9856,-3,-3,1675,9858,-5,-5,1666,9859,-7,-8,1658,9861,-7,-10,1652,9862,-6,-13,1648,9862,-4,-16,1644,9863,-2,-20,1641,9863,-1,-24,1639,9864,0,-27,1636,9864,3,-29,1635,9864,7,-30,1635,9864,12,-32,1634,9864,15,-31,1631,9865,18,-31,1628,9865,16,-29,1623,9866,13,-25,1615,9868,11,-23,1607,9869,10,-22,1601,9870,12,-23,1594,9871,14,-25,1588,9872,14,-26,1583,9873,16,-26,1577,9874,16,-26,1573,9874,16,-25,1569,9875,16,-24,1566,9876,17,-25,1565,9876,19,-25,1564,9876,21,-25,1565,9876,22,-24,1565,9876,23,-24,1566,9876,24,-23,1567,9875,24,-24,1566,9876,22,-23,1564,9876,21,-22,1560,9877,20,-22,1559,9877,19,-21,1560,9876,19,-22,1563,9876,18,-22,1565,9876,19,-22,1567,9875,18,-22,1567,9875,17,-22,1566,9876,17,-22,1564,9876,18,-23,1564,9876,17,-25,1563,9876,17,-27,1562,9876,16,-27,1563,9876,15,-27,1566,9876,14,-26,1567,9875,13,-24,1567,9875,13,-26,1569,9875,12,-26,1570,9875,10,-25,1570,9875,8,-24,1573,9874,7,-23,1577,9874,7,-24,1581,9873,6,-25,1587,9872,5,-25,1593,9871,6,-25,1597,9871,7,-25,1601,9870,7,-25,1603,9870,7,-25,1605,9869,8,-26,1608,9869,8,-27,1611,9868,9,-29,1613,9868,11,-29,1615,9868,12,-30,1618,9867,12,-30,1620,9867,13,-31,1622,9867,14,-32,1622,9866,13,-31,1621,9867,12,-30,1621,9867,11,-29,1623,9866,9,-28,1627,9866,9,-27,1629,9865,9,-27,1629,9865,10,-27,1628,9866,10,-27,1628,9866,8,-26,1627,9866,6,-25,1629,9865,5,-24,1632,9865,6,-24,1635,9864,7,-24,1636,9864,7,-24,1635,9864,6,-24,1634,9865,5,-25,1632,9865,4,-26,1630,9865,6,-28,1628,9866,5,-29,1625,9866,4,-28,1621,9867,4,-26,1619,9867],Bip01_Head:[41,122,-543,9983,38,119,-543,9983,36,117,-543,9983,34,115,-543,9984,34,114,-540,9984,36,112,-536,9984,38,110,-531,9984,41,107,-526,9984,42,104,-519,9985,44,102,-513,9985,47,101,-506,9986,52,101,-498,9986,56,101,-491,9986,59,103,-486,9986,60,104,-480,9987,57,106,-477,9987,52,110,-476,9987,49,113,-477,9987,48,114,-475,9987,49,114,-473,9987,51,114,-471,9987,52,113,-469,9987,52,114,-467,9987,52,114,-463,9987,51,114,-460,9988,51,115,-454,9988,51,116,-448,9988,53,117,-441,9988,55,118,-433,9989,57,119,-425,9989,58,121,-416,9989,58,122,-409,9990,58,120,-402,9990,56,121,-397,9990,54,123,-394,9990,53,123,-387,9991,52,125,-379,9991,53,125,-369,9991,53,125,-360,9992,53,125,-352,9992,53,125,-345,9992,52,126,-339,9992,52,126,-335,9992,52,125,-329,9993,53,123,-323,9993,53,122,-318,9993,53,121,-311,9993,52,122,-303,9994,50,123,-296,9994,50,125,-290,9994,51,123,-282,9994,50,123,-275,9994,48,124,-270,9994,47,125,-262,9995,46,126,-253,9995,46,126,-243,9995,47,125,-233,9995,47,124,-222,9996,48,124,-213,9996,49,124,-205,9996,50,125,-198,9996,51,125,-192,9996,52,124,-185,9996,52,123,-179,9997,54,122,-173,9997,57,121,-167,9997,58,120,-161,9997,58,120,-156,9997,59,119,-151,9997,60,119,-148,9997,59,120,-146,9997,58,120,-144,9997,57,122,-139,9997,56,122,-133,9997,56,123,-128,9997,55,123,-126,9997,56,123,-125,9997,56,123,-124,9997,54,124,-123,9997,52,124,-120,9997,51,124,-116,9997,52,124,-112,9997,53,125,-110,9997,54,124,-110,9997,52,123,-111,9997,51,123,-113,9997,50,121,-116,9997,52,119,-118,9997,52,118,-121,9997,50,119,-126,9997,49,120,-129,9997],Bip01_L_Clavicle:[5832,-1254,7939,1171,5835,-1250,7938,1162,5838,-1248,7938,1153,5841,-1245,7937,1145,5844,-1241,7937,1140,5845,-1237,7936,1139,5847,-1232,7936,1138,5848,-1228,7936,1136,5850,-1226,7935,1136,5851,-1225,7934,1134,5853,-1222,7934,1135,5853,-1217,7933,1138,5854,-1214,7933,1140,5855,-1209,7934,1139,5853,-1209,7935,1136,5853,-1207,7936,1131,5854,-1204,7937,1123,5856,-1201,7937,1115,5858,-1197,7937,1109,5861,-1193,7936,1104,5864,-1188,7935,1101,5868,-1183,7933,1098,5869,-1179,7934,1094,5872,-1176,7933,1090,5872,-1175,7933,1086,5873,-1174,7933,1083,5875,-1173,7932,1082,5876,-1171,7931,1083,5879,-1170,7929,1084,5881,-1169,7927,1085,5883,-1169,7926,1086,5884,-1170,7925,1086,5884,-1172,7925,1085,5886,-1170,7924,1083,5889,-1167,7923,1080,5890,-1165,7923,1080,5891,-1165,7922,1082,5892,-1166,7920,1084,5892,-1167,7920,1087,5891,-1167,7920,1088,5889,-1167,7922,1089,5888,-1166,7922,1089,5888,-1166,7923,1086,5888,-1168,7923,1085,5889,-1167,7922,1084,5888,-1167,7923,1083,5887,-1170,7923,1083,5884,-1172,7925,1084,5883,-1173,7926,1084,5880,-1174,7928,1084,5877,-1176,7930,1085,5875,-1178,7931,1086,5875,-1176,7931,1087,5874,-1177,7931,1089,5872,-1180,7932,1092,5870,-1182,7932,1097,5868,-1185,7933,1102,5867,-1188,7932,1107,5865,-1190,7933,1111,5863,-1191,7934,1115,5861,-1191,7935,1117,5859,-1193,7936,1119,5859,-1195,7935,1121,5859,-1197,7935,1122,5860,-1199,7934,1124,5860,-1201,7933,1126,5861,-1202,7932,1128,5861,-1203,7931,1130,5861,-1206,7931,1130,5861,-1206,7930,1130,5862,-1204,7930,1130,5862,-1203,7930,1131,5861,-1205,7931,1132,5860,-1208,7931,1134,5859,-1210,7931,1135,5860,-1208,7930,1137,5860,-1206,7930,1137,5860,-1205,7931,1137,5859,-1206,7931,1136,5858,-1208,7932,1136,5857,-1210,7932,1139,5857,-1212,7931,1141,5856,-1212,7932,1142,5856,-1212,7932,1141,5856,-1213,7932,1140,5856,-1214,7933,1136,5858,-1214,7932,1133,5859,-1215,7931,1131,5861,-1211,7930,1129,5862,-1209,7930,1126,5862,-1208,7931,1124],Bip01_L_UpperArm:[1173,5231,57,8440,1171,5230,55,8441,1175,5226,48,8443,1173,5226,44,8443,1170,5227,41,8443,1166,5228,43,8443,1170,5228,41,8443,1169,5230,43,8442,1163,5233,49,8441,1166,5233,42,8440,1165,5233,38,8440,1167,5232,34,8441,1171,5232,24,8440,1174,5232,12,8440,1178,5231,2,8440,1172,5230,-6,8441,1162,5231,-13,8442,1157,5230,-24,8443,1151,5229,-32,8445,1144,5228,-41,8446,1146,5225,-50,8448,1148,5225,-59,8447,1155,5225,-71,8446,1159,5227,-75,8444,1161,5228,-80,8444,1161,5230,-83,8443,1159,5231,-84,8442,1158,5231,-85,8442,1153,5232,-83,8442,1151,5232,-86,8443,1149,5231,-88,8443,1148,5228,-92,8445,1149,5226,-95,8446,1153,5223,-104,8448,1149,5224,-106,8448,1145,5222,-108,8449,1141,5222,-106,8449,1140,5224,-105,8448,1142,5224,-106,8448,1145,5225,-104,8447,1147,5226,-104,8447,1144,5228,-97,8446,1148,5230,-96,8444,1147,5232,-89,8443,1147,5234,-84,8442,1146,5234,-79,8442,1144,5234,-73,8442,1146,5233,-69,8443,1143,5232,-65,8444,1137,5231,-58,8445,1135,5231,-49,8445,1133,5231,-41,8446,1127,5233,-30,8445,1130,5234,-21,8445,1133,5233,-13,8444,1135,5234,-4,8444,1139,5237,5,8442,1143,5239,12,8440,1149,5240,13,8438,1149,5242,19,8437,1147,5243,23,8436,1146,5244,26,8436,1144,5245,27,8436,1142,5245,27,8436,1143,5244,26,8436,1142,5243,26,8437,1139,5242,29,8438,1138,5240,29,8439,1134,5241,33,8440,1134,5239,33,8441,1133,5239,33,8441,1133,5238,34,8441,1134,5237,35,8442,1134,5239,38,8441,1136,5239,39,8440,1136,5242,39,8439,1137,5243,38,8438,1137,5245,39,8437,1138,5246,38,8436,1138,5247,40,8435,1137,5247,43,8435,1137,5247,46,8435,1132,5248,52,8435,1132,5247,54,8436,1133,5246,56,8437,1135,5244,52,8438,1133,5245,53,8437,1132,5244,53,8438,1128,5244,52,8438,1130,5244,48,8438,1131,5242,44,8439],Bip01_L_Forearm:[0,0,-2096,9777,0,0,-2093,9777,0,0,-2097,9777,0,0,-2099,9776,0,0,-2101,9776,0,0,-2104,9775,0,0,-2103,9775,0,0,-2101,9776,0,0,-2100,9776,0,0,-2101,9776,0,0,-2101,9776,0,0,-2103,9775,0,0,-2103,9775,0,0,-2104,9775,0,0,-2105,9775,0,0,-2103,9775,0,0,-2102,9776,0,0,-2104,9775,0,0,-2107,9775,0,0,-2107,9774,0,0,-2109,9774,0,0,-2109,9774,0,0,-2107,9774,0,0,-2108,9774,0,0,-2111,9774,0,0,-2112,9773,0,0,-2113,9773,0,0,-2113,9773,0,0,-2114,9773,0,0,-2113,9773,0,0,-2111,9774,0,0,-2110,9774,0,0,-2109,9774,0,0,-2109,9774,0,0,-2110,9774,0,0,-2111,9774,0,0,-2111,9774,0,0,-2112,9773,0,0,-2113,9773,0,0,-2114,9773,0,0,-2114,9773,0,0,-2114,9773,0,0,-2113,9773,0,0,-2112,9773,0,0,-2112,9773,0,0,-2112,9773,0,0,-2111,9774,0,0,-2112,9773,0,0,-2113,9773,0,0,-2113,9773,0,0,-2112,9773,0,0,-2113,9773,0,0,-2112,9773,0,0,-2112,9773,0,0,-2113,9773,0,0,-2110,9774,0,0,-2108,9774,0,0,-2108,9774,0,0,-2109,9774,0,0,-2111,9774,0,0,-2111,9774,0,0,-2112,9773,0,0,-2112,9773,0,0,-2112,9773,0,0,-2110,9774,0,0,-2111,9774,0,0,-2109,9774,0,0,-2107,9775,0,0,-2105,9775,0,0,-2105,9775,0,0,-2104,9775,0,0,-2105,9775,0,0,-2104,9775,0,0,-2102,9775,0,0,-2104,9775,0,0,-2106,9775,0,0,-2107,9775,0,0,-2107,9774,0,0,-2109,9774,0,0,-2109,9774,0,0,-2107,9774,0,0,-2108,9774,0,0,-2105,9775,0,0,-2106,9775,0,0,-2104,9775,0,0,-2103,9775,0,0,-2101,9776,0,0,-2101,9776,0,0,-2101,9776,0,0,-2102,9776,0,0,-2104,9775],Bip01_L_Hand:[-5826,27,225,8123,-5826,28,228,8123,-5829,28,228,8121,-5829,28,228,8121,-5830,28,228,8120,-5828,26,228,8121,-5831,26,227,8119,-5832,25,226,8119,-5829,24,223,8121,-5831,24,224,8120,-5828,25,226,8121,-5828,30,228,8122,-5831,33,230,8119,-5837,36,231,8115,-5841,39,233,8112,-5840,39,231,8113,-5840,37,232,8113,-5840,36,232,8113,-5838,36,233,8115,-5838,37,234,8114,-5842,37,234,8112,-5845,37,235,8109,-5855,38,233,8102,-5855,40,235,8102,-5858,41,235,8100,-5858,42,236,8100,-5857,41,237,8101,-5858,41,235,8100,-5853,42,237,8103,-5852,44,236,8104,-5850,44,237,8105,-5851,44,236,8105,-5852,43,237,8104,-5858,41,235,8100,-5859,44,235,8099,-5854,47,235,8102,-5850,46,235,8106,-5853,44,236,8103,-5853,44,234,8103,-5853,43,235,8103,-5855,45,236,8102,-5850,45,235,8106,-5854,45,232,8103,-5850,46,232,8106,-5848,44,231,8107,-5846,45,230,8109,-5843,46,231,8111,-5844,44,230,8110,-5843,43,231,8110,-5838,42,229,8114,-5835,42,230,8117,-5833,38,230,8118,-5828,39,230,8122,-5826,39,230,8123,-5825,40,227,8124,-5827,40,227,8123,-5823,39,225,8125,-5822,39,225,8126,-5827,40,223,8122,-5824,39,224,8124,-5823,38,222,8126,-5821,37,221,8127,-5821,35,220,8127,-5820,35,220,8128,-5822,32,221,8126,-5821,31,222,8127,-5818,30,224,8129,-5818,30,223,8129,-5813,30,223,8133,-5814,29,221,8132,-5815,28,220,8131,-5813,28,220,8132,-5812,26,219,8133,-5813,26,219,8133,-5812,28,219,8133,-5811,28,219,8134,-5813,29,219,8133,-5811,27,218,8134,-5813,26,217,8133,-5812,26,216,8134,-5810,25,214,8135,-5809,27,214,8136,-5804,27,214,8139,-5803,27,214,8140,-5803,27,214,8140,-5805,28,214,8139,-5802,25,214,8141,-5802,25,213,8141,-5801,24,213,8142,-5804,24,212,8140,-5804,23,212,8139],Bip01_R_Clavicle:[-5862,1095,7922,1289,-5861,1088,7925,1284,-5860,1081,7927,1278,-5859,1074,7930,1272,-5857,1070,7933,1268,-5857,1070,7933,1263,-5855,1070,7935,1257,-5854,1069,7937,1254,-5853,1069,7938,1252,-5853,1068,7938,1249,-5853,1068,7939,1248,-5855,1070,7937,1246,-5859,1072,7934,1244,-5866,1071,7930,1240,-5873,1068,7926,1238,-5879,1064,7922,1235,-5886,1060,7919,1229,-5892,1052,7916,1224,-5896,1049,7914,1218,-5900,1046,7913,1212,-5901,1044,7913,1206,-5903,1041,7913,1202,-5907,1038,7911,1198,-5911,1034,7909,1195,-5916,1031,7906,1192,-5919,1029,7904,1191,-5923,1027,7901,1190,-5925,1028,7900,1188,-5926,1030,7899,1188,-5928,1032,7897,1186,-5929,1034,7896,1186,-5931,1034,7895,1187,-5933,1032,7893,1187,-5933,1031,7894,1185,-5934,1031,7894,1180,-5935,1032,7893,1178,-5934,1035,7894,1178,-5933,1037,7894,1180,-5931,1039,7895,1180,-5929,1039,7896,1182,-5929,1040,7896,1183,-5929,1038,7896,1183,-5928,1036,7897,1182,-5926,1034,7899,1184,-5922,1032,7902,1184,-5919,1031,7905,1184,-5916,1030,7907,1186,-5914,1030,7907,1189,-5913,1030,7908,1190,-5911,1029,7909,1191,-5909,1028,7910,1195,-5906,1031,7913,1194,-5902,1032,7915,1193,-5898,1034,7918,1195,-5894,1037,7920,1197,-5890,1040,7922,1201,-5885,1043,7925,1206,-5881,1047,7927,1211,-5879,1050,7927,1214,-5877,1052,7928,1217,-5875,1054,7929,1219,-5874,1054,7929,1221,-5872,1053,7930,1225,-5870,1055,7931,1226,-5869,1055,7932,1229,-5868,1057,7932,1231,-5867,1059,7932,1233,-5867,1061,7931,1234,-5868,1060,7931,1237,-5868,1062,7931,1236,-5867,1064,7931,1233,-5867,1065,7931,1232,-5866,1067,7931,1233,-5866,1068,7931,1237,-5866,1069,7931,1239,-5865,1070,7931,1239,-5864,1070,7932,1238,-5864,1068,7932,1238,-5865,1067,7932,1238,-5865,1066,7932,1241,-5864,1067,7931,1245,-5864,1068,7931,1247,-5864,1069,7931,1248,-5864,1068,7930,1248,-5865,1067,7930,1248,-5865,1063,7931,1247,-5865,1062,7931,1245,-5864,1059,7932,1245,-5862,1059,7934,1242,-5863,1058,7934,1237,-5864,1056,7934,1236],Bip01_R_UpperArm:[-952,-5512,38,8288,-952,-5510,35,8289,-956,-5508,28,8290,-960,-5507,24,8291,-959,-5506,20,8291,-951,-5508,26,8291,-946,-5509,30,8291,-939,-5509,37,8291,-934,-5510,43,8292,-931,-5509,43,8292,-934,-5509,37,8292,-936,-5510,29,8291,-937,-5509,19,8292,-935,-5510,9,8292,-940,-5512,-1,8289,-945,-5512,-13,8289,-947,-5515,-23,8286,-954,-5518,-34,8284,-957,-5519,-40,8283,-956,-5520,-44,8282,-956,-5521,-48,8282,-954,-5522,-50,8281,-957,-5521,-58,8281,-958,-5524,-61,8279,-959,-5529,-68,8276,-962,-5531,-75,8274,-967,-5532,-79,8273,-971,-5533,-84,8271,-974,-5535,-89,8269,-976,-5536,-95,8269,-975,-5538,-98,8267,-968,-5540,-99,8267,-966,-5542,-100,8266,-965,-5540,-105,8267,-961,-5542,-106,8266,-965,-5544,-108,8265,-974,-5543,-115,8264,-972,-5544,-110,8264,-969,-5543,-107,8265,-965,-5543,-102,8265,-964,-5541,-100,8267,-964,-5541,-99,8267,-963,-5540,-98,8268,-961,-5539,-93,8268,-961,-5539,-91,8269,-957,-5537,-86,8270,-956,-5536,-81,8271,-956,-5536,-76,8271,-953,-5537,-69,8271,-951,-5536,-64,8272,-941,-5537,-50,8273,-941,-5534,-48,8274,-932,-5533,-40,8276,-929,-5534,-33,8276,-923,-5533,-26,8277,-921,-5533,-21,8278,-922,-5531,-19,8279,-923,-5531,-16,8279,-923,-5530,-16,8279,-921,-5529,-9,8280,-916,-5530,-3,8280,-914,-5531,0,8279,-913,-5531,1,8279,-912,-5531,1,8280,-914,-5531,-1,8280,-916,-5530,-2,8280,-917,-5529,-1,8280,-917,-5530,-1,8280,-914,-5531,2,8279,-912,-5532,3,8279,-909,-5532,6,8280,-909,-5532,7,8280,-914,-5532,5,8279,-911,-5533,11,8278,-911,-5534,14,8278,-911,-5533,15,8279,-915,-5532,10,8279,-911,-5532,12,8279,-908,-5532,14,8279,-906,-5532,16,8280,-906,-5532,17,8280,-904,-5533,21,8280,-907,-5532,20,8280,-907,-5531,21,8280,-915,-5530,15,8280,-916,-5530,12,8280,-911,-5532,13,8279,-912,-5531,12,8280,-905,-5532,17,8280,-904,-5533,17,8279,-904,-5533,16,8279],Bip01_R_Forearm:[0,0,-1895,9818,0,0,-1896,9818,0,0,-1897,9817,0,0,-1899,9817,0,0,-1899,9817,0,0,-1899,9817,0,0,-1901,9817,0,0,-1903,9816,0,0,-1906,9816,0,0,-1907,9815,0,0,-1906,9816,0,0,-1902,9816,0,0,-1902,9816,0,0,-1903,9816,0,0,-1902,9816,0,0,-1902,9816,0,0,-1899,9817,0,0,-1896,9818,0,0,-1897,9817,0,0,-1900,9817,0,0,-1899,9817,0,0,-1899,9817,0,0,-1901,9817,0,0,-1902,9816,0,0,-1900,9817,0,0,-1901,9817,0,0,-1902,9816,0,0,-1902,9817,0,0,-1901,9817,0,0,-1903,9816,0,0,-1903,9816,0,0,-1904,9816,0,0,-1907,9816,0,0,-1910,9815,0,0,-1911,9815,0,0,-1909,9815,0,0,-1908,9815,0,0,-1909,9815,0,0,-1908,9815,0,0,-1906,9816,0,0,-1909,9815,0,0,-1909,9815,0,0,-1910,9815,0,0,-1911,9815,0,0,-1909,9815,0,0,-1908,9815,0,0,-1910,9815,0,0,-1909,9815,0,0,-1910,9815,0,0,-1913,9814,0,0,-1913,9814,0,0,-1914,9814,0,0,-1913,9814,0,0,-1912,9814,0,0,-1913,9814,0,0,-1913,9814,0,0,-1913,9814,0,0,-1914,9814,0,0,-1916,9814,0,0,-1918,9813,0,0,-1918,9813,0,0,-1916,9814,0,0,-1915,9814,0,0,-1914,9814,0,0,-1914,9814,0,0,-1914,9814,0,0,-1915,9814,0,0,-1916,9814,0,0,-1915,9814,0,0,-1916,9814,0,0,-1917,9813,0,0,-1917,9814,0,0,-1915,9814,0,0,-1917,9814,0,0,-1916,9814,0,0,-1915,9814,0,0,-1916,9814,0,0,-1915,9814,0,0,-1917,9814,0,0,-1917,9813,0,0,-1917,9813,0,0,-1916,9814,0,0,-1917,9814,0,0,-1917,9813,0,0,-1917,9813,0,0,-1917,9813,0,0,-1916,9814,0,0,-1916,9814,0,0,-1916,9814,0,0,-1914,9814,0,0,-1913,9814],Bip01_R_Hand:[5826,-27,225,8123,5822,-38,241,8126,5825,-50,257,8123,5826,-61,272,8121,5830,-71,284,8119,5827,-79,296,8120,5830,-86,306,8117,5830,-92,315,8117,5828,-96,323,8118,5830,-101,330,8116,5830,-105,335,8116,5827,-107,336,8118,5825,-107,337,8119,5820,-107,339,8123,5817,-107,341,8125,5819,-108,342,8124,5818,-109,340,8124,5824,-111,342,8120,5824,-112,344,8120,5826,-115,345,8118,5826,-116,346,8118,5825,-116,347,8119,5830,-117,349,8115,5831,-117,349,8114,5833,-119,348,8113,5836,-120,349,8111,5838,-119,348,8109,5840,-118,349,8108,5842,-121,350,8107,5843,-121,349,8105,5840,-122,349,8108,5837,-125,349,8110,5833,-126,351,8113,5833,-126,350,8113,5832,-126,349,8113,5833,-127,350,8113,5835,-126,349,8111,5833,-126,349,8113,5831,-127,348,8114,5830,-125,347,8115,5833,-123,346,8113,5833,-122,346,8113,5835,-122,346,8112,5832,-121,345,8114,5830,-120,342,8116,5826,-119,341,8118,5825,-117,339,8119,5825,-116,337,8119,5825,-113,335,8119,5828,-112,333,8117,5822,-110,332,8122,5827,-107,330,8119,5825,-106,329,8120,5823,-107,329,8121,5819,-105,326,8124,5818,-104,324,8125,5819,-103,323,8124,5818,-99,320,8125,5819,-99,319,8125,5816,-96,318,8127,5814,-95,316,8128,5814,-95,313,8128,5810,-96,311,8131,5810,-94,308,8132,5811,-93,305,8131,5813,-91,304,8130,5813,-89,303,8130,5815,-88,301,8128,5814,-86,299,8129,5815,-84,296,8128,5815,-80,293,8128,5818,-79,291,8126,5821,-76,288,8124,5817,-75,287,8128,5815,-75,286,8129,5816,-73,283,8128,5820,-72,282,8125,5817,-70,280,8128,5816,-69,277,8128,5814,-68,273,8130,5815,-67,271,8130,5814,-67,268,8130,5815,-65,266,8129,5814,-62,263,8130,5822,-58,260,8125,5822,-57,257,8125,5815,-55,255,8130,5818,-55,252,8128,5811,-53,250,8133,5811,-51,248,8133,5815,-50,246,8131]},p:[0,.8952,0,-1e-4,.8951,8e-4,-1e-4,.8951,.0015,0,.895,.0021,1e-4,.895,.0026,2e-4,.8949,.0032,3e-4,.8949,.0038,5e-4,.8949,.0045,6e-4,.8948,.005,7e-4,.8948,.0055,7e-4,.8948,.006,7e-4,.8947,.0064,6e-4,.8947,.0069,6e-4,.8946,.0075,6e-4,.8945,.008,6e-4,.8944,.0085,7e-4,.8944,.009,7e-4,.8943,.0093,7e-4,.8943,.0096,7e-4,.8943,.0099,7e-4,.8942,.0101,7e-4,.8942,.0104,8e-4,.8942,.0106,8e-4,.8942,.0107,9e-4,.8942,.0107,9e-4,.8942,.0109,9e-4,.8941,.011,.001,.8941,.011,.001,.8941,.0111,.001,.8941,.0111,.0011,.8941,.0112,.0011,.8941,.0112,.0011,.8942,.0112,.0012,.8942,.0112,.0013,.8942,.0113,.0015,.8942,.0114,.0016,.8942,.0115,.0017,.8942,.0117,.0018,.8942,.0119,.002,.8942,.0121,.0022,.8942,.0124,.0023,.8942,.0126,.0025,.8942,.0128,.0026,.8942,.0129,.0026,.8942,.013,.0025,.8942,.013,.0025,.8942,.0131,.0026,.8942,.0131,.0026,.8942,.0132,.0027,.8942,.0132,.0027,.8942,.0132,.0028,.8942,.0133,.0029,.8943,.0133,.003,.8943,.0133,.0031,.8943,.0133,.0032,.8943,.0133,.0033,.8943,.0134,.0033,.8943,.0133,.0033,.8943,.0133,.0033,.8944,.0132,.0034,.8944,.0131,.0034,.8944,.0131,.0035,.8944,.013,.0035,.8944,.0129,.0034,.8944,.0128,.0034,.8944,.0126,.0033,.8944,.0124,.0033,.8944,.0122,.0032,.8944,.012,.0031,.8944,.0118,.003,.8945,.0116,.003,.8945,.0113,.003,.8945,.0111,.0029,.8946,.011,.0028,.8946,.0108,.0027,.8946,.0106,.0027,.8946,.0105,.0027,.8946,.0103,.0027,.8946,.0101,.0027,.8946,.0099,.0027,.8946,.0098,.0027,.8946,.0097,.0027,.8946,.0097,.0027,.8946,.0096,.0026,.8947,.0095,.0026,.8947,.0094,.0026,.8947,.0094,.0026,.8947,.0093,.0025,.8947,.0092,.0025,.8947,.009,.0025,.8947,.0088],n:91,dur:2.9999999664723873,r:[0,-7070,0,7070,-3,-7070,2,7070,-9,-7073,8,7068,-13,-7077,12,7064,-18,-7081,16,7060,-24,-7082,21,7059,-27,-7085,24,7056,-31,-7086,27,7055,-38,-7085,33,7056,-44,-7088,39,7053,-49,-7091,43,7049,-58,-7094,51,7046,-65,-7096,57,7044,-71,-7099,62,7041,-78,-7100,68,7040,-84,-7102,74,7038,-89,-7105,78,7035,-94,-7107,83,7032,-99,-7111,87,7029,-103,-7113,90,7026,-106,-7116,92,7023,-109,-7116,95,7022,-111,-7118,97,7021,-113,-7118,98,7021,-114,-7118,100,7021,-115,-7120,100,7019,-117,-7122,102,7017,-118,-7124,103,7014,-119,-7127,104,7012,-121,-7129,105,7009,-120,-7131,104,7007,-119,-7133,103,7006,-118,-7133,102,7006,-118,-7133,102,7006,-117,-7133,102,7006,-115,-7133,100,7005,-111,-7135,97,7004,-109,-7136,95,7003,-108,-7136,94,7002,-106,-7136,92,7002,-106,-7136,92,7003,-106,-7135,92,7004,-105,-7136,91,7003,-104,-7136,90,7002,-104,-7136,90,7003,-103,-7136,89,7003,-100,-7137,87,7002,-96,-7138,83,7001,-91,-7138,79,7001,-88,-7139,76,7e3,-84,-7139,73,7001,-82,-7139,71,7e3,-81,-7139,70,7e3,-78,-7139,67,7e3,-74,-7141,64,6998,-74,-7141,64,6998,-73,-7142,63,6998,-71,-7141,62,6999,-72,-7141,62,6999,-72,-7138,62,7001,-72,-7138,62,7002,-71,-7137,62,7002,-71,-7135,61,7004,-68,-7136,59,7004,-67,-7135,58,7004,-68,-7134,59,7005,-67,-7134,58,7006,-68,-7135,58,7005,-68,-7134,59,7006,-66,-7135,57,7004,-66,-7135,57,7005,-65,-7133,57,7007,-59,-7132,52,7008,-54,-7131,47,7009,-50,-7131,44,7009,-48,-7131,42,7009,-48,-7132,42,7008,-52,-7129,45,7011,-55,-7129,48,7011,-56,-7127,49,7012,-56,-7125,49,7015,-55,-7125,48,7015,-54,-7125,47,7015,-55,-7123,48,7016,-54,-7122,47,7018,-54,-7122,47,7018,-53,-7120,46,7020,-52,-7121,45,7019,-52,-7119,46,7021,-54,-7117,47,7023,-52,-7116,45,7024]}};var Vh=Xc("Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSA2NCArWCAxMjgKAgIAgIDSxp16rpqPsJ2ahrmjdYB2U2VQaE5uYYZ6MjlGj0dbT2FCUldGMXFOTT1ZU39tvWKBNV15Zp26e4bm2rm61euEjpSWnJ+foaKhpKOfoqGjoqOhpqWmpZyfmp2XmJWXlpOUkZGTk5SPk4+cm5mbo6ewrq2sqqSlqKajp6uqsbTGwIDOvYhypJSGt5eNhKWsgpCRXHJnhWaLe6ScV1Vnp09sYXtjbGtWQZBuZlpsYIpvwGuXSHmFZ5ahfnTDvKaqvdV1eoCCiYyNjYuNjo6Pj46Rj46LjI2TlI2OjpCJiYeGhYSHhoWGiImGh4WOjouOlJecmJmYm5eXmJSVmZydoa24t4Dk2JCA1cO27qShj+vr3Nb6j6y60Mzf5v/3xrjU+42enOjRz9mKguvfxbu8usyA66zEi9/fjaHGq4Pb0r7K4OiAhIaGiImLjI2Njo+Mi4qLi4uIh4SHh4CDgoaCf3x8e3x/gICCgoSCg4KJh4mQlZeYlZaUmJOTlpSVlpeRmZ2yrwR7e3x8hHuDfIV7jXyDfYR8gn2HfAF9hHwHe3t8fHt7fIZ7wXwCAgCAgJjJ076wsHmHfGd3OTo5OTEzLDAuKSwrLCosLCkqLSwyMiosKC81MystLCcsMEA9LTIzMi84Rop3ZNzF1t3yg4qUlpqgo6Wlp6WlpKGko6SioaKjoqOioKGenpqZlpaXl5SSkZKQk5KUlJqZm52hpaerqKmnp6qnqKmnqKuwur3CXI+0wbqntG6MhICTSlBUWVhYT1RWUFdVVlVYWFRXWVlgXlhaVFteW1ZWWFNWXWFeUVNRTkhISYp4XLequcLTc3uDhoiNkJOUk5KSkZGTk5ORkI+OjZCQj4+NjoiIhIYghIKCg4KEhIWGi4uLjJCSk5WUlZSTlpSTlZSVmZ2qprVMlt7j18jShLDC1PCRnra9zczEz9DQ1dvW1eTi4drh3ubp4+bb4uLg3tvh0tXe0dXDvMKwopCA3LqA1cvc4Ox8goiKiYyPkpGTk5WSj4SQMI+Ni4eIh4eJiYqGhICAgYKBgIKCgYKEhISIiY2TlZeWlpOTlJOVlJSYlpWUmqaoqwF8hXuFfKt9g3yFe8J8AgIAgAyyy+GropRaMjMsLhWVFgYtFhYXFxeJFlAXFhcWGC0xOEE6YFu57oyRlJiboaSnpqmpqKelo6Ojop6enZydnZybm5iVlZaUk5ORkI+Oi46NjY+RlZWXmZ2go6KjoqOnpaiqqKirrLO5vCe2xdWrsKNpWF1cYDAwLy8xMDEwMTAxMDAxMDAwMS8wMC9gMDExMDGEMCAvLzAwMDEwMDAzX11fYk5wWaHPeYGDh4uPkpSUl5eWlISTMZKOjYuKi4uMjIuJhYWEhIKCgYCAgH6BgIGEhYmIioyNkJKRkpCRlZKTlZKTmJujqLBTzvDy2OvKosPk7PWAgIKAhYSFg4SDhYWDhYCAgoWDhIOA/4CBhYKDgYKAgoGEhIaFhYOBg4T96+LUkLaA0eeCh4iLjY+Rk5OWl5aUkpGQkZCOjIuEiCmJiIaEg4OCgYKBgICAf39+foCDiIiLjY+QkpGQj5CUk5WXlJWYmqKmp4V7AXyFfZZ+AX2TfoV9BHx8e3vCfAICAIALjObNYz45HRcWFhaELYQsBy0sLSwsLS2VLIIthCxLKysrFhgyMWDRkJaboKWrra6vsrOxrquop6eooqGioKCgn56enZqZmJiYl5aVlJKPkY6OkJGUk5eboKiqp6mqqqurrq6srq+xtry8DX7KvWJIXzUyMC8vX2CEXw9gX19fYF9fYF9fXl9eYGCEXwlgX19eX15fXl6FX05eXl9eXFwxNVxEY72AhYiNkpaYmpudnpyZl5aVlJOOjY2MjIqKiYqIhoaEhIKDgoGBgX+BgICChIaEiIyPlJaUlJaVmJmbm5eXmpyjrrJWfuPjjoDaiIyEgoD+/fz8+vv9/Pz7/Pr8/fz8+/v6/f79+/v6/f39+vv6+/r7+/v6+/r5+/7//P2Eg+eEjd+DhomPk5WXmJqbnZuXlJKTkpGOjIuKiYiEhxeGhISEg4ODgoOBfn19fYCChoSIiIuSlYSTC5aZmpuXl5maoqmtBnx7e3x9fYV+rX0Gfn59fXx7wnwCAgCACdT0amEuFhcWLa8sSCsrFSo8gJiipayxtra3uLq6uLOxraurq6epqaWjpaKcmZWUkpGLjIeJiYiGiJCYp6aenJKSkZSgqKmsrLCxsbOzsbO2usDEvwi30Wd9WDAxL5Jfgl6YX0xgX15eXVswW1B5hpCSmJ2goaKkpaWin56bmZeVkpKTkpCQjouHgoGAf3p6dnh3eHd7f4eQj4mIg4SEh46SlJiam56foKCcnaCjqq6sEbDojPLniYaA/v39/f79/v7+hv0B/IX9hP6G/Vn+/f3+/v39+/z8/f38/Pz7/Pv4iPKJkIOJkZecnp6foKGin5uZl5aVlJKRkY+NjIuJhIGBf4B8e3Z5eXl3d3mAiouHh39+gISMlJeXl5mbnZ6fnJ2goqqspQh8e3x8fX5+frJ9A359fcN8AgIAgAnHb2kuFhUsFhasLIUWRisVNI6qrq66wcbFxMLCwb24trGur7CsrKyjmIbcxbqupKestbi6t7antsCenbeunZePiIHvya6ttLW3ub3Bv72+wsbKysYJtG1xUTAvXi8vrF9LMDAwLy5aLV+imJmao6mtrayrq6qnpKOgm5iXl5WYkYd3v6mck42Qk5mdnpuak56rhISZkoSBfXd24buZmZ6gpairrKuop6qutLSxDb6LzNGKgP+AgP/+/v6E/4v+hf+G/o7/S4CAgYKA+YTf4ZSMl5+kqKiop6eopaKgm5mYmJiVmJOHc7akmY2EhYqRk5eVlIeWoHhxgHpvbWtobNKskpaeoaSmqKqqp6eqrLOwpwl8fHx9fn59fn6sfYV+A31+fZl8j3sBfIh9knwCAgCABb+xMxYXsixJFhYWLCsUPq+6vcnU19bSzs3KxsC9uLGzrIzixbi044a7ze+AgYqKj42Njo2IiqW8uba2vs/uh5+X84rSxs3V0M/RzszP0M7SzAWjrE4vMoReq19MXl9fLy8vXVsuWqSepLC4vLy4tbWysa2rqJ+dk3u5qJ+bvW+Wp8JmZmxtcXBxcnJucYOXlJSTnK/KepmU3n66r7a/vLy7uLW2tri8uAWyy56CiIT+Af+T/oL/kf6E/0z+//+AgIH9/YSmsZCep6+ztLKvsK6tqaWgmpiSeruklY6pYoaTqVlZXl9jY2NlZGFicoF9fHqBkadkfn3FdbWusru4uLi1s7W0traxBXx8fX5+sn0Hfn5+fX1+fZN8hXuEfJN9BX5+fn19jnwCAgCACrKCORUWKysrLBauLEgWFiwtFzqbuMzc6erm39rW0szDxMaV2Zirg7zoh5egrKurraysq6qqq6usra+ytbGxs7GxsKq04puw4aKI8+bk5uPg39zW2dQKpX1aLjFfXl5eL5tfhF6PX0gvL19hMl6bmK++ycrIxL++u7evrrCHtn2Ta5nAb3uCi4qLi4qKioiKi4yMjI2NkI+QkpKUk42XwY+oz45219HQ0MzGw8DAxMAL37jKgYL//v3+gP+N/oT9D/7+/v39/v7+/fz8/P39/YT+Af2F/kv///+AgP/9jtrTlKK1vcG/vLi3trKtra2BsHiHYIejXmlveHd3eHd4d3Z3eHl5enp7fXp7e3p8eHR/q3yOtYVyzsbHxsTAv729vbkFe3x9fn6EfQF+rn0Gfn59fX59kHwGe3t7fHx8nH0Ffn59fX2LfAICAIAGhKswFRYrsywkFiwtFjGLsOLy+fjy6+bh2tbV/oCnkNGQoqmpraurrq2wsa+uhawerrCytLW0tre2t7OyrK6y4omFzq+M+/6A9e7o4OHeBnKiXS8vXp5fhV6QX0cvX2AvY52Tu8/U1tPOysfDwb3ba415qHaFio2Pi4uOjY+Qjo2MjI2OjpCRkpKTkpSVlJWTj4qMkb53d7SdguLkctvRy8nKxwuP7uiDgP/+/f7//4X+Af2F/of9Bf7+/f39hfyO/Uv+/v//gP79g/j5mKnDx8vIxMK+vL+80GOBapdmcHR1d3Z2eHd5enl4eHd4eHl6e3x8fXt9fn1+e3l1d3yfZWShkXnU2G7UzcfFxMIFfHx9fn60fQV+fX1+fY58BH18fHyifQh+fn19fXx8fYZ8AgIAgAarVywVLCuzLEcWLCwqF0Wl9IGCgPj28enn55eyrqqqta+urquurK+vsLKzsrGxsLCwsbK0tba3t7i4t7m2s66wtbO50efu9bqOh4aG/vHu6AapX1wvX16UX4Nehl8BXoVfhl6JX0heL19fWi9Vi8Zub2/a2NLOzsqDlpGMipOQjo+PkI6Oj46QkI+Ojo6Pj5CRk5OTlZOVlZSVlJOOj5ORmLLG0eCsgXd3dNzUz8wJ7pX8gv79/f3+j/2F/IX9Dfz8/f3+/v79/f38/PyG/Uv+/v79gP7894GXm7NmZmjMzMjEyMFyfnp3dXx6eHh3eHd5enl7fHp5eXh5eXp7fH19f36AgH9/fnx4eXp4f4+gtMaXcm9ycdfRzMkEe319frV9C359fX1+fXx8fX19hnyyfYR8AgIAgAN/RhSkLAEtlCwUKxVFr4KIiYWBgPr8+J66sLCvsLCEriywrrCysrS0s7OzsrKzs7S3t7i7ur29vr67ubS2trW2tr3G8aP9oo6LhP778gZzVi1gXl6VX4ZeDl9fXl9fYGBfX15fXl5eiV9IXl9fXlsuW5VndHdzcnDb3NGFmpSTkZCPjY6OkJKQkZOSk5OSkZGRkpKTlJaXl5qYmZmam5mYlJWVlJaZnqbXkuOMfXlz4NrVBJqkgP+G/YL8iP0B/Ib9hvwJ/fv7/P3///79i/yE/SP//fz4haunXmtrbGppzs/FcoF6e3t6enl4eXl7ent9fH19fIV7H3x9fn+AgoCCgoOEg4F9fnx6enp/hrN+yYF3dnHd1tEDfH1+un0Dfn18hn2DfK59AX6FfYN8AgIAgASoURUWoCyCLZYsHSsWR7iJko2HhYSDhKa3s7Cwr66vrK6vsbWxs7SyibQetra1t7y+wcPDw8C+u7u6u7y8wL7I5Yv1r5OMhoL7BJteLjCEX4ZehV+EXgVfX15fX4ZeD19fYGBgYWBfXl9eXl5fXodfSF5fXl5cMGala3p6dHRzcXGJlpaTk5KOjoyMjZCVkpOWlJSVlZSTk5SUlZWXlpicm5yenp+fnZqYl5eYmZ2Yo7961JmBenVw1ge9tYKA/f39h/yF/YP8iv0L/Pz8///9/v3++/uH/AL9/IX9Iv78+vmKxrVebm1sa2tranh+fHp7e3h5eHh4eX17fH58fX2HfB59fn5+gICBg4SGhYOAf319fHx+fIWscMmQe3VzbtcEfH1+frl9A359fLh9AX6GfQF8AgIAgAStSxQWniwIFisrFRUWFhaTLEMWPr2Lm5KNiYaLp66vr66srKusq62vs7i1trW0t7e2tra3tre4uLq6u73AxcjJyMPBwMHAwL+/wcXFw7nt36uWiYX7BKldLTCFXwReX19ehl8EXl5fXopfEl4vXFwuLi8wMGBgYF9fX15fXoVfhV4gMWGzb4F9eXZydY2PkZKQj4+Nj42Nj5OYlJSXlpeXl5aFlR6WmZqcnp6gpKWloZ+cnJubmpydnp6gmsnDkX92ctYO276BgP///v39/fz9/PyE/YP8i/0R/PyA+vyAgYKDgf/+/v79/PyF/SP+/f3++/v9jdTJXm5wbmxqbXt6eHl4eHl4eXh4eHuAfXx+fIh9H35+gIGAgYKGh4mJh4SCgoGAfn5+gICJiba1i3x1cNcEfH1+fp59A359fYV+k30Dfn18v30BfAICAIAEekAUFossgiuRLAoWK1gpKjArFRUrkSwNFTvM/aKTj4uJlq6srYavDrCvr7K1tLe3uLy8uru6hLsOvL7Aw8zQ0s7JyMTDwcSFwwvFx8O3vvTDno2IgAd7Vy0wX19fil4EX19fXotfDV5fL0dvPkZQWC4vX2CEX4JeiF8iXl8wZ8TQhHx4dnSBkI6PkZGTlJKUlJOTlZeVl5mZmJmYmISXH5iZnZ6go6WloJ6lpqKfoJ6dnZ+dnqCflp/TpoV6dGwJnLyAgP/+/v39iPyH/Rn+/v79/v79/fz+gLLzj6/T8oGC/////v39hPxL/f79/f78+/6I7eCwcG5ta21xeHd2eXt7fHt8fHt6en58fX59f39+fn5/fn6AgYODhIeIiYSCiImGg4WDgoCAgIGDg3iFxqCBeHJtBH19fn6efQN+fXyEfYJ+kn0Efn18fL99AgIAgAVoPRQtLZwsDCstUZnq4MJQUCsrK5AsQxU40+ailo6OiKWqq66ws7W2tba1tLW+urm5vLq/wL++vLy9vb2/wsjK2NDn1MXc2NLJycjHxsPDxsfCv67S1qmPif4KbVgtYF9fX15eXoZfAV6OXw1eXl9cYG+zt6dYZkJckF9EYC9nzb6DfXd3coeLjY+SlZiampyZk5GXl5aXmZmampuamZiYmZmcoKOntq3NuZ+sqKamp6Shnp6dnqCemo2rto18dNkHkMWB/////o39g/yJ/S38/vTAjI+T9aLZofr9/f79/fz9/f3+/v79/v39/obz8KJubWpraHR0dXh6fX6EgC98e35/gH6AfoGBgYCAf4CAgIOHiIiVlayYhJCMiIeJh4WCgYCCg4B8c5uth3py1gN9fX6gfQd8e3x9e3x8k30Efn18fL59AXwCAgCABYM3FC0tnCwMFS6llLiwu7uopCwrjyxEFhYuveKbmZGHkaipqayvsbW1tr3DvrLK4t65wMTEx8XDwcHCwsLDxs/dn5ec8tSB3NLQzMrJxcXEw8TBxL2qzLOZj4ADjlIuhF+EXpRfEl5fL1eSX36Cr7p5kFJeX19eXodfSF5eXmAwL1m4s3+AeG56iYuMj5KXm5yboqWflajBwZ+bnZ+ioJ6dnZ6enaGkrMKOhJb0w22ypp2bo6eioJ+dnZuelouqlIN6cQi8y4H+//7+/IT9hP4B/YT+a/39/v79/v79/P39/YDi9XFgWrzVl9/W/Pv+/f38/f38/f39/P38/4CD8fSdam5rY2Vyc3V4en2BgoGEhYN9jaGjh4WFhoeGhYODhISEhoiOl295hsyoXZSKiIiGhoGBgIGCf4J6dKGSgndvA319fp59Cn59e3t9gH19e3uRfQV+fn18fKV9Bn5/gH9+fpR9AgIAgAWOPCksLZwsExYxoJyNmNX0o5gsFS0tLCwsLS2ILCIWKy5e3JGakYWiqaeprbCxt7e0sqGwxZaV7NfW1MvMzMzKhcgdz+SUrKzYtuzg+MWC1NPW0MrDw8TCxMisurefl4gKplxdX2BfX15fXohfAWCGX4Jghl8TL0l4X0ZTr9ZoeVIwX2BgYWBhYIRfSF5eXmAwXlxjrniAeG+Fi4mLkJWYnZ6dl4easoOL5s25q6eopqWlo6OjoqWswHt9l8Oq2dHirWyjn6OmpqCenJudnYmal4V+eQjZ2/78//7+/IX9Bv7+/f3+/ob8gv6E/WH//oKyrG82M7jweLTYgvr//v/+//79/f38+/z9/4D+/I2bY2xqYG5zcnV5e36CgX15boScd3rJrp2TjYyLiYmHh4eIio6fZGqHsJjKvseYXpCIiIWFgYOBf4GAcYqVg3tzoX0Mfn17e31/fHx7e31+j30Ffn19fXyRfQV+gIGAfo59Cn5/goODgoF/fn6RfQICAIADVjcVlCwZFhUWFhYsFiwsLBYwuJ7hutyakZ4sFRYsK4cshCtFLCwqMIndgqKPn62rq66xsLS9qZnIiJ7y2Yucupng1tXU1NTPzcvKy9LZ/YXA3fuKh+bYks6a3c/MycbFxMPFv7C+pJ6IB2ZWLl5fX1+EXohfBF5fX1+ELxYwYDBfX18vQHhqcz1+Z1t6UDEwX15fhF4CX16EXUVfYF5ggrVrhXWDi42Lj5WXmZ+RhKJzit2/fpC1jbazr66ur6qopqWnrLTPc6vB6H190suIwHypnZ6fop+dmp2WkJiIgncHi9uA+/7+/YT8hf1w/P79+/3+/4CAgYCA/4D9/f2Ahpp8ZCdrdXC00ouA//v9/Pz8/v/9+vn6+vz///unp1tzam9zdHN3fHx9gXJoiGeD0LFshqF3nJiTkZCQjYuJioyOlaxhnK/Tc2/Bvnqpb5GCg4GEgoGBg358l4aAcwN+fX6UfYV+En1+fX19fn17e3yAfHt7e31+fpJ9AXyPfQh/gYKDhIOAfo59C3+Cg4OEhIOCgX9+j30CAgCAA2o4FY4sCyssFRYWLC0qLCoWhCxgKy1j7pea86SIm5NTLioVFhYsFhYWLCsrLCwsLS0VL6mD8aqUsbCsq66xtbafwa+BlYqR9bKmrIHj4+Xg3tzW1NLP0Nbc1/Kz9oeTpvaO+p3O44q1x87GycvGvrTGsKaTA3pZL4RfAV6KXyNeLy8vXVtVTk8vX15gX19ec5BWWKNlXWhqZk1YMDAvXzExMIReR19fYGAvWZhpxIx9kYyNi5CTl52EpZdvi3yB3J+coXG/wb26t7ezr6yqq66wrM2a23mIlNyE6pG7ynWTm6Ofn6CdlYyckId8B8Pigfv+/v6E/XX+/v79/v3+/YCBgP324sjRgf/9/v39/+aePEuicW58kdvH8YaDgf6BgID9/Pv5+/v8/4DoumSyfnF7dHV1eHl8f26NgmR/c3fLlIuHXJ6inZqXl5ORj4+QkZSQpYfScnyIyXXMgKyrYnqCioSFhoN+eJGLgXQDfX1+kH2DfoV9AX6GfQR8e318hXsKfH19fn5+fX5+foh9BX59fX18jH0Kf4KDhISDg4KAfo99DH5/gYKDg4SDg4F/fo19AgIAgAZjOhYtLRaMLG4WLC0vUk+LiTgpFSwVKxUWXrqP5ZaOqeGghYpRLisrFisXFy0tFiwtLRYWFS6Mlu2kqriyrq60srjC0rKfg/uhh4+r6NjM4eTp6ujl4N3a19XZ4d7i6dL/2ML6rLCMgprF3cLWz9HOx762zLmrlAhtWjBgYC9fXolfb14vXVNHblN5ckVSL18vXi8vbH5Hf2Rfdb1qWm9SQVNbL14xMFxeMF9gYTAwMFuMfcaJk5aNjY6TkZutrpaSeOWVfYaY0LWrur2+wb6+urazs7Kyt7Szu6rVvavhm6F+doq1w52moKKfnJaMnpOFeICv54D8/4D+/f79/v79/v3+/f2B/dWs9qfbrpPdgP6A/4CC3ZYrXHV0htV+cqCUmtz9hfqFhfz+gP3+/oCCguq4dbV9fn52dnZ6eH2PooyHas+NcnmNsJKKl5ucm5ubmZeVlZWUmJOTl42vlpPNj5FzbH6ksIaOh4aDgH12ioyBcgZ9fX59fX6MfTB+fX19fHx7e3x9fn1+fX5+fHt+fHt7e3x7e3t8fX19fn1+fn19fn19fX5+fn19fXyKfQl+gYOEg4OCgH6VfQp+f4CCg4SEg4F+jH0CAgCAAlg/kBwlGzO2j4KSjYfvKjA0MTExMFaA/tmimKem2euOuNhrLjY7RDYdHYQcRRsdGzmTlfKlz7WysLK6wZTF+YSHiJOS4sDM1dPV2+bs7e3p4t7c2dfc3dTd7f2GgYeCsfO+g4Tzus7k3dLOysG+48+9pQNoXzWPNCQzTJxmWWNeUao7V1tUVVVRXl6njm9jcZynnmSHtGBHZWRsYzOFNEUzMzJhk4PTja2Uj5CRl5yFr+N2dn+JgtSurK+qrrS8wcXFw764t7a1trSvuMXRbWpya5Xbqnh42p6wuKukoZ+Xk66ZjYAHufuGg4WGhYuEboO07Y13c3hc14rn7N7a2tXAhJuNf3R+tMXCcoP5j6v98PD3gImGhYOFiYKF/syBxHyUfHh3eHuBbpbIbW12fXKuhYuQj5SXmJ2dn56amZeWlZeWjZagqVhWXFZ5wppxcsaZnZyPiYOBfHqTj4Rzgn2RfgF9hnsBeod9AXyGewd9e3p7fHt8hX2JfgR9fX18iH0IfoCChISDgX+XfYV+B3+Bg4SDgn6LfQICAIAEZC0qKY4qbilAjZOfgNWHxGOEhXuIiYR+pvKYpabW56WcmOmu9V1UmuroTScpKSooLm+hyY2qjrfatrOxtMLUqtiAjKOmy7DI0tXS0NDa7PD6+ezm4N3b5+nd7PTq+4aIhISB+4+qr72Axozt19bMwL/q6cq1CnY7Pz09Pz8+Pz6HP28+PkteV2RWlGeJT3x+cHZ2cFhkZVl1bW98cHh0oHvKYlxprJplOj09Pz5CZImfe5h+o7OVkZCTnK+UuXGBmZa0laquq6ilqLO/w8rLxMG8urS8wLq+xb3Ia21qaGTMc5alpW6sebWlnJ2UlbSrk4YHzo2RjY6QkIaPc5CQkI+PkJ1yZGhQa1asht3Vtri3toVxRFGHdllnf4pzcVmCvKc8V1vYkZORk5COlJief4tuh5d7eXZ4fo14p2d7hoCXfIiLjI+NjpWcnJ+jnpybmZWbnJWboZykV1lZV1SpXoKYoG2aYZSHgoF6eZaXhnwBfZJ+CH17e3t8fn16iXsSfXx7e3x8e3t8f4B+fH2Cg4F9in6KfQZ/goSDgX+ZfYV+CH1+f4GCgn9+in0CAgCACI88Ozo6Ozs7iDpwOzo6T4aJhtqTub/24ePi4unwzrr+mZK10M2yueKo2KDJ2vWDtsNHMzc5POHHu83OxbPR3bqysrbB0pS31ozUvcjUz8TEw7vAw8jB2uPl5eXn5OKUhvPn2ebp9oSDhIOC9YjWy6GS9+LI1NLN6YHrwgWVREtJSY1KbktYW1NSm2p/f42Sop+fpKuNaWhVZIBZVZOHpqKqdp2fglNywlc9RktKmoBygH+goL64l5GRlZ6qfKDDgr2co6iloKGfmqGnpaS4t7vEwb+8wHx3zMK9vsPKbGppZl+2cLuwh3PBqpGZm5yvX5yEB/CYnpqbnZ2KnG+bn65xY2OhTWOasLbW0NLU3btjQU58ji8vomhzhHxYwN9IJUDJl4mYophpLysvQIWFmph7dnZ6folplbxynIGJjoiBgIGAhoyMi5KUm6ChoZ6caWGlnZabn6VaWFdUT5NYnJVuXJePeX59fZBPhHkBfZJ+AX2EewJ/fYl6E3t9fHt7f397fn59fn57e4GFg32FfgV/gYGBgIp9BH6AgH+VfYJ+hn2FfgF9hX6HfQN+fX0CAgCAClVMS0pKS0xLS0qFS3FMS0xLX42YlYP1hvKLuPTW0uLq27aenZCfnLK0r9u07+Glr7DB5rSvnqpCS7jhv93eosv02Lyzs7u+wc/Ix8DC1NbV1cPTmc6w99vbke/d4Onw98+sv5PljaaJlfKEhIaEipCNlZGQidfBhdnr9ZH43AVUUVdUVYlWcldXVldWZF9eX2G2WZk8X6WdmqSon31wfnWAVFd7eZ+Os719e5BmiYl/f5RKUWqJVIqSfK7Rs5eQk5ieobGqqKKdpqquqp22hrid2MLEfMC3vMHEzqWJrIXKf5F4fb9kZmdjYGZsdnFycLmnZqWtr2edjAiFo6ulp6mpqIapcqqrqaqqvm9pb3WyT5slLZ7JzdfVyJp1k5aNPUOKV2pff6yDjYY3UHR9rdmZpDwvGS46bZCok3t1dnuAhZCMiYSAi46NiHqNbJ2JwrK2caCYnKClrIyAmHa0bYFpbp9TVVRTU1VWYFxdW5qKWYaNk1V9e5N+AX2FewV8en5+e4Z6hHsYfX17f3+Af358e3yBfn5+fH1+foCBgYGAlX0Hfn5/f4CAf4Z9Cn6BgYGAgH9/fn2Lfgl/f359fX1+fX0CAgCABXBcXFpaiFuEXG9bW3iV4ZG8hY+N8b3N1dbn/Pmhlba6r4XmhIqWwNu2+fizgsWolp+dalOw1tLV5IW3gNe+tba5usDAvcXPzs3Q1N2EoJG4gYHz46eg5unp8IbI+/yMmIDmsPmuhoTxgIeZpKOemKuhkIa+/4SVjJEFZ1xkYWGJYoVjbXhkjlaAWF9jbW+Un5unrbV5iLWghmemX3WBj6aHeWxTVZRnV3pxfVRtf3Z5imSUZ6iSjZCUmJ2fnJ6ho6iqq65rkIendXHYyZaHusHCw3Ct4dt+iHPPoeCUYmK6ZWJ7e3p2dYSRgXeZxl5nV1AJmq65s7S2trW1hLZzt7i4uLe71HVeLGJrcHQ7SHG/ytnS4aWmwXd6XaZtdG9whHNZRTpOiEhIk3GfnD4rIyU7WXxQhHJxc3h6foB7fYSGiYiHjVd7d5hsatXDknWdoJ+kW5XUy3iAb8OW0XtOUZNRUmVnZmFgboRyb4SdS1NBQ5N+C317fX98e3t7gIB9hnoffICAfHx7e3x9fn5/fX19fHt+fXt9fX6AgYGBgH19fpB9Cn6AgoKDg4KCgX6EfQ5+f4GCg4ODgoKAfn5+fYh+BYKDgX59hH4CAgCABW1rbWtrimxxbW1rbICijt+824az2t/Q0MzQg4Soa7a7ypXCi6WqrcSyuJb79sPxzqTeqlyywd3mg7LDgu7i1tXd5e/07+zi4t3d2+et+o/tprLHhuyh4eXp7vGAr+Ga/8b114rw8N+Et86wzqKnsoPj7JOdpoePnJkHZ2hxbm5vb4RudW9ubm5vcG9vfHJhgHuVWFxbepedlJlYXoprx5WaZopslq+TmnxuP2B5kpCPn+HMW3GIh5Jdi55jsqihn6Wrt7u6t7Kxrq2tto7jg9GXo7R5z4zAwcHDzHKWxIXktNXAftS/qGKYsZafgHt+XsHXh4eHXmBdUgedvMfCwsTEhMN1xMPExMXFwsjVmEJCYstlRTNNf8DAyGxssoG+bI5JbXuhwaupdmQpN16QXmuS8uydRTU2QTGBgEuGfHl5fYKIjo+Rjo6Mi4uRb8F3wYqToGu3e5ydn6OlX4iqecacx6xyq5GGTI6jfopsZGhQscB+fm1LTkhEk34pfXuAgHx6e3yAf3x6enp7e3p9gIB8fn17fX17e3x8fn58e318e3x8foCEgQN9fX6QfQp+gIKBgYB/f35+hX0Qf39+f35/gIGBfn19foCAf4V+BICCg4GFfgICAIALgHx+fHx9fn19fX6EfXF+fn1+jo7gs7j8gKH7k8a10trS07m+pKShlZOMgoy+5P3jgIW68OuAf2OLku7Ts5zHwYmNgPj8hIiLjIuOkI6Jgffs5+WCjZGMk+3Mod7ugPr5h8KX3evWoqeu08ysmOXOy5rTs5+utKPxhovXkY6rpwd2dHx6e3x9iXxwfX59iGWab2qqVW/TbY+GmKStnJaurYt5b2hkboWMoHZpUlBssqWby4O8qr+PqKHUrnBqYLy+Y2dqamhpbGlmYr63s7NmdXt2hNy+mN/kbs3IaqyNzdnEkYqPq6CIc66vsI29mXZ3fHDAdnacXltjWwewydXP0NPThtJz09PU09LU3VZ1P2i9ZoX+f7S6uszjs7DHxoR9YGFyd42Qm0xFUjlQom1PWE+Pt8FloKfprldRS5GTTE9QTk1NT05OTZiSjo5SYWZibb+hg762WaurWJt9s8Sqc3F4kIBsXY2goX6sgmFdYlikaGZ5SEVHRJN+Cn18fX57ent6enuHehx7fHx7fHx7fX17e319fH18e358e3x8fX6AgYKBhH6CfYp+hH2EfhB/f4CBgH5+fX1+gIGAgIB/h34FgYKCgX+EfgN/goGFfgICAIAFko2QjY2LjnCNj46ju9KL5NvOmofSutLq1ZvZsuH85JCXhozJl4TX+aD4h7HP3oSFlWt4+H+Ttu7ipY6Fho+Ump+clZygo6ObmJONiYX1+JismKuUrqvt6eWLpZWQp4P7vtXvltPBhciI75K2qrO/n5eJ7KOcobW1BYiBiYaHiIhziYmIiImJloiaZpOAe2RlmZGjq5hzwJ/csaNxcWZnk2BmqJNRmUB2v82+0u+joMNrk83qs31qZGZucXZ6dXJ1eHt8d3Rwamdkurd3nIuUhqCay8G9b5KCfpFx0Z6wyoK+sHGYXsqAjnJ1gWJfZ7BuZmhqZQfF1uPc3eDght9z4eDg4N/i7qLPc2ZOXHuYzMfSoWtOrbD+i5eFe3h3lk5qsW83dCRTiKJRUWNIWJ2RrOXsn2BST09VV1hbWVZXWlxdW1lWU1FOjpJhhXiFdIl9paGfYH1zcIFkpH2TsnermWN9RbV1fWBgaVJTWZpnZWdkVZN+B317ent8fXyFegd7foB8e359hnsIfXx7fH18f3yFewd8fHx+gYGAlX4OfX1+gIGBgYB+fX19foCEgQ1+fn5/gYGBgH5/gIF/hX4Bf4Z+AgIAgICrpamnp6mpqainp6epp6inp6qjkrvxrOTlwayKxLO4wp6kn7qs4eydoIiTooKKhbWVkprKtKvyiZ+BypPqsKbhgJOOio2ejviCjp+ps7Wyq6mlopyU/9nVo8O+n435iYT6+oy1vr2zjZSk1N227d3WurHLxMO8w7uws7Cytra03QWVj5eUlYWXdpaWl5eXlZeYlmxanFyHhHZ9cZaMkIeDhXCPtoWRe3xscXc8WWSGXlFSiol+84LDlZhU0qF/fllubGlsf3fIbXJ7g4mNioWDfnlza7eeoomzoYVswGlmw81zk52aiW5yfKWvm82ymHZ7l5CQlJyYj5KVlJOOjIsF0ePt5+mE64LqhOtx6uvo5YtCwztGR0mUnr+4tHNeXVaZyVdtg354e38lPFZgQ0A6hIuMn0d5TnIxk7J1N0dbVlNUYlqXUFZdY2hramdlYVxWT4h4gGqFeWhVkFFOmZ5Zcnp5bVVbY4OSibWWf2l5npysu8rOys7U193avoiUfgZ9en1/f32Fegh8gIF+e39/fIV7B39/fX5+fX2Eewp8fHx7fXyAgX9/hn4BfY1+g32FfgV9fn59fYl+BH+AgH+RfgICAICA9Ont6+rt7ezs7e7u7u3w7u7t7Zj2+J+A/Oakna6trvum9YjG+rqE64mPk9Wehp/7qOmartDFqY6V6qF9XmfMpIWVjIuK8tPNhLnP5d3Owri1s7CnmoPYx9r2g4mXnZ+fn6CdmZCUoKGdnaCprdrogIH3+vHw8Pb29/jv7PL39YgGr6Wopqeoh6lzqqqpqqinYnWzY0eSi3F1hoyOuoC+baK2kWW8cHh2iEpacbljZm+BdHWAZ5KjiImFjVtFWXBsamfN/uWswq3AuKWYj4uHhXxuXJiOpL1mZ3B0dnp6fXt2bXB1dG9wc3l7mptUUp2jnJ+jqauuq6ipqaWoW4DM09fS09TW1tXU1dbW19XU1dTWdFzPTSxacoGgrrO4z1+Lc7ehgmfPgYd9hDE6Vn5ARnV3WmReVVp/clJJSz0rTF9VU1OivrZ4jYablIR4cGpmY11RQm9qeoxLT1VYWVlaXFtYVFZbWlZVVVxfe5paXrnAvsbL09TY19TU1dDKV5R+Bnx6fH59e4Z6CH19e3p8fHt6hHsVfn99f4B+e3t8fH18fH18fHx9gH9/hH6FfYx+hH2VfoJ/jn4BfwICAIAHqaeopqWmpYSmdaemp6iop6SnsKiA6+Cw/q+lrq+uuLrRe8GrtqDj45/+ktzQk4fNvYzuob6UhJqI7efUydir74+Oif2M2qi5uv2am+vIwr+4saKP8s3X/4uPmJ2bo6KjpqSjp6qmpqmrq7WwuJOkra2urbCurauqqqimqKyhogNeYGCIX3VgYGBhYWFfYGhzVbyneqR7fYWHjJGUqGCWfpiCr7yRy2/LrHx8gpR1ulFfZFdnba+2tsWjb61ubmfAccShu7DUhIbCn5uVjIFwYqiTmbpobXN5eX9/gIB/fn+Ae3t9fn2Ben5WWF1gYWNlY2JiYWFgYGBhXF+AWFlZWFhYWVlYWFhZWVpZWVpaWGV1SdTIfI+MprOuub2414y1iJhzjo+X03nNlGpvXp+LqjhAQj9Wa4iZj5SEXJVaWFObWZ+HloqrbnOhfnlzZ19TRnhpcZBPVFpcW19fYGJgYWNlYV9gYF5kXmFJUVdYWFpbWllZWFhYWVlYU1STfwd+e3x6ent7inoce3t8fX17ent7fHx8fXt7e319f318fX1+fX6AgIR+AX2GfoJ/iH6EfZV+kn8CAgCACN3U1NLU1dPThNV019jX2dfS1+Gm5MHOwoKHrrCurK2vpH2mjvHFht3bl47L4+GNvoK6zMfh1vzAko7C+JDKt6ePkIf7pPeq/oP7qqb01MzCkbXdxMW01YGPlJqgoqenp6mop6aop6inpqersbi509PV1tPS09LR0NHQ0tLVzM0HaGxta2xtbIhtam9tbXB4d2d4mnFDU4eJhoiRmopkiW3Do2fFo3FpmMiqbZJ9wNCMhoSPbWdbfMWFu5Zwam9nwobYmNpu1JSS0KypmmyJaXBydIpebHF2fH2AgYSFhYOBgX5/fHt7f35/Ymltb3Fwb21tbWyFbYJqBEpISEeGSINJhEpvS0lYhj5gvUUmP6y4rbC8zLWRqX+4eEiLhHVjan11TneL4eV2aFpiT19Ld76JvolSVVtUnGqwf7VbqXp5p4SEeUpOSkdETWBKUldcX2BiY2VmZWRjZGJhX15eYmFfRUdKTE1MTEpJSkpKSUlKSkhLk38Ifnt/fHp+f3yJehJ7e36AgH17fH+Af359fH19fHyEfQt+fn6BgYF/fn5+fYR+BH9+f3+FfoZ9ln6SfwICAICA8+zr7PDx7+/w8O/q5OLj5+rq8eiQkoDJtcXjuqOgoKe/2ryystWj47bYj67/zqS72pB9q6bUh9vI+frS+Knv0pSGjIf/p+yg5+3noKb8ysafs6fbs8uhyIORl5yhpaepqaurqaipqKqpqKuusrbH4ebv8u3t7uzs7e3s7Ovs6+eAanFxcXJzcnNzcnFwbWtsbnFydHZ1S1WOZnGZkYN/gIibpI6cnbB8toWiZ4K7k3aLvJCJv3plYWNwax4XpJnQqnJkbWjFiM6LysrDiYrSqKV9Z3F4a3pwgGBudHl+gYSFh4iHhYSDgYOAfn+CgX9obXBzdHJycnFycnNyc3JxcnACPz6IP2s+Pj07PT0/Pz9IhS1Qrjw/e7i5rbK3xsKow9CsXoJjiGuDh2ZWb7uimtNsT1RAXVgWEoGizJtqUlhUnm2peaennXF0qICAXD8/V1FNS1tMVVtfYWRmZ2lpaWdmZ2VlY2JiZGZgQ0JCQkNCQolBAkBDk38Ifnt/fHp+fnuKeiB7fn+AfXt7foB/fXx8fn58foJ+fX5/f32BgYF/fn5+fYZ+gn+Efod9ln6SfwICAICAoZmWlKKgm5aPifXTu7O4vsjl+Imf65qF4pmb+tDQv+D05fHD86qajK6xvvzG4/ellJrm0oilupHrxsSok5vo04eEi4mFooKRkor6/4PLrteapYuru9K0q4eSmJ6jp6mrra+wr6+vra6tqamsrLTH7uvt7+3u7+/w8fLx8vHw8uFwUk9OTlJQT01JRYF0amZqam16gEl9pWJTmH1mvqCgjKG4rbKEuoNtcZGChK2Sp618ZHjG1WaSmWJ/aGhodovNqmFibGlnhG58e3HO2WyqkL6bkGVeZpKGfmRxdnyBhIeIiYqLi4qJhoeEgYCBfX1ibYRwhHEIcnJxcXJydG51Ozk4Ozo4ODc1M2JdW1hdWllfXjuCk2lZhn5j2cbAqrPUwb2I3qVwc5B6eJJ2lYtiVXG/3Vh+h1tyW19kaYrQolRPWVVTaltlZFyms1mHbo5eY0I4UF1QXE5WW2BjZWdqa2xtbGxraWlnZWJjYl09PkBAQUFBiUACP0GKf4p+h3uIegN7enqGe4h8DX2Cgn59fn19foGBgX+FfoR/CH5+f35+fXx8hn2WfpJ/AgIAgID7wLaspq6ulIqQkpCQh4WMj4ven9jkhsuWtMLEwMjMyuTe8JPw/PCfpb2M7KCMw5Hth77akKmxgeOz1ZKJspyY3fuFg4OY+o6LgOnXxbGVkLDzhqPSn4fRi5SVnaGkp6mqra6urayrq6mnp6qlrq3v8vDv7O3u7u7v7uzt7u/u0oCoh4aEeICDcmpua2pqZWZta2usco+GVIFdbHx8fX6BgpCJk1+eo7RpeIpjtHhijnC/dK3miqOETlZTi3FtmYdzmcFrZmd+03d0acKxn494fK2+UmuGhG+KaHN1foKDhoaHiImJiYiGh4OAfn55e1ZrcnFwcHFycXJycXFwcXNxZ3XFq6uwmqexmYySjpCRjI2VjZDjkoNaR3REUnR5e3h5dX56glCNj6JUXHJVmlhJaV6rbbf7d5CATU5HgW9ll31igKFaVFRnrGFdVJqMfW5bVmOHNTlJTEFaUVlbYGNkZ2lqbG1tbWxqamdlY2NgXzc9QT8/Pj6IPwNBP0CSfQh8fHt8fHt8fIl7EXx7e3t9fXx8e31+fXx7fHx8hX0Jfn19foCBgX59hX6Df4V+A317e4Z9ln6SfwICAICAkH9+d3R+dXBxbGXFxsvOZ8zS0nGYrNKbirSOrY+YqLvngYeLhqqH65yFm+SBoeuVgPDbvc7Vn82nxI6T59qptZfl2Li8ocXP1NXUwrOi/9S4pYyHsrWmvPuJkpaanaKnq6usqaikoaKipaipqbDgkLHH2+Pn7+7w7Onp6+7v69GAcWppZF5rZV9hXFSmpKanVqOlq1pwb4xnVnBfgG57jJ7Da21zboZnsnlte6lkfLhwX72/uMK4fppkdmdwr5xyd2W1tZeUg6WssK+un5CCzLKaODxacHB+kMVtdHl7fYCEh4iIh4eEgYJ/gYSGiYucVWBnbG1tcXJycG5ub3JybWeAnpydm5Omm5SVkIH/9fr7g/z8/4VwTHFYO0tVnJKYo7PUcnV5cn1VgldYdZdPYZNjV6++qqileZVbZVNcjnlPTFOal31+aoaLjY2Lf3FmnHlZIB86O0I+VpdVWl1fYGNnamxsampoZ2dmZ2tucnaCQUREQkA+Pz8+Pj09PT8/OkGLfYR8AX2EfAd7fHt7fHx7hnqFexJ8fX58e3t9fXx8fHt7fH58fHyFfQR+f39+hH2JfgR9fHt8h32WfpF/AgIAgIBxZLdlcGi1ZGSzuF+soJuVjo2HyuKkgvGbtsDjyM55kqy8usPG0ojWh7SAw52xm5WCjoHpxYeRooCM7P6HgrK+yLmQooWVvcXNzMS4rpvnvNWpg7GamZmqz/WPlJ2lp6msq7Ctrq6wta6tr6uinqalp6y4x9uCkqSutsLLzMzLr4BiV55aYl2hWliepFWfk42GfnxxnKdtWKNpfIWrnahlfZGamJyeqm+va5FnlXSIeHNkama9ll9wgVxjr8RlW3WAk5V5dkp7mqGmpZ+VjX63nMZyWGJWbGuFosJ0eH+HiIuPjpGPkZCRlIyMkY+JhouHhISGio5QVVtdXF5iYWFjXoCVh/KKlY39i4X5+oT8693Uxr6r4b5YT5FVX4T78/SGm6q1uLq+umyaUn5niGNwZmVbYF62iFhpfVhbnJxVR1NZhYVraEllf4OHhoF4b2KKb35OQD8oQkxkf5tdYmltbnFzc3Z0d3l7fnl5fnx5eYCDgICAg35CQEFAPT1BPTo8Rgx9fXx9fX18fX18fH2HfAt7ent7ent7enl5eYh6Bnt7fXt7e4d8AXuEfAh9fXx8fX5+foV9iX4EfXx7fIh9m36LfwICAICAra6qnp+us6ykn52dmYuBgHx9a7WBhIiGj4um3M7e7pLDzcrIy9vqj9mD+bSTqcLgtrC1qIqQmrXvivGNp4KroZmfhIiGpbm4ura1rKSVzoX+ipDRxuT2jZGUn6Kjq662wcHDwsLDv7+7tbCys66rqaejn6CdnZyjnZugoJmaq6iAmZuckY+hpJ+Uko+Qk4N8e3h6ZpNkYF5cZWV7sa65xXyqsqqkqLXBebRv0ZJzhZesiX6DeWdteYu4Z7JqfFhxa3N/bWpGh5iZm5WSi4Z9p27ZcXWQmrHGdHV3g4SGjY+YpKOlo6SloZ+cmZSYnJeUkI+Mh4mGhICEfnp7eHBxhICA3+Tn29n0+/ft7ODk6dHKy8bFo9+BX11VWViI7+719o2yvbe3vMDCdqRx2YxodoSSe3R6cF5lcYasX6hea0FRSGx5ZWJKb319fnp3cGpggFSpUlpkcoqdWVxfaW1wdXh+hoSGhYaIh4eDgoCDh4aIi42MiIiFg3+BfXp6d3F0i4eTfId7AXqEeYh6BXt7e3p7jXwHfXx9fX5+foV9iX4DfX18hn2pfgICAICAmKWglIygrZSGhYp/f3t+fHBtaKmhs7DCy76JxZaMoNK955mUpMDkgI731eeTnqfC0NPDl5qdm53Py8fSrZG4pIaL5o22s7uro5yaiOi56IXI1+qGj5OXk6OnrLWvtbrAycvTzcTAxcvIu7m4sLC4ta6oo6GfoaGfmZeNjYuC79GAhJeUioGVoY58foR6enZ5em5taZ2EkIeMlZNroIp6irSavIaAjaS7bXnVtbpvfH6Rn6KVdnl7fH+dn5+lgm6Od2puxnF2jpeMhn98cMGYvG6grLZud3t/e4iJj5aRl5yiq6yzrqWhpquonZycl5eem5WOiomJi4mIgoB5d3Rs0LeAwt7Zyb/f+NnJys7Exr/GyLm2rf6yqZ6Xl5V3vbKjsdKXr4qMmKm9b3reuLxsd3mHlJSLam5tcHOVkoqQc116YGtrt2hucXhzbmpmW59+n1uBg45VXmJmY2xvdHx5foGGjI2Sj4mIjJGOh4eIhoiQj4uHhISFiomJhIWAgIB67cyTfIh7hXqHewV8fHt7e5B8CX1+fn59fXx9fYd+A319fIR9q36CfQICAICAnJKWk5iCamZvcnJrZ2tsbHZ3aZ+ju7zM6OjDx8/t5ObEtNOOo/7ziqaegrSzttX6p6eyvaW2s7jW0oGJnYmiq4f3457i/O3PupyVl6K21/CJjY6YnKOnp6ertb7EzszGz87NyMjG0dLHy8/OxLu3tbSqqq2jpqekoJ+WjYWC8MyAkIaOjI94Z2Nobm5lYGRjZ3N2Z5SNmZykubybpbXJwcSkoLx4htzKcIZ/Yo+Lk6zHfn+FjH6IiY+jqGlqemyKgm7Oxoin0ci0nIB7f4eXtMhvcnOAhImPjY2PmaGmrq6nr66uqamnsbGnq6+vp5+cnJyRkpWLjY6MiIiBeHNy1bWAxb3Ixs6vlZCjrKqim6WjpbG4p/TAsrrE09KzvdTr5eCmnMt+iufadol/ZJWTmqzEfXyAhXmChIeXklRdbWJ7cXDDtYCcrqKQgmxpbXWBlqJbXV9nam9zcnN1fISJj4+MkpGRjY6OlZaOkpaXko6OjY+Ji42GiImHhIaAfHZ44sSTfI17B3x8e3x8e3uEfIV7inwJfX19fn5+fXx8jX2ufoJ9AgIAgICVe3+Kj3pzbmhhYWJhYF9ZYFxUmavK0Nv3hNa4xs3Nw/WNo46czfifmpSH9PTi4NyAiI6ZobKvqd+Kpo6Nn9Gph6nMlp+Lh5/FgYKGjYaKjY2XnKmkrrG+vry8vMHK0Nro4trS2d3Vzc3a1s3CvLq4vru8tqelpaelop6XjoeJ3oCNbnSDinJuZ2JdW11cXFpWY11RjJqpq67DaaaXnqWpo9V6i3uNuM2BfXpsw8O3t7Jla3B2fISFhKxtgG5xiLOFdJi5hoN2d4ejbW5yeHR1d3V+g4+LlJmjo5+fnqKrsbrGwbuzur23rau5ta2jnZ2co6GinY+NjY+NjIuEfHh3wIC+nKK2wKWfl5aSj5STlpSOm5eH3cnCxsjXbbOosbzCvOyBoZSm1eGDfHltzc28ta5jaG10eYOEfp9fbmJshKV5d46wgXtoZnSNW1xfZGBhYmFna3RyeX2FhIODhIiPlZuln5uWm5+alJSfnJWPjI2NlJOVkoeGhomJiIeDfXx915N8hnsBfId7AXyFe4R8hXuJfIR9Bn5+fn18fIZ9tn4BfQICAICAiGtve4WAfH+Be25nZ2FbWFKfmZifusfO2Na/zrSosbey0M+8ypGXkIuQkYuNjeTL2IeakIOAiZCmzPWDh53Kg6aywcm10ub4ho+OjIiOkpqamJyop660ztHQzsXU1c3d7Ovj1tLV2NnZ3NfRzcrFu7i5w8W+uLKxraelmpWLjNaAfGVmcH54dHl7dmpkZF1YVlGek4yQnqOnrKyVmIyHj5qYrq+guImHeHN6eXJxb7ijrWt5c2xnb3SEnrplcJCwapOltbOfuMzYdHt4dXR7fYOEgoSPjpSbr7OxsKe2t629ycjCtbC1uLi4urWwrKyqoZ6dp6ijnZiYlZCQhoJ5eruAoYSMn7CspqmuqpuTlI+KiIH86dLBvL3AwL6loZOaqLW3zcvA1JuLeXZ7eXR0crWgqWp5b2RgZ2p6lq9fcJetZZCLnaiUorC4YmlnZWNnam5tbW93d3uBkJKRkIuWl5KeqKejmZaZm5ydoJyZl5eXj4+QmJmVkY2OjYmKg4B8fcmRfJR7iXyDe4p8BX19fn5+iH23fgF9AgIAgICTh3Nqur+4X2NkaWdnZWFbqZ+gr7S5ur/Kzr/SuKiXnrHN4+XggefV84WH/4WI8fiOkbW8tbGnk5Oz3sjPgafbusrmgf3/hIWKi4WHj5agqKGiq7G1sLPDzdra0s/O1Nro5ePb4+Hj5+jd2drWy8TAu7u9u7Svs7i3sqehmpCM14CGeWphsLKsWFtfZ2RlYl9Yo5mXpKmlnaSqrZqjlY2BiJevysjBcs6vxnFy02xrwsdwdJGXko6FeXmOq6G1e5qxorjPcN7ecnN2dm9xeoCJj4uKkpialZensLi5srCutbrFw8K6wL+/w8S5tbi1raeloaChoJiUmJ2cmJCLhn15uoCknYyC8v74gYaJkI6OjIqD9+jg6uHHucDDxK60qaOTnLPN5OPgftK50nN12nBvw8hzdpCTjouEcnGMrKTChJCfnqa5ZMXEZGRmZmJiaG11enR1fH+BfoCKkZmalZSUmJ2npaOdoqGipqegnJ6emJSSkZGRko2JjJGRjomGgn18xoR8g3uJfJV7C3x7e3t8fHt8fHt7jXyCfoR9A359fbl+AX0CAgCAgKyaf22muq2goJ63YmZqZmCnl5mmubu9wsjNxMrJwsGuu8be2sO+w9DdhYyIioWCipWsqK+ws6eZlZiVhZSM0prI2vGDhoaNkZaSj4mOlp+ho6WxvL7Bw8fNyt3l4trU2dva3dza4unv7Ofl4+HTx77CwsfKysTAvsC9s66jlpHSgJ+JcmScsKaZmZmsX2RoZF6gk5ObqKWkqayupaamoqKVnqbAvaSlp6u2cnl0cmtnbneMiI6PkYV9e318b4OGw4CrwtRydHZ6fH98enR5gYmLjY2YoqOlp6muqbzCwLm0t7u7vru6wcXKxsLAv76zqaGmpamsrKeko6OhmZWMgny3gLSpkoHS8ePT1NHxhIuQjofs1M7V3Ma/w8PGu7q9u76tusHb18G6tbrEdXt3dnBtc3qOio2Nj4Z6dnt6c5OTwnWkr79mZ2drbG9raWVobnV2dniAiImJi42Sj52in5yanZ+eoJ+epKmtqqempaWdlZGUlJicnJiVlZiXkY6HgH6+hHyHe4V8mXuUfIZ9vH4BfQICAICAt6uTg27Du6y2zGrHZmpmu7Goqqm6vLK8t7ewpqqpusLFw8S9rqy21+WB/uvazNzm+p+hnYuPipOuoISKkK7f9Mv0g4iFhYyOlJOSjY2RnJ+hoqe2tL/FxcrN3ufu7Nnd4OLk49Xg5+zj4ebn5+PZzsrNysvMx8LBvrmyraidks+Aq5qGeGW4sKOrvWS9YmZjsqefopunpZqmnpyWjZCQnKOloqOflZScsr5t08C2rLbAz4KEf3R2cnmJf2xzepi8wq7YcnVycnh6f359eHh8hoiLi4+enKWpqq6vvsXKybi9vsHEw7bCxcnCv8LFxcK7sK6wra6uqqalo56YlY+HfreAuLKilYLx6NPh/4T+hIiH+u/k4dXYybjDvLu1rK6tvcPEwMC6qaWsx89z4M/Asr7H14eJhHZ3c3qNhG93gZ+6qKTDZmlmZmprb25saWlsc3R2eHqEg4uPj5KTn6Wpq52hoqOmpJykqa2npaeqq6mjnJqcmpycmZeWl5SPjYqEfr2FfIV7BXx7fHx8mnsBfId7j3yCfb1+AX0CAgCAgLWpnJaMd8bN0m1pu7zMxbinsq+qtru8rLWprq6bp7OgpKmewb2yuby90dW9x7i73OPw/ouKhf6BjY6EkZaSp97N/YmBgP+A/IKJjo+QlZyjqbOpgJu3xc/F0tbn7unT1drb4OXn5uzl5erk+O/o5OHUz9DIwsDAwri4sKmknJLIgKyZj4uBbLi7wGRitLTDuqydpaKco6akmZ+Ul5WKkpqPkpSMop6WnJ+grrGip5yfub/J1HJxb9Vsc3NueoB+jrOz3nRubttu2HB3ent8gIaMkpyWcYmdqa+otLnGy8m3uLy9wsXJyczHxcvD0MvHxcK3s7OspqWlp5+fmJKNh36wgLKqpKKciOTp84OA5+z++ezZ5dzNz8zIu8S4vLikrrejpqibu7WqsLGwwcKrsaKkwMTQ3nh3ctdtdXdwfIB7haOpympkZMViwmRoa2tsb3R5fIN8X3OHj5WPmJynraydnqGhpaepqq6pqKunsrCtq6qhnZ6YlJSUl5KTjoiGg362hnwFe3t7fHyoewR8fHx7iXwIfX1+fn59fn23fgF9AgIAgIClmZePin3b5eNxz8XOzrmnxsvKrbG0o662o56qq7C7srvBzLmnp7GztsO9vLSyuNHV0O6AhO/l+YD3lZ2tuNeBx/yRj4qHhICCh46Rk5WXnKuLjYahiN2dvs3U4ePs7PLw6ero8O/axav2uLDf29fc3NbPwry9u7y6ubGopJ+Rw4CYiImCfXDKz85ow73DwbCht7q3n6CjmJ6hk46VlZqjnqapr6CSkZianKSgoJmYnrO3s8lqbcq/0WzOeoSQmqtkqd56end1c29xdnx+f4KEiZd4fYCUeMGFpbC4wsbNzM7MxsnK0tXGspLZopi/vru+vriyqKGjoaKgn5mRjYh+sICgmZqWlYn0/f+D8ur3+OLP9PbtxsTGtL3Gsq63t7zFuL/CybOgnqaoqrSuq6Kfpbu7udVxddHG1m7SfYWRlqRdoMhvbmtpZmNkaGxucHFxdH5mcXeLbqdzi5eco6ewsLOvqampsLOkloC7lIKjpaSpp6KdlZGRkZOSk46HhIR8s4Z8BHt7e3ypewd8fHt7e3x7hXyDfZB+BX18fH19kn6CfZR+AX0CAgCAgJiEjo2TjoiJi4Z84G/a0cLFzMKyx8azl52PqauupMDV1M7h28yyuL+qvrWqo5OIjbrg5u/o7/Pw4oaVo7Xc5PWw7I2OjY2LioeJjIuPlJT6jYHcwcXL2Jq/4pzR8YuXnpaN/NrDmuqX49bRkf7L0sXP1M/Ev726vbq2tK6mnozDgIt2fX2GgHx9gH100WjLw7a2ua+jrq2gio6BlpaYk6i7u7TFvrCcn6KTopyUjoF5fKPAxMrGyszLwHF8iJa4usmZz3h5enl4d3Z3enp9goPdfX7SuLrCz42uz4u11XuFiYF64MSuidiO0srGjeCrs6m0t7GppaOho6GdnJaOh3qugJWEjpCalpKUmJWL/oD68uDi59jG1tjEp6ydubq8scze2c/d08OprLKfsKedmI2Ii6zJz9TP0NHPw3J9iJSur7yVwG1ubm1sa2lrbGtscnHAcXXHsbW4w4aivYGfuG54fXVtw6mafsiL0cLAgsSWn5afoJyVkpGPk5KPjomEgnayi3wCe3yse4d8gn2NfgN9fXyFewZ8fHx9fX2FfoR9B3x8e3t7fH2SfgF9AgIAgICM/YaCi5GRk42MhX113NXg37aMcn2Kk5yhqaKfpaGut8bW3tv65eDNt6mQgPbw83qFqNXxjJKRgfyToLCutr3cpeCAhIaIhYaJiYeI/M3wi7iusLS5ubq9ury7wt3i2dvl29LCu7rAxMbHw73tkanIysXHvr20r7SwsLOsoZuEt4B+33Vze4OGh4ODfHVty8bLx6eDbnWCipCSl5COkpGZoKy5wLzWwLqtoJZ/c+De4nN6lr3Oc3Z1bdh5g5GRmJy1kMFucXN0cXN2eHd44LXWgrGqqayytLS0s7a1t9DZzs7X0sq5sa6zuL29urfdfo6lsK2spaOalZyYmJqUi4V0pYCM+oaEj5eZnJiYkYuC9vD588ifiY+dpKyytq6psKy3v8rU2NLr1tDArqGOgv78/oKKo8fZfX58b9h9h5KRlpiwjLVkZ2lqZ2hpaWhnwKHHe62nqaqssLK0rrCwtMnY0tPYz8W1rqyzt7q8urTWdn6SmZeYk5GJh4yKi42Ign9xrgJ8e4t8n3uDeoV7hHwBe4d8gn2KfgR9fXx8nXsBfZF+AX0CAgCAgIn58uGIk5ORhoSKiIZ71r+Tb8jIysnM0W56eYqSlpmaprW4ucerloZ46ePm6uzveXp9hpm/9Y6NjJKWk5KoscqjyfWAgICCh4TvuIqj2LCtrbCwsbS0tri6vbi3uLi1t7q7vcPEw8PFxcK/urS4g7ypvMC1rqmusa6urqmhnPu3gHva1893g4aGe3mAfnxww7CMasLEw8PFyGdwb36GjI6PmqapqbKdiXlv2dbY297hcnR2fYqs1XZ3dnp9fX6NlaqQrdRtbm9xdnPUpXyZzqWnpqenqautr7G0trKvsLGurbCys7i6ubq8vLi2s66ygqCUoaSfl5KYm5iXl5KNht+ngIz08OKJlpeXjoyTkZCF69Klgu/x8fLz+YKJiJeeo6Siq7m8u8isl4mA+vf19/n7gIOHjpq55YGAe3+AfXyNk6mOqMFjY2RkaGa9k3COyaSkpaenp6mrrKyusbCysrKur7K0tbm5uLe4t7SxsK2wepWDkZONh4OIioiJiYaCgNuyBHx7e3uKfIR7hnqRe4Z6h3uKfIN9hn4EfX19fKF7Anx9jn6CfQICAICAg+jj2uSHg31+7YGJe8aPcc7IycnLysvHxMbEysnG0tHT0dTW09fZ3N3g4uXp6u7xenx9foKGl7LD4ObigoqRqJzIgYWCwaSCw/64oaWpqautrq2usbK0tre6ubq5urq6u7y/wsTCv8HBwLy6t7SytomVhqG0ubO0uLOwp5+U565ddtHOydF3dXJx1nN8b7eHbcvGw8PDxMXCv7++wcC/yMjKy87Qz9HS09PV19nc3+LldHZ3eHx/i6Gwx8rEcnmAlYyucHBupJFxruuwmZuhoaSmpKSlqKqsrrGysbKxhLIftLa5uri3ubi3s7Gxs6+wg4BzjJugnZ6gnJmSjIDOn16I5d/X44eFgYL3hI2B1p+C9O3r7u3u7uzs7O3u7ezy8O/v8fHv8PHy8vP08/X4+v2Ag4WGi46arLnMzsZwdnuQiqpmZ2SZhGun6LKbnqSio6SkpKanqaqrrK2ur66whLIes7W2tbS2trWxrq+zsrOCfWt/i46MjZCOjYeDfM6vAXyEe4R8B3t8fHx7e3ugeox7hHwJfX1+fn59fX18p3sCfH2MfoJ9AgIAgICRioiA54OJgffhw5+FcNHRz87NzM3MzMnHycfJyMfLy8/P0NLT2Nnc3uDj5ejq7e95e3t9foCDhYeLluiOlpmwnMCBh4DvoKChoKSmpqeoqaioqayurrCxs7W1tre3uLe3uLq6u7m4uru6uLi0s7KwrqzXrqv2l6y4ubWnoZfWq1yGeHlz1HR6c93OuJl+btHPzczJyMnIx8PCw8LDwsHDxcjIyMrMz9HT1dfa3N/j5eZ1dnd5enx/gYSFi8l6gISbjaZvcmzMlpaYmp6gn5+goqGioqSnqaqrra+vsIWyH7O0tLSysrS0s7Kxrq2urKek0aSX2omXn6CdkY6DwZ0XlYaGfeKBiIH6686sk4L28vLv7O3s7OuE6GXp5+bn6Onp6Ojq7O3v7/Hz8/b4+/2AgoKEhYaJi42Olsx6gIKYjKVlaGLFm5+en6Sjnp6foaGioqOlp6eoqqytsLGys7KysrOzs7Gxs7OysK+sq66uqafPn47FeomRkpGGhX/HsIR8BHt8fHyGe6J6jHuEfAZ9fX5+fnytewN8fX2IfoJ9AgIAgFuQioiHiPPBqo9/cd/e39rY1tXT0tTS0s/O0M7QzszPz9LS09XW2tvd3+Hj5enr7e95ent9fX+BhIaHqoiMkpW1nbSCj43jj6Cfn6GjpaenqKepqayurq6wsbS0hbYgt7i5ubm2tre3trS0s7KvrauopqOkw4i5odKgoZ2Jv54BhYR5Vt23ooZ7cN7b3NfW1NLPzc/OzcvKy8nKyMbIycvLy8zO0tTW2Nvc3uHl5ul2dnd5enx+gIKClXV5fYKdjp9weXfIhZubm5qbnZ6en5+hoqSnp6ipq62tha8gsLCysrKvsLGwr66uraupqKejoZycvH6si7mMjYp7s5WAk4aFhITuxrGZjoH//f78+Pfz7+3s7e3r6+vq6ujm6Ojq6+vt8PHx8/P19fX4+vz+gIGChIWHiIqMjKN4fICDoZGgZ29stYKjoqGfnZ2fnqCfoaGjpaamp6eqq66vr6+ur7CwsbCur7Cwrq2trKurp6WkpKKlvX+lhKuCg4J5uqiFfIZ7pXqLe4V8B319fn5+fXyvewR8fH19hH6CfQICAICAj46Rk5KBinR4dnTk4uHf397d29rZ19fW1NbU1NPR09PV1tjZ2t3e3+Hj5Ofp6+7x8np7fH5/gYOFmfGNioyRrput9ZOTj77Kn6Ggn6CipKanqKmrrKysrq+wsbOys7Kys7S1tLazs7S0s7Gxr66sqaeko5+enZqY58Sfmpfxs5RchXyAgX9yhXR1c3Hf3d3b3dzb2dfX1tbW1NPS0tDO0NDR0tTU1dfa2tvd3+Hi5efp63Z4enx9f4GDjtF6eXuAmY2c1Xx9fKTCnJybmZmbnJ6goqKjpKSlp6iqq62FrB+ur66vrK2urq2qqqinpqSinpyal5WQjteui4eG3KqLgI+Ii4yJfJaChIKA/fz8+vn59/Ty8fP08/Lx7+7s6uvs7vDx8vPz9PX09vb29/r8/v+AgoSFh4qMjpvZfXt8gJuRnchxcnCezaChn5ybnJydn6CgoaKio6Skpqeqqqqrqaqrq6ysqqusrKqoqKenpqShn56cm5yak92jgn5+3LWhhnyFe6Z6inuFfAd9fX1+fn59snsHfX5+fn19fQICAICAi4eOk5ST4oB5eHZ26efl5ePi4+Pj4ODg3d/d3dza2tja29vd3d/h4uPl5+nr7fHyeXp8fn+Ag4aT3pCWlZqbs5upz4eMjYSR0JmaoKChoaKjpaanqampq6usra6urq2sra+wsLGwr7Cwr62tq6uqqKejoqCfmZrCpZWalpPUqY0Qf3l/goB/0H12dXNy4uPj44XhNt7d3tzc2dnZ19fV1tfX2NjZ29ze4OLk5Ofq63V2eHp8foCCjMN6gICEh52Nm7R0eXpyg8SVloSaFpyeoKCho6OjpKSmp6ipqainqKqrq6yEqxeppqako6KgnpuamZWQk7uWgoaDg8Khh1uLgYmMiYbYjISCgYD+//79+vn5+Pf4+Pn39vX08/Hx7/Dy8fPz8/T19ff3+Pn8/v+AgYKEhYeKjJnMgIWFh4mgkp2yam5xaX7Pmpmbm5uam5yenp+goaCioqOkhKYGpaWnqKiphKgXpqSko6KioJ+dnJuYlpm9jXh8envIsJ2GfIZ7pHqKe4Z8g32EfgF9sHsBfYR+g30CAgCAFI77jJOUmZ/2kHl3eHZ1dHTm5XR0hHVE5+fj4uHf39ze3d3f3+Lj5ebo6evt73l5ent9gIKCg47glJaXlpaWr5qlsPiIiImEnueYmp+ioqOioqKkpqanqKmqq6yFrR+ur6+wrq+vrauqq6qoqKOioJ+dl5PcsIuUlZOGtKCHTYDlfoKChYveiXl3d3VzcnLj43NzdHNzc+Tj393d3NvY2dra2tvb297g4uPl5+l2dnd4eXp9fn+GxH1/gICBg5uNmZ3YdXV3dI7Wk5OYhJwvnp2eoKCjpKSmpqeoqKmoqaqrq6ypqquopqSlpKKhnJqamZeSjs2beoGEgnmpmYESjO2Fi4qMkOeVg4KDgoGAgP//hoAL//35+Pf39/T19vWE91n4+Pn5+/z+gICBgoKFh4iKkc6Fh4iHh4ihlZ+fymxtbmuI2pWVmp6dnJ6enZ6goKGjo6WlpqenqKeoqqmrq6mpqaalo6OjoqGdnZucm5eV15FxeHp5c7WrlwJ8e4V8iXuCeoZ7lnqLe4d8hH2EfgF9rnsBfYV+g30CAgCAV6Wdm6Gnqq2pjah+eXZ4dnZ3dnh4enp5eXd36ufm5uTi5OPj5OXm5unp6+3u8Xl6e31+gIGDh6Puh4uIi4qJiKGXpKXVhoSFh4nbxZuYnpyho6Olp6moqISnB6ipqqqrqauErBqurayrqaqopqWioZ6fmq+s0ImMlJST46GaiA6UiIiNlJial32bfnh3d4R0bnV2d3h2dnV15uPi4uDe4ODg397f3t/i5OXn6nZ2d3h5enx9gJPUdnp2eXh4eJGLmZm8dHR1dnnAs5SSmZibnJ6dnqGhoqOjpKSlpqenpqanqampp6mpp6Sjop+cm5iZl5eQpqC0eXuBhIPOnJSDXaGRj5SZnJyZgqSIhIOEg4KCgYKCg4SDg4KB//38/Pv4+fv7/Pr6+fj4+vv8/oCAgIKDhIaHiZ/bfH97fX18e5OTn5y5bGxsbW6zrJ2XnJmbnqCen6GgoaKjpKSlpYSmH6ioqaqoqKelpKKin56enJyZm5armqpuc3h7es+qqJuJfJF7k3qLe4h8hH2FfgJ9fKp7Anx9hX6EfQICAIBZsaejpaepqaeom++kgXl2dnd3ent9f319e3p5d3Z2dunr6ul16+zs7e7w8fF5ent8fH2AhY7Ph5SUk5ORkJGLqJSiorXyh4eHiYmAvNbYmJ+goKGhpqWlpKWEpyOpqamoqqqrq6qppqWkpKakoJ6clpr20MqHkZCRkZGBrpqXiV2hkpGRk5eXlJOK25Z/d3V1dnZ3eHp8enp4eHd1dHNz4+Xl5HLl5OPj5efn6HZ3d3l7ent/hbh3gYGAf35+f3uWiZeYo9h3d3Z3eXSkvsiSmZubmpqfnqCgn56enp+FoB6hoqKgoKCfnp6em5iXlJCT3r2sd35/gICBc6SXlYUOqZuYmJeamZaWjuChjIaEhW6GhoeIhoaFg4KCgYCA/f7+/oD//v77/P7+/oCCgoOGhYaJj796h4iHhoSDhH+bkqGfqM5vb25vb2mfu8+WmpucnJyfn6ChoKKgoKCio6GhpKSlpKOjoqGhoaKenJual5vfuKZudHZ2d3hurKipnIp8lXuEegF7iHqKe4p8hX2GfgJ9fKZ7Anx9h36EfQICAIBasa2rq6enpZ+fnZz82LOSf3l4e31/fn5+fHt6eXl4enh4eXh5enh3eHd4eXp8fHyBhIqz6IWUm5ubmpmYl5aUq5ShoKi7+YSEh4aHiIDflczxsJ6am5+hpqWlhaQho6Smpqanp6akpKKfnp6pvIG7kt2FjIyNkZGRg8iflpSBgKOWmJmTk5GNjoyL5cylin54eHt8fn19fXt6eXh3dnd2dnd3eHh2dXV0dXZ3eXl6fn+Cns90gIWGhoSBgoKCg5eJlZabqeB1dXZ1dndwwIKy2qmVkpSXnKCgoJ+foKKhn6CioqOiop+fnZqXk5OesHSqgsB2e3p7foCCd7mblZSDWqmenZ6Yl5WQkJCO7dGxm4+Ih4mLi4qJioiGhoWFhISDg4SFhoaEg4KAgYGChIWFh4mNqdh4h42Ojo2Li4mIiJ+Top+irtVubW5ubm1mtH2z4LCempmcn6WlpoSkIqWjpKenqaimpaSjoZ6amKS5dKV8uW5yc3R2d3hxv6ioqpmLfKl7jHyGfYd+A319fJ97BHx8fX2IfoV9AgIAgICknKGcm56an5mdnJqYl4j3wqiVioqFgIOCf39+fn1+fHx+e3t7fn18fICGi46WrsHT7YmOl5iinZ6dmpuYlpSmlaCfo6S25f6ChIWHiImLioLpyZz0v46O89nR0s3Bxrmqp7G2wMXe64aStu+Wt937hYqKh4mKi42K9r+mmpWUfkmPh4yJiIuJjYmLiYeFhHngspqOhIWBfn9+fX18fHt7ent8enp6e3p5eXt/goWLnq270Hh8goSKh4iGgoODgoKUipaWmJin0OFzhXQydXRuxqiH1amBfN/LxcfEur+0pKKssbm+z9l4hqjShZu51nR4d3V3eHp8et+yoJiUk4KAmY6TkY6PjZCMkI6OjIyA7b2pnpeYlI6Rj4yMi4uKiomJjImKiYyKiIeJjI+SmKm2xNl+hIuMk4+Qj42Oi4mImpShnp+eqsbTamtsbG1ub29pv6aCzqV/fePTzs7HvMG2q6iytcDG1uB4haXRgZq2zGxwcW9wcnN0c9i4raeoqpmPfKN7jnyIfYl+g32EfJB7hHyEfYl+h30CAgCAOKKZnJ2dnZ+gnp6dmpaWkY6KgYDp6N7UyMC6qIagsK6urqStr7W2usnP4OT4hIqLk5eVk5WRlJCQhIpEiIeGl5Cfn6Kgoqm+5fuDh4mLjo+TlZiRlYj+5vLx6+jf1tza1tTi5OLp9/6AgYeNjo2MjIqJiIeHh4Puyq6gmpWTl4KAkoeKjIqKjI2Mi4mGhISBf3t1dNbUysCzrKiYgZOenJyclZufpKWquL7P0d91enyChYOCg4CDf396eXl4eHd3i4eWlpeWmJ6u0eFzdXZ2d3l7foB9fnPZwc7Nx8W8tLm6uLTBw8HK191wcnh9fXt5eHV0dXZ3d3XYuKadl5SSk4Jxm4yOkY6Oj4+Oj46NjIyKiIR9feXk29HEvbipjqawrKyspquvs7S4xMjW2Oh7goOKjouIioWIg4N9fX59fHx7jpChn6CfoKKvx9RsbW5wcnR3eXp1dWrJusHBvru0rrKzsrC7urnAys5oa3F3eHd1dXKEcQtycdK8sKmmpqmrlpN8mXuUfIp9jH6SfY9+iX0CAgCAgJWTlJSWlpOSkpGRj46Oi4qJhYKA/P379eTGudWAg4CEgYWFgIKFiIeIi4yPkZGVl5ubnp+goaCgnpqYlZOSjKORnp2fnp+hn6Oux9ns+4KEhIeFg4aKjI6Pj5CPko6Pj4+Nj42Nj4+NjouKioqJh4aGg/7v4Mm2qKCYk46PkZiCAYiEhHuDgoGCgoKBgIB+fn15d3Ti4uDazbKkwHN1cnZzdnd0dXh7eXp9fX+AgYSGiIiLi4yOi4uJhoWCgYB9lImUk5STlZiWmZ+ywdLdcnR1dnVzc3N1d3h4eXl7eXp6enl6eHh6enl6ent6enp5d3Vz4tjLuKuhnJeUj46OlIUKkYiKiIiGhISEhoSIcoeHiIWCf/r8+PLgwbTNen15fHl9fXp8f4J/goWGh4mJjY6QkJGTkpOQj46Li4iGhoOflqKho6GgoJ6gp7S9ydJsbm9wbmtsbW9ydHR1dHZ1dnZ1dXd1dXZ1dHV1dXR0dHNzcm/Z0sq/tqynpqOkp6irm5R8iHukfI59pH6OfQICAICAhoiTlJGWlY6QkIyIjIWCgvnw7eHWzMrT2vKBhoaGh4qMjIqKjo+Qj4+RkJKSkZWWmZicnZ2hoKKgnpuZl5OQo4+dnaChoKGfoKCjqq2zub66ydfd4+bt8O/09u/y8O/x7+3t6+no5efi3eDd3NvY08zIu7i0qqainpeSi4ySloIggHyChIGCgn2Af3t5e3l3d+Xc19DIvb3CxthzeHh3d3qEfFx+gIOCgoOBgoGBhIaIiIuKi4qIiYmHhISEgH6Th5KRk5OTlJOVkpOWl5yhpqOuur/FxszQ0NPU0NHP0M/OzdDQzMzKzcjHzMnFwr23sbCnpaOempmXkpCNiouRgzaQg4WHg4SDgIGCgYCCgH1+9fHu5N/V1t/g8oCEg4KChYaGh4eIi4yMjY+LjI2Njo6Qj5GRkpOFj0WOjIeGn5afn6KioZ+fnZ2dnp+kqayqsbq8v77CxsnMzcjLzczLyMfMzMvIxsbCw8jEwcG/vLe0rKyrqquopqKipaWlopiQfIp7pnzAfQICAIAUfIiOkJOUmJeTlpCTkpSNj4mJjIWEjmiPk5SVl5eenqampKWpqq2srKqqq6WprLGsraqqqKeuraypqqyppaOnhImKjZCQjYyKi42RoKWpp6Slp62rq66uqquqpaOgnqCinpybmZycmpucnZ6jpqinqqainpeTi4aGgXx4dXuCj4B1en6AhX+BgX6AeH19g35/enZ6c3l5d3V4f4OHh4aJiY6NkJGUl52XmpmWk5CUlZqWmpWVk4+SkpOPj5OSj42ZgIWHh4uJh4aGgoSHkJWXl5iYmp6dnZycnZqXkZOQjo+RkI6QjJGOj4+Sl5ebmZiWmZmXlJCLhIGBfH17en+IkV+LiIyNiYaFhYKHhoiKjYeKh4mLhIuLjo2OlJWXlpOXmJqaoKCjp6iiqqmioaCkpKOgo6Cfop6cnpyYnaKgm5ilipGVl5eYlZSQkZOPl5uhoZ+foKKhn56doKCcm52ZmoSZHZqampmXlZmdnJ2foKGioJ+hnZ+fmJSQkpaWl52hwHzAfQ==");var Xh=(i,e=0,t=1)=>i<e?e:i>t?t:i,Gh=(i,e,t)=>i+(e-i)*t,D9=(i,e,t)=>(t=Xh((t-i)/(e-i)),t*t*(3-2*t)),xi=new I(1,0,0),Uc=new I(0,1,0),am=new I(0,0,1),bt=new I,Nc=new I,Zr=new I,U9=new I,Dt=new Lt,cn=new Lt,ln=new Lt,Fc=new Fe,Oc=new Fe,Wh={f:"f_walk_neutral_01",m:"m_walk_neutral_01",slow:"m_walk_slow_01",fast:"m_walk_fast_01"},qh="m_idle_neutral_01",N9=i=>{let e=Dc[i].p;return e[e.length-1]-e[2]};function F9(i){let e=new wr({canvas:i,antialias:!0,preserveDrawingBuffer:!1});e.outputColorSpace=ct,e.toneMapping=Wo,e.toneMappingExposure=1.5,e.shadowMap.enabled=!0,e.shadowMap.type=Go;let t=new Tr,n=new pt(60,.5,.1,100);n.position.set(-3,1.45,.75),t.background=new Pe("#1b1c22");{let L=new Kr().parse(Vh.buffer),j=new $i(e),ne=O9(L);t.environment=j.fromEquirectangular(ne).texture,t.environmentIntensity=1.15}let s=new _i("#fff1de",2.7);s.position.set(-1.9,3.4,1.9),s.target.position.set(0,.9,0),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-1.8,right:1.8,top:1.8,bottom:-1.6,near:.5,far:8}),s.shadow.bias=-6e-4,s.shadow.normalBias=.012,s.shadow.radius=5,t.add(s,s.target);let r=new _i("#ffb37a",.7);r.position.set(2,2.6,-3),t.add(r);{let L=[],j=[],ne=[];for(let ge=0;ge<=48;ge++)for(let re=0;re<=48;re++){let Me=re/48,ye=ge/48,Ve=(58-90*Me)*Math.PI/180,T=(-52+98*ye)*Math.PI/180;L.push(45*Math.cos(T)*Math.cos(Ve),45*Math.sin(T),-45*Math.cos(T)*Math.sin(Ve)),j.push(Me,ye)}for(let ge=0;ge<48;ge++)for(let re=0;re<48;re++){let Me=ge*49+re;ne.push(Me,Me+1,Me+48+2,Me,Me+48+2,Me+48+1)}let ie=new zt;ie.setAttribute("position",new It(L,3)),ie.setAttribute("uv",new It(j,2)),ie.setIndex(ne);let te=new Qn().load("a/bg.webp",()=>{oe.ready.bg=1});te.colorSpace=ct,te.anisotropy=4;let he=new ot(ie,new Et({map:te,toneMapped:!1,depthWrite:!1,side:vt,fog:!1}));he.position.copy(n.position),he.renderOrder=-9,he.frustumCulled=!1,t.add(he)}{let L=new ot(new on(6,6),new Fr({opacity:.42}));L.rotation.x=-Math.PI/2,L.position.y=.013,L.receiveShadow=!0,t.add(L)}{let L=new Qn().load("a/poster.webp");L.colorSpace=ct,L.anisotropy=8;let j=new ot(new on(.7,.98),new Et({map:L,color:"#b9b2a6",toneMapped:!1}));j.position.set(3.15,1.51,1.27),j.rotation.y=-Math.PI/2,t.add(j)}let a=(L,j,ne)=>{let O=document.createElement("canvas");O.width=L,O.height=j,ne(O.getContext("2d"));let q=new Nr(O);return q.colorSpace=ct,q.anisotropy=8,q},o=new In({color:"#c4c6c8",metalness:1,roughness:.32}),c=a(256,512,L=>{L.fillStyle="#000",L.fillRect(0,0,256,512);for(let[j,ne,O]of[[30,46,.5],[92,14,.34],[150,70,.28]]){let q=L.createLinearGradient(j,0,j+ne,0);q.addColorStop(0,"#0000"),q.addColorStop(.5,`rgba(225,236,255,${O})`),q.addColorStop(1,"#0000"),L.fillStyle=q,L.save(),L.transform(1,0,-.22,1,70,0),L.fillRect(j,0,ne,512),L.restore()}}),l=a(512,512,L=>{L.fillStyle="#0f7a52",L.beginPath(),L.arc(256,256,250,0,7),L.fill(),L.strokeStyle="#fff",L.lineWidth=14,L.beginPath(),L.arc(256,256,226,0,7),L.stroke(),L.fillStyle="#fff",L.textAlign="center",L.textBaseline="middle",L.font='900 196px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif',L.fillText("\u81EA\u52D5",256,262)}),h=.86,u=2.13,d=L=>{let j=new Gt,ne=(te,he,ge,re,Me=.03)=>{let ye=new ot(new pi(te,he,Me),o);ye.position.set(ge,re,0),j.add(ye)};ne(h,.07,L*h/2,.045),ne(h,.06,L*h/2,u-.03),ne(.016,u,L*.008,u/2,.026),ne(.03,u,L*(h-.015),u/2);let O=new ot(new on(h-.04,u-.13),new Et({color:"#cfe3e0",transparent:!0,opacity:.055,depthWrite:!1,side:vt})),q=new ot(new on(h-.04,u-.13),new Et({map:c,transparent:!0,opacity:.27,blending:mr,depthWrite:!1,side:vt}));O.position.set(L*h/2,u/2,0),q.position.set(L*h/2,u/2,.002),O.renderOrder=3,q.renderOrder=4,j.add(O,q);let ie=new ot(new on(.2,.2),new In({map:l,transparent:!0,roughness:.5,side:vt,depthWrite:!1}));return ie.position.set(L*.52,1.36,.004),ie.renderOrder=5,j.add(ie),t.add(j),j},p=d(-1),g=d(1),_=a(128,128,L=>{let j=L.createRadialGradient(64,64,4,64,64,62);j.addColorStop(0,"rgba(235,242,246,.95)"),j.addColorStop(.5,"rgba(235,242,246,.5)"),j.addColorStop(1,"rgba(235,242,246,0)"),L.fillStyle=j,L.fillRect(0,0,128,128)}),m=new ot(new on(.34,.24),new Et({map:_,transparent:!0,opacity:0,depthWrite:!1,side:vt}));m.renderOrder=6,t.add(m);let f=new jr;f.setMeshoptDecoder(Hh),f.register(L=>(L.textureLoader=new Qn(L.options.manager),{name:"img"}));let S={};function A(L,j={}){if(S[L])return S[L].p;let ne=S[L]={id:L,ok:!1};return ne.p=fetch("a/"+L+".glb").then(O=>O.arrayBuffer()).then(O=>f.parseAsync(O,"")).then(O=>{let q=new Gt;q.add(O.scene),t.add(q),q.visible=!1;let ie={};O.scene.traverse(re=>{if(ie[re.name]||(ie[re.name]=re),re.isMesh){re.castShadow=re.receiveShadow=!0,re.frustumCulled=!1;let Me=re.material,ye=Me.name;Me.envMapIntensity=1,Me.metalness=0,ye==="head"?(Me.roughness=.52,Me.normalScale.set(.8,.8),x(Me)):ye==="opacity"?(Me.transparent=!0,Me.depthWrite=!1,Me.side=vt,Me.alphaTest=.02,Me.roughness=.55,re.renderOrder=1,re.castShadow=!1):Me.roughness=.82}}),Object.assign(ne,{root:q,B:ie,x:0,z:-9,ph:Math.random(),t:Math.random()*9,walk:0,lip:0,yaw:0,lean:0,nod:0,bl:0,rest:{}});for(let re in ie)ie[re].isBone&&(ne.rest[re]={q:ie[re].quaternion.clone(),p:ie[re].position.clone()});let te=ie.Bip01;ne.base={q:te.quaternion.clone(),p:te.position.clone()},q.updateMatrixWorld(!0);let he=-9,ge=ie.Bip01_MNose.getWorldPosition(new I);return ne.tip=new I,O.scene.traverse(re=>{if(re.isSkinnedMesh){let Me=re.geometry.attributes.position;for(let ye=0;ye<Me.count;ye++)re.getVertexPosition(ye,bt),bt.applyMatrix4(re.matrixWorld),bt.distanceTo(ge)<.05&&bt.z>he&&(he=bt.z,ne.tip.copy(bt))}}),ie.Bip01_MNose.worldToLocal(ne.tip),ne.h=new Ot().setFromObject(q).max.y,j.face&&(ne.face=j.face),ne.ok=!0,ne}),ne.p}function x(L){L.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.014)*(1.-abs(dot(normal,normalize(vViewPosition))));
#include <opaque_fragment>`)}}function U(L,j,ne,O){let q=Dc[j],ie=q.n-1,te=(ne%1+1)%1*ie,he=te|0,ge=te-he,re=he+1;for(let Ve in q.q){let T=L.B[Ve];if(!T)continue;let Se=q.q[Ve];Dt.fromArray(Se,he*4),cn.fromArray(Se,re*4),Dt.normalize(),cn.normalize(),Dt.slerp(cn,ge),O>=1?T.quaternion.copy(Dt):T.quaternion.slerp(Dt,O)}Dt.fromArray(q.r,he*4).normalize(),cn.fromArray(q.r,re*4).normalize(),Dt.slerp(cn,ge);let Me=Gh(q.p[he*3+1],q.p[re*3+1],ge)-q.p[1],ye=L.B.Bip01;O>=1?(ye.quaternion.copy(Dt),L.dy=Me):(ye.quaternion.slerp(Dt,O),L.dy=Gh(L.dy,Me,O)),ye.position.set(L.base.p.x,L.base.p.y+L.dy,L.base.p.z)}function E(L,j,ne){ne&&(L.parent.getWorldQuaternion(ln),Dt.setFromAxisAngle(j,ne),cn.copy(ln).invert().multiply(Dt).multiply(ln),L.quaternion.premultiply(cn))}function R(L,j,ne,O,q){let ie=L.B[j];ie&&(bt.set(ne,O,q).applyQuaternion(L.root.quaternion),ie.parent.getWorldQuaternion(ln).invert(),bt.applyQuaternion(ln),ie.parent.getWorldScale(Nc),ie.position.copy(L.rest[j].p).addScaledVector(bt,1/Nc.x))}let P=(L,j,ne)=>{Dt.setFromUnitVectors(j.normalize(),ne.normalize()),L.parent.getWorldQuaternion(ln),cn.copy(ln).invert().multiply(Dt).multiply(ln),L.quaternion.premultiply(cn),L.updateMatrixWorld(!0)};function M(L,j,ne,O,q,ie,te){if(q<=0)return;let he=L.B[`Bip01_${j}_UpperArm`],ge=L.B[`Bip01_${j}_Forearm`],re=L.B[`Bip01_${j}_Hand`],Me=[he,ge,re].map(Z=>Z.quaternion.clone()),ye=he.getWorldPosition(new I),Ve=ge.getWorldPosition(new I),T=re.getWorldPosition(new I),Se=ye.distanceTo(Ve),Ue=Ve.distanceTo(T),Le=Math.min(ye.distanceTo(ne),(Se+Ue)*.998),Ae=ne.clone().sub(ye).normalize(),Ye=(Se*Se+Le*Le-Ue*Ue)/(2*Se*Le),Ce=Se*Math.sqrt(Math.max(0,1-Ye*Ye)),w=O.clone().addScaledVector(Ae,-O.dot(Ae)).normalize(),b=ye.clone().addScaledVector(Ae,Se*Ye).addScaledVector(w,Ce);P(he,Ve.sub(ye),b.clone().sub(ye)),ge.getWorldPosition(Ve),re.getWorldPosition(T),P(ge,T.sub(Ve),ye.clone().addScaledVector(Ae,Le).sub(Ve)),re.getWorldPosition(T);let k=L.B[`Bip01_${j}_Finger2`].getWorldPosition(new I).sub(T).normalize(),J=L.B[`Bip01_${j}_Finger4`].getWorldPosition(new I).sub(L.B[`Bip01_${j}_Finger1`].getWorldPosition(U9)).normalize(),$=(Z,ve,ue)=>{let _e=bt.crossVectors(ve,ue).normalize(),qe=Nc.crossVectors(_e,ve).normalize();return Z.makeBasis(ve,qe,_e)};$(Fc,k,J),$(Oc,ie.clone().normalize(),te.clone().normalize()),Fc.transpose(),Oc.multiply(Fc),Dt.setFromRotationMatrix(Oc),re.parent.getWorldQuaternion(ln),cn.copy(ln).invert().multiply(Dt).multiply(ln),re.quaternion.premultiply(cn),q<1&&[he,ge,re].forEach((Z,ve)=>Z.quaternion.copy(Me[ve].slerp(Z.quaternion,q))),he.updateMatrixWorld(!0)}function v(L,j,ne,O,q=0){R(L,"Bip01_LEyeBlinkTop",0,-ne*.0105,0),R(L,"Bip01_REyeBlinkTop",0,-ne*.0105,0);let te=L.B.Bip01_MJaw;te.quaternion.copy(L.rest.Bip01_MJaw.q),j>0&&E(te,Zr.copy(xi).applyQuaternion(L.root.quaternion),j*.16),R(L,"Bip01_LInnerEyebrow",0,(O*.35+q*.5)*.01,0),R(L,"Bip01_RInnerEyebrow",0,(O*.35+q*.5)*.01,0),R(L,"Bip01_LOuterEyebrow",0,(-O*.3+q*.5)*.01,0),R(L,"Bip01_ROuterEyebrow",0,(-O*.3+q*.5)*.01,0),R(L,"Bip01_MMiddleEyebrow",0,(O*.15+q*.4)*.01,0),R(L,"Bip01_LMouthCorner",0,-O*.35*.01,0),R(L,"Bip01_RMouthCorner",0,-O*.35*.01,0)}let C=L=>(L.B.Bip01_MNose.updateWorldMatrix(!0,!1),L.B.Bip01_MNose.localToWorld(bt.copy(L.tip))),W=0,B=70,z=24,K=-5,H=0,ee=0,X=!0,oe={ready:{},cast:S,load:A,cam:n,rd:e,sc:t,size(L,j,ne){e.setPixelRatio(ne),e.setSize(L,j,!1),n.aspect=L/j,n.updateProjectionMatrix()},hit(){ee=1},snap(L,j,ne,O){let q=[B,z,K],ie=e.getPixelRatio();oe.size(j,ne,1),X=!0,oe.draw(0,L),O.drawImage(i,0,0,j,ne),[B,z,K]=q,e.setPixelRatio(ie)},at(L,j,ne){return bt.set(L,j,ne).project(n),[(bt.x+1)/2,(1-bt.y)/2]},head(L){let j=S[L];return!j||!j.ok?[.5,.3]:(j.B.Bip01_Head.getWorldPosition(bt),oe.at(bt.x,bt.y+.26,bt.z))},noseAt(L){let j=C(S[L]);return[j.x,j.y,j.z]},draw(L,j){W+=L,ee=Math.max(0,ee-L*3.5);let ne=Math.sin(W*90)*ee*.006,O=j.door,q=.79*O;p.position.set(-q,0,ne),g.position.set(q,0,ne);for(let T in S)S[T].ok&&(S[T].root.visible=!1);let ie=S.naka;if(ie&&ie.ok){let T=ie;T.root.visible=!0,T.t+=L,U(T,qh,T.t/3,1);let Se=j.step||0;if(T.root.position.set(j.dx,-.035*Math.sin(Se*3.14)-.012*j.hand,.37),T.root.rotation.y=Math.PI+(j.dyaw||0),T.root.updateMatrixWorld(!0),Se>0&&Se<1)for(let[Ye,Ce]of[["L",0],["R",.5]]){let w=Math.max(0,Math.sin((Se*2-Ce)*6.28))*.35;E(T.B[`Bip01_${Ye}_Thigh`],Zr.copy(xi).applyQuaternion(T.root.quaternion),-w),E(T.B[`Bip01_${Ye}_Calf`],Zr,w*1.7)}let Ue=j.look||0;E(T.B.Bip01_Neck,Uc,Ue*.45),T.B.Bip01_Neck.updateMatrixWorld(!0),E(T.B.Bip01_Head,Uc,Ue*.55+Math.sin(W*.7)*.02),E(T.B.Bip01_Head,xi,j.tilt||0),T.root.updateMatrixWorld(!0);let Le=1.27,Ae=j.hand;M(T,"L",Zr.set(-.15-q,Le,.055+ne).clone(),new I(-.75,-1,.35),Ae*(1-D9(.3,.75,O)),new I(-.12,1,0),new I(-1,-.12,0)),M(T,"R",new I(.15+q,Le,.055+ne),new I(.75,-1,.35),Ae,new I(.12,1,0),new I(1,-.12,0)),T.bl=ce(T,L),v(T,j.lips.naka||0,Math.max(T.bl,j.wince||0),.9)}let te=null;for(let T of j.people){let Se=S[T.id];if(!Se||!Se.ok)continue;Se.root.visible=!0,Se.t+=L;let Ue=Wh[T.kind]||Wh.m;Se.ph+=(T.v||0)*L/N9(Ue),U(Se,qh,Se.t/3,1),U(Se,Ue,Se.ph,T.walk),Se.root.position.set(T.x||0,0,T.z),Se.root.rotation.y=T.turn||0,Se.root.updateMatrixWorld(!0);let Le=T.lean||0;if(Le&&(E(Se.B.Bip01_Spine1,xi,Le*.5),Se.B.Bip01_Spine1.updateMatrixWorld(!0),E(Se.B.Bip01_Neck,xi,Le*.45),Se.B.Bip01_Neck.updateMatrixWorld(!0),E(Se.B.Bip01_Head,xi,-Le*.75)),T.nod&&E(Se.B.Bip01_Neck,xi,T.nod*.35),T.look&&E(Se.B.Bip01_Head,Uc,T.look),Se.root.updateMatrixWorld(!0),T.hold!=null){let Ae=C(Se).z;Se.root.position.z+=T.hold-Ae,Se.root.updateMatrixWorld(!0)}Se.bl=ce(Se,L),v(Se,j.lips[T.id]||0,Math.max(Se.bl,T.bl||0),.35,T.rise||0),Se.nz=C(Se).z,Se.ny=bt.y,!te&&T.z<.4&&(te=Se)}let he=te?-te.nz:9,ge=he<.2&&he>-.05&&O<.05?Xh((.2-he)/.15)*(.55+.25*Math.sin(W*2.4)):0;H+=(ge-H)*Math.min(1,L*(ge>H?5:1.1)),m.material.opacity=H*.75*(1-O),te&&he<.3&&O<.05&&m.position.set(-.02,te.ny-.05,-.006);let re=j.view,Me=X?1:1-Math.exp(-L*(re.k||4));X=!1,B+=(re.fov-B)*Me,z+=(re.yaw-z)*Me,K+=(re.pitch-K)*Me,n.fov=B;let ye=(z+ne*60)*Math.PI/180,Ve=K*Math.PI/180;n.lookAt(n.position.x+Math.cos(Ve)*Math.cos(ye),n.position.y+Math.sin(Ve),n.position.z-Math.cos(Ve)*Math.sin(ye)),n.updateProjectionMatrix(),n.updateMatrixWorld(),e.render(t,n)}};function ce(L,j){return L.bt=(L.bt??2)-j,L.bt<0&&(L.bt=2+Math.random()*3.5),L.bt<.16?Math.sin(L.bt/.16*3.14):0}return oe}function O9(i){let e=new mi(i.data,i.width,i.height,Nt,i.type||Kt);return e.minFilter=e.magFilter=ht,e.mapping=vs,e.colorSpace=ft,e.flipY=!0,e.needsUpdate=!0,e}return tu(B9);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
