var GL=(()=>{var ra=Object.defineProperty;var iu=Object.getOwnPropertyDescriptor;var su=Object.getOwnPropertyNames;var ru=Object.prototype.hasOwnProperty;var au=(i,e)=>{for(var t in e)ra(i,t,{get:e[t],enumerable:!0})},ou=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of su(e))!ru.call(i,s)&&s!==t&&ra(i,s,{get:()=>e[s],enumerable:!(n=iu(e,s))||n.enumerable});return i};var cu=i=>ou(ra({},"__esModule",{value:!0}),i);var $c=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,s=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[t.charCodeAt(r++)],c=i[t.charCodeAt(r++)],l=i[t.charCodeAt(r++)],h=i[t.charCodeAt(r++)];s[a++]=o<<2|c>>4,s[a++]=c<<4|l>>2,s[a++]=l<<6|h}return s}})();var X9={};au(X9,{CH:()=>mn,PW:()=>ta,TH:()=>ia,TW:()=>na,make:()=>G9});var lu=0,el=1,hu=2;var xh=1,Ko=2,wn=3,qt=0,Et=1,Tt=2,qn=0,Vi=1,tl=2,nl=3,il=4,uu=5,ui=100,du=101,fu=102,pu=103,mu=104,gu=200,_u=201,bu=202,xu=203,Ba=204,ka=205,vu=206,yu=207,Mu=208,Su=209,wu=210,Au=211,Tu=212,Eu=213,Ru=214,za=0,Va=1,Ha=2,Xi=3,Ga=4,Wa=5,Xa=6,qa=7,vh=0,Cu=1,Pu=2,Yn=0,Iu=1,Lu=2,Du=3,Uu=4,Nu=5,Jo=6,Fu=7,sl="attached",Ou="detached",yh=300,qi=301,Yi=302,As=303,Ya=304,Yr=306,Cn=1e3,sn=1001,Ts=1002,Rt=1003,Qo=1004;var ki=1005;var ht=1006,ys=1007;var rn=1008;var Pn=1009,Mh=1010,Sh=1011,Es=1012,$o=1013,pi=1014,It=1015,jt=1016,ec=1017,tc=1018,Zi=1020,wh=35902,Ah=1021,Th=1022,Nt=1023,Eh=1024,Rh=1025,Hi=1026,ji=1027,nc=1028,ic=1029,Ch=1030,sc=1031;var rc=1033,gr=33776,_r=33777,br=33778,xr=33779,Za=35840,ja=35841,Ka=35842,Ja=35843,Qa=36196,$a=37492,eo=37496,to=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,co=37815,lo=37816,ho=37817,uo=37818,fo=37819,po=37820,mo=37821,vr=36492,go=36494,_o=36495,Ph=36283,bo=36284,xo=36285,vo=36286;var Ki=2300,Ji=2301,aa=2302,rl=2400,al=2401,ol=2402,Bu=2500;var Ih=0,Zr=1,Bs=2,ku=3200,zu=3201;var Lh=0,Vu=1,Wn="",lt="srgb",pt="srgb-linear",jr="linear",tt="srgb";var wi=7680;var cl=519,Hu=512,Gu=513,Wu=514,Dh=515,Xu=516,qu=517,Yu=518,Zu=519,yo=35044;var ll="300 es",En=2e3,yr=2001,Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hl=1234567,Ms=Math.PI/180,Qi=180/Math.PI;function an(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function ac(i,e){return(i%e+e)%e}function ju(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ku(i,e,t){return i!==e?(t-i)/(e-i):0}function Ss(i,e,t){return(1-t)*i+t*e}function Ju(i,e,t,n){return Ss(i,e,1-Math.exp(-t*n))}function Qu(i,e=1){return e-Math.abs(ac(i,e*2)-e)}function $u(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ed(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function td(i,e){return i+Math.floor(Math.random()*(e-i+1))}function nd(i,e){return i+Math.random()*(e-i)}function id(i){return i*(.5-Math.random())}function sd(i){i!==void 0&&(hl=i);let e=hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rd(i){return i*Ms}function ad(i){return i*Qi}function od(i){return(i&i-1)===0&&i!==0}function cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Uh={DEG2RAD:Ms,RAD2DEG:Qi,generateUUID:an,clamp:yt,euclideanModulo:ac,mapLinear:ju,inverseLerp:Ku,lerp:Ss,damp:Ju,pingpong:Qu,smoothstep:$u,smootherstep:ed,randInt:td,randFloat:nd,randFloatSpread:id,seededRandom:sd,degToRad:rd,radToDeg:ad,isPowerOfTwo:od,ceilPowerOfTwo:cd,floorPowerOfTwo:ld,setQuaternionFromProperEuler:hd,normalize:$e,denormalize:nn},qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],b=s[0],m=s[3],f=s[6],T=s[1],w=s[4],x=s[7],U=s[2],E=s[5],R=s[8];return r[0]=a*b+o*T+c*U,r[3]=a*m+o*w+c*E,r[6]=a*f+o*x+c*R,r[1]=l*b+h*T+u*U,r[4]=l*m+h*w+u*E,r[7]=l*f+h*x+u*R,r[2]=d*b+p*T+_*U,r[5]=d*m+p*w+_*E,r[8]=d*f+p*x+_*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,_=t*u+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oa.makeScale(e,t)),this}rotate(e){return this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oa=new Ve;function Nh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Rs("canvas");return i.style.display="block",i}var ul={};function xs(i){i in ul||(ul[i]=!0,console.warn(i))}function dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function fd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Xe={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dl=[.64,.33,.3,.6,.15,.06],fl=[.2126,.7152,.0722],pl=[.3127,.329],ml=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xe.define({[pt]:{primaries:dl,whitePoint:pl,transfer:jr,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:fl,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:dl,whitePoint:pl,transfer:tt,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:fl,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}});var Ai,Mo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ai===void 0&&(Ai=Rs("canvas")),Ai.width=e.width,Ai.height=e.height;let n=Ai.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},md=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ca(s[a].image)):r.push(ca(s[a]))}else r=ca(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gd=0,vt=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=sn,s=sn,r=ht,a=rn,o=Nt,c=Pn,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=an(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case Ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case Ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=yh;vt.DEFAULT_ANISOTROPY=1;var je=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],_=c[9],b=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(p+1)/2,U=(f+1)/2,E=(h+d)/4,R=(u+b)/4,P=(_+m)/4;return w>x&&w>U?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=R/n):x>U?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=P/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=R/r,s=P/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-_)*(m-_)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(u-b)/T,this.z=(d-h)/T,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends Zn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Mr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends So{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],_=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=b;return}if(u!==b||c!==d||l!==p||h!==_){let m=1-o,f=c*d+l*p+h*_+u*b,T=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let U=Math.sqrt(w),E=Math.atan2(U,f*T);m=Math.sin(m*E)/U,o=Math.sin(o*E)/U}let x=o*T;if(c=c*m+d*x,l=l*m+p*x,h=h*m+_*x,u=u*m+b*x,m===1-o){let U=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=U,l*=U,h*=U,u*=U}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*u+c*p-l*d,e[t+1]=c*_+h*d+l*u-o*p,e[t+2]=l*_+h*p+o*d-c*u,e[t+3]=h*_-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u+d*p*_;break;case"YZX":this._x=d*h*u+l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u-d*p*_;break;case"XZY":this._x=d*h*u-l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},la=new D,_l=new Lt,Yt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(r,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),Ws.subVectors(this.max,us),Ti.subVectors(e.a,us),Ei.subVectors(e.b,us),Ri.subVectors(e.c,us),Bn.subVectors(Ei,Ti),kn.subVectors(Ri,Ei),si.subVectors(Ti,Ri);let t=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-si.z,si.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,si.z,0,-si.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-si.y,si.x,0];return!ha(t,Ti,Ei,Ri,Ws)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,Ti,Ei,Ri,Ws))?!1:(Xs.crossVectors(Bn,kn),t=[Xs.x,Xs.y,Xs.z],ha(t,Ti,Ei,Ri,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bn=[new D,new D,new D,new D,new D,new D,new D,new D],$t=new D,Gs=new Yt,Ti=new D,Ei=new D,Ri=new D,Bn=new D,kn=new D,si=new D,us=new D,Ws=new D,Xs=new D,ri=new D;function ha(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ri.fromArray(i,r);let o=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),c=e.dot(ri),l=t.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var _d=new Yt,ds=new D,ua=new D,Ht=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(ua)),this.expandByPoint(ds.copy(e.center).sub(ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xn=new D,da=new D,qs=new D,zn=new D,fa=new D,Ys=new D,pa=new D,$i=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){da.copy(e).add(t).multiplyScalar(.5),qs.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(da);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qs),o=zn.dot(this.direction),c=-zn.dot(qs),l=zn.lengthSq(),h=Math.abs(1-a*a),u,d,p,_;if(h>0)if(u=a*c-o,d=a*o-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let b=1/h;u*=b,d*=b,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(da).addScaledVector(qs,d),p}intersectSphere(e,t){xn.subVectors(e.center,this.origin);let n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,s,r){fa.subVectors(t,e),Ys.subVectors(n,e),pa.crossVectors(fa,Ys);let a=this.direction.dot(pa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,e);let c=o*this.direction.dot(Ys.crossVectors(zn,Ys));if(c<0)return null;let l=o*this.direction.dot(fa.cross(zn));if(l<0||c+l>a)return null;let h=-o*zn.dot(pa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,p,_,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,p,_,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,p,_,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=_,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,_=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+_*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=_+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,_=l*h,b=l*u;t[0]=d+b*o,t[4]=_*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,_=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,_=o*h,b=o*u;t[0]=c*h,t[4]=_*l-p,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=p*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,_=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=_*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+_,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,p=a*l,_=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,xd)}lookAt(e,t,n){let s=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Vn.crossVectors(n,kt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Vn.crossVectors(n,kt)),Vn.normalize(),Zs.crossVectors(kt,Vn),s[0]=Vn.x,s[4]=Zs.x,s[8]=kt.x,s[1]=Vn.y,s[5]=Zs.y,s[9]=kt.y,s[2]=Vn.z,s[6]=Zs.z,s[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],b=n[6],m=n[10],f=n[14],T=n[3],w=n[7],x=n[11],U=n[15],E=s[0],R=s[4],P=s[8],M=s[12],v=s[1],C=s[5],W=s[9],O=s[13],B=s[2],J=s[6],k=s[10],se=s[14],X=s[3],oe=s[7],me=s[11],Te=s[15];return r[0]=a*E+o*v+c*B+l*X,r[4]=a*R+o*C+c*J+l*oe,r[8]=a*P+o*W+c*k+l*me,r[12]=a*M+o*O+c*se+l*Te,r[1]=h*E+u*v+d*B+p*X,r[5]=h*R+u*C+d*J+p*oe,r[9]=h*P+u*W+d*k+p*me,r[13]=h*M+u*O+d*se+p*Te,r[2]=_*E+b*v+m*B+f*X,r[6]=_*R+b*C+m*J+f*oe,r[10]=_*P+b*W+m*k+f*me,r[14]=_*M+b*O+m*se+f*Te,r[3]=T*E+w*v+x*B+U*X,r[7]=T*R+w*C+x*J+U*oe,r[11]=T*P+w*W+x*k+U*me,r[15]=T*M+w*O+x*se+U*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],_=e[3],b=e[7],m=e[11],f=e[15];return _*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+b*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],_=e[12],b=e[13],m=e[14],f=e[15],T=u*m*l-b*d*l+b*c*p-o*m*p-u*c*f+o*d*f,w=_*d*l-h*m*l-_*c*p+a*m*p+h*c*f-a*d*f,x=h*b*l-_*u*l+_*o*p-a*b*p-h*o*f+a*u*f,U=_*u*c-h*b*c-_*o*d+a*b*d+h*o*m-a*u*m,E=t*T+n*w+s*x+r*U;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=T*R,e[1]=(b*d*r-u*m*r-b*s*p+n*m*p+u*s*f-n*d*f)*R,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*f+n*c*f)*R,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*R,e[4]=w*R,e[5]=(h*m*r-_*d*r+_*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(_*c*r-a*m*r-_*s*l+t*m*l+a*s*f-t*c*f)*R,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*p+t*c*p)*R,e[8]=x*R,e[9]=(_*u*r-h*b*r-_*n*p+t*b*p+h*n*f-t*u*f)*R,e[10]=(a*b*r-_*o*r+_*n*l-t*b*l-a*n*f+t*o*f)*R,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*R,e[12]=U*R,e[13]=(h*b*s-_*u*s+_*n*d-t*b*d-h*n*m+t*u*m)*R,e[14]=(_*o*s-a*b*s-_*n*c+t*b*c+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,_=r*u,b=a*h,m=a*u,f=o*u,T=c*l,w=c*h,x=c*u,U=n.x,E=n.y,R=n.z;return s[0]=(1-(b+f))*U,s[1]=(p+x)*U,s[2]=(_-w)*U,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(d+f))*E,s[6]=(m+T)*E,s[7]=0,s[8]=(_+w)*R,s[9]=(m-T)*R,s[10]=(1-(d+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ci.set(s[0],s[1],s[2]).length(),a=Ci.set(s[4],s[5],s[6]).length(),o=Ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],en.copy(this);let l=1/r,h=1/a,u=1/o;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,t.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=En){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(o===En)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===yr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=En){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,p=(n+s)*h,_,b;if(o===En)_=(a+r)*u,b=-2*u;else if(o===yr)_=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ci=new D,en=new Be,bd=new D(0,0,0),xd=new D(1,1,1),Vn=new D,Zs=new D,kt=new D,bl=new Be,xl=new Lt,dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xl.setFromEuler(this),this.setFromQuaternion(xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vd=0,vl=new D,Pi=new Lt,vn=new Be,js=new D,fs=new D,yd=new D,Md=new Lt,yl=new D(1,0,0),Ml=new D(0,1,0),Sl=new D(0,0,1),wl={type:"added"},Sd={type:"removed"},Ii={type:"childadded",child:null},ma={type:"childremoved",child:null},ut=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new dn,n=new Lt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ve}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(yl,e)}rotateY(e){return this.rotateOnAxis(Ml,e)}rotateZ(e){return this.rotateOnAxis(Sl,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yl,e)}translateY(e){return this.translateOnAxis(Ml,e)}translateZ(e){return this.translateOnAxis(Sl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?js.copy(e):js.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(fs,js,this.up):vn.lookAt(js,fs,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(vn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sd),ma.child=e,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ut.DEFAULT_UP=new D(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new D,yn=new D,ga=new D,Mn=new D,Li=new D,Di=new D,Al=new D,_a=new D,ba=new D,xa=new D,va=new je,ya=new je,Ma=new je,di=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){tn.subVectors(s,t),yn.subVectors(n,t),ga.subVectors(e,t);let a=tn.dot(tn),o=tn.dot(yn),c=tn.dot(ga),l=yn.dot(yn),h=yn.dot(ga),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,_=(a*h-o*c)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mn.x),c.addScaledVector(a,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return va.setScalar(0),ya.setScalar(0),Ma.setScalar(0),va.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,n),Ma.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(va,r.x),a.addScaledVector(ya,r.y),a.addScaledVector(Ma,r.z),a}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),yn.subVectors(e,t),tn.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),tn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Li.subVectors(s,n),Di.subVectors(r,n),_a.subVectors(e,n);let c=Li.dot(_a),l=Di.dot(_a);if(c<=0&&l<=0)return t.copy(n);ba.subVectors(e,s);let h=Li.dot(ba),u=Di.dot(ba);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Li,a);xa.subVectors(e,r);let p=Li.dot(xa),_=Di.dot(xa);if(_>=0&&p<=_)return t.copy(r);let b=p*l-c*_;if(b<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Di,o);let m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return Al.subVectors(r,s),o=(u-h)/(u-h+(p-_)),t.copy(s).addScaledVector(Al,o);let f=1/(m+b+d);return a=b*f,o=d*f,t.copy(n).addScaledVector(Li,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function Sa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=ac(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sa(a,r,e+1/3),this.g=Sa(a,r,e),this.b=Sa(a,r,e-1/3)}return Xe.toWorkingColorSpace(this,s),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=Fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return Xe.fromWorkingColorSpace(At.copy(this),e),Math.round(yt(At.r*255,0,255))*65536+Math.round(yt(At.g*255,0,255))*256+Math.round(yt(At.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(At.copy(this),t);let n=At.r,s=At.g,r=At.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=lt){Xe.fromWorkingColorSpace(At.copy(this),e);let t=At.r,n=At.g,s=At.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(Ks);let n=Ss(Hn.h,Ks.h,t),s=Ss(Hn.s,Ks.s,t),r=Ss(Hn.l,Ks.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new Ie;Ie.NAMES=Fh;var wd=0,Ft=class extends Zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=an(),this.name="",this.blending=Vi,this.side=qt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=ka,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==qt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ot=class extends Ft{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tn=Ad();function Ad(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Td(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=yt(i,-65504,65504),Tn.floatView[0]=i;let e=Tn.uint32View[0],t=e>>23&511;return Tn.baseTable[t]+((e&8388607)>>Tn.shiftTable[t])}function Ed(i){let e=i>>10;return Tn.uint32View[0]=Tn.mantissaTable[Tn.offsetTable[e]+(i&1023)]+Tn.exponentTable[e],Tn.floatView[0]}var ks={toHalfFloat:Td,fromHalfFloat:Ed},dt=new D,Js=new qe,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yo,this.updateRanges=[],this.gpuType=It,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yo&&(e.usage=this.usage),e}};var Ar=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rd=0,Xt=new Be,wa=new ut,Ui=new D,zt=new Yt,ps=new Yt,xt=new D,Mt=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nh(e)?Tr:Ar)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,n){return Xt.makeTranslation(e,t,n),this.applyMatrix4(Xt),this}scale(e,t,n){return Xt.makeScale(e,t,n),this.applyMatrix4(Xt),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zt.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(zt.min,ps.min),zt.expandByPoint(xt),xt.addVectors(zt.max,ps.max),zt.expandByPoint(xt)):(zt.expandByPoint(ps.min),zt.expandByPoint(ps.max))}zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xt.fromBufferAttribute(o,l),c&&(Ui.fromBufferAttribute(e,l),xt.add(Ui)),s=Math.max(s,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,d=new qe,p=new qe,_=new qe,b=new D,m=new D;function f(P,M,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,v),h.sub(l),u.sub(l),p.sub(d),_.sub(d);let C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(b.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(C),o[P].add(b),o[M].add(b),o[v].add(b),c[P].add(m),c[M].add(m),c[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,M=T.length;P<M;++P){let v=T[P],C=v.start,W=v.count;for(let O=C,B=C+W;O<B;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let w=new D,x=new D,U=new D,E=new D;function R(P){U.fromBufferAttribute(s,P),E.copy(U);let M=o[P];w.copy(M),w.sub(U.multiplyScalar(U.dot(M))).normalize(),x.crossVectors(E,M);let C=x.dot(c[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,C)}for(let P=0,M=T.length;P<M;++P){let v=T[P],C=v.start,W=v.count;for(let O=C,B=C+W;O<B;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let _=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,_=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let f=0;f<h;f++)d[_++]=l[p++]}return new gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tl=new Be,ai=new $i,Qs=new Ht,El=new D,$s=new D,er=new D,tr=new D,Aa=new D,nr=new D,Rl=new D,ir=new D,ot=class extends ut{constructor(e=new Mt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){nr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Aa.fromBufferAttribute(u,e),a?nr.addScaledVector(Aa,h):nr.addScaledVector(Aa.sub(t),h))}t.add(nr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),ai.copy(e.ray).recast(e.near),!(Qs.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Qs,El)===null||ai.origin.distanceToSquared(El)>(e.far-e.near)**2))&&(Tl.copy(r).invert(),ai.copy(e.ray).applyMatrix4(Tl),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=d.length;_<b;_++){let m=d[_],f=a[m.materialIndex],T=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,U=w;x<U;x+=3){let E=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);s=sr(this,f,e,n,l,h,u,E,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=_,f=b;m<f;m+=3){let T=o.getX(m),w=o.getX(m+1),x=o.getX(m+2);s=sr(this,a,e,n,l,h,u,T,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,b=d.length;_<b;_++){let m=d[_],f=a[m.materialIndex],T=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,U=w;x<U;x+=3){let E=x,R=x+1,P=x+2;s=sr(this,f,e,n,l,h,u,E,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=_,f=b;m<f;m+=3){let T=m,w=m+1,x=m+2;s=sr(this,a,e,n,l,h,u,T,w,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Cd(i,e,t,n,s,r,a,o){let c;if(e.side===Et?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===qt,o),c===null)return null;ir.copy(o),ir.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ir);return l<t.near||l>t.far?null:{distance:l,point:ir.clone(),object:i}}function sr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,$s),i.getVertexPosition(c,er),i.getVertexPosition(l,tr);let h=Cd(i,e,t,n,$s,er,tr,Rl);if(h){let u=new D;di.getBarycoord(Rl,$s,er,tr,u),s&&(h.uv=di.getInterpolatedAttribute(s,o,c,l,u,new qe)),r&&(h.uv1=di.getInterpolatedAttribute(r,o,c,l,u,new qe)),a&&(h.normal=di.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};di.getNormal($s,er,tr,d.normal),h.face=d,h.barycoord=u}return h}var mi=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function _(b,m,f,T,w,x,U,E,R,P,M){let v=x/R,C=U/P,W=x/2,O=U/2,B=E/2,J=R+1,k=P+1,se=0,X=0,oe=new D;for(let me=0;me<k;me++){let Te=me*C-O;for(let Re=0;Re<J;Re++){let Le=Re*v-W;oe[b]=Le*T,oe[m]=Te*w,oe[f]=B,l.push(oe.x,oe.y,oe.z),oe[b]=0,oe[m]=0,oe[f]=E>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Re/R),u.push(1-me/P),se+=1}}for(let me=0;me<P;me++)for(let Te=0;Te<R;Te++){let Re=d+Te+J*me,Le=d+Te+J*(me+1),j=d+(Te+1)+J*(me+1),ce=d+(Te+1)+J*me;c.push(Re,Le,ce),c.push(Le,j,ce),X+=6}o.addGroup(p,X,M),p+=X,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pt(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function Pd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Id={clone:es,merge:Pt},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Ft{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Pd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Er=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=En}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new D,Cl=new qe,Pl=new qe,mt=class extends Er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Cl,Pl),t.subVectors(Pl,Cl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ni=-90,Fi=1,Ao=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mt(Ni,Fi,e,t);s.layers=this.layers,this.add(s);let r=new mt(Ni,Fi,e,t);r.layers=this.layers,this.add(r);let a=new mt(Ni,Fi,e,t);a.layers=this.layers,this.add(a);let o=new mt(Ni,Fi,e,t);o.layers=this.layers,this.add(o);let c=new mt(Ni,Fi,e,t);c.layers=this.layers,this.add(c);let l=new mt(Ni,Fi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Rr=class extends vt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:qi,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},To=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:qn});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===rn&&(t.minFilter=ht),new Ao(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ta=new D,Ud=new D,Nd=new Ve,An=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ta.subVectors(n,t).cross(Ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nd.getNormalMatrix(e),s=this.coplanarPoint(Ta).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new Ht,rr=new D,Cs=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],_=s[9],b=s[10],m=s[11],f=s[12],T=s[13],w=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,m-p,x-f).normalize(),n[1].setComponents(c+r,d+l,m+p,x+f).normalize(),n[2].setComponents(c+a,d+h,m+_,x+T).normalize(),n[3].setComponents(c-a,d-h,m-_,x-T).normalize(),n[4].setComponents(c-o,d-u,m-b,x-w).normalize(),t===En)n[5].setComponents(c+o,d+u,m+b,x+w).normalize();else if(t===yr)n[5].setComponents(o,u,b,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rr.x=s.normal.x>0?e.max.x:e.min.x,rr.y=s.normal.y>0?e.max.y:e.min.y,rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fd(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){let _=u[d],b=u[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++d,u[d]=b)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let b=u[p];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var gi=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,p=[],_=[],b=[],m=[];for(let f=0;f<h;f++){let T=f*d-a;for(let w=0;w<l;w++){let x=w*u-r;_.push(x,-T,0),b.push(0,0,1),m.push(w/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let T=0;T<o;T++){let w=T+l*f,x=T+l*(f+1),U=T+1+l*(f+1),E=T+1+l*f;p.push(w,x,E),p.push(x,U,E)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(b,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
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
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Jd=`#ifdef USE_BUMPMAP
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,N0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,af=`#ifdef USE_NORMALMAP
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
#endif`,of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,df=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_f=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mf=`float getShadowMask() {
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
}`,Sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tf=`#ifdef USE_SKINNING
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
#endif`,Ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,If=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Of=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bf=`uniform sampler2D t2D;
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`#include <common>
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
}`,Wf=`#if DEPTH_PACKING == 3200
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
}`,Xf=`#define DISTANCE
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
}`,qf=`#define DISTANCE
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
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Jf=`#include <common>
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
}`,Qf=`uniform vec3 diffuse;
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
}`,$f=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,t1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,o1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
}`,l1=`#define TOON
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
}`,h1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Od,alphahash_pars_fragment:Bd,alphamap_fragment:kd,alphamap_pars_fragment:zd,alphatest_fragment:Vd,alphatest_pars_fragment:Hd,aomap_fragment:Gd,aomap_pars_fragment:Wd,batching_pars_vertex:Xd,batching_vertex:qd,begin_vertex:Yd,beginnormal_vertex:Zd,bsdfs:jd,iridescence_fragment:Kd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:$d,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:c0,displacementmap_pars_vertex:l0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:_0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:C0,envmap_vertex:x0,fog_vertex:v0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:A0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:E0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:U0,lights_physical_pars_fragment:N0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:B0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:H0,map_fragment:G0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:j0,morphcolor_vertex:K0,morphnormal_vertex:J0,morphtarget_pars_vertex:Q0,morphtarget_vertex:$0,normal_fragment_begin:ef,normal_fragment_maps:tf,normal_pars_fragment:nf,normal_pars_vertex:sf,normal_vertex:rf,normalmap_pars_fragment:af,clearcoat_normal_fragment_begin:of,clearcoat_normal_fragment_maps:cf,clearcoat_pars_fragment:lf,iridescence_pars_fragment:hf,opaque_fragment:uf,packing:df,premultiplied_alpha_fragment:ff,project_vertex:pf,dithering_fragment:mf,dithering_pars_fragment:gf,roughnessmap_fragment:_f,roughnessmap_pars_fragment:bf,shadowmap_pars_fragment:xf,shadowmap_pars_vertex:vf,shadowmap_vertex:yf,shadowmask_pars_fragment:Mf,skinbase_vertex:Sf,skinning_pars_vertex:wf,skinning_vertex:Af,skinnormal_vertex:Tf,specularmap_fragment:Ef,specularmap_pars_fragment:Rf,tonemapping_fragment:Cf,tonemapping_pars_fragment:Pf,transmission_fragment:If,transmission_pars_fragment:Lf,uv_pars_fragment:Df,uv_pars_vertex:Uf,uv_vertex:Nf,worldpos_vertex:Ff,background_vert:Of,background_frag:Bf,backgroundCube_vert:kf,backgroundCube_frag:zf,cube_vert:Vf,cube_frag:Hf,depth_vert:Gf,depth_frag:Wf,distanceRGBA_vert:Xf,distanceRGBA_frag:qf,equirect_vert:Yf,equirect_frag:Zf,linedashed_vert:jf,linedashed_frag:Kf,meshbasic_vert:Jf,meshbasic_frag:Qf,meshlambert_vert:$f,meshlambert_frag:e1,meshmatcap_vert:t1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:a1,meshphysical_vert:o1,meshphysical_frag:c1,meshtoon_vert:l1,meshtoon_frag:h1,points_vert:u1,points_frag:d1,shadow_vert:f1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},ge={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},un={basic:{uniforms:Pt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Pt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ie(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Pt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Pt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Pt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ie(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Pt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Pt([ge.points,ge.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Pt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Pt([ge.common,ge.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Pt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Pt([ge.sprite,ge.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Pt([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Pt([ge.lights,ge.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};un.physical={uniforms:Pt([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var ar={r:0,b:0,g:0},ci=new dn,_1=new Be;function b1(i,e,t,n,s,r,a){let o=new Ie(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function _(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?t:e).get(w)),w}function b(T){let w=!1,x=_(T);x===null?f(o,c):x&&x.isColor&&(f(x,1),w=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,w){let x=_(w);x&&(x.isCubeTexture||x.mapping===Yr)?(h===void 0&&(h=new ot(new mi(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:es(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ci.copy(w.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(ci)),h.material.toneMapped=Xe.getTransfer(x.colorSpace)!==tt,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ot(new gi(2,2),new fn({name:"BackgroundMaterial",uniforms:es(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(x.colorSpace)!==tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,w){T.getRGB(ar,Oh(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),c=w,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(o,c)},render:b,addToRenderList:m}}function x1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,C,W,O,B){let J=!1,k=u(O,W,C);r!==k&&(r=k,l(r.object)),J=p(v,O,W,B),J&&_(v,O,W,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,x(v,C,W,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,W){let O=W.wireframe===!0,B=n[v.id];B===void 0&&(B={},n[v.id]=B);let J=B[C.id];J===void 0&&(J={},B[C.id]=J);let k=J[O];return k===void 0&&(k=d(c()),J[O]=k),k}function d(v){let C=[],W=[],O=[];for(let B=0;B<t;B++)C[B]=0,W[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:W,attributeDivisors:O,object:v,attributes:{},index:null}}function p(v,C,W,O){let B=r.attributes,J=C.attributes,k=0,se=W.getAttributes();for(let X in se)if(se[X].location>=0){let me=B[X],Te=J[X];if(Te===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Te=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Te=v.instanceColor)),me===void 0||me.attribute!==Te||Te&&me.data!==Te.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function _(v,C,W,O){let B={},J=C.attributes,k=0,se=W.getAttributes();for(let X in se)if(se[X].location>=0){let me=J[X];me===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let Te={};Te.attribute=me,me&&me.data&&(Te.data=me.data),B[X]=Te,k++}r.attributes=B,r.attributesNum=k,r.index=O}function b(){let v=r.newAttributes;for(let C=0,W=v.length;C<W;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){let W=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;W[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),B[v]!==C&&(i.vertexAttribDivisor(v,C),B[v]=C)}function T(){let v=r.newAttributes,C=r.enabledAttributes;for(let W=0,O=C.length;W<O;W++)C[W]!==v[W]&&(i.disableVertexAttribArray(W),C[W]=0)}function w(v,C,W,O,B,J,k){k===!0?i.vertexAttribIPointer(v,C,W,B,J):i.vertexAttribPointer(v,C,W,O,B,J)}function x(v,C,W,O){b();let B=O.attributes,J=W.getAttributes(),k=C.defaultAttributeValues;for(let se in J){let X=J[se];if(X.location>=0){let oe=B[se];if(oe===void 0&&(se==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),se==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor)),oe!==void 0){let me=oe.normalized,Te=oe.itemSize,Re=e.get(oe);if(Re===void 0)continue;let Le=Re.buffer,j=Re.type,ce=Re.bytesPerElement,Me=j===i.INT||j===i.UNSIGNED_INT||oe.gpuType===$o;if(oe.isInterleavedBufferAttribute){let _e=oe.data,De=_e.stride,Pe=oe.offset;if(_e.isInstancedInterleavedBuffer){for(let ke=0;ke<X.locationSize;ke++)f(X.location+ke,_e.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<X.locationSize;ke++)m(X.location+ke);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let ke=0;ke<X.locationSize;ke++)w(X.location+ke,Te/X.locationSize,j,me,De*ce,(Pe+Te/X.locationSize*ke)*ce,Me)}else{if(oe.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)f(X.location+_e,oe.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let _e=0;_e<X.locationSize;_e++)w(X.location+_e,Te/X.locationSize,j,me,Te*ce,Te/X.locationSize*_e*ce,Me)}}else if(k!==void 0){let me=k[se];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(X.location,me);break;case 3:i.vertexAttrib3fv(X.location,me);break;case 4:i.vertexAttrib4fv(X.location,me);break;default:i.vertexAttrib1fv(X.location,me)}}}}T()}function U(){P();for(let v in n){let C=n[v];for(let W in C){let O=C[W];for(let B in O)h(O[B].object),delete O[B];delete C[W]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let W in C){let O=C[W];for(let B in O)h(O[B].object),delete O[B];delete C[W]}delete n[v.id]}function R(v){for(let C in n){let W=n[C];if(W[v.id]===void 0)continue;let O=W[v.id];for(let B in O)h(O[B].object),delete O[B];delete W[v.id]}}function P(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:T}}function v1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)a(l[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let _=0;for(let b=0;b<u;b++)_+=h[b]*d[b];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function y1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Nt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==It&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:U,maxSamples:E}}function M1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new An,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let _=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,w=T*4,x=f.clippingState||null;c.value=x,x=h(_,d,w,p);for(let U=0;U!==w;++U)x[U]=t[U];f.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,_){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,_!==!0||m===null){let f=p+b*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,x=p;w!==b;++w,x+=4)a.copy(u[w]).applyMatrix4(T,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function S1(i){let e=new WeakMap;function t(a,o){return o===As?a.mapping=qi:o===Ya&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===As||o===Ya)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new To(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ts=class extends Er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zi=4,Il=[.125,.215,.35,.446,.526,.582],fi=20,Ea=new ts,Ll=new Ie,Ra=null,Ca=0,Pa=0,Ia=!1,hi=(1+Math.sqrt(5))/2,Oi=1/hi,Dl=[new D(-hi,Oi,0),new D(hi,Oi,0),new D(-Oi,0,hi),new D(Oi,0,hi),new D(0,hi,-Oi),new D(0,hi,Oi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ra,Ca,Pa),this._renderer.xr.enabled=Ia,e.scissorTest=!1,or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ht,minFilter:ht,generateMipmaps:!1,type:jt,format:Nt,colorSpace:pt,depthBuffer:!1},s=Ul(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ul(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w1(r)),this._blurMaterial=A1(r,e,t)}return s}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,n,s){let o=new mt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ll),h.toneMapping=Yn,h.autoClear=!1;let p=new Ot({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),_=new ot(new mi,p),b=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,b=!0):(p.color.copy(Ll),b=!0);for(let f=0;f<6;f++){let T=f%3;T===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):T===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let w=this._cubeSize;or(s,T*w,f>2?w:0,w,w),h.setRenderTarget(s),b&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qi||e.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;or(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ea)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dl[(s-r-1)%Dl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ot(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fi-1),b=r/_,m=isFinite(r)?1+Math.floor(h*b):fi;m>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);let f=[],T=0;for(let R=0;R<fi;++R){let P=R/b,M=Math.exp(-P*P/2);f.push(M),R===0?T+=M:R<m&&(T+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=_,d.mipInt.value=w-n;let x=this._sizeLods[s],U=3*x*(s>w-zi?s-w+zi:0),E=4*(this._cubeSize-x);or(t,U,E,3*x,2*x),c.setRenderTarget(t),c.render(u,Ea)}};function w1(i){let e=[],t=[],n=[],s=i,r=i-zi+1+Il.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-zi?c=Il[a-i+zi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,b=3,m=2,f=1,T=new Float32Array(b*_*p),w=new Float32Array(m*_*p),x=new Float32Array(f*_*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,P=E>2?0:-1,M=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];T.set(M,b*_*E),w.set(d,m*_*E);let v=[E,E,E,E,E,E];x.set(v,f*_*E)}let U=new Mt;U.setAttribute("position",new gt(T,b)),U.setAttribute("uv",new gt(w,m)),U.setAttribute("faceIndex",new gt(x,f)),e.push(U),s>zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ul(i,e,t){let n=new In(i,e,t);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function A1(i,e,t){let n=new Float32Array(fi),s=new D(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Nl(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Fl(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function T1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===As||c===Ya,h=c===qi||c===Yi;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ns(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ns(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function E1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R1(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);for(let _ in d.morphAttributes){let b=d.morphAttributes[_];for(let m=0,f=b.length;m<f;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let _ in d)e.update(d[_],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let _ in p){let b=p[_];for(let m=0,f=b.length;m<f;m++)e.update(b[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,_=u.attributes.position,b=0;if(p!==null){let T=p.array;b=p.version;for(let w=0,x=T.length;w<x;w+=3){let U=T[w+0],E=T[w+1],R=T[w+2];d.push(U,E,E,R,R,U)}}else if(_!==void 0){let T=_.array;b=_.version;for(let w=0,x=T.length/3-1;w<x;w+=3){let U=w+0,E=w+1,R=w+2;d.push(U,E,E,R,R,U)}}else return;let m=new(Nh(d)?Tr:Ar)(d,1);m.version=b;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function C1(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*a,_),t.update(p,n,_))}function h(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];t.update(m,n,1)}function u(d,p,_,b){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,_);let f=0;for(let T=0;T<_;T++)f+=p[T]*b[T];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function P1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I1(i,e,t){let n=new WeakMap,s=new je;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],w=0;p===!0&&(w=1),_===!0&&(w=2),b===!0&&(w=3);let x=o.attributes.position.count*w,U=1;x>e.maxTextureSize&&(U=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*U*4*u),R=new Sr(E,x,U,u);R.type=It,R.needsUpdate=!0;let P=w*4;for(let v=0;v<u;v++){let C=m[v],W=f[v],O=T[v],B=x*U*4*v;for(let J=0;J<C.count;J++){let k=J*P;p===!0&&(s.fromBufferAttribute(C,J),E[B+k+0]=s.x,E[B+k+1]=s.y,E[B+k+2]=s.z,E[B+k+3]=0),_===!0&&(s.fromBufferAttribute(W,J),E[B+k+4]=s.x,E[B+k+5]=s.y,E[B+k+6]=s.z,E[B+k+7]=0),b===!0&&(s.fromBufferAttribute(O,J),E[B+k+8]=s.x,E[B+k+9]=s.y,E[B+k+10]=s.z,E[B+k+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new qe(x,U)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function L1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Cr=class extends vt{constructor(e,t,n,s,r,a,o,c,l,h=Hi){if(h!==Hi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hi&&(n=pi),n===void 0&&h===ji&&(n=Zi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rt,this.minFilter=c!==void 0?c:Rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kh=new vt,Ol=new Cr(1,1),zh=new Sr,Vh=new wo,Hh=new Rr,Bl=[],kl=[],zl=new Float32Array(16),Vl=new Float32Array(9),Hl=new Float32Array(4);function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bl[s];if(r===void 0&&(r=new Float32Array(s),Bl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kr(i,e){let t=kl[e];t===void 0&&(t=new Int32Array(e),kl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function D1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function O1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;Hl.set(n),i.uniformMatrix2fv(this.addr,!1,Hl),bt(t,n)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;Vl.set(n),i.uniformMatrix3fv(this.addr,!1,Vl),bt(t,n)}}function k1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;zl.set(n),i.uniformMatrix4fv(this.addr,!1,zl),bt(t,n)}}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function W1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function Z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ol.compareFunction=Dh,r=Ol):r=kh,t.setTexture2D(e||r,s)}function j1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vh,s)}function K1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hh,s)}function J1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zh,s)}function Q1(i){switch(i){case 5126:return D1;case 35664:return U1;case 35665:return N1;case 35666:return F1;case 35674:return O1;case 35675:return B1;case 35676:return k1;case 5124:case 35670:return z1;case 35667:case 35671:return V1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}function $1(i,e){i.uniform1fv(this.addr,e)}function ep(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function tp(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function np(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function ip(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sp(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rp(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ap(i,e){i.uniform1iv(this.addr,e)}function op(i,e){i.uniform2iv(this.addr,e)}function cp(i,e){i.uniform3iv(this.addr,e)}function lp(i,e){i.uniform4iv(this.addr,e)}function hp(i,e){i.uniform1uiv(this.addr,e)}function up(i,e){i.uniform2uiv(this.addr,e)}function dp(i,e){i.uniform3uiv(this.addr,e)}function fp(i,e){i.uniform4uiv(this.addr,e)}function pp(i,e,t){let n=this.cache,s=e.length,r=Kr(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||kh,r[a])}function mp(i,e,t){let n=this.cache,s=e.length,r=Kr(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vh,r[a])}function gp(i,e,t){let n=this.cache,s=e.length,r=Kr(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Hh,r[a])}function _p(i,e,t){let n=this.cache,s=e.length,r=Kr(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zh,r[a])}function bp(i){switch(i){case 5126:return $1;case 35664:return ep;case 35665:return tp;case 35666:return np;case 35674:return ip;case 35675:return sp;case 35676:return rp;case 5124:case 35670:return ap;case 35667:case 35671:return op;case 35668:case 35672:return cp;case 35669:case 35673:return lp;case 5125:return hp;case 36294:return up;case 36295:return dp;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return pp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return _p}}var Eo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q1(t.type)}},Ro=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bp(t.type)}},Co=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},La=/(\w+)(\])?(\[|\.)?/g;function Gl(i,e){i.seq.push(e),i.map[e.id]=e}function xp(i,e,t){let n=i.name,s=n.length;for(La.lastIndex=0;;){let r=La.exec(n),a=La.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gl(t,l===void 0?new Eo(o,i,e):new Ro(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Co(o),Gl(t,u)),t=u}}}var Wi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);xp(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Wl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vp=37297,yp=0;function Mp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Xl=new Ve;function Sp(i){Xe._getMatrix(Xl,Xe.workingColorSpace,i);let e=`mat3( ${Xl.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ql(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Mp(i.getShaderSource(e),a)}else return s}function wp(i,e){let t=Sp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ap(i,e){let t;switch(e){case Iu:t="Linear";break;case Lu:t="Reinhard";break;case Du:t="Cineon";break;case Uu:t="ACESFilmic";break;case Jo:t="AgX";break;case Fu:t="Neutral";break;case Nu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cr=new D;function Tp(){Xe.getLuminanceCoefficients(cr);let i=cr.x.toFixed(4),e=cr.y.toFixed(4),t=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ep(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function Rp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vs(i){return i!==""}function Yl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(i){return i.replace(Pp,Lp)}var Ip=new Map;function Lp(i,e){let t=He[e];if(t===void 0){let n=Ip.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Po(t)}var Dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(i){return i.replace(Dp,Up)}function Up(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Np(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ko?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function Fp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:e="ENVMAP_TYPE_CUBE";break;case Yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Op(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Yi&&(e="ENVMAP_MODE_REFRACTION"),e}function Bp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vh:e="ENVMAP_BLENDING_MULTIPLY";break;case Cu:e="ENVMAP_BLENDING_MIX";break;case Pu:e="ENVMAP_BLENDING_ADD";break}return e}function kp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zp(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Np(t),l=Fp(t),h=Op(t),u=Bp(t),d=kp(t),p=Ep(t),_=Rp(r),b=s.createProgram(),m,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),f.length>0&&(f+=`
`)):(m=[Kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),f=[Kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?He.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Ap("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,wp("linearToOutputTexel",t.outputColorSpace),Tp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),a=Po(a),a=Yl(a,t),a=Zl(a,t),o=Po(o),o=Yl(o,t),o=Zl(o,t),a=jl(a),o=jl(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=T+m+a,x=T+f+o,U=Wl(s,s.VERTEX_SHADER,w),E=Wl(s,s.FRAGMENT_SHADER,x);s.attachShader(b,U),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(C){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(b).trim(),O=s.getShaderInfoLog(U).trim(),B=s.getShaderInfoLog(E).trim(),J=!0,k=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,U,E);else{let se=ql(s,U,"vertex"),X=ql(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+se+`
`+X)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(O===""||B==="")&&(k=!1);k&&(C.diagnostics={runnable:J,programLog:W,vertexShader:{log:O,prefix:m},fragmentShader:{log:B,prefix:f}})}s.deleteShader(U),s.deleteShader(E),P=new Wi(s,b),M=Cp(s,b)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(b,vp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yp++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=U,this.fragmentShader=E,this}var Vp=0,Io=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lo(e),t.set(e,n)),n}},Lo=class{constructor(e){this.id=Vp++,this.code=e,this.usedTimes=0}};function Hp(i,e,t,n,s,r,a){let o=new wr,c=new Io,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,C,W,O){let B=W.fog,J=O.geometry,k=M.isMeshStandardMaterial?W.environment:null,se=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),X=se&&se.mapping===Yr?se.image.height:null,oe=_[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Te=me!==void 0?me.length:0,Re=0;J.morphAttributes.position!==void 0&&(Re=1),J.morphAttributes.normal!==void 0&&(Re=2),J.morphAttributes.color!==void 0&&(Re=3);let Le,j,ce,Me;if(oe){let Qe=un[oe];Le=Qe.vertexShader,j=Qe.fragmentShader}else Le=M.vertexShader,j=M.fragmentShader,c.update(M),ce=c.getVertexShaderID(M),Me=c.getFragmentShaderID(M);let _e=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Pe=O.isInstancedMesh===!0,ke=O.isBatchedMesh===!0,et=!!M.map,Ye=!!M.matcap,ct=!!se,S=!!M.aoMap,Q=!!M.lightMap,z=!!M.bumpMap,te=!!M.normalMap,ne=!!M.displacementMap,$=!!M.emissiveMap,ie=!!M.metalnessMap,A=!!M.roughnessMap,g=M.anisotropy>0,I=M.clearcoat>0,Z=M.dispersion>0,Y=M.iridescence>0,G=M.sheen>0,ue=M.transmission>0,ae=g&&!!M.anisotropyMap,pe=I&&!!M.clearcoatMap,Ce=I&&!!M.clearcoatNormalMap,K=I&&!!M.clearcoatRoughnessMap,re=Y&&!!M.iridescenceMap,fe=Y&&!!M.iridescenceThicknessMap,ye=G&&!!M.sheenColorMap,de=G&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,Ne=!!M.specularColorMap,Ge=!!M.specularIntensityMap,L=ue&&!!M.transmissionMap,he=ue&&!!M.thicknessMap,q=!!M.gradientMap,ee=!!M.alphaMap,be=M.alphaTest>0,xe=!!M.alphaHash,Fe=!!M.extensions,st=Yn;M.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(st=i.toneMapping);let St={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:Le,fragmentShader:j,defines:M.defines,customVertexShaderID:ce,customFragmentShaderID:Me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ke,batchingColor:ke&&O._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&O.instanceColor!==null,instancingMorph:Pe&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:pt,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:Ye,envMap:ct,envMapMode:ct&&se.mapping,envMapCubeUVHeight:X,aoMap:S,lightMap:Q,bumpMap:z,normalMap:te,displacementMap:d&&ne,emissiveMap:$,normalMapObjectSpace:te&&M.normalMapType===Vu,normalMapTangentSpace:te&&M.normalMapType===Lh,metalnessMap:ie,roughnessMap:A,anisotropy:g,anisotropyMap:ae,clearcoat:I,clearcoatMap:pe,clearcoatNormalMap:Ce,clearcoatRoughnessMap:K,dispersion:Z,iridescence:Y,iridescenceMap:re,iridescenceThicknessMap:fe,sheen:G,sheenColorMap:ye,sheenRoughnessMap:de,specularMap:Ue,specularColorMap:Ne,specularIntensityMap:Ge,transmission:ue,transmissionMap:L,thicknessMap:he,gradientMap:q,opaque:M.transparent===!1&&M.blending===Vi&&M.alphaToCoverage===!1,alphaMap:ee,alphaTest:be,alphaHash:xe,combine:M.combine,mapUv:et&&b(M.map.channel),aoMapUv:S&&b(M.aoMap.channel),lightMapUv:Q&&b(M.lightMap.channel),bumpMapUv:z&&b(M.bumpMap.channel),normalMapUv:te&&b(M.normalMap.channel),displacementMapUv:ne&&b(M.displacementMap.channel),emissiveMapUv:$&&b(M.emissiveMap.channel),metalnessMapUv:ie&&b(M.metalnessMap.channel),roughnessMapUv:A&&b(M.roughnessMap.channel),anisotropyMapUv:ae&&b(M.anisotropyMap.channel),clearcoatMapUv:pe&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:de&&b(M.sheenRoughnessMap.channel),specularMapUv:Ue&&b(M.specularMap.channel),specularColorMapUv:Ne&&b(M.specularColorMap.channel),specularIntensityMapUv:Ge&&b(M.specularIntensityMap.channel),transmissionMapUv:L&&b(M.transmissionMap.channel),thicknessMapUv:he&&b(M.thicknessMap.channel),alphaMapUv:ee&&b(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(te||g),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(et||ee),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Re,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&Xe.getTransfer(M.map.colorSpace)===tt,decodeVideoTextureEmissive:$&&M.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(M.emissiveMap.colorSpace)===tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Tt,flipSided:M.side===Et,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&M.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function f(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(T(v,M),w(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function T(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function w(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let v=_[M.type],C;if(v){let W=un[v];C=Id.clone(W.uniforms)}else C=M.uniforms;return C}function U(M,v){let C;for(let W=0,O=h.length;W<O;W++){let B=h[W];if(B.cacheKey===v){C=B,++C.usedTimes;break}}return C===void 0&&(C=new zp(i,v,M,r),h.push(C)),C}function E(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:U,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:P}}function Gp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ql(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,_,b,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:b,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=b,f.group=m),e++,f}function o(u,d,p,_,b,m){let f=a(u,d,p,_,b,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,_,b,m){let f=a(u,d,p,_,b,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||Wp),n.length>1&&n.sort(d||Jl),s.length>1&&s.sort(d||Jl)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Xp(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ql,i.set(n,[a])):s>=r.length?(a=new Ql,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ie};break;case"SpotLight":t={position:new D,direction:new D,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Yp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zp=0;function jp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kp(i){let e=new qp,t=Yp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new Be,a=new Be;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,_=0,b=0,m=0,f=0,T=0,w=0,x=0,U=0,E=0,R=0;l.sort(jp);for(let M=0,v=l.length;M<v;M++){let C=l[M],W=C.color,O=C.intensity,B=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=W.r*O,u+=W.g*O,d+=W.b*O;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],O);R++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let se=C.shadow,X=t.get(C);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=k,p++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(W).multiplyScalar(O),k.distance=B,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[b]=k;let se=C.shadow;if(C.map&&(n.spotLightMap[U]=C.map,U++,se.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[b]=se.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,n.spotShadow[b]=X,n.spotShadowMap[b]=J,x++}b++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(W).multiplyScalar(O),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let se=C.shadow,X=t.get(C);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,X.shadowCameraNear=se.camera.near,X.shadowCameraFar=se.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=C.shadow.matrix,w++}n.point[_]=k,_++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(O),k.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==_||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==T||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==U||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+U-E,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,P.directionalLength=p,P.pointLength=_,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=T,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=U,P.numLightProbes=R,n.version=Zp++)}function c(l,h){let u=0,d=0,p=0,_=0,b=0,m=h.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){let w=l[f];if(w.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(w.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function $l(i){let e=new Kp(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Jp(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $l(i),e.set(s,[o])):r>=a.length?(o=new $l(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Do=class extends Ft{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends Ft{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$p=`uniform sampler2D shadow_pass;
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
}`;function e9(i,e,t){let n=new Cs,s=new qe,r=new qe,a=new je,o=new Do({depthPacking:zu}),c=new Uo,l={},h=t.maxTextureSize,u={[qt]:Et,[Et]:qt,[Tt]:Tt},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Qp,fragmentShader:$p}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new Mt;_.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ot(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let f=this.type;this.render=function(E,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),W=i.state;W.setBlending(qn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=f!==wn&&this.type===wn,B=f===wn&&this.type!==wn;for(let J=0,k=E.length;J<k;J++){let se=E[J],X=se.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let oe=X.getFrameExtents();if(s.multiply(oe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,X.mapSize.y=r.y)),X.map===null||O===!0||B===!0){let Te=this.type!==wn?{minFilter:Rt,magFilter:Rt}:{};X.map!==null&&X.map.dispose(),X.map=new In(s.x,s.y,Te),X.map.texture.name=se.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let me=X.getViewportCount();for(let Te=0;Te<me;Te++){let Re=X.getViewport(Te);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),W.viewport(a),X.updateMatrices(se,Te),n=X.getFrustum(),x(R,P,X.camera,se,this.type)}X.isPointLightShadow!==!0&&this.type===wn&&T(X,P),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,C)};function T(E,R){let P=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new In(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,P,p,b,null)}function w(E,R,P,M){let v=null,C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)v=C;else if(v=P.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let W=v.uuid,O=R.uuid,B=l[W];B===void 0&&(B={},l[W]=B);let J=B[O];J===void 0&&(J=v.clone(),B[O]=J,R.addEventListener("dispose",U)),v=J}if(v.visible=R.visible,v.wireframe=R.wireframe,M===wn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let W=i.properties.get(v);W.light=P}return v}function x(E,R,P,M,v){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let O=e.update(E),B=E.material;if(Array.isArray(B)){let J=O.groups;for(let k=0,se=J.length;k<se;k++){let X=J[k],oe=B[X.materialIndex];if(oe&&oe.visible){let me=w(E,oe,M,v);E.onBeforeShadow(i,E,R,P,O,me,X),i.renderBufferDirect(P,null,O,me,E,X),E.onAfterShadow(i,E,R,P,O,me,X)}}}else if(B.visible){let J=w(E,B,M,v);E.onBeforeShadow(i,E,R,P,O,J,null),i.renderBufferDirect(P,null,O,J,E,null),E.onAfterShadow(i,E,R,P,O,J,null)}}let W=E.children;for(let O=0,B=W.length;O<B;O++)x(W[O],R,P,M,v)}function U(E){E.target.removeEventListener("dispose",U);for(let P in l){let M=l[P],v=E.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var t9={[za]:Va,[Ha]:Xa,[Ga]:qa,[Xi]:Wa,[Va]:za,[Xa]:Ha,[qa]:Ga,[Wa]:Xi};function n9(i,e){function t(){let L=!1,he=new je,q=null,ee=new je(0,0,0,0);return{setMask:function(be){q!==be&&!L&&(i.colorMask(be,be,be,be),q=be)},setLocked:function(be){L=be},setClear:function(be,xe,Fe,st,St){St===!0&&(be*=st,xe*=st,Fe*=st),he.set(be,xe,Fe,st),ee.equals(he)===!1&&(i.clearColor(be,xe,Fe,st),ee.copy(he))},reset:function(){L=!1,q=null,ee.set(-1,0,0,0)}}}function n(){let L=!1,he=!1,q=null,ee=null,be=null;return{setReversed:function(xe){if(he!==xe){let Fe=e.get("EXT_clip_control");he?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);let st=be;be=null,this.setClear(st)}he=xe},getReversed:function(){return he},setTest:function(xe){xe?_e(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(xe){q!==xe&&!L&&(i.depthMask(xe),q=xe)},setFunc:function(xe){if(he&&(xe=t9[xe]),ee!==xe){switch(xe){case za:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=xe}},setLocked:function(xe){L=xe},setClear:function(xe){be!==xe&&(he&&(xe=1-xe),i.clearDepth(xe),be=xe)},reset:function(){L=!1,q=null,ee=null,be=null,he=!1}}}function s(){let L=!1,he=null,q=null,ee=null,be=null,xe=null,Fe=null,st=null,St=null;return{setTest:function(Qe){L||(Qe?_e(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!L&&(i.stencilMask(Qe),he=Qe)},setFunc:function(Qe,Jt,gn){(q!==Qe||ee!==Jt||be!==gn)&&(i.stencilFunc(Qe,Jt,gn),q=Qe,ee=Jt,be=gn)},setOp:function(Qe,Jt,gn){(xe!==Qe||Fe!==Jt||st!==gn)&&(i.stencilOp(Qe,Jt,gn),xe=Qe,Fe=Jt,st=gn)},setLocked:function(Qe){L=Qe},setClear:function(Qe){St!==Qe&&(i.clearStencil(Qe),St=Qe)},reset:function(){L=!1,he=null,q=null,ee=null,be=null,xe=null,Fe=null,st=null,St=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],_=null,b=!1,m=null,f=null,T=null,w=null,x=null,U=null,E=null,R=new Ie(0,0,0),P=0,M=!1,v=null,C=null,W=null,O=null,B=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,se=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=se>=2);let oe=null,me={},Te=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Le=new je().fromArray(Te),j=new je().fromArray(Re);function ce(L,he,q,ee){let be=new Uint8Array(4),xe=i.createTexture();i.bindTexture(L,xe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<q;Fe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(he+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return xe}let Me={};Me[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Xi),z(!1),te(el),_e(i.CULL_FACE),S(qn);function _e(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function De(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Pe(L,he){return u[L]!==he?(i.bindFramebuffer(L,he),u[L]=he,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function ke(L,he){let q=p,ee=!1;if(L){q=d.get(he),q===void 0&&(q=[],d.set(he,q));let be=L.textures;if(q.length!==be.length||q[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Fe=be.length;xe<Fe;xe++)q[xe]=i.COLOR_ATTACHMENT0+xe;q.length=be.length,ee=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ee=!0);ee&&i.drawBuffers(q)}function et(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let Ye={[ui]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};Ye[pu]=i.MIN,Ye[mu]=i.MAX;let ct={[gu]:i.ZERO,[_u]:i.ONE,[bu]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[vu]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function S(L,he,q,ee,be,xe,Fe,st,St,Qe){if(L===qn){b===!0&&(De(i.BLEND),b=!1);return}if(b===!1&&(_e(i.BLEND),b=!0),L!==uu){if(L!==m||Qe!==M){if((f!==ui||x!==ui)&&(i.blendEquation(i.FUNC_ADD),f=ui,x=ui),Qe)switch(L){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.ONE,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,w=null,U=null,E=null,R.set(0,0,0),P=0,m=L,M=Qe}return}be=be||he,xe=xe||q,Fe=Fe||ee,(he!==f||be!==x)&&(i.blendEquationSeparate(Ye[he],Ye[be]),f=he,x=be),(q!==T||ee!==w||xe!==U||Fe!==E)&&(i.blendFuncSeparate(ct[q],ct[ee],ct[xe],ct[Fe]),T=q,w=ee,U=xe,E=Fe),(st.equals(R)===!1||St!==P)&&(i.blendColor(st.r,st.g,st.b,St),R.copy(st),P=St),m=L,M=!1}function Q(L,he){L.side===Tt?De(i.CULL_FACE):_e(i.CULL_FACE);let q=L.side===Et;he&&(q=!q),z(q),L.blending===Vi&&L.transparent===!1?S(qn):S(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ee=L.stencilWrite;o.setTest(ee),ee&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),$(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(L){v!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),v=L)}function te(L){L!==lu?(_e(i.CULL_FACE),L!==C&&(L===el?i.cullFace(i.BACK):L===hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),C=L}function ne(L){L!==W&&(k&&i.lineWidth(L),W=L)}function $(L,he,q){L?(_e(i.POLYGON_OFFSET_FILL),(O!==he||B!==q)&&(i.polygonOffset(he,q),O=he,B=q)):De(i.POLYGON_OFFSET_FILL)}function ie(L){L?_e(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function A(L){L===void 0&&(L=i.TEXTURE0+J-1),oe!==L&&(i.activeTexture(L),oe=L)}function g(L,he,q){q===void 0&&(oe===null?q=i.TEXTURE0+J-1:q=oe);let ee=me[q];ee===void 0&&(ee={type:void 0,texture:void 0},me[q]=ee),(ee.type!==L||ee.texture!==he)&&(oe!==q&&(i.activeTexture(q),oe=q),i.bindTexture(L,he||Me[L]),ee.type=L,ee.texture=he)}function I(){let L=me[oe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(L){Le.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Le.copy(L))}function de(L){j.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function Ue(L,he){let q=l.get(he);q===void 0&&(q=new WeakMap,l.set(he,q));let ee=q.get(L);ee===void 0&&(ee=i.getUniformBlockIndex(he,L.name),q.set(L,ee))}function Ne(L,he){let ee=l.get(he).get(L);c.get(he)!==ee&&(i.uniformBlockBinding(he,ee,L.__bindingPointIndex),c.set(he,ee))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,me={},u={},d=new WeakMap,p=[],_=null,b=!1,m=null,f=null,T=null,w=null,x=null,U=null,E=null,R=new Ie(0,0,0),P=0,M=!1,v=null,C=null,W=null,O=null,B=null,Le.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:De,bindFramebuffer:Pe,drawBuffers:ke,useProgram:et,setBlending:S,setMaterial:Q,setFlipSided:z,setCullFace:te,setLineWidth:ne,setPolygonOffset:$,setScissorTest:ie,activeTexture:A,bindTexture:g,unbindTexture:I,compressedTexImage2D:Z,compressedTexImage3D:Y,texImage2D:re,texImage3D:fe,updateUBOMapping:Ue,uniformBlockBinding:Ne,texStorage2D:Ce,texStorage3D:K,texSubImage2D:G,texSubImage3D:ue,compressedTexSubImage2D:ae,compressedTexSubImage3D:pe,scissor:ye,viewport:de,reset:Ge}}function eh(i,e,t,n){let s=i9(n);switch(t){case Ah:return i*e;case Eh:return i*e;case Rh:return i*e*2;case nc:return i*e/s.components*s.byteLength;case ic:return i*e/s.components*s.byteLength;case Ch:return i*e*2/s.components*s.byteLength;case sc:return i*e*2/s.components*s.byteLength;case Th:return i*e*3/s.components*s.byteLength;case Nt:return i*e*4/s.components*s.byteLength;case rc:return i*e*4/s.components*s.byteLength;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case br:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case Za:case Ka:return Math.max(i,8)*Math.max(e,8)/2;case Qa:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vr:case go:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ph:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xo:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i9(i){switch(i){case Pn:case Mh:return{byteLength:1,components:1};case Es:case Sh:case jt:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case pi:case $o:case It:return{byteLength:4,components:1};case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s9(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,g){return p?new OffscreenCanvas(A,g):Rs("canvas")}function b(A,g,I){let Z=1,Y=ie(A);if((Y.width>I||Y.height>I)&&(Z=I/Math.max(Y.width,Y.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let G=Math.floor(Z*Y.width),ue=Math.floor(Z*Y.height);u===void 0&&(u=_(G,ue));let ae=g?_(G,ue):u;return ae.width=G,ae.height=ue,ae.getContext("2d").drawImage(A,0,0,G,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+G+"x"+ue+")."),ae}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,g,I,Z,Y=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let G=g;if(g===i.RED&&(I===i.FLOAT&&(G=i.R32F),I===i.HALF_FLOAT&&(G=i.R16F),I===i.UNSIGNED_BYTE&&(G=i.R8)),g===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(G=i.R8UI),I===i.UNSIGNED_SHORT&&(G=i.R16UI),I===i.UNSIGNED_INT&&(G=i.R32UI),I===i.BYTE&&(G=i.R8I),I===i.SHORT&&(G=i.R16I),I===i.INT&&(G=i.R32I)),g===i.RG&&(I===i.FLOAT&&(G=i.RG32F),I===i.HALF_FLOAT&&(G=i.RG16F),I===i.UNSIGNED_BYTE&&(G=i.RG8)),g===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(G=i.RG8UI),I===i.UNSIGNED_SHORT&&(G=i.RG16UI),I===i.UNSIGNED_INT&&(G=i.RG32UI),I===i.BYTE&&(G=i.RG8I),I===i.SHORT&&(G=i.RG16I),I===i.INT&&(G=i.RG32I)),g===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(G=i.RGB8UI),I===i.UNSIGNED_SHORT&&(G=i.RGB16UI),I===i.UNSIGNED_INT&&(G=i.RGB32UI),I===i.BYTE&&(G=i.RGB8I),I===i.SHORT&&(G=i.RGB16I),I===i.INT&&(G=i.RGB32I)),g===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),I===i.UNSIGNED_INT&&(G=i.RGBA32UI),I===i.BYTE&&(G=i.RGBA8I),I===i.SHORT&&(G=i.RGBA16I),I===i.INT&&(G=i.RGBA32I)),g===i.RGB&&I===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),g===i.RGBA){let ue=Y?jr:Xe.getTransfer(Z);I===i.FLOAT&&(G=i.RGBA32F),I===i.HALF_FLOAT&&(G=i.RGBA16F),I===i.UNSIGNED_BYTE&&(G=ue===tt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(A,g){let I;return A?g===null||g===pi||g===Zi?I=i.DEPTH24_STENCIL8:g===It?I=i.DEPTH32F_STENCIL8:g===Es&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===pi||g===Zi?I=i.DEPTH_COMPONENT24:g===It?I=i.DEPTH_COMPONENT32F:g===Es&&(I=i.DEPTH_COMPONENT16),I}function U(A,g){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Rt&&A.minFilter!==ht?Math.log2(Math.max(g.width,g.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?g.mipmaps.length:1}function E(A){let g=A.target;g.removeEventListener("dispose",E),P(g),g.isVideoTexture&&h.delete(g)}function R(A){let g=A.target;g.removeEventListener("dispose",R),v(g)}function P(A){let g=n.get(A);if(g.__webglInit===void 0)return;let I=A.source,Z=d.get(I);if(Z){let Y=Z[g.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&M(A),Object.keys(Z).length===0&&d.delete(I)}n.remove(A)}function M(A){let g=n.get(A);i.deleteTexture(g.__webglTexture);let I=A.source,Z=d.get(I);delete Z[g.__cacheKey],a.memory.textures--}function v(A){let g=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let Y=0;Y<g.__webglFramebuffer[Z].length;Y++)i.deleteFramebuffer(g.__webglFramebuffer[Z][Y]);else i.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let I=A.textures;for(let Z=0,Y=I.length;Z<Y;Z++){let G=n.get(I[Z]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(I[Z])}n.remove(A)}let C=0;function W(){C=0}function O(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function B(A){let g=[];return g.push(A.wrapS),g.push(A.wrapT),g.push(A.wrapR||0),g.push(A.magFilter),g.push(A.minFilter),g.push(A.anisotropy),g.push(A.internalFormat),g.push(A.format),g.push(A.type),g.push(A.generateMipmaps),g.push(A.premultiplyAlpha),g.push(A.flipY),g.push(A.unpackAlignment),g.push(A.colorSpace),g.join()}function J(A,g){let I=n.get(A);if(A.isVideoTexture&&ne(A),A.isRenderTargetTexture===!1&&A.version>0&&I.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(I,A,g);return}}t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+g)}function k(A,g){let I=n.get(A);if(A.version>0&&I.__version!==A.version){j(I,A,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+g)}function se(A,g){let I=n.get(A);if(A.version>0&&I.__version!==A.version){j(I,A,g);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+g)}function X(A,g){let I=n.get(A);if(A.version>0&&I.__version!==A.version){ce(I,A,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+g)}let oe={[Cn]:i.REPEAT,[sn]:i.CLAMP_TO_EDGE,[Ts]:i.MIRRORED_REPEAT},me={[Rt]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[ki]:i.NEAREST_MIPMAP_LINEAR,[ht]:i.LINEAR,[ys]:i.LINEAR_MIPMAP_NEAREST,[rn]:i.LINEAR_MIPMAP_LINEAR},Te={[Hu]:i.NEVER,[Zu]:i.ALWAYS,[Gu]:i.LESS,[Dh]:i.LEQUAL,[Wu]:i.EQUAL,[Yu]:i.GEQUAL,[Xu]:i.GREATER,[qu]:i.NOTEQUAL};function Re(A,g){if(g.type===It&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===ht||g.magFilter===ys||g.magFilter===ki||g.magFilter===rn||g.minFilter===ht||g.minFilter===ys||g.minFilter===ki||g.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,oe[g.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,oe[g.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,oe[g.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,me[g.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,me[g.minFilter]),g.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Te[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Rt||g.minFilter!==ki&&g.minFilter!==rn||g.type===It&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Le(A,g){let I=!1;A.__webglInit===void 0&&(A.__webglInit=!0,g.addEventListener("dispose",E));let Z=g.source,Y=d.get(Z);Y===void 0&&(Y={},d.set(Z,Y));let G=B(g);if(G!==A.__cacheKey){Y[G]===void 0&&(Y[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),Y[G].usedTimes++;let ue=Y[A.__cacheKey];ue!==void 0&&(Y[A.__cacheKey].usedTimes--,ue.usedTimes===0&&M(g)),A.__cacheKey=G,A.__webglTexture=Y[G].texture}return I}function j(A,g,I){let Z=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Z=i.TEXTURE_3D);let Y=Le(A,g),G=g.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+I);let ue=n.get(G);if(G.version!==ue.__version||Y===!0){t.activeTexture(i.TEXTURE0+I);let ae=Xe.getPrimaries(Xe.workingColorSpace),pe=g.colorSpace===Wn?null:Xe.getPrimaries(g.colorSpace),Ce=g.colorSpace===Wn||ae===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let K=b(g.image,!1,s.maxTextureSize);K=$(g,K);let re=r.convert(g.format,g.colorSpace),fe=r.convert(g.type),ye=w(g.internalFormat,re,fe,g.colorSpace,g.isVideoTexture);Re(Z,g);let de,Ue=g.mipmaps,Ne=g.isVideoTexture!==!0,Ge=ue.__version===void 0||Y===!0,L=G.dataReady,he=U(g,K);if(g.isDepthTexture)ye=x(g.format===ji,g.type),Ge&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,ye,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,ye,K.width,K.height,0,re,fe,null));else if(g.isDataTexture)if(Ue.length>0){Ne&&Ge&&t.texStorage2D(i.TEXTURE_2D,he,ye,Ue[0].width,Ue[0].height);for(let q=0,ee=Ue.length;q<ee;q++)de=Ue[q],Ne?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,de.width,de.height,re,fe,de.data):t.texImage2D(i.TEXTURE_2D,q,ye,de.width,de.height,0,re,fe,de.data);g.generateMipmaps=!1}else Ne?(Ge&&t.texStorage2D(i.TEXTURE_2D,he,ye,K.width,K.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K.width,K.height,re,fe,K.data)):t.texImage2D(i.TEXTURE_2D,0,ye,K.width,K.height,0,re,fe,K.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ne&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,ye,Ue[0].width,Ue[0].height,K.depth);for(let q=0,ee=Ue.length;q<ee;q++)if(de=Ue[q],g.format!==Nt)if(re!==null)if(Ne){if(L)if(g.layerUpdates.size>0){let be=eh(de.width,de.height,g.format,g.type);for(let xe of g.layerUpdates){let Fe=de.data.subarray(xe*be/de.data.BYTES_PER_ELEMENT,(xe+1)*be/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,xe,de.width,de.height,1,re,Fe)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,de.width,de.height,K.depth,re,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,ye,de.width,de.height,K.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,de.width,de.height,K.depth,re,fe,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,ye,de.width,de.height,K.depth,0,re,fe,de.data)}else{Ne&&Ge&&t.texStorage2D(i.TEXTURE_2D,he,ye,Ue[0].width,Ue[0].height);for(let q=0,ee=Ue.length;q<ee;q++)de=Ue[q],g.format!==Nt?re!==null?Ne?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,de.width,de.height,re,de.data):t.compressedTexImage2D(i.TEXTURE_2D,q,ye,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,de.width,de.height,re,fe,de.data):t.texImage2D(i.TEXTURE_2D,q,ye,de.width,de.height,0,re,fe,de.data)}else if(g.isDataArrayTexture)if(Ne){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,ye,K.width,K.height,K.depth),L)if(g.layerUpdates.size>0){let q=eh(K.width,K.height,g.format,g.type);for(let ee of g.layerUpdates){let be=K.data.subarray(ee*q/K.data.BYTES_PER_ELEMENT,(ee+1)*q/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,K.width,K.height,1,re,fe,be)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,fe,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,K.width,K.height,K.depth,0,re,fe,K.data);else if(g.isData3DTexture)Ne?(Ge&&t.texStorage3D(i.TEXTURE_3D,he,ye,K.width,K.height,K.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,fe,K.data)):t.texImage3D(i.TEXTURE_3D,0,ye,K.width,K.height,K.depth,0,re,fe,K.data);else if(g.isFramebufferTexture){if(Ge)if(Ne)t.texStorage2D(i.TEXTURE_2D,he,ye,K.width,K.height);else{let q=K.width,ee=K.height;for(let be=0;be<he;be++)t.texImage2D(i.TEXTURE_2D,be,ye,q,ee,0,re,fe,null),q>>=1,ee>>=1}}else if(Ue.length>0){if(Ne&&Ge){let q=ie(Ue[0]);t.texStorage2D(i.TEXTURE_2D,he,ye,q.width,q.height)}for(let q=0,ee=Ue.length;q<ee;q++)de=Ue[q],Ne?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,re,fe,de):t.texImage2D(i.TEXTURE_2D,q,ye,re,fe,de);g.generateMipmaps=!1}else if(Ne){if(Ge){let q=ie(K);t.texStorage2D(i.TEXTURE_2D,he,ye,q.width,q.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,fe,K)}else t.texImage2D(i.TEXTURE_2D,0,ye,re,fe,K);m(g)&&f(Z),ue.__version=G.version,g.onUpdate&&g.onUpdate(g)}A.__version=g.version}function ce(A,g,I){if(g.image.length!==6)return;let Z=Le(A,g),Y=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+I);let G=n.get(Y);if(Y.version!==G.__version||Z===!0){t.activeTexture(i.TEXTURE0+I);let ue=Xe.getPrimaries(Xe.workingColorSpace),ae=g.colorSpace===Wn?null:Xe.getPrimaries(g.colorSpace),pe=g.colorSpace===Wn||ue===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ce=g.isCompressedTexture||g.image[0].isCompressedTexture,K=g.image[0]&&g.image[0].isDataTexture,re=[];for(let ee=0;ee<6;ee++)!Ce&&!K?re[ee]=b(g.image[ee],!0,s.maxCubemapSize):re[ee]=K?g.image[ee].image:g.image[ee],re[ee]=$(g,re[ee]);let fe=re[0],ye=r.convert(g.format,g.colorSpace),de=r.convert(g.type),Ue=w(g.internalFormat,ye,de,g.colorSpace),Ne=g.isVideoTexture!==!0,Ge=G.__version===void 0||Z===!0,L=Y.dataReady,he=U(g,fe);Re(i.TEXTURE_CUBE_MAP,g);let q;if(Ce){Ne&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ue,fe.width,fe.height);for(let ee=0;ee<6;ee++){q=re[ee].mipmaps;for(let be=0;be<q.length;be++){let xe=q[be];g.format!==Nt?ye!==null?Ne?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,0,0,xe.width,xe.height,ye,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,0,0,xe.width,xe.height,ye,de,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be,Ue,xe.width,xe.height,0,ye,de,xe.data)}}}else{if(q=g.mipmaps,Ne&&Ge){q.length>0&&he++;let ee=ie(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ue,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(K){Ne?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,re[ee].width,re[ee].height,ye,de,re[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ue,re[ee].width,re[ee].height,0,ye,de,re[ee].data);for(let be=0;be<q.length;be++){let Fe=q[be].image[ee].image;Ne?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,0,0,Fe.width,Fe.height,ye,de,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,Ue,Fe.width,Fe.height,0,ye,de,Fe.data)}}else{Ne?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye,de,re[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ue,ye,de,re[ee]);for(let be=0;be<q.length;be++){let xe=q[be];Ne?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,0,0,ye,de,xe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,be+1,Ue,ye,de,xe.image[ee])}}}m(g)&&f(i.TEXTURE_CUBE_MAP),G.__version=Y.version,g.onUpdate&&g.onUpdate(g)}A.__version=g.version}function Me(A,g,I,Z,Y,G){let ue=r.convert(I.format,I.colorSpace),ae=r.convert(I.type),pe=w(I.internalFormat,ue,ae,I.colorSpace),Ce=n.get(g),K=n.get(I);if(K.__renderTarget=g,!Ce.__hasExternalTextures){let re=Math.max(1,g.width>>G),fe=Math.max(1,g.height>>G);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,G,pe,re,fe,g.depth,0,ue,ae,null):t.texImage2D(Y,G,pe,re,fe,0,ue,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),te(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Y,K.__webglTexture,0,z(g)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Y,K.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(A,g,I){if(i.bindRenderbuffer(i.RENDERBUFFER,A),g.depthBuffer){let Z=g.depthTexture,Y=Z&&Z.isDepthTexture?Z.type:null,G=x(g.stencilBuffer,Y),ue=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=z(g);te(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,G,g.width,g.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,G,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,G,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,A)}else{let Z=g.textures;for(let Y=0;Y<Z.length;Y++){let G=Z[Y],ue=r.convert(G.format,G.colorSpace),ae=r.convert(G.type),pe=w(G.internalFormat,ue,ae,G.colorSpace),Ce=z(g);I&&te(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,pe,g.width,g.height):te(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,pe,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,pe,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(A,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(g.depthTexture);Z.__renderTarget=g,(!Z.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),J(g.depthTexture,0);let Y=Z.__webglTexture,G=z(g);if(g.depthTexture.format===Hi)te(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(g.depthTexture.format===ji)te(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Pe(A){let g=n.get(A),I=A.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Z){let Y=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",Y)};Z.addEventListener("dispose",Y),g.__depthDisposeCallback=Y}g.__boundDepthTexture=Z}if(A.depthTexture&&!g.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");De(g.__webglFramebuffer,A)}else if(I){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=i.createRenderbuffer(),_e(g.__webglDepthbuffer[Z],A,!1);else{let Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=g.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,G)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),_e(g.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Y)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(A,g,I){let Z=n.get(A);g!==void 0&&Me(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Pe(A)}function et(A){let g=A.texture,I=n.get(A),Z=n.get(g);A.addEventListener("dispose",R);let Y=A.textures,G=A.isWebGLCubeRenderTarget===!0,ue=Y.length>1;if(ue||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=g.version,a.memory.textures++),G){I.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(g.mipmaps&&g.mipmaps.length>0){I.__webglFramebuffer[ae]=[];for(let pe=0;pe<g.mipmaps.length;pe++)I.__webglFramebuffer[ae][pe]=i.createFramebuffer()}else I.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){I.__webglFramebuffer=[];for(let ae=0;ae<g.mipmaps.length;ae++)I.__webglFramebuffer[ae]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ue)for(let ae=0,pe=Y.length;ae<pe;ae++){let Ce=n.get(Y[ae]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&te(A)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ae=0;ae<Y.length;ae++){let pe=Y[ae];I.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[ae]);let Ce=r.convert(pe.format,pe.colorSpace),K=r.convert(pe.type),re=w(pe.internalFormat,Ce,K,pe.colorSpace,A.isXRRenderTarget===!0),fe=z(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,I.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(I.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g);for(let ae=0;ae<6;ae++)if(g.mipmaps&&g.mipmaps.length>0)for(let pe=0;pe<g.mipmaps.length;pe++)Me(I.__webglFramebuffer[ae][pe],A,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,pe);else Me(I.__webglFramebuffer[ae],A,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(g)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ae=0,pe=Y.length;ae<pe;ae++){let Ce=Y[ae],K=n.get(Ce);t.bindTexture(i.TEXTURE_2D,K.__webglTexture),Re(i.TEXTURE_2D,Ce),Me(I.__webglFramebuffer,A,Ce,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),m(Ce)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ae=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,Z.__webglTexture),Re(ae,g),g.mipmaps&&g.mipmaps.length>0)for(let pe=0;pe<g.mipmaps.length;pe++)Me(I.__webglFramebuffer[pe],A,g,i.COLOR_ATTACHMENT0,ae,pe);else Me(I.__webglFramebuffer,A,g,i.COLOR_ATTACHMENT0,ae,0);m(g)&&f(ae),t.unbindTexture()}A.depthBuffer&&Pe(A)}function Ye(A){let g=A.textures;for(let I=0,Z=g.length;I<Z;I++){let Y=g[I];if(m(Y)){let G=T(A),ue=n.get(Y).__webglTexture;t.bindTexture(G,ue),f(G),t.unbindTexture()}}}let ct=[],S=[];function Q(A){if(A.samples>0){if(te(A)===!1){let g=A.textures,I=A.width,Z=A.height,Y=i.COLOR_BUFFER_BIT,G=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(A),ae=g.length>1;if(ae)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let Ce=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,I,Z,0,0,I,Z,Y,i.NEAREST),c===!0&&(ct.length=0,S.length=0,ct.push(i.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ct.push(G),S.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,S)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let Ce=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let g=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function z(A){return Math.min(s.maxSamples,A.samples)}function te(A){let g=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function ne(A){let g=a.render.frame;h.get(A)!==g&&(h.set(A,g),A.update())}function $(A,g){let I=A.colorSpace,Z=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||I!==pt&&I!==Wn&&(Xe.getTransfer(I)===tt?(Z!==Nt||Y!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),g}function ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=k,this.setTexture3D=se,this.setTextureCube=X,this.rebindTextures=ke,this.setupRenderTarget=et,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=te}function r9(i,e){function t(n,s=Wn){let r,a=Xe.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===It)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Th)return i.RGB;if(n===Nt)return i.RGBA;if(n===Eh)return i.LUMINANCE;if(n===Rh)return i.LUMINANCE_ALPHA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Ch)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===gr||n===_r||n===br||n===xr)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===ja||n===Ka||n===Ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===$a||n===eo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===$a)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===no)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===io)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===so)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===go||n===_o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vr)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===bo||n===xo||n===vo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var No=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Vt=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},a9={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),f=this._getHandJoint(l,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&d>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a9)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},o9=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c9=`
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

}`,Fo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new vt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:o9,fragmentShader:c9,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oo=class extends Zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,_=null,b=new Fo,m=t.getContextAttributes(),f=null,T=null,w=[],x=[],U=new qe,E=null,R=new mt;R.viewport=new je;let P=new mt;P.viewport=new je;let M=[R,P],v=new No,C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=w[j];return ce===void 0&&(ce=new ws,w[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=w[j];return ce===void 0&&(ce=new ws,w[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=w[j];return ce===void 0&&(ce=new ws,w[j]=ce),ce.getHandSpace()};function O(j){let ce=x.indexOf(j.inputSource);if(ce===-1)return;let Me=w[ce];Me!==void 0&&(Me.update(j.inputSource,j.frame,l||a),Me.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let j=0;j<w.length;j++){let ce=x[j];ce!==null&&(x[j]=null,w[j].disconnect(ce))}C=null,W=null,b.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,T=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new In(p.framebufferWidth,p.framebufferHeight,{format:Nt,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ce=null,Me=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?ji:Hi,Me=m.stencil?Zi:pi);let De={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new In(d.textureWidth,d.textureHeight,{format:Nt,type:Pn,depthTexture:new Cr(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function J(j){for(let ce=0;ce<j.removed.length;ce++){let Me=j.removed[ce],_e=x.indexOf(Me);_e>=0&&(x[_e]=null,w[_e].disconnect(Me))}for(let ce=0;ce<j.added.length;ce++){let Me=j.added[ce],_e=x.indexOf(Me);if(_e===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=x.length){x.push(Me),_e=Pe;break}else if(x[Pe]===null){x[Pe]=Me,_e=Pe;break}if(_e===-1)break}let De=w[_e];De&&De.connect(Me)}}let k=new D,se=new D;function X(j,ce,Me){k.setFromMatrixPosition(ce.matrixWorld),se.setFromMatrixPosition(Me.matrixWorld);let _e=k.distanceTo(se),De=ce.projectionMatrix.elements,Pe=Me.projectionMatrix.elements,ke=De[14]/(De[10]-1),et=De[14]/(De[10]+1),Ye=(De[9]+1)/De[5],ct=(De[9]-1)/De[5],S=(De[8]-1)/De[0],Q=(Pe[8]+1)/Pe[0],z=ke*S,te=ke*Q,ne=_e/(-S+Q),$=ne*-S;if(ce.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX($),j.translateZ(ne),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),De[10]===-1)j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let ie=ke+ne,A=et+ne,g=z-$,I=te+(_e-$),Z=Ye*et/A*ie,Y=ct*et/A*ie;j.projectionMatrix.makePerspective(g,I,Z,Y,ie,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function oe(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ce=j.near,Me=j.far;b.texture!==null&&(b.depthNear>0&&(ce=b.depthNear),b.depthFar>0&&(Me=b.depthFar)),v.near=P.near=R.near=ce,v.far=P.far=R.far=Me,(C!==v.near||W!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,W=v.far),R.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;let _e=j.parent,De=v.cameras;oe(v,_e);for(let Pe=0;Pe<De.length;Pe++)oe(De[Pe],_e);De.length===2?X(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),me(j,v,_e)};function me(j,ce,Me){Me===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(Me.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Qi*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(v)};let Te=null;function Re(j,ce){if(h=ce.getViewerPose(l||a),_=ce,h!==null){let Me=h.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let _e=!1;Me.length!==v.cameras.length&&(v.cameras.length=0,_e=!0);for(let Pe=0;Pe<Me.length;Pe++){let ke=Me[Pe],et=null;if(p!==null)et=p.getViewport(ke);else{let ct=u.getViewSubImage(d,ke);et=ct.viewport,Pe===0&&(e.setRenderTargetTextures(T,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(T))}let Ye=M[Pe];Ye===void 0&&(Ye=new mt,Ye.layers.enable(Pe),Ye.viewport=new je,M[Pe]=Ye),Ye.matrix.fromArray(ke.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(ke.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(et.x,et.y,et.width,et.height),Pe===0&&(v.matrix.copy(Ye.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),_e===!0&&v.cameras.push(Ye)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){let Pe=u.getDepthInformation(Me[0]);Pe&&Pe.isValid&&Pe.texture&&b.init(e,Pe,s.renderState)}}for(let Me=0;Me<w.length;Me++){let _e=x[Me],De=w[Me];_e!==null&&De!==void 0&&De.update(_e,ce,l||a)}Te&&Te(j,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),_=null}let Le=new Bh;Le.setAnimationLoop(Re),this.setAnimationLoop=function(j){Te=j},this.dispose=function(){}}},li=new dn,l9=new Be;function h9(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Oh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,w,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,T,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Et&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Et&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=e.get(f),w=T.envMap,x=T.envMapRotation;w&&(m.envMap.value=w,li.copy(x),li.x*=-1,li.y*=-1,li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(l9.makeRotationFromEuler(li)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,T,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Et&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let T=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u9(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,w){let x=w.program;n.uniformBlockBinding(T,x)}function l(T,w){let x=s[T.id];x===void 0&&(_(T),x=h(T),s[T.id]=x,T.addEventListener("dispose",m));let U=w.program;n.updateUBOMapping(T,U);let E=e.render.frame;r[T.id]!==E&&(d(T),r[T.id]=E)}function h(T){let w=u();T.__bindingPointIndex=w;let x=i.createBuffer(),U=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,U,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let w=s[T.id],x=T.uniforms,U=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,R=x.length;E<R;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,v=P.length;M<v;M++){let C=P[M];if(p(C,E,M,U)===!0){let W=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],B=0;for(let J=0;J<O.length;J++){let k=O[J],se=b(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,W+B,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,B),B+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,w,x,U){let E=T.value,R=w+"_"+x;if(U[R]===void 0)return typeof E=="number"||typeof E=="boolean"?U[R]=E:U[R]=E.clone(),!0;{let P=U[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return U[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function _(T){let w=T.uniforms,x=0,U=16;for(let R=0,P=w.length;R<P;R++){let M=Array.isArray(w[R])?w[R]:[w[R]];for(let v=0,C=M.length;v<C;v++){let W=M[v],O=Array.isArray(W.value)?W.value:[W.value];for(let B=0,J=O.length;B<J;B++){let k=O[B],se=b(k),X=x%U,oe=X%se.boundary,me=X+oe;x+=oe,me!==0&&U-me<se.storage&&(x+=U-me),W.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=se.storage}}}let E=x%U;return E>0&&(x+=U-E),T.__size=x,T.__cache={},this}function b(T){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function m(T){let w=T.target;w.removeEventListener("dispose",m);let x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Pr=class{constructor(e={}){let{canvas:t=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=lt,this.toneMapping=Yn,this.toneMappingExposure=1;let x=this,U=!1,E=0,R=0,P=null,M=-1,v=null,C=new je,W=new je,O=null,B=new Ie(0),J=0,k=t.width,se=t.height,X=1,oe=null,me=null,Te=new je(0,0,k,se),Re=new je(0,0,k,se),Le=!1,j=new Cs,ce=!1,Me=!1,_e=new Be,De=new Be,Pe=new D,ke=new je,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function ct(){return P===null?X:1}let S=n;function Q(y,N){return t.getContext(y,N)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",xe,!1),S===null){let N="webgl2";if(S=Q(N,y),S===null)throw Q(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let z,te,ne,$,ie,A,g,I,Z,Y,G,ue,ae,pe,Ce,K,re,fe,ye,de,Ue,Ne,Ge,L;function he(){z=new E1(S),z.init(),Ne=new r9(S,z),te=new y1(S,z,e,Ne),ne=new n9(S,z),te.reverseDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),$=new P1(S),ie=new Gp,A=new s9(S,z,ne,ie,te,Ne,$),g=new S1(x),I=new T1(x),Z=new Fd(S),Ge=new x1(S,Z),Y=new R1(S,Z,$,Ge),G=new L1(S,Y,Z,$),ye=new I1(S,te,A),K=new M1(ie),ue=new Hp(x,g,I,z,te,Ge,K),ae=new h9(x,ie),pe=new Xp,Ce=new Jp(z),fe=new b1(x,g,I,ne,G,p,c),re=new e9(x,G,te),L=new u9(S,$,te,ne),de=new v1(S,z,$),Ue=new C1(S,z,$),$.programs=ue.programs,x.capabilities=te,x.extensions=z,x.properties=ie,x.renderLists=pe,x.shadowMap=re,x.state=ne,x.info=$}he();let q=new Oo(x,S);this.xr=q,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let y=z.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=z.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(k,se,!1))},this.getSize=function(y){return y.set(k,se)},this.setSize=function(y,N,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=y,se=N,t.width=Math.floor(y*X),t.height=Math.floor(N*X),V===!0&&(t.style.width=y+"px",t.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(k*X,se*X).floor()},this.setDrawingBufferSize=function(y,N,V){k=y,se=N,X=V,t.width=Math.floor(y*V),t.height=Math.floor(N*V),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(C)},this.getViewport=function(y){return y.copy(Te)},this.setViewport=function(y,N,V,H){y.isVector4?Te.set(y.x,y.y,y.z,y.w):Te.set(y,N,V,H),ne.viewport(C.copy(Te).multiplyScalar(X).round())},this.getScissor=function(y){return y.copy(Re)},this.setScissor=function(y,N,V,H){y.isVector4?Re.set(y.x,y.y,y.z,y.w):Re.set(y,N,V,H),ne.scissor(W.copy(Re).multiplyScalar(X).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(y){ne.setScissorTest(Le=y)},this.setOpaqueSort=function(y){oe=y},this.setTransparentSort=function(y){me=y},this.getClearColor=function(y){return y.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(y=!0,N=!0,V=!0){let H=0;if(y){let F=!1;if(P!==null){let le=P.texture.format;F=le===rc||le===sc||le===ic}if(F){let le=P.texture.type,ve=le===Pn||le===pi||le===Es||le===Zi||le===ec||le===tc,Se=fe.getClearColor(),we=fe.getClearAlpha(),Oe=Se.r,ze=Se.g,Ae=Se.b;ve?(_[0]=Oe,_[1]=ze,_[2]=Ae,_[3]=we,S.clearBufferuiv(S.COLOR,0,_)):(b[0]=Oe,b[1]=ze,b[2]=Ae,b[3]=we,S.clearBufferiv(S.COLOR,0,b))}else H|=S.COLOR_BUFFER_BIT}N&&(H|=S.DEPTH_BUFFER_BIT),V&&(H|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),pe.dispose(),Ce.dispose(),ie.dispose(),g.dispose(),I.dispose(),G.dispose(),Ge.dispose(),L.dispose(),ue.dispose(),q.dispose(),q.removeEventListener("sessionstart",Xc),q.removeEventListener("sessionend",qc),ii.stop()};function ee(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let y=$.autoReset,N=re.enabled,V=re.autoUpdate,H=re.needsUpdate,F=re.type;he(),$.autoReset=y,re.enabled=N,re.autoUpdate=V,re.needsUpdate=H,re.type=F}function xe(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Fe(y){let N=y.target;N.removeEventListener("dispose",Fe),st(N)}function st(y){St(y),ie.remove(y)}function St(y){let N=ie.get(y).programs;N!==void 0&&(N.forEach(function(V){ue.releaseProgram(V)}),y.isShaderMaterial&&ue.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,V,H,F,le){N===null&&(N=et);let ve=F.isMesh&&F.matrixWorld.determinant()<0,Se=eu(y,N,V,H,F);ne.setMaterial(H,ve);let we=V.index,Oe=1;if(H.wireframe===!0){if(we=Y.getWireframeAttribute(V),we===void 0)return;Oe=2}let ze=V.drawRange,Ae=V.attributes.position,Ze=ze.start*Oe,nt=(ze.start+ze.count)*Oe;le!==null&&(Ze=Math.max(Ze,le.start*Oe),nt=Math.min(nt,(le.start+le.count)*Oe)),we!==null?(Ze=Math.max(Ze,0),nt=Math.min(nt,we.count)):Ae!=null&&(Ze=Math.max(Ze,0),nt=Math.min(nt,Ae.count));let rt=nt-Ze;if(rt<0||rt===1/0)return;Ge.setup(F,H,Se,V,we);let Ut,Ke=de;if(we!==null&&(Ut=Z.get(we),Ke=Ue,Ke.setIndex(Ut)),F.isMesh)H.wireframe===!0?(ne.setLineWidth(H.wireframeLinewidth*ct()),Ke.setMode(S.LINES)):Ke.setMode(S.TRIANGLES);else if(F.isLine){let Ee=H.linewidth;Ee===void 0&&(Ee=1),ne.setLineWidth(Ee*ct()),F.isLineSegments?Ke.setMode(S.LINES):F.isLineLoop?Ke.setMode(S.LINE_LOOP):Ke.setMode(S.LINE_STRIP)}else F.isPoints?Ke.setMode(S.POINTS):F.isSprite&&Ke.setMode(S.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ke.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))Ke.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ee=F._multiDrawStarts,_n=F._multiDrawCounts,Je=F._multiDrawCount,Qt=we?Z.get(we).bytesPerElement:1,Si=ie.get(H).currentProgram.getUniforms();for(let Bt=0;Bt<Je;Bt++)Si.setValue(S,"_gl_DrawID",Bt),Ke.render(Ee[Bt]/Qt,_n[Bt])}else if(F.isInstancedMesh)Ke.renderInstances(Ze,rt,F.count);else if(V.isInstancedBufferGeometry){let Ee=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_n=Math.min(V.instanceCount,Ee);Ke.renderInstances(Ze,rt,_n)}else Ke.render(Ze,rt)};function Qe(y,N,V){y.transparent===!0&&y.side===Tt&&y.forceSinglePass===!1?(y.side=Et,y.needsUpdate=!0,Hs(y,N,V),y.side=qt,y.needsUpdate=!0,Hs(y,N,V),y.side=Tt):Hs(y,N,V)}this.compile=function(y,N,V=null){V===null&&(V=y),f=Ce.get(V),f.init(N),w.push(f),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),y!==V&&y.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let H=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let le=F.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let Se=le[ve];Qe(Se,V,F),H.add(Se)}else Qe(le,V,F),H.add(le)}),w.pop(),f=null,H},this.compileAsync=function(y,N,V=null){let H=this.compile(y,N,V);return new Promise(F=>{function le(){if(H.forEach(function(ve){ie.get(ve).currentProgram.isReady()&&H.delete(ve)}),H.size===0){F(y);return}setTimeout(le,10)}z.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Jt=null;function gn(y){Jt&&Jt(y)}function Xc(){ii.stop()}function qc(){ii.start()}let ii=new Bh;ii.setAnimationLoop(gn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(y){Jt=y,q.setAnimationLoop(y),y===null?ii.stop():ii.start()},q.addEventListener("sessionstart",Xc),q.addEventListener("sessionend",qc),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,N,P),f=Ce.get(y,w.length),f.init(N),w.push(f),De.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),j.setFromProjectionMatrix(De),Me=this.localClippingEnabled,ce=K.init(this.clippingPlanes,Me),m=pe.get(y,T.length),m.init(),T.push(m),q.enabled===!0&&q.isPresenting===!0){let le=x.xr.getDepthSensingMesh();le!==null&&sa(le,N,-1/0,x.sortObjects)}sa(y,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(oe,me),Ye=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ye&&fe.addToRenderList(m,y),this.info.render.frame++,ce===!0&&K.beginShadows();let V=f.state.shadowsArray;re.render(V,y,N),ce===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){let le=N.cameras;if(F.length>0)for(let ve=0,Se=le.length;ve<Se;ve++){let we=le[ve];Zc(H,F,y,we)}Ye&&fe.render(y);for(let ve=0,Se=le.length;ve<Se;ve++){let we=le[ve];Yc(m,y,we,we.viewport)}}else F.length>0&&Zc(H,F,y,N),Ye&&fe.render(y),Yc(m,y,N);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(x,y,N),Ge.resetDefaultState(),M=-1,v=null,w.pop(),w.length>0?(f=w[w.length-1],ce===!0&&K.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function sa(y,N,V,H){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||j.intersectsSprite(y)){H&&ke.setFromMatrixPosition(y.matrixWorld).applyMatrix4(De);let ve=G.update(y),Se=y.material;Se.visible&&m.push(y,ve,Se,V,ke.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||j.intersectsObject(y))){let ve=G.update(y),Se=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ke.copy(y.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ke.copy(ve.boundingSphere.center)),ke.applyMatrix4(y.matrixWorld).applyMatrix4(De)),Array.isArray(Se)){let we=ve.groups;for(let Oe=0,ze=we.length;Oe<ze;Oe++){let Ae=we[Oe],Ze=Se[Ae.materialIndex];Ze&&Ze.visible&&m.push(y,ve,Ze,V,ke.z,Ae)}}else Se.visible&&m.push(y,ve,Se,V,ke.z,null)}}let le=y.children;for(let ve=0,Se=le.length;ve<Se;ve++)sa(le[ve],N,V,H)}function Yc(y,N,V,H){let F=y.opaque,le=y.transmissive,ve=y.transparent;f.setupLightsView(V),ce===!0&&K.setGlobalState(x.clippingPlanes,V),H&&ne.viewport(C.copy(H)),F.length>0&&Vs(F,N,V),le.length>0&&Vs(le,N,V),ve.length>0&&Vs(ve,N,V),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Zc(y,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new In(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?jt:Pn,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let le=f.state.transmissionRenderTarget[H.id],ve=H.viewport||C;le.setSize(ve.z,ve.w);let Se=x.getRenderTarget();x.setRenderTarget(le),x.getClearColor(B),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),Ye&&fe.render(V);let we=x.toneMapping;x.toneMapping=Yn;let Oe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),ce===!0&&K.setGlobalState(x.clippingPlanes,H),Vs(y,V,H),A.updateMultisampleRenderTarget(le),A.updateRenderTargetMipmap(le),z.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ae=0,Ze=N.length;Ae<Ze;Ae++){let nt=N[Ae],rt=nt.object,Ut=nt.geometry,Ke=nt.material,Ee=nt.group;if(Ke.side===Tt&&rt.layers.test(H.layers)){let _n=Ke.side;Ke.side=Et,Ke.needsUpdate=!0,jc(rt,V,H,Ut,Ke,Ee),Ke.side=_n,Ke.needsUpdate=!0,ze=!0}}ze===!0&&(A.updateMultisampleRenderTarget(le),A.updateRenderTargetMipmap(le))}x.setRenderTarget(Se),x.setClearColor(B,J),Oe!==void 0&&(H.viewport=Oe),x.toneMapping=we}function Vs(y,N,V){let H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,le=y.length;F<le;F++){let ve=y[F],Se=ve.object,we=ve.geometry,Oe=H===null?ve.material:H,ze=ve.group;Se.layers.test(V.layers)&&jc(Se,N,V,we,Oe,ze)}}function jc(y,N,V,H,F,le){y.onBeforeRender(x,N,V,H,F,le),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(x,N,V,H,y,le),F.transparent===!0&&F.side===Tt&&F.forceSinglePass===!1?(F.side=Et,F.needsUpdate=!0,x.renderBufferDirect(V,N,H,F,y,le),F.side=qt,F.needsUpdate=!0,x.renderBufferDirect(V,N,H,F,y,le),F.side=Tt):x.renderBufferDirect(V,N,H,F,y,le),y.onAfterRender(x,N,V,H,F,le)}function Hs(y,N,V){N.isScene!==!0&&(N=et);let H=ie.get(y),F=f.state.lights,le=f.state.shadowsArray,ve=F.state.version,Se=ue.getParameters(y,F.state,le,N,V),we=ue.getProgramCacheKey(Se),Oe=H.programs;H.environment=y.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(y.isMeshStandardMaterial?I:g).get(y.envMap||H.environment),H.envMapRotation=H.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",Fe),Oe=new Map,H.programs=Oe);let ze=Oe.get(we);if(ze!==void 0){if(H.currentProgram===ze&&H.lightsStateVersion===ve)return Jc(y,Se),ze}else Se.uniforms=ue.getUniforms(y),y.onBeforeCompile(Se,x),ze=ue.acquireProgram(Se,we),Oe.set(we,ze),H.uniforms=Se.uniforms;let Ae=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ae.clippingPlanes=K.uniform),Jc(y,Se),H.needsLights=nu(y),H.lightsStateVersion=ve,H.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=ze,H.uniformsList=null,ze}function Kc(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Wi.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Jc(y,N){let V=ie.get(y);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function eu(y,N,V,H,F){N.isScene!==!0&&(N=et),A.resetTextureUnits();let le=N.fog,ve=H.isMeshStandardMaterial?N.environment:null,Se=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:pt,we=(H.isMeshStandardMaterial?I:g).get(H.envMap||ve),Oe=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!V.morphAttributes.position,Ze=!!V.morphAttributes.normal,nt=!!V.morphAttributes.color,rt=Yn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(rt=x.toneMapping);let Ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ke=Ut!==void 0?Ut.length:0,Ee=ie.get(H),_n=f.state.lights;if(ce===!0&&(Me===!0||y!==v)){let Wt=y===v&&H.id===M;K.setState(H,y,Wt)}let Je=!1;H.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==_n.state.version||Ee.outputColorSpace!==Se||F.isBatchedMesh&&Ee.batching===!1||!F.isBatchedMesh&&Ee.batching===!0||F.isBatchedMesh&&Ee.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ee.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ee.instancing===!1||!F.isInstancedMesh&&Ee.instancing===!0||F.isSkinnedMesh&&Ee.skinning===!1||!F.isSkinnedMesh&&Ee.skinning===!0||F.isInstancedMesh&&Ee.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ee.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ee.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ee.instancingMorph===!1&&F.morphTexture!==null||Ee.envMap!==we||H.fog===!0&&Ee.fog!==le||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==K.numPlanes||Ee.numIntersection!==K.numIntersection)||Ee.vertexAlphas!==Oe||Ee.vertexTangents!==ze||Ee.morphTargets!==Ae||Ee.morphNormals!==Ze||Ee.morphColors!==nt||Ee.toneMapping!==rt||Ee.morphTargetsCount!==Ke)&&(Je=!0):(Je=!0,Ee.__version=H.version);let Qt=Ee.currentProgram;Je===!0&&(Qt=Hs(H,N,F));let Si=!1,Bt=!1,ls=!1,at=Qt.getUniforms(),hn=Ee.uniforms;if(ne.useProgram(Qt.program)&&(Si=!0,Bt=!0,ls=!0),H.id!==M&&(M=H.id,Bt=!0),Si||v!==y){ne.buffers.depth.getReversed()?(_e.copy(y.projectionMatrix),fd(_e),pd(_e),at.setValue(S,"projectionMatrix",_e)):at.setValue(S,"projectionMatrix",y.projectionMatrix),at.setValue(S,"viewMatrix",y.matrixWorldInverse);let Fn=at.map.cameraPosition;Fn!==void 0&&Fn.setValue(S,Pe.setFromMatrixPosition(y.matrixWorld)),te.logarithmicDepthBuffer&&at.setValue(S,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&at.setValue(S,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Bt=!0,ls=!0)}if(F.isSkinnedMesh){at.setOptional(S,F,"bindMatrix"),at.setOptional(S,F,"bindMatrixInverse");let Wt=F.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),at.setValue(S,"boneTexture",Wt.boneTexture,A))}F.isBatchedMesh&&(at.setOptional(S,F,"batchingTexture"),at.setValue(S,"batchingTexture",F._matricesTexture,A),at.setOptional(S,F,"batchingIdTexture"),at.setValue(S,"batchingIdTexture",F._indirectTexture,A),at.setOptional(S,F,"batchingColorTexture"),F._colorsTexture!==null&&at.setValue(S,"batchingColorTexture",F._colorsTexture,A));let hs=V.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&ye.update(F,V,Qt),(Bt||Ee.receiveShadow!==F.receiveShadow)&&(Ee.receiveShadow=F.receiveShadow,at.setValue(S,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(hn.envMap.value=we,hn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),Bt&&(at.setValue(S,"toneMappingExposure",x.toneMappingExposure),Ee.needsLights&&tu(hn,ls),le&&H.fog===!0&&ae.refreshFogUniforms(hn,le),ae.refreshMaterialUniforms(hn,H,X,se,f.state.transmissionRenderTarget[y.id]),Wi.upload(S,Kc(Ee),hn,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Wi.upload(S,Kc(Ee),hn,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&at.setValue(S,"center",F.center),at.setValue(S,"modelViewMatrix",F.modelViewMatrix),at.setValue(S,"normalMatrix",F.normalMatrix),at.setValue(S,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Wt=H.uniformsGroups;for(let Fn=0,On=Wt.length;Fn<On;Fn++){let Qc=Wt[Fn];L.update(Qc,Qt),L.bind(Qc,Qt)}}return Qt}function tu(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function nu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,N,V){ie.get(y.texture).__webglTexture=N,ie.get(y.depthTexture).__webglTexture=V;let H=ie.get(y);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){let V=ie.get(y);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,V=0){P=y,E=N,R=V;let H=!0,F=null,le=!1,ve=!1;if(y){let we=ie.get(y);if(we.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(S.FRAMEBUFFER,null),H=!1;else if(we.__webglFramebuffer===void 0)A.setupRenderTarget(y);else if(we.__hasExternalTextures)A.rebindTextures(y,ie.get(y.texture).__webglTexture,ie.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ae=y.depthTexture;if(we.__boundDepthTexture!==Ae){if(Ae!==null&&ie.has(Ae)&&(y.width!==Ae.image.width||y.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(y)}}let Oe=y.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ve=!0);let ze=ie.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?F=ze[N][V]:F=ze[N],le=!0):y.samples>0&&A.useMultisampledRTT(y)===!1?F=ie.get(y).__webglMultisampledFramebuffer:Array.isArray(ze)?F=ze[V]:F=ze,C.copy(y.viewport),W.copy(y.scissor),O=y.scissorTest}else C.copy(Te).multiplyScalar(X).floor(),W.copy(Re).multiplyScalar(X).floor(),O=Le;if(ne.bindFramebuffer(S.FRAMEBUFFER,F)&&H&&ne.drawBuffers(y,F),ne.viewport(C),ne.scissor(W),ne.setScissorTest(O),le){let we=ie.get(y.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+N,we.__webglTexture,V)}else if(ve){let we=ie.get(y.texture),Oe=N||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,we.__webglTexture,V||0,Oe)}M=-1},this.readRenderTargetPixels=function(y,N,V,H,F,le,ve){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){ne.bindFramebuffer(S.FRAMEBUFFER,Se);try{let we=y.texture,Oe=we.format,ze=we.type;if(!te.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-H&&V>=0&&V<=y.height-F&&S.readPixels(N,V,H,F,Ne.convert(Oe),Ne.convert(ze),le)}finally{let we=P!==null?ie.get(P).__webglFramebuffer:null;ne.bindFramebuffer(S.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(y,N,V,H,F,le,ve){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){let we=y.texture,Oe=we.format,ze=we.type;if(!te.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-H&&V>=0&&V<=y.height-F){ne.bindFramebuffer(S.FRAMEBUFFER,Se);let Ae=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Ae),S.bufferData(S.PIXEL_PACK_BUFFER,le.byteLength,S.STREAM_READ),S.readPixels(N,V,H,F,Ne.convert(Oe),Ne.convert(ze),0);let Ze=P!==null?ie.get(P).__webglFramebuffer:null;ne.bindFramebuffer(S.FRAMEBUFFER,Ze);let nt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await dd(S,nt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Ae),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,le),S.deleteBuffer(Ae),S.deleteSync(nt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,V=0){y.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);let H=Math.pow(2,-V),F=Math.floor(y.image.width*H),le=Math.floor(y.image.height*H),ve=N!==null?N.x:0,Se=N!==null?N.y:0;A.setTexture2D(y,0),S.copyTexSubImage2D(S.TEXTURE_2D,V,0,0,ve,Se,F,le),ne.unbindTexture()},this.copyTextureToTexture=function(y,N,V=null,H=null,F=0){y.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,y=arguments[1],N=arguments[2],F=arguments[3]||0,V=null);let le,ve,Se,we,Oe,ze,Ae,Ze,nt,rt=y.isCompressedTexture?y.mipmaps[F]:y.image;V!==null?(le=V.max.x-V.min.x,ve=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,we=V.min.x,Oe=V.min.y,ze=V.isBox3?V.min.z:0):(le=rt.width,ve=rt.height,Se=rt.depth||1,we=0,Oe=0,ze=0),H!==null?(Ae=H.x,Ze=H.y,nt=H.z):(Ae=0,Ze=0,nt=0);let Ut=Ne.convert(N.format),Ke=Ne.convert(N.type),Ee;N.isData3DTexture?(A.setTexture3D(N,0),Ee=S.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Ee=S.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Ee=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,N.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,N.unpackAlignment);let _n=S.getParameter(S.UNPACK_ROW_LENGTH),Je=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Qt=S.getParameter(S.UNPACK_SKIP_PIXELS),Si=S.getParameter(S.UNPACK_SKIP_ROWS),Bt=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,rt.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,rt.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,we),S.pixelStorei(S.UNPACK_SKIP_ROWS,Oe),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ze);let ls=y.isDataArrayTexture||y.isData3DTexture,at=N.isDataArrayTexture||N.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let hn=ie.get(y),hs=ie.get(N),Wt=ie.get(hn.__renderTarget),Fn=ie.get(hs.__renderTarget);ne.bindFramebuffer(S.READ_FRAMEBUFFER,Wt.__webglFramebuffer),ne.bindFramebuffer(S.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<Se;On++)ls&&S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ie.get(y).__webglTexture,F,ze+On),y.isDepthTexture?(at&&S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ie.get(N).__webglTexture,F,nt+On),S.blitFramebuffer(we,Oe,le,ve,Ae,Ze,le,ve,S.DEPTH_BUFFER_BIT,S.NEAREST)):at?S.copyTexSubImage3D(Ee,F,Ae,Ze,nt+On,we,Oe,le,ve):S.copyTexSubImage2D(Ee,F,Ae,Ze,nt+On,we,Oe,le,ve);ne.bindFramebuffer(S.READ_FRAMEBUFFER,null),ne.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else at?y.isDataTexture||y.isData3DTexture?S.texSubImage3D(Ee,F,Ae,Ze,nt,le,ve,Se,Ut,Ke,rt.data):N.isCompressedArrayTexture?S.compressedTexSubImage3D(Ee,F,Ae,Ze,nt,le,ve,Se,Ut,rt.data):S.texSubImage3D(Ee,F,Ae,Ze,nt,le,ve,Se,Ut,Ke,rt):y.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,F,Ae,Ze,le,ve,Ut,Ke,rt.data):y.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,F,Ae,Ze,rt.width,rt.height,Ut,rt.data):S.texSubImage2D(S.TEXTURE_2D,F,Ae,Ze,le,ve,Ut,Ke,rt);S.pixelStorei(S.UNPACK_ROW_LENGTH,_n),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Je),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Qt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Si),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Bt),F===0&&N.generateMipmaps&&S.generateMipmap(Ee),ne.unbindTexture()},this.copyTextureToTexture3D=function(y,N,V=null,H=null,F=0){return y.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,y=arguments[2],N=arguments[3],F=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,V,H,F)},this.initRenderTarget=function(y){ie.get(y).__webglFramebuffer===void 0&&A.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?A.setTextureCube(y,0):y.isData3DTexture?A.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?A.setTexture2DArray(y,0):A.setTexture2D(y,0),ne.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,ne.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var Ir=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yo,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ct=new D,Is=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var th=new D,nh=new je,ih=new je,d9=new D,sh=new Be,lr=new D,Da=new Ht,rh=new Be,Ua=new $i,Lr=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sl,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lr),this.boundingBox.expandByPoint(lr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lr),this.boundingSphere.expandByPoint(lr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(s),e.ray.intersectsSphere(Da)!==!1&&(rh.copy(s).invert(),Ua.copy(e.ray).applyMatrix4(rh),!(this.boundingBox!==null&&Ua.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ua)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ou?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nh.fromBufferAttribute(s.attributes.skinIndex,e),ih.fromBufferAttribute(s.attributes.skinWeight,e),th.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ih.getComponent(r);if(a!==0){let o=nh.getComponent(r);sh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(d9.copy(th).applyMatrix4(sh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ls=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},_i=class extends vt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Rt,h=Rt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ah=new Be,f9=new Be,Dr=class i{constructor(e=[],t=[]){this.uuid=an(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:f9;ah.multiplyMatrices(o,t[r]),ah.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _i(t,e,e,Nt,It);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ls),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},bi=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bi=new Be,oh=new Be,hr=[],ch=new Yt,p9=new Be,ms=new ot,gs=new Ht,Ur=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p9)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),ch.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),gs.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),oh.multiplyMatrices(n,Bi),ms.matrixWorld=oh,ms.raycast(e,hr);for(let a=0,o=hr.length;a<o;a++){let c=hr[a];c.instanceId=r,c.object=this,t.push(c)}hr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _i(new Float32Array(s*this.count),s,this.count,nc,It));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ds=class extends Ft{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nr=new D,Fr=new D,lh=new Be,_s=new $i,ur=new Ht,Na=new D,hh=new D,is=class extends ut{constructor(e=new Mt,t=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Nr.fromBufferAttribute(t,s-1),Fr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Nr.distanceTo(Fr);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),ur.radius+=r,e.ray.intersectsSphere(ur)===!1)return;lh.copy(s).invert(),_s.copy(e.ray).applyMatrix4(lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let b=p,m=_-1;b<m;b+=l){let f=h.getX(b),T=h.getX(b+1),w=dr(this,e,_s,c,f,T);w&&t.push(w)}if(this.isLineLoop){let b=h.getX(_-1),m=h.getX(p),f=dr(this,e,_s,c,b,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let b=p,m=_-1;b<m;b+=l){let f=dr(this,e,_s,c,b,b+1);f&&t.push(f)}if(this.isLineLoop){let b=dr(this,e,_s,c,_-1,p);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Nr.fromBufferAttribute(a,s),Fr.fromBufferAttribute(a,r),t.distanceSqToSegment(Nr,Fr,Na,hh)>n)return;Na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Na);if(!(c<e.near||c>e.far))return{distance:c,point:hh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var uh=new D,dh=new D,Or=class extends is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uh.fromBufferAttribute(t,s),dh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uh.distanceTo(dh);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Br=class extends is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends Ft{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fh=new Be,Bo=new $i,fr=new Ht,pr=new D,kr=class extends ut{constructor(e=new Mt,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(s),fr.radius+=r,e.ray.intersectsSphere(fr)===!1)return;fh.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(fh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let _=d,b=p;_<b;_++){let m=l.getX(_);pr.fromBufferAttribute(u,m),ph(pr,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,b=p;_<b;_++)pr.fromBufferAttribute(u,_),ph(pr,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ph(i,e,t,n,s,r,a){let o=Bo.distanceSqToPoint(i);if(o<t){let c=new D;Bo.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ns=class extends vt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zr=class extends Ft{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Ie(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var on=class extends Ft{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gt=class extends on{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function mr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m9(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function g9(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Gh(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var jn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends jn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case al:r=e,o=2*t-n;break;case ol:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case al:a=e,c=2*n-t;break;case ol:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),b=_*_,m=b*_,f=-d*m+2*d*b-d*_,T=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*_+1,w=(-1-p)*m+(1.5+p)*b+.5*_,x=p*m-p*b;for(let U=0;U!==o;++U)r[U]=f*a[h+U]+T*a[l+U]+w*a[c+U]+x*a[u+U];return r}},zo=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Vo=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ki:t=this.InterpolantFactoryMethodDiscrete;break;case Ji:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ki;case this.InterpolantFactoryMethodLinear:return Ji;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&m9(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let _=0;_!==n;++_){let b=t[u+_];if(b!==t[d+_]||b!==t[p+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=Ji;var Kn=class extends Zt{constructor(e,t,n){super(e,t,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Ki;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Zt{};Vr.prototype.ValueTypeName="color";var Ln=class extends Zt{};Ln.prototype.ValueTypeName="number";var Ho=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Lt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Dn=class extends Zt{InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};Dn.prototype.ValueTypeName="quaternion";Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Zt{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Ki;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Un=class extends Zt{};Un.prototype.ValueTypeName="vector";var Hr=class{constructor(e="",t=-1,n=[],s=Bu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=an(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(b9(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Zt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=g9(c);c=mh(c,1,h),l=mh(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ln(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,_,b){if(p.length!==0){let m=[],f=[];Gh(p,m,f,_),m.length!==0&&b.push(new u(d,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},_;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let b=0;b<d[_].morphTargets.length;b++)p[d[_].morphTargets[b]]=-1;for(let b in p){let m=[],f=[];for(let T=0;T!==d[_].morphTargets.length;++T){let w=d[_];m.push(w.time),f.push(w.morphTarget===b?1:0)}s.push(new Ln(".morphTargetInfluence["+b+"]",m,f))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n(Un,p+".position",d,"pos",s),n(Dn,p+".quaternion",d,"rot",s),n(Un,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function _9(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ln;case"vector":case"vector2":case"vector3":case"vector4":return Un;case"color":return Vr;case"quaternion":return Dn;case"bool":case"boolean":return Kn;case"string":return Jn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function b9(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_9(i.type);if(i.times===void 0){let t=[],n=[];Gh(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Xn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],_=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},x9=new Go,pn=class{constructor(e){this.manager=e!==void 0?e:x9,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sn={},Wo=class extends Error{constructor(e,t){super(e),this.response=t}},ss=class extends pn{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Xn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Sn[e]!==void 0){Sn[e].push({onLoad:t,onProgress:n,onError:s});return}Sn[e]=[],Sn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Sn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,_=p!==0,b=0,m=new ReadableStream({start(f){T();function T(){u.read().then(({done:w,value:x})=>{if(w)f.close();else{b+=x.byteLength;let U=new ProgressEvent("progress",{lengthComputable:_,loaded:b,total:p});for(let E=0,R=h.length;E<R;E++){let P=h[E];P.onProgress&&P.onProgress(U)}f.enqueue(x),T()}},w=>{f.error(w)})}}});return new Response(m)}else throw new Wo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(_=>p.decode(_))}}}).then(l=>{Xn.add(e,l);let h=Sn[e];delete Sn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Sn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Sn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Xo=class extends pn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xn.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Rs("img");function c(){h(),Xn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Gr=class extends pn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new _i,o=new ss(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:sn,a.wrapT=l.wrapT!==void 0?l.wrapT:sn,a.magFilter=l.magFilter!==void 0?l.magFilter:ht,a.minFilter=l.minFilter!==void 0?l.minFilter:ht,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=rn),l.mipmapCount===1&&(a.minFilter=ht),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,s),a}},xi=class extends pn{constructor(e){super(e)}load(e,t,n,s){let r=new vt,a=new Xo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Fs=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Fa=new Be,gh=new D,_h=new D,Os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(gh),_h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_h),t.updateMatrixWorld(),Fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qo=class extends Os{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Qi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Wr=class extends Fs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bh=new Be,bs=new D,Oa=new D,Yo=class extends Os{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bs.setFromMatrixPosition(e.matrixWorld),n.position.copy(bs),Oa.copy(n.position),Oa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Oa),n.updateMatrixWorld(),s.makeTranslation(-bs.x,-bs.y,-bs.z),bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh)}},Xr=class extends Fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zo=class extends Os{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Zo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qn=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qr=class extends pn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xn.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xn.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Xn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Xn.add(e,c),r.manager.itemStart(e)}};var cc="\\[\\]\\.:\\/",v9=new RegExp("["+cc+"]","g"),lc="[^"+cc+"]",y9="[^"+cc.replace("\\.","")+"]",M9=/((?:WC+[\/:])*)/.source.replace("WC",lc),S9=/(WCOD+)?/.source.replace("WCOD",y9),w9=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),A9=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),T9=new RegExp("^"+M9+S9+w9+A9+"$"),E9=["material","materials","bones","map"],jo=class{constructor(e,t,n){let s=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},it=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v9,"")}static parseTrackName(e){let t=T9.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E9.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=jo;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y9=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function hc(i,e){if(e===Ih)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Bs||e===Zr){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Bs)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Jr=class extends pn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _c(t)}),this.register(function(t){return new bc(t)}),this.register(function(t){return new Ec(t)}),this.register(function(t){return new Rc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new vc(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new wc(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new Tc(t)}),this.register(function(t){return new Ac(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new Pc(t)}),this.register(function(t){return new Ic(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Qn.extractUrlBase(e);a=Qn.resolveURL(l,this.path)}else a=Qn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ss(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Zh){try{a[We.KHR_BINARY_GLTF]=new Lc(e)}catch(u){s&&s(u);return}r=JSON.parse(a[We.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new kc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case We.KHR_MATERIALS_UNLIT:a[u]=new mc;break;case We.KHR_DRACO_MESH_COMPRESSION:a[u]=new Dc(r,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:a[u]=new Uc;break;case We.KHR_MESH_QUANTIZATION:a[u]=new Nc;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function R9(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pc=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ie(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],pt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xr(h),l.distance=u;break;case"spot":l=new Wr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Nn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},mc=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],pt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(s)}},gc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_c=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new qe(o,o)}return Promise.all(r)}},bc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},xc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},vc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],pt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,lt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},yc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Mc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(o[0],o[1],o[2],pt),Promise.all(r)}},Sc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(o[0],o[1],o[2],pt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,lt)),Promise.all(r)}},Ac=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Tc=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Ec=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Rc=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Cc=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pc=class{constructor(e){this.name=We.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},Ic=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Kt.TRIANGLES&&l.mode!==Kt.TRIANGLE_STRIP&&l.mode!==Kt.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let _ of u){let b=new Be,m=new D,f=new Lt,T=new D(1,1,1),w=new Ur(_.geometry,_.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,x),c.SCALE&&T.fromBufferAttribute(c.SCALE,x),w.setMatrixAt(x,b.compose(m,f,T));for(let x in c)if(x==="_COLOR_0"){let U=c[x];w.instanceColor=new bi(U.array,U.itemSize,U.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&_.geometry.setAttribute(x,c[x]);ut.prototype.copy.call(w,_),this.parser.assignFinalMaterial(w),p.push(w)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Zh="glTF",zs=12,Wh={JSON:1313821514,BIN:5130562},Lc=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-zs,r=new DataView(e,zs),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Wh.JSON){let l=new Uint8Array(e,zs+a,o);this.content=n.decode(l)}else if(c===Wh.BIN){let l=zs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Oc[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Oc[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=os[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let _ in p.attributes){let b=p.attributes[_],m=c[_];m!==void 0&&(b.normalized=m)}u(p)},o,l,pt,d)})})}},Uc=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Nc=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},Qr=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,_=e*l,b=_-l,m=-2*p+3*d,f=p-d,T=1-m,w=f-d+u;for(let x=0;x!==o;x++){let U=a[b+x+o],E=a[b+x+c]*h,R=a[_+x+o],P=a[_+x]*h;r[x]=T*U+w*E+m*R+f*P}return r}},C9=new Lt,Fc=class extends Qr{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return C9.fromArray(r).normalize().toArray(r),r}},Kt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},os={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xh={9728:Rt,9729:ht,9984:Qo,9985:ys,9986:ki,9987:rn},qh={33071:sn,33648:Ts,10497:Cn},uc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$n={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},P9={CUBICSPLINE:void 0,LINEAR:Ji,STEP:Ki},dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function I9(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new on({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qt})),i.DefaultMaterial}function vi(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Nn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function L9(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function D9(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function U9(i){let e,t=i.extensions&&i.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fc(t.attributes):e=i.indices+":"+fc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+fc(i.targets[n]);return e}function fc(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Bc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N9(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var F9=new Be,kc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new R9,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new xi(this.options.manager):this.textureLoader=new qr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ss(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return vi(r,o,s),Nn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Qn.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=uc[s.type],o=os[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new gt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=uc[s.type],l=os[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,b,m;if(p&&p!==u){let f=Math.floor(d/p),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,w=t.cache.get(T);w||(b=new l(o,f*p,s.count*p/h),w=new Ps(b,p/h),t.cache.add(T,w)),m=new Is(w,c,d%p/h,_)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new gt(b,c,_);if(s.sparse!==void 0){let f=uc.SCALAR,T=os[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,U=new T(a[1],w,s.sparse.count*f),E=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,P=U.length;R<P;R++){let M=U[R];if(m.setX(M,E[R*c]),c>=2&&m.setY(M,E[R*c+1]),c>=3&&m.setZ(M,E[R*c+2]),c>=4&&m.setW(M,E[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Xh[d.magFilter]||ht,h.minFilter=Xh[d.minFilter]||rn,h.wrapS=qh[d.wrapS]||Cn,h.wrapT=qh[d.wrapT]||Cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rt&&h.minFilter!==ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(b){let m=new vt(b);m.needsUpdate=!0,d(m)}),t.load(Qn.resolveURL(u,r.path),_,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Nn(u,a),u.userData.mimeType=a.mimeType||N9(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[We.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Us,Ft.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ds,Ft.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return on}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[We.KHR_MATERIALS_UNLIT]){let u=s[We.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],pt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,lt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Tt);let h=r.alphaMode||dc.OPAQUE;if(h===dc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===dc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new qe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ot){let u=r.emissiveFactor;o.emissive=new Ie().setRGB(u[0],u[1],u[2],pt)}return r.emissiveTexture!==void 0&&a!==Ot&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,lt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Nn(u,r),t.associations.set(u,{materials:e}),r.extensions&&vi(s,u,r),u})}createUniqueName(e){let t=it.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Yh(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=U9(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[We.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Yh(new Mt,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?I9(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,_=h.length;p<_;p++){let b=h[p],m=a[p],f,T=l[p];if(m.mode===Kt.TRIANGLES||m.mode===Kt.TRIANGLE_STRIP||m.mode===Kt.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Lr(b,T):new ot(b,T),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Kt.TRIANGLE_STRIP?f.geometry=hc(f.geometry,Zr):m.mode===Kt.TRIANGLE_FAN&&(f.geometry=hc(f.geometry,Bs));else if(m.mode===Kt.LINES)f=new Or(b,T);else if(m.mode===Kt.LINE_STRIP)f=new is(b,T);else if(m.mode===Kt.LINE_LOOP)f=new Br(b,T);else if(m.mode===Kt.POINTS)f=new kr(b,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&D9(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Nn(f,r),m.extensions&&vi(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,_=u.length;p<_;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&vi(s,u[0],r),u[0];let d=new Vt;r.extensions&&vi(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,_=u.length;p<_;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mt(Uh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ts(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Nn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Be;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Dr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],_=s.samplers[p.sampler],b=p.target,m=b.node,f=s.parameters!==void 0?s.parameters[_.input]:_.input,T=s.parameters!==void 0?s.parameters[_.output]:_.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",T)),l.push(_),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],_=u[2],b=u[3],m=u[4],f=[];for(let T=0,w=d.length;T<w;T++){let x=d[T],U=p[T],E=_[T],R=b[T],P=m[T];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let M=n._createAnimationTracks(x,U,E,R,P);if(M)for(let v=0;v<M.length;v++)f.push(M[v])}return new Hr(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,F9)});for(let p=0,_=u.length;p<_;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ls:l.length>1?h=new Vt:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Nn(h,r),r.extensions&&vi(n,h,r),r.matrix!==void 0){let u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Vt;n.name&&(r.name=s.createUniqueName(n.name)),Nn(r,n),n.extensions&&vi(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Ft||d instanceof vt)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];$n[r.path]===$n.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch($n[r.path]){case $n.weights:l=Ln;break;case $n.rotation:l=Dn;break;case $n.position:case $n.scale:l=Un;break;default:n.itemSize===1?l=Ln:l=Un;break}let h=s.interpolation!==void 0?P9[s.interpolation]:Ji,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let _=new l(c[d]+"."+$n[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Dn?Fc:Qr;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function O9(i,e,t){let n=e.attributes,s=new Yt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let h=Bc(os[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,_=d.max;if(p!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),d.normalized){let b=Bc(os[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Ht;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Yh(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Oc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Xe.workingColorSpace!==pt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Nn(i,e),O9(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?L9(i,e.targets,t):i})}var $r=class extends Gr{constructor(e){super(e),this.type=jt}parse(e){let a=function(P,M){switch(P){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},u=function(P,M,v){M=M||1024;let W=P.pos,O=-1,B=0,J="",k=String.fromCharCode.apply(null,new Uint16Array(P.subarray(W,W+128)));for(;0>(O=k.indexOf(`
`))&&B<M&&W<P.byteLength;)J+=k,B+=k.length,W+=128,k+=String.fromCharCode.apply(null,new Uint16Array(P.subarray(W,W+128)));return-1<O?(v!==!1&&(P.pos+=B+O+1),J+k.slice(0,O)):!1},d=function(P){let M=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,W=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,B={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},J,k;for((P.pos>=P.byteLength||!(J=u(P)))&&a(1,"no header found"),(k=J.match(M))||a(3,"bad initial token"),B.valid|=1,B.programtype=k[1],B.string+=J+`
`;J=u(P),J!==!1;){if(B.string+=J+`
`,J.charAt(0)==="#"){B.comments+=J+`
`;continue}if((k=J.match(v))&&(B.gamma=parseFloat(k[1])),(k=J.match(C))&&(B.exposure=parseFloat(k[1])),(k=J.match(W))&&(B.valid|=2,B.format=k[1]),(k=J.match(O))&&(B.valid|=4,B.height=parseInt(k[1],10),B.width=parseInt(k[2],10)),B.valid&2&&B.valid&4)break}return B.valid&2||a(3,"missing format specifier"),B.valid&4||a(3,"missing image size specifier"),B},p=function(P,M,v){let C=M;if(C<8||C>32767||P[0]!==2||P[1]!==2||P[2]&128)return new Uint8Array(P);C!==(P[2]<<8|P[3])&&a(3,"wrong scanline width");let W=new Uint8Array(4*M*v);W.length||a(4,"unable to allocate buffer space");let O=0,B=0,J=4*C,k=new Uint8Array(4),se=new Uint8Array(J),X=v;for(;X>0&&B<P.byteLength;){B+4>P.byteLength&&a(1),k[0]=P[B++],k[1]=P[B++],k[2]=P[B++],k[3]=P[B++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=C)&&a(3,"bad rgbe scanline format");let oe=0,me;for(;oe<J&&B<P.byteLength;){me=P[B++];let Re=me>128;if(Re&&(me-=128),(me===0||oe+me>J)&&a(3,"bad scanline data"),Re){let Le=P[B++];for(let j=0;j<me;j++)se[oe++]=Le}else se.set(P.subarray(B,B+me),oe),oe+=me,B+=me}let Te=C;for(let Re=0;Re<Te;Re++){let Le=0;W[O]=se[Re+Le],Le+=C,W[O+1]=se[Re+Le],Le+=C,W[O+2]=se[Re+Le],Le+=C,W[O+3]=se[Re+Le],O+=4}X--}return W},_=function(P,M,v,C){let W=P[M+3],O=Math.pow(2,W-128)/255;v[C+0]=P[M+0]*O,v[C+1]=P[M+1]*O,v[C+2]=P[M+2]*O,v[C+3]=1},b=function(P,M,v,C){let W=P[M+3],O=Math.pow(2,W-128)/255;v[C+0]=ks.toHalfFloat(Math.min(P[M+0]*O,65504)),v[C+1]=ks.toHalfFloat(Math.min(P[M+1]*O,65504)),v[C+2]=ks.toHalfFloat(Math.min(P[M+2]*O,65504)),v[C+3]=ks.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let f=d(m),T=f.width,w=f.height,x=p(m.subarray(m.pos),T,w),U,E,R;switch(this.type){case It:R=x.length/4;let P=new Float32Array(R*4);for(let v=0;v<R;v++)_(x,v*4,P,v*4);U=P,E=It;break;case jt:R=x.length/4;let M=new Uint16Array(R*4);for(let v=0;v<R;v++)b(x,v*4,M,v*4);U=M,E=jt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:T,height:w,data:U,header:f.string,gamma:f.gamma,exposure:f.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case It:case jt:a.colorSpace=pt,a.minFilter=ht,a.magFilter=ht,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}};var jh=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var T=new Uint8Array(f.length),w=0;w<f.length;++w){var x=f.charCodeAt(w);T[w]=x>96?x-97:x>64?x-39:x+4}for(var U=0,w=0;w<f.length;++w)T[U++]=T[w]<60?n[T[w]]:(T[w]-60)*64+T[++w];return T.buffer.slice(0,U)}function c(f,T,w,x,U,E){var R=r.exports.sbrk,P=w+3&-4,M=R(P*x),v=R(U.length),C=new Uint8Array(r.exports.memory.buffer);C.set(U,v);var W=f(M,w,x,v,U.length);if(W==0&&E&&E(M,P,x),T.set(C.subarray(M,M+w*x)),R(M-R(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var T={object:new Worker(f),pending:0,requests:{}};return T.object.onmessage=function(w){var x=w.data;T.pending-=x.count,T.requests[x.id][x.action](x.value),delete T.requests[x.id]},T}function _(f){for(var T="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),w=new Blob([T],{type:"text/javascript"}),x=URL.createObjectURL(w),U=0;U<f;++U)u[U]=p(x);URL.revokeObjectURL(x)}function b(f,T,w,x,U){for(var E=u[0],R=1;R<u.length;++R)u[R].pending<E.pending&&(E=u[R]);return new Promise(function(P,M){var v=new Uint8Array(w),C=d++;E.pending+=f,E.requests[C]={resolve:P,reject:M},E.object.postMessage({id:C,count:f,size:T,source:v,mode:x,filter:U},[v.buffer])})}function m(f){a.then(function(){var T=f.data;try{var w=new Uint8Array(T.count*T.size);c(r.exports[T.mode],w,T.count,T.size,T.source,r.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:w},[w.buffer])}catch(x){self.postMessage({id:T.id,count:T.count,action:"reject",value:x})}})}return{ready:a,supported:!0,useWorkers:function(f){_(f)},decodeVertexBuffer:function(f,T,w,x,U){c(r.exports.meshopt_decodeVertexBuffer,f,T,w,x,r.exports[l[U]])},decodeIndexBuffer:function(f,T,w,x){c(r.exports.meshopt_decodeIndexBuffer,f,T,w,x)},decodeIndexSequence:function(f,T,w,x){c(r.exports.meshopt_decodeIndexSequence,f,T,w,x)},decodeGltfBuffer:function(f,T,w,x,U,E){c(r.exports[h[U]],f,T,w,x,r.exports[l[E]])},decodeGltfBufferAsync:function(f,T,w,x,U){return u.length>0?b(f,T,w,h[x],l[U]):a.then(function(){var E=new Uint8Array(f*T);return c(r.exports[h[x]],E,f,T,w,r.exports[l[U]]),E})}}})();var Kh={m_walk_neutral_01:{q:{Bip01_Pelvis:[7546,6560,-13,15,-7514,-6597,-15,17,-7476,-6640,-48,53,-7437,-6682,-80,90,-7404,-6718,-108,122,-7380,-6744,-126,141,-7371,-6754,-131,143,-7382,-6742,-113,119,-7411,-6712,-76,70,-7449,-6671,-30,10,7488,6626,-16,50,7523,6586,-52,96,7545,6560,-68,116,7555,6549,-58,101,7558,6546,-29,61,7557,6548,11,8,-7552,-6553,-51,47,-7548,-6557,-83,90,-7546,-6559,-96,111,-7546,-6559,-86,101,-7546,-6560,-59,70,-7546,-6560,-22,28,7546,6560,-14,15,7546,6560,-41,47,7546,6560,-51,58,7546,6560,-37,43,7546,6560,-6,7,-7546,-6560,-34,39,-7546,-6560,-74,85,-7545,-6559,-106,122,-7545,-6559,-120,139,-7545,-6559,-116,133,-7545,-6559,-99,113,-7546,-6560,-73,84,-7546,-6560,-43,49,-7546,-6560,-13,15,7546,6560,-13,15],Bip01_Spine:[217,-37,-220,9994,149,-63,-209,9996,72,-95,-196,9996,-4,-129,-185,9996,-72,-157,-175,9996,-121,-170,-169,9995,-144,-161,-169,9995,-130,-116,-175,9996,-85,-39,-187,9997,-21,53,-202,9997,48,141,-220,9995,109,205,-236,9994,147,230,-246,9992,158,201,-250,9993,152,131,-247,9994,138,38,-242,9995,120,-56,-238,9995,107,-132,-238,9995,105,-170,-245,9994,117,-160,-263,9994,139,-117,-291,9993,165,-55,-324,9992,189,9,-354,9991,205,59,-377,9990,207,79,-385,9989,189,61,-374,9990,155,18,-349,9992,113,-40,-316,9993,71,-99,-281,9994,39,-147,-251,9995,27,-173,-230,9995,37,-172,-220,9995,63,-156,-216,9995,99,-129,-215,9995,140,-97,-217,9995,181,-64,-220,9995,217,-37,-220,9994],Bip01_L_Thigh:[207,9994,223,30,215,9996,118,40,140,9998,25,60,2,9998,-70,87,-189,9995,-174,117,-183,9996,-57,120,-193,9996,35,117,-241,9995,92,108,-320,9993,121,95,-396,9990,131,80,-429,9989,138,61,-349,9992,149,30,-34,9998,95,14,510,9986,83,17,1266,9918,108,49,1987,9798,154,76,2368,9712,201,68,2571,9659,244,56,2723,9617,260,58,2757,9607,278,58,2856,9576,336,56,2938,9549,410,65,2894,9559,479,89,2723,9606,525,120,2463,9675,535,141,2439,9682,526,133,2329,9712,459,123,2208,9744,385,111,2090,9773,310,98,1922,9806,342,100,1800,9828,361,98,1645,9856,356,96,1450,9887,339,90,1221,9919,313,82,951,9949,281,69,629,9976,250,51,207,9994,224,30],Bip01_L_Calf:[0,0,-925,9956,0,0,-1281,9917,0,0,-1456,9892,0,0,-1504,9885,0,0,-1464,9891,0,0,-1807,9834,0,0,-2143,9767,0,0,-2446,9695,0,0,-2715,9623,0,0,-2967,9549,0,0,-3212,9469,0,0,-3458,9382,0,0,-4420,8969,0,0,-5281,8491,0,0,-5942,8042,0,0,-6257,7799,0,0,-6060,7953,0,0,-5530,8330,0,0,-4777,8784,0,0,-3938,9191,0,0,-3412,9399,0,0,-2857,9582,0,0,-2149,9765,0,0,-1398,9901,0,0,-949,9954,0,0,-1370,9905,0,0,-1613,9868,0,0,-1827,9831,0,0,-2052,9786,0,0,-2143,9767,0,0,-2289,9733,0,0,-2329,9724,0,0,-2261,9740,0,0,-2099,9776,0,0,-1845,9827,0,0,-1481,9889,0,0,-925,9956],Bip01_L_Foot:[543,67,707,9959,415,94,1050,9935,295,119,1302,9909,173,144,1493,9884,45,174,1625,9864,70,197,1715,9849,74,226,1699,9851,52,257,1582,9870,7,287,1357,9902,-51,310,975,9946,-100,316,350,9987,-107,266,-761,9966,-147,96,-662,9976,-141,-43,-794,9966,-168,-74,-374,9990,-195,-52,90,9997,-201,-23,497,9985,-163,31,729,9971,-14,124,652,9977,135,171,536,9982,190,171,698,9971,229,160,873,9957,246,141,901,9954,242,123,746,9967,172,113,450,9987,49,107,364,9992,1,95,271,9995,-31,75,182,9997,-60,46,103,9998,-2,53,311,9994,61,62,542,9984,128,71,716,9972,205,79,828,9962,288,85,887,9955,374,87,897,9951,460,82,850,9952,544,67,707,9959],Bip01_L_Toe0:[8,-3,7098,7043,-26,-27,7112,7028,-61,-68,7109,7031,-96,-110,7103,7036,-129,-134,7124,7014,-109,-185,7306,6823,-93,-235,7541,6561,-80,-283,7816,6230,-68,-330,8125,5818,-54,-372,8484,5279,-29,-399,8900,4539,31,-371,9397,3397,-30,-280,8537,5199,-141,-149,7308,6822,-115,-68,7207,6930,-101,-4,6809,7322,-47,23,6778,7351,-28,49,6713,7410,-32,83,6714,7409,3,112,6796,7334,10,131,6484,7611,46,162,6576,7530,101,174,6765,7360,159,156,6748,7375,109,78,6794,7335,-53,-55,7087,7054,-68,-66,7103,7037,-98,-87,7134,7004,-113,-98,7150,6988,-116,-88,7159,6979,-105,-77,7156,6982,-81,-64,7143,6996,-52,-50,7124,7015,-23,-37,7106,7035,0,-24,7092,7048,11,-12,7088,7052,8,-3,7098,7043],Bip01_R_Thigh:[-2359,-9697,622,13,-2502,-9668,506,19,2724,9611,-431,4,2988,9528,-516,28,3131,9472,-670,13,-3003,-9501,826,49,-2654,-9585,1024,136,-2465,-9595,1342,199,-2030,-9659,1582,260,-2083,-9660,1516,176,-1976,-9709,1344,110,-1915,-9725,1315,59,-1855,-9742,1273,13,1710,9777,-1214,18,1488,9821,-1145,40,1214,9867,-1067,57,914,9908,-986,71,600,9940,-904,83,279,9960,-827,92,215,9966,-769,119,48,9972,-717,136,-85,9975,-668,152,-213,9976,-616,166,-325,9977,-558,177,-408,9977,-489,185,-473,9978,-405,188,-533,9978,-311,186,-580,9978,-210,174,-594,9980,-117,151,-509,9984,-110,146,-407,9989,-134,140,-135,9995,-189,127,666,9972,-286,108,1495,9878,-392,85,1952,9795,-481,44,-2072,-9766,556,4,-2359,-9697,622,13],Bip01_R_Calf:[0,0,-4774,8786,0,0,-4102,9119,0,0,-3487,9371,0,0,-3082,9512,0,0,-2589,9658,0,0,-1953,9806,0,0,-1169,9930,0,0,-966,9952,0,0,-445,9989,0,0,-976,9951,0,0,-1198,9927,0,0,-1649,9862,0,0,-2045,9788,0,0,-2219,9750,0,0,-2212,9751,0,0,-2083,9780,0,0,-1887,9819,0,0,-1659,9860,0,0,-1427,9897,0,0,-1677,9857,0,0,-1742,9846,0,0,-1868,9823,0,0,-1997,9798,0,0,-2144,9767,0,0,-2322,9726,0,0,-2523,9675,0,0,-2721,9622,0,0,-2909,9566,0,0,-3090,9510,0,0,-3550,9348,0,0,-4051,9142,0,0,-4599,8879,0,0,-5321,8465,0,0,-5920,8058,0,0,-5875,8091,0,0,-5338,8455,0,0,-4774,8786],Bip01_R_Foot:[-63,-210,585,9979,130,-250,743,9967,244,-251,467,9982,245,-192,736,9967,169,-99,944,9952,43,43,1046,9944,-186,128,864,9959,-659,-76,451,9967,-1100,-326,-295,9929,-1176,-433,-483,9908,-1162,-459,-848,9884,-1112,-414,-334,9923,-1066,-368,106,9935,-1025,-311,415,9933,-988,-245,628,9927,-950,-174,772,9922,-908,-101,871,9919,-860,-29,950,9916,-807,41,1040,9912,-788,70,1188,9897,-776,119,1349,9876,-766,165,1490,9856,-756,210,1579,9842,-740,251,1589,9841,-713,283,1488,9858,-673,310,1287,9888,-622,336,1006,9923,-556,358,617,9958,-472,363,62,9981,-374,386,-103,9984,-272,413,-195,9985,-174,412,-238,9986,-78,311,-215,9992,18,186,-113,9997,40,51,312,9994,22,-99,989,9949,-63,-210,585,9979],Bip01_R_Toe0:[17,-5,6772,7357,20,-18,6606,7506,-7,-103,6766,7361,-37,-106,6687,7434,-88,-155,6678,7440,-154,-110,6706,7414,-98,-52,6989,7150,-10,45,7036,7104,144,140,7270,6862,142,147,7309,6820,117,118,7368,6758,88,106,7334,6795,71,92,7313,6818,63,79,7292,6841,59,66,7265,6870,56,52,7238,6898,47,38,7222,6915,31,24,7215,6922,3,9,7215,6923,-12,-16,7339,6791,-23,-43,7400,6725,-33,-72,7492,6622,-42,-100,7612,6482,-51,-127,7778,6283,-61,-150,8001,5995,-73,-166,8263,5627,-88,-178,8540,5197,-103,-181,8833,4682,-114,-164,9146,4037,-73,-133,8852,4648,-11,-84,8335,5523,51,-34,7731,6341,34,4,7367,6761,16,42,6981,7159,31,47,6781,7348,-28,24,6683,7437,17,-5,6772,7357],Bip01_Spine1:[-66,-97,-163,9997,-53,-104,-196,9996,-39,-114,-232,9996,-24,-125,-268,9995,-11,-132,-301,9994,0,-135,-326,9993,6,-131,-340,9992,4,-118,-340,9993,-7,-97,-329,9993,-21,-72,-310,9994,-32,-44,-288,9995,-34,-18,-266,9995,-21,5,-248,9996,13,28,-231,9996,64,52,-212,9996,123,76,-194,9996,184,96,-178,9995,238,110,-168,9994,277,114,-165,9993,302,105,-175,9992,319,86,-196,9992,329,60,-222,9991,334,32,-247,9990,334,5,-267,9990,331,-17,-275,9990,324,-35,-268,9990,314,-53,-250,9991,299,-69,-227,9992,279,-83,-202,9993,254,-94,-179,9994,224,-103,-165,9995,186,-107,-158,9995,141,-108,-156,9996,90,-105,-157,9997,37,-102,-160,9997,-16,-99,-162,9997,-66,-97,-163,9997],Bip01_Spine2:[-42,-70,469,9988,-62,-72,441,9989,-84,-76,410,9990,-107,-80,380,9991,-126,-82,352,9992,-139,-79,330,9992,-141,-69,317,9993,-133,-47,315,9993,-116,-13,321,9993,-92,26,333,9993,-64,63,349,9993,-31,91,365,9992,3,105,380,9991,42,99,397,9991,90,78,417,9990,141,49,438,9988,191,18,457,9987,235,-10,470,9985,269,-28,476,9984,293,-36,468,9984,310,-39,450,9984,321,-37,426,9985,327,-34,403,9985,328,-31,385,9986,326,-31,377,9987,321,-32,383,9986,310,-33,398,9986,296,-35,419,9986,277,-37,441,9985,253,-39,460,9985,225,-42,473,9985,190,-46,478,9986,148,-50,479,9986,101,-55,477,9987,53,-60,474,9987,4,-65,471,9988,-42,-70,469,9988],Bip01_Neck:[159,112,1542,9877,150,118,1538,9878,141,128,1531,9879,132,137,1525,9880,123,144,1520,9881,114,145,1520,9881,106,139,1527,9880,98,119,1544,9878,88,87,1571,9874,79,50,1603,9869,71,15,1633,9864,68,-12,1656,9861,69,-24,1666,9859,80,-16,1659,9860,100,8,1640,9863,123,39,1613,9867,145,72,1585,9871,159,99,1559,9875,159,112,1542,9877,142,108,1533,9879,111,93,1527,9881,72,72,1525,9882,32,49,1525,9882,-2,30,1528,9881,-22,20,1534,9881,-30,18,1546,9879,-29,23,1564,9876,-23,31,1584,9873,-12,40,1604,9869,2,51,1619,9867,17,60,1625,9866,35,68,1621,9866,57,76,1610,9868,82,85,1594,9870,108,94,1576,9873,134,103,1558,9875,159,112,1542,9877],Bip01_Head:[-388,127,-375,9984,-349,100,-373,9985,-306,71,-374,9987,-262,45,-374,9988,-221,21,-373,9990,-188,1,-367,9991,-166,-15,-354,9991,-155,-26,-329,9992,-152,-32,-291,9994,-158,-34,-250,9995,-174,-34,-211,9995,-199,-35,-182,9995,-236,-39,-171,9995,-294,-52,-179,9993,-377,-72,-202,9990,-469,-96,-234,9985,-558,-119,-273,9979,-630,-135,-312,9973,-669,-139,-349,9970,-672,-124,-390,9968,-648,-96,-439,9968,-607,-59,-491,9968,-557,-20,-537,9969,-507,16,-571,9970,-464,43,-585,9971,-421,59,-574,9973,-370,69,-543,9977,-318,74,-498,9981,-271,74,-450,9985,-236,73,-408,9988,-218,75,-380,9989,-223,81,-368,9989,-244,88,-364,9989,-277,98,-366,9988,-316,108,-370,9987,-355,118,-374,9985,-388,127,-375,9984],Bip01_L_Clavicle:[5734,-1555,8009,740,5710,-1554,8026,737,5681,-1549,8048,734,5652,-1544,8070,732,5625,-1542,8088,731,5606,-1545,8101,730,5599,-1556,8104,732,5608,-1583,8092,736,5633,-1624,8066,742,5668,-1673,8031,746,5707,-1724,7993,746,5743,-1771,7957,739,5772,-1806,7930,721,5789,-1823,7916,694,5795,-1823,7915,661,5794,-1812,7921,626,5791,-1802,7928,589,5794,-1801,7929,547,5805,-1817,7920,506,5824,-1849,7901,465,5847,-1890,7876,424,5869,-1931,7852,389,5885,-1967,7832,365,5894,-1993,7819,352,5894,-2005,7816,354,5884,-2005,7823,372,5869,-1998,7834,402,5852,-1985,7848,440,5835,-1966,7864,482,5818,-1938,7881,525,5803,-1902,7897,563,5791,-1856,7915,597,5779,-1801,7933,628,5768,-1740,7953,657,5757,-1677,7972,685,5746,-1614,7991,712,5734,-1555,8009,740],Bip01_L_UpperArm:[2888,4793,-1752,8099,2792,4800,-1818,8114,2685,4797,-1901,8133,2573,4787,-1991,8153,2465,4778,-2081,8170,2369,4777,-2160,8178,2292,4794,-2219,8174,2239,4842,-2245,8154,2213,4925,-2215,8119,2216,5029,-2135,8076,2247,5139,-2010,8030,2305,5240,-1846,7987,2386,5319,-1649,7954,2481,5364,-1450,7934,2578,5378,-1287,7922,2664,5367,-1173,7918,2737,5345,-1098,7919,2802,5323,-1033,7920,2860,5310,-966,7916,2925,5303,-884,7907,3004,5293,-789,7894,3085,5283,-685,7879,3154,5284,-576,7860,3197,5303,-476,7837,3204,5334,-407,7817,3172,5371,-386,7805,3110,5403,-416,7806,3038,5415,-501,7822,2968,5401,-629,7849,2908,5367,-775,7882,2872,5312,-927,7916,2859,5239,-1076,7950,2857,5156,-1223,7983,2863,5066,-1365,8016,2873,4974,-1501,8046,2883,4881,-1631,8074,2888,4793,-1752,8099],Bip01_L_Forearm:[0,0,-2765,9609,0,0,-2749,9614,0,0,-2742,9616,0,0,-2737,9617,0,0,-2727,9620,0,0,-2707,9626,0,0,-2669,9636,0,0,-2608,9653,0,0,-2518,9677,0,0,-2403,9706,0,0,-2271,9738,0,0,-2130,9770,0,0,-1987,9800,0,0,-1850,9826,0,0,-1727,9849,0,0,-1626,9866,0,0,-1552,9878,0,0,-1499,9886,0,0,-1463,9891,0,0,-1439,9895,0,0,-1419,9898,0,0,-1401,9900,0,0,-1372,9904,0,0,-1337,9909,0,0,-1307,9913,0,0,-1296,9915,0,0,-1316,9912,0,0,-1382,9903,0,0,-1487,9888,0,0,-1616,9868,0,0,-1763,9842,0,0,-1924,9812,0,0,-2094,9777,0,0,-2267,9739,0,0,-2440,9697,0,0,-2608,9653,0,0,-2765,9609],Bip01_L_Hand:[-6734,-410,23,7380,-6731,-390,-15,7383,-6731,-369,-60,7385,-6731,-348,-107,7386,-6729,-327,-151,7387,-6725,-309,-185,7391,-6717,-294,-203,7398,-6704,-283,-202,7410,-6685,-279,-176,7428,-6661,-279,-133,7451,-6633,-282,-76,7477,-6602,-287,-10,7504,-6570,-293,59,7532,-6538,-296,126,7558,-6508,-297,187,7583,-6481,-293,235,7605,-6457,-283,272,7624,-6434,-266,300,7644,-6412,-245,322,7661,-6394,-224,340,7677,-6379,-205,357,7689,-6368,-190,374,7698,-6360,-178,395,7704,-6353,-166,420,7708,-6350,-155,443,7709,-6353,-149,459,7706,-6363,-150,463,7697,-6383,-159,450,7681,-6412,-176,421,7659,-6446,-199,384,7632,-6484,-225,340,7601,-6525,-254,290,7567,-6568,-285,237,7531,-6611,-317,182,7493,-6654,-349,126,7455,-6695,-381,73,7417,-6734,-410,23,7380],Bip01_R_Clavicle:[-6196,1398,7673,866,-6205,1393,7667,865,-6216,1388,7660,861,-6228,1383,7652,856,-6237,1380,7645,853,-6241,1379,7642,853,-6239,1381,7643,860,-6224,1386,7652,876,-6198,1394,7669,904,-6166,1400,7689,937,-6134,1401,7710,974,-6108,1393,7728,1008,-6094,1376,7738,1035,-6097,1353,7738,1045,-6113,1329,7730,1042,-6137,1305,7717,1029,-6164,1276,7702,1017,-6186,1239,7691,1015,-6196,1195,7688,1027,-6192,1144,7695,1056,-6175,1087,7712,1094,-6149,1033,7734,1133,-6113,983,7763,1173,-6072,941,7795,1209,-6035,914,7823,1237,-6007,908,7842,1256,-5990,920,7851,1269,-5988,951,7849,1272,-5999,995,7836,1264,-6016,1044,7820,1245,-6036,1095,7802,1214,-6060,1146,7783,1170,-6087,1198,7762,1115,-6116,1250,7740,1054,-6145,1301,7717,989,-6172,1351,7695,925,-6196,1398,7673,866],Bip01_R_UpperArm:[-1487,-5949,451,7885,-1631,-5935,674,7851,-1739,-5930,871,7812,-1842,-5920,1084,7770,-1928,-5902,1294,7730,-1984,-5881,1485,7698,-1997,-5859,1638,7680,-1959,-5836,1736,7686,-1886,-5812,1761,7716,-1798,-5790,1705,7766,-1743,-5773,1489,7836,-1742,-5752,1098,7916,-1783,-5720,612,7982,-1823,-5682,105,8023,-1819,-5640,-351,8046,-1753,-5604,-679,8065,-1622,-5570,-885,8095,-1454,-5526,-1031,8140,-1285,-5469,-1126,8195,-1147,-5409,-1167,8249,-1059,-5358,-1163,8294,-1034,-5321,-1138,8325,-1073,-5286,-1108,8347,-1147,-5245,-1080,8366,-1229,-5205,-1061,8382,-1301,-5170,-1056,8393,-1352,-5154,-1050,8396,-1371,-5168,-1023,8387,-1367,-5215,-965,8366,-1361,-5284,-871,8333,-1362,-5374,-732,8289,-1373,-5476,-552,8234,-1393,-5582,-350,8170,-1421,-5686,-132,8100,-1456,-5782,90,8026,-1493,-5866,307,7952,-1532,-5938,511,7882],Bip01_R_Forearm:[0,0,-1840,9828,0,0,-1825,9831,0,0,-1819,9832,0,0,-1816,9833,0,0,-1813,9833,0,0,-1807,9834,0,0,-1792,9837,0,0,-1765,9842,0,0,-1721,9850,0,0,-1657,9861,0,0,-1526,9882,0,0,-1317,9912,0,0,-1079,9941,0,0,-863,9962,0,0,-719,9973,0,0,-698,9975,0,0,-838,9964,0,0,-1104,9938,0,0,-1443,9894,0,0,-1796,9836,0,0,-2110,9774,0,0,-2331,9723,0,0,-2465,9690,0,0,-2556,9667,0,0,-2609,9653,0,0,-2631,9647,0,0,-2628,9648,0,0,-2604,9654,0,0,-2561,9666,0,0,-2498,9682,0,0,-2420,9702,0,0,-2330,9724,0,0,-2233,9747,0,0,-2131,9769,0,0,-2029,9791,0,0,-1931,9811,0,0,-1840,9828],Bip01_R_Hand:[6099,351,-66,7915,6083,331,-52,7929,6060,308,-33,7948,6033,282,-13,7969,6007,257,7,7989,5984,233,25,8008,5966,214,39,8021,5959,201,48,8027,5963,195,50,8023,5984,200,42,8008,6037,227,15,7967,6127,277,-32,7897,6237,342,-91,7808,6349,408,-155,7712,6449,467,-216,7624,6522,507,-266,7558,6567,527,-305,7515,6599,535,-339,7486,6619,534,-371,7466,6633,530,-400,7452,6645,525,-428,7441,6658,524,-455,7428,6676,527,-488,7409,6698,531,-526,7387,6716,536,-564,7366,6727,537,-592,7354,6723,535,-604,7357,6700,527,-593,7380,6659,514,-560,7420,6607,498,-516,7471,6545,480,-461,7530,6477,459,-399,7593,6403,438,-333,7660,6327,415,-264,7727,6249,393,-195,7794,6172,371,-128,7857,6099,351,-66,7915]},p:[0,.8979,0,0,.8932,.0331,0,.8882,.0656,0,.8832,.0982,0,.8785,.1313,0,.8744,.1654,0,.8711,.201,0,.8686,.2388,0,.8665,.2785,0,.865,.3193,0,.8643,.3601,0,.8646,.4001,0,.866,.4384,0,.8695,.4746,0,.8753,.5095,0,.8821,.5435,0,.8886,.5772,0,.8935,.6114,0,.8956,.6464,0,.8941,.6829,0,.89,.7203,0,.8843,.7582,0,.8782,.7957,0,.8727,.8321,0,.8691,.867,0,.867,.9,0,.8655,.9319,0,.8648,.9628,0,.8648,.9929,0,.8656,1.0223,0,.8675,1.0514,0,.8707,1.0798,0,.8753,1.1072,0,.8807,1.1341,0,.8866,1.1606,0,.8925,1.1872,0,.8979,1.214],n:37,dur:1.2000000141561031,r:[-366,-6893,403,7223,-314,-6873,356,7247,-253,-6849,303,7275,-192,-6824,250,7302,-139,-6803,203,7324,-104,-6790,168,7338,-94,-6789,151,7339,-122,-6805,157,7323,-182,-6834,183,7295,-258,-6870,220,7257,-337,-6910,262,7215,-402,-6948,302,7173,-439,-6982,333,7137,-444,-7012,358,7106,-430,-7042,384,7075,-401,-7072,407,7046,-367,-7101,426,7018,-332,-7127,435,6992,-304,-7152,433,6968,-278,-7175,411,6946,-246,-7200,370,6924,-215,-7222,319,6904,-189,-7240,271,6888,-173,-7252,236,6877,-173,-7256,223,6874,-195,-7250,240,6879,-236,-7237,280,6890,-288,-7217,332,6906,-341,-7193,387,6927,-385,-7164,433,6951,-413,-7134,461,6979,-422,-7101,468,7011,-419,-7063,463,7050,-407,-7022,450,7093,-392,-6979,433,7137,-377,-6935,416,7181,-366,-6893,403,7223]},f_walk_neutral_01:{q:{Bip01_Pelvis:[7847,6195,-102,129,7826,6221,-108,135,7805,6247,-116,144,7784,6273,-126,154,7763,6298,-135,164,7742,6324,-143,173,7720,6350,-149,179,7699,6376,-152,182,7677,6403,-150,179,7655,6429,-143,170,7632,6457,-127,151,7609,6486,-103,123,7584,6515,-73,88,7560,6544,-40,50,7535,6573,-6,10,-7511,-6601,-27,28,-7487,-6627,-56,61,-7464,-6653,-78,87,-7442,-6676,-91,102,-7418,-6703,-94,107,-7390,-6734,-91,104,-7359,-6768,-83,95,-7329,-6801,-71,82,-7303,-6829,-55,65,-7283,-6851,-39,46,-7272,-6863,-22,28,-7273,-6862,-7,10,7289,6845,-5,4,7321,6810,-16,18,7369,6759,-27,31,7428,6694,-37,45,7495,6618,-48,59,7567,6535,-59,73,7642,6448,-70,87,7715,6360,-80,101,7784,6274,-91,115,7847,6195,-102,129],Bip01_Spine:[348,-36,640,9972,352,-42,651,9971,358,-44,662,9971,363,-44,665,9970,365,-40,650,9971,366,-35,626,9973,366,-32,609,9974,362,-29,594,9975,355,-28,582,9976,343,-28,574,9977,324,-32,570,9977,298,-39,572,9978,267,-48,576,9979,234,-58,583,9979,199,-69,591,9979,166,-79,598,9979,137,-87,604,9979,113,-92,608,9979,97,-93,609,9980,89,-89,607,9980,84,-80,601,9980,84,-67,593,9981,87,-53,585,9981,92,-37,577,9982,101,-22,570,9982,111,-8,566,9982,124,2,565,9982,137,8,569,9982,154,9,577,9981,175,8,590,9980,198,3,606,9979,224,-4,624,9977,252,-14,644,9975,280,-19,668,9973,308,-25,692,9970,334,-31,704,9969,348,-36,640,9972],Bip01_L_Thigh:[-2656,-9629,-249,374,-2984,-9528,-431,314,-3346,-9399,-602,278,-3659,-9272,-748,257,-3849,-9185,-860,250,-3982,-9119,-947,266,-3836,-9174,-1026,241,-3547,-9282,-1095,190,-3372,-9342,-1145,141,-3237,-9385,-1187,89,-3067,-9437,-1229,29,2992,9458,1256,10,2820,9509,1268,56,2496,9601,1251,115,2128,9693,1210,169,1736,9776,1157,219,1350,9843,1099,260,1e3,9891,1030,286,734,9923,940,292,563,9944,839,281,438,9959,732,258,331,9972,619,226,222,9982,501,187,84,9990,381,143,-127,9995,241,102,-381,9991,98,61,-591,9981,-20,10,753,-9970,100,48,821,-9964,147,98,700,-9972,170,132,382,-9989,173,153,-108,-9996,159,174,-632,-9976,125,201,-1191,-9925,58,219,-1770,-9838,-31,242,-2300,-9726,-118,293,-2711,-9614,-250,373],Bip01_L_Calf:[0,0,-5510,8344,0,0,-5203,8538,0,0,-4734,8808,0,0,-4249,9051,0,0,-3749,9270,0,0,-3192,9476,0,0,-2370,9714,0,0,-1516,9883,0,0,-1295,9915,0,0,-1352,9907,0,0,-1437,9895,0,0,-1884,9820,0,0,-2219,9750,0,0,-2184,9758,0,0,-2076,9781,0,0,-1917,9814,0,0,-1758,9843,0,0,-1653,9861,0,0,-1676,9858,0,0,-1854,9826,0,0,-2109,9774,0,0,-2384,9711,0,0,-2639,9645,0,0,-2824,9592,0,0,-2847,9585,0,0,-2767,9609,0,0,-2754,9612,0,0,-2841,9587,0,0,-2995,9540,0,0,-3286,9444,0,0,-3822,9240,0,0,-4489,8935,0,0,-4985,8668,0,0,-5282,8490,0,0,-5431,8395,0,0,-5480,8364,0,0,-5511,8343],Bip01_L_Foot:[-548,32,95,9983,-594,116,913,9939,-532,94,892,9944,-461,57,668,9966,-407,84,1007,9939,-349,108,1334,9903,-400,58,1216,9916,-487,9,897,9947,-604,-54,651,9959,-713,-127,430,9963,-747,-165,217,9967,-643,-109,206,9976,-501,1,179,9985,-456,32,194,9987,-436,38,286,9985,-419,31,373,9983,-400,14,461,9980,-390,-19,602,9973,-391,-66,791,9960,-377,-120,1028,9938,-339,-175,1299,9907,-286,-231,1568,9868,-226,-287,1810,9827,-169,-341,2015,9786,-129,-427,2187,9747,-112,-514,2284,9720,-127,-516,2237,9731,-196,-371,1849,9818,-325,-135,1096,9933,-478,84,345,9981,-683,296,-27,9971,-899,471,-377,9940,-1003,513,-612,9916,-998,456,-474,9927,-917,329,-141,9950,-767,143,-25,9968,-454,98,85,9988],Bip01_L_Toe0:[-15,35,6778,7351,49,26,6196,7848,-18,43,6632,7483,-5,120,6705,7417,34,150,6444,7644,18,102,6740,7385,42,101,6621,7492,78,73,6751,7375,96,43,6882,7253,-13,-20,7136,7004,-68,-85,7416,6706,-45,-82,7365,6762,-84,-81,7307,6824,-97,-95,7386,6739,-42,-87,7334,6796,-15,-92,7321,6810,32,-80,7317,6814,141,-30,7250,6885,196,1,7238,6895,209,19,7281,6850,242,58,7308,6820,282,108,7337,6786,312,154,7383,6735,321,186,7446,6663,366,255,7464,6638,436,348,7475,6618,411,350,7630,6440,371,279,7805,6233,394,206,7941,6060,303,67,8286,5588,169,-65,8250,5646,156,-92,7738,6330,167,-92,7474,6639,119,-139,7374,6751,37,-156,7087,7052,19,14,6805,7326,-15,35,6778,7351],Bip01_R_Thigh:[-1163,-9897,-413,715,-1044,-9909,-435,715,-881,-9924,-461,705,-712,-9938,-488,684,-565,-9948,-513,654,-423,-9957,-537,612,-202,-9966,-563,556,74,-9969,-589,488,290,-9967,-616,422,368,-9965,-645,369,333,-9966,-672,324,217,-9969,-685,283,116,-9971,-694,235,-42,-9973,-693,183,-224,-9975,-648,130,-520,-9972,-521,84,-920,-9950,-347,45,-1369,-9903,-199,17,1792,9836,117,1,2084,9779,61,14,2367,9715,-9,46,2547,9668,-125,47,3094,9504,-251,99,3084,9503,-391,114,3021,9516,-549,92,2963,9527,-660,50,-2817,-9570,684,16,-2518,-9653,664,116,-2234,-9724,618,219,-2301,-9711,548,290,-2392,-9692,450,360,-2336,-9705,361,444,-2146,-9746,327,528,-1893,-9797,253,592,-1628,-9845,59,641,-1338,-9884,-179,676,-1207,-9893,-410,702],Bip01_R_Calf:[0,0,-1343,9908,0,0,-1558,9877,0,0,-1672,9858,0,0,-1782,9839,0,0,-1968,9803,0,0,-2178,9759,0,0,-2234,9746,0,0,-2192,9756,0,0,-2247,9743,0,0,-2513,9678,0,0,-2885,9574,0,0,-3297,9440,0,0,-3774,9259,0,0,-4297,9029,0,0,-4675,8839,0,0,-4982,8670,0,0,-5253,8508,0,0,-5423,8400,0,0,-5314,8470,0,0,-4837,8751,0,0,-4322,9017,0,0,-3731,9277,0,0,-3510,9363,0,0,-2340,9721,0,0,-1645,9863,0,0,-1314,9912,0,0,-1255,9920,0,0,-1058,9943,0,0,-858,9962,0,0,-1295,9915,0,0,-1761,9843,0,0,-1928,9811,0,0,-1888,9819,0,0,-1730,9848,0,0,-1491,9887,0,0,-1216,9925,0,0,-1357,9906],Bip01_R_Foot:[1317,-421,555,9887,1248,-383,973,9866,1175,-339,1297,9839,1095,-284,1569,9810,1001,-218,1832,9776,893,-144,2044,9746,762,-76,2172,9730,620,-12,2215,9731,500,60,2111,9761,382,167,1664,9851,272,294,825,9957,246,392,-113,9988,343,479,-705,9957,511,557,-1298,9886,672,594,-1617,9826,835,533,-1545,9829,1013,406,-1194,9867,1148,290,-780,9898,1220,196,-453,9912,1254,92,-149,9918,1213,90,71,9925,1192,44,871,9889,1047,257,859,9904,969,345,822,9912,911,436,807,9915,882,478,781,9918,898,419,605,9931,927,299,225,9949,955,133,-160,9951,1004,-79,-210,9946,1085,-329,-239,9932,1135,-532,-285,9916,1080,-577,-74,9923,1034,-538,217,9928,1095,-508,297,9921,1191,-473,316,9912,1425,-412,568,9872],Bip01_R_Toe0:[3,11,7089,7051,-25,-5,7041,7100,-76,-26,7003,7137,-133,-52,6991,7148,-177,-85,7018,7120,-190,-129,7104,7033,-217,-187,6982,7152,-264,-254,6650,7458,-256,-329,6681,7428,-227,-439,7015,7108,-211,-554,7371,6730,-186,-582,7935,6054,-87,-523,8032,5932,56,-391,7649,6427,37,-244,7453,6661,-18,-170,7570,6530,-2,-188,7605,6489,-59,-207,7315,6814,-87,-126,7170,6968,-10,-1,7336,6795,-28,-99,7067,7073,-74,-80,6466,7626,2,32,7087,7054,-49,-50,6845,7289,-79,-96,6760,7367,-42,-40,6952,7187,-44,-71,7044,7096,-23,-86,7174,6964,71,-7,7409,6714,103,40,7415,6707,2,-14,7105,7035,-1,35,7020,7120,26,73,7036,7104,-2,44,6966,7173,-1,36,6994,7146,1,23,7046,7095,3,11,7089,7051],Bip01_Spine1:[344,79,-298,9988,364,81,-305,9987,383,84,-313,9986,402,86,-320,9985,421,86,-326,9984,439,86,-331,9984,453,84,-334,9983,463,81,-335,9982,467,75,-333,9982,463,65,-327,9983,449,50,-316,9984,427,30,-300,9985,398,6,-280,9987,365,-19,-258,9989,329,-45,-236,9991,293,-70,-213,9992,258,-92,-192,9993,228,-108,-173,9994,203,-118,-159,9995,182,-122,-147,9996,160,-121,-136,9996,140,-116,-126,9997,121,-108,-117,9997,104,-97,-110,9997,92,-85,-106,9998,84,-72,-105,9998,82,-59,-107,9998,87,-47,-113,9998,100,-35,-124,9998,120,-22,-140,9997,147,-7,-160,9997,178,8,-182,9996,213,24,-207,9995,249,40,-233,9993,286,57,-259,9991,320,72,-284,9990,344,79,-298,9988],Bip01_Spine2:[296,-3,-404,9986,319,-1,-401,9986,341,1,-398,9985,364,3,-390,9985,386,4,-370,9985,408,5,-345,9985,427,5,-321,9985,440,3,-295,9985,447,0,-267,9985,446,-6,-237,9986,434,-15,-202,9988,415,-28,-163,9989,388,-43,-121,9991,356,-60,-78,9992,321,-77,-34,9993,286,-93,9,9994,251,-107,50,9995,220,-118,88,9995,195,-124,122,9996,171,-125,156,9996,147,-123,196,9995,122,-118,237,9995,98,-111,276,9994,77,-102,309,9993,60,-92,334,9993,48,-83,347,9993,42,-74,344,9993,44,-66,322,9993,55,-59,279,9995,74,-52,215,9996,99,-44,135,9998,130,-37,42,9998,164,-30,-58,9997,200,-22,-164,9996,236,-14,-271,9993,270,-7,-367,9989,296,-3,-404,9986],Bip01_Neck:[-535,318,1295,9895,-514,291,1287,9898,-494,265,1279,9901,-472,236,1272,9904,-446,199,1268,9906,-420,159,1265,9908,-397,125,1263,9910,-378,94,1264,9911,-363,69,1267,9912,-354,51,1274,9911,-352,40,1286,9910,-355,37,1302,9907,-363,39,1321,9905,-375,45,1343,9901,-389,54,1365,9898,-404,64,1388,9894,-419,75,1410,9890,-434,84,1431,9886,-447,91,1448,9883,-459,96,1465,9880,-473,99,1484,9876,-488,102,1503,9873,-503,106,1521,9869,-518,110,1538,9866,-532,115,1550,9863,-544,123,1559,9861,-554,132,1561,9860,-561,145,1556,9860,-565,161,1542,9862,-567,180,1520,9865,-566,201,1492,9869,-563,224,1460,9873,-560,249,1424,9878,-557,276,1386,9883,-553,302,1349,9888,-548,324,1314,9892,-535,318,1295,9895],Bip01_Head:[-79,-72,-552,9983,-56,-67,-559,9983,-33,-62,-567,9983,-9,-55,-577,9982,19,-46,-597,9981,48,-35,-621,9980,74,-20,-640,9978,98,-2,-656,9977,117,20,-669,9976,132,47,-677,9975,141,77,-679,9975,145,108,-674,9975,154,129,-664,9975,172,135,-652,9975,193,131,-641,9976,210,121,-634,9976,217,109,-633,9976,208,102,-641,9976,185,95,-660,9975,155,90,-696,9973,119,90,-751,9970,78,94,-817,9965,36,101,-888,9959,-5,109,-957,9952,-43,119,-1020,9946,-74,127,-1068,9941,-96,133,-1097,9937,-109,133,-1101,9937,-117,126,-1079,9939,-120,114,-1035,9944,-119,96,-975,9950,-115,74,-903,9957,-109,47,-823,9964,-105,12,-738,9971,-100,-27,-654,9977,-94,-62,-579,9982,-79,-72,-552,9983],Bip01_L_Clavicle:[5474,-1658,8193,374,5502,-1656,8175,365,5532,-1655,8156,355,5563,-1654,8135,348,5597,-1649,8112,347,5629,-1641,8092,352,5649,-1631,8080,361,5658,-1623,8074,373,5661,-1617,8073,387,5659,-1615,8074,401,5655,-1618,8075,416,5656,-1626,8072,430,5658,-1639,8067,444,5658,-1652,8064,459,5651,-1663,8065,478,5634,-1670,8075,503,5601,-1668,8096,535,5559,-1656,8124,575,5516,-1637,8154,616,5478,-1618,8180,656,5451,-1606,8198,692,5435,-1598,8207,724,5426,-1589,8212,754,5422,-1582,8214,780,5421,-1579,8214,797,5420,-1584,8213,803,5422,-1598,8210,795,5425,-1616,8206,773,5430,-1633,8203,740,5434,-1647,8201,699,5437,-1654,8201,655,5438,-1656,8203,609,5440,-1656,8205,559,5441,-1655,8208,507,5442,-1655,8211,454,5447,-1655,8210,404,5474,-1658,8193,374],Bip01_L_UpperArm:[-551,5417,482,8372,-598,5405,645,8366,-654,5390,813,8357,-705,5371,980,8347,-739,5344,1139,8341,-748,5312,1282,8340,-730,5276,1416,8343,-697,5235,1551,8348,-664,5197,1671,8351,-651,5167,1763,8352,-674,5152,1811,8349,-730,5148,1815,8346,-804,5152,1785,8343,-893,5166,1718,8340,-996,5190,1609,8334,-1108,5227,1455,8326,-1233,5277,1225,8314,-1361,5333,917,8298,-1469,5383,571,8278,-1550,5422,233,8253,-1602,5450,-51,8229,-1617,5473,-300,8205,-1605,5496,-545,8180,-1574,5515,-759,8155,-1534,5530,-916,8137,-1494,5539,-991,8129,-1455,5542,-963,8137,-1409,5542,-853,8158,-1349,5538,-697,8186,-1273,5531,-531,8215,-1183,5523,-385,8242,-1083,5515,-257,8266,-977,5504,-121,8289,-867,5494,20,8309,-756,5482,165,8327,-646,5462,314,8344,-551,5417,482,8372],Bip01_L_Forearm:[0,0,-1312,9913,0,0,-1240,9922,0,0,-1162,9931,0,0,-1087,9940,0,0,-1023,9946,0,0,-980,9951,0,0,-969,9952,0,0,-985,9950,0,0,-1010,9948,0,0,-1025,9946,0,0,-1012,9948,0,0,-951,9954,0,0,-856,9962,0,0,-754,9970,0,0,-676,9976,0,0,-649,9978,0,0,-679,9976,0,0,-747,9971,0,0,-845,9963,0,0,-964,9952,0,0,-1097,9939,0,0,-1268,9918,0,0,-1482,9888,0,0,-1702,9853,0,0,-1889,9819,0,0,-2006,9796,0,0,-2037,9789,0,0,-2009,9795,0,0,-1943,9808,0,0,-1863,9824,0,0,-1789,9838,0,0,-1721,9850,0,0,-1645,9863,0,0,-1563,9876,0,0,-1479,9889,0,0,-1394,9901,0,0,-1312,9913],Bip01_L_Hand:[-5277,413,413,8473,-5150,534,223,8551,-5017,666,10,8623,-4881,792,-191,8688,-4745,894,-351,8749,-4611,953,-436,8810,-4477,966,-415,8879,-4339,945,-307,8953,-4207,896,-164,9025,-4090,826,-33,9087,-3998,741,33,9135,-3927,619,21,9175,-3871,455,-38,9208,-3835,283,-119,9229,-3829,141,-198,9233,-3862,65,-253,9219,-3950,61,-272,9181,-4088,108,-271,9120,-4250,191,-266,9045,-4409,299,-273,8965,-4542,419,-308,8893,-4648,577,-394,8825,-4743,782,-519,8752,-4825,994,-649,8677,-4895,1173,-752,8607,-4956,1278,-795,8553,-5007,1297,-765,8523,-5048,1254,-685,8512,-5081,1173,-573,8512,-5110,1077,-448,8515,-5140,987,-328,8514,-5169,903,-214,8509,-5194,811,-93,8505,-5218,713,32,8500,-5239,612,160,8493,-5258,511,288,8484,-5277,413,413,8473],Bip01_R_Clavicle:[-5524,473,8227,1248,-5518,471,8233,1238,-5515,469,8236,1229,-5508,469,8242,1220,-5488,474,8256,1211,-5456,481,8279,1202,-5405,486,8312,1195,-5340,488,8355,1192,-5279,493,8393,1191,-5242,504,8416,1192,-5238,524,8417,1194,-5254,549,8405,1197,-5283,580,8384,1201,-5315,613,8361,1207,-5349,650,8336,1211,-5387,692,8307,1212,-5428,738,8277,1209,-5468,788,8247,1201,-5513,848,8214,1183,-5559,914,8179,1159,-5599,978,8148,1137,-5622,1030,8127,1124,-5621,1069,8123,1119,-5605,1099,8131,1119,-5585,1120,8141,1121,-5573,1132,8147,1124,-5573,1137,8146,1124,-5581,1128,8142,1126,-5592,1094,8138,1134,-5607,1033,8133,1152,-5626,954,8127,1174,-5640,867,8123,1194,-5645,782,8127,1209,-5634,700,8140,1218,-5611,618,8161,1225,-5579,537,8188,1233,-5524,472,8227,1248],Bip01_R_UpperArm:[-13,-4577,-191,8888,163,-4590,-398,8873,348,-4595,-625,8852,527,-4595,-840,8825,689,-4594,-1007,8797,822,-4598,-1099,8773,925,-4606,-1094,8758,998,-4622,-1005,8753,1031,-4653,-873,8747,1012,-4706,-740,8733,923,-4793,-603,8706,772,-4902,-447,8669,586,-5011,-292,8628,397,-5101,-157,8589,197,-5164,-50,8560,-20,-5207,49,8536,-216,-5241,159,8511,-356,-5279,302,8479,-422,-5330,502,8434,-440,-5385,743,8381,-437,-5430,987,8327,-431,-5453,1203,8283,-413,-5454,1391,8254,-373,-5441,1566,8233,-321,-5425,1718,8215,-271,-5415,1836,8199,-222,-5423,1921,8175,-174,-5442,1949,8157,-136,-5451,1870,8170,-117,-5447,1666,8217,-106,-5428,1387,8282,-92,-5380,1081,8358,-68,-5293,799,8445,-34,-5155,546,8550,-5,-4973,298,8669,11,-4769,54,8788,-13,-4577,-191,8888],Bip01_R_Forearm:[0,0,-2057,9785,0,0,-2239,9745,0,0,-2418,9702,0,0,-2598,9656,0,0,-2778,9605,0,0,-2960,9551,0,0,-3190,9477,0,0,-3450,9385,0,0,-3653,9308,0,0,-3711,9285,0,0,-3571,9340,0,0,-3287,9443,0,0,-2939,9557,0,0,-2611,9652,0,0,-2298,9731,0,0,-1965,9804,0,0,-1652,9862,0,0,-1400,9900,0,0,-1228,9923,0,0,-1112,9937,0,0,-1030,9946,0,0,-959,9953,0,0,-905,9958,0,0,-876,9961,0,0,-854,9962,0,0,-821,9965,0,0,-755,9970,0,0,-680,9976,0,0,-654,9978,0,0,-676,9976,0,0,-720,9973,0,0,-803,9967,0,0,-944,9954,0,0,-1166,9931,0,0,-1451,9893,0,0,-1762,9843,0,0,-2057,9785],Bip01_R_Hand:[6621,-621,626,7441,6580,-603,585,7482,6536,-586,545,7525,6492,-568,505,7566,6453,-549,461,7604,6421,-528,412,7635,6407,-506,356,7652,6407,-482,292,7656,6403,-454,224,7663,6376,-417,157,7690,6310,-367,86,7748,6218,-307,12,7825,6123,-246,-59,7901,6052,-196,-118,7957,6015,-158,-162,7984,6e3,-128,-194,7995,5990,-103,-222,8002,5967,-81,-253,8019,5930,-61,-290,8046,5885,-45,-328,8077,5834,-33,-364,8113,5777,-23,-395,8152,5713,-17,-423,8195,5641,-16,-448,8244,5567,-16,-467,8293,5495,-16,-476,8340,5409,-11,-477,8396,5324,-6,-463,8451,5300,-21,-411,8469,5339,-56,-316,8448,5410,-101,-195,8406,5517,-157,-61,8337,5666,-226,73,8235,5871,-312,207,8085,6120,-413,346,7889,6380,-519,487,7666,6621,-621,626,7441]},p:[0,.9167,0,0,.912,.0374,0,.9074,.0748,0,.902,.1122,0,.8949,.1494,0,.8873,.1867,0,.881,.2243,0,.876,.2624,0,.8726,.3009,0,.8713,.3401,0,.8729,.3798,0,.8775,.4195,0,.8842,.4592,0,.8921,.4991,0,.9004,.539,0,.9084,.579,0,.915,.6191,0,.9196,.6593,0,.9212,.6995,0,.9194,.7399,0,.9146,.7803,0,.9076,.8208,0,.8995,.8614,0,.8909,.9021,0,.8827,.9429,0,.8759,.9838,0,.8712,1.0248,0,.8695,1.0659,0,.8709,1.1071,0,.8744,1.1483,0,.8796,1.1904,0,.8861,1.2337,0,.8935,1.2778,0,.9015,1.3225,0,.9096,1.3674,0,.9165,1.4122,0,.9167,1.4565],n:37,dur:1.2000000141561031,r:[-1018,-7234,768,6784,-974,-7304,738,6718,-931,-7374,708,6651,-887,-7443,678,6583,-841,-7514,646,6511,-796,-7584,614,6438,-755,-7644,587,6375,-720,-7691,566,6324,-694,-7722,553,6290,-677,-7733,549,6278,-673,-7724,560,6290,-682,-7695,584,6321,-701,-7652,617,6369,-726,-7596,656,6429,-753,-7531,698,6498,-779,-7460,739,6571,-801,-7387,774,6646,-815,-7316,801,6720,-818,-7250,817,6788,-808,-7180,819,6863,-785,-7098,812,6951,-755,-7008,798,7047,-720,-6916,778,7144,-684,-6826,756,7235,-652,-6745,735,7316,-628,-6680,715,7380,-615,-6635,700,7422,-617,-6619,693,7437,-635,-6633,693,7423,-666,-6675,697,7383,-707,-6737,704,7321,-755,-6814,714,7244,-808,-6901,725,7154,-862,-6989,736,7061,-916,-7076,748,6965,-970,-7162,759,6867,-970,-7162,759,6867]},m_walk_slow_01:{q:{Bip01_Pelvis:[7770,6292,-46,57,7771,6292,-34,43,7771,6293,-20,25,7771,6293,-12,14,7771,6293,-17,21,7770,6292,-46,57,7770,6292,-92,113,7769,6291,-138,170,7768,6290,-168,207,7768,6290,-178,220,7768,6290,-178,220,7768,6290,-168,208,7768,6291,-151,186,7769,6291,-120,148,7770,6292,-76,94,7771,6292,-33,40,7771,6293,-1,1,-7771,-6293,-17,21,-7771,-6293,-27,34,-7771,-6293,-31,38,-7771,-6293,-29,36,-7771,-6293,-17,21,7771,6293,-3,4,7771,6293,-23,28,7771,6292,-32,39,7771,6293,-26,32,7771,6293,-11,13,-7771,-6293,-9,12,-7771,-6293,-31,38,-7770,-6292,-58,71,-7770,-6292,-91,113,-7769,-6291,-120,148,-7769,-6291,-132,163,-7769,-6291,-123,152,-7770,-6292,-99,122,-7770,-6292,-67,83,-7771,-6292,-35,43,7771,6293,-4,5,7770,6292,-49,61,7770,6292,-90,111,7769,6292,-113,139,7769,6292,-111,137,7770,6292,-93,114,7770,6292,-68,83,7770,6292,-46,57],Bip01_Spine:[-267,22,160,9994,-267,10,158,9994,-267,-3,158,9994,-266,-14,153,9994,-261,-16,132,9995,-250,-5,94,9995,-236,17,43,9996,-221,38,-10,9996,-208,47,-60,9997,-195,40,-100,9997,-182,22,-129,9996,-173,1,-145,9996,-173,-15,-147,9996,-190,-8,-132,9996,-214,-14,-114,9996,-241,-39,-95,9996,-267,-67,-74,9995,-291,-79,-49,9994,-313,-81,-24,9994,-333,-76,1,9993,-350,-64,23,9993,-360,-37,39,9992,-362,6,48,9992,-359,46,46,9992,-353,66,33,9992,-349,63,12,9993,-347,47,-12,9993,-348,28,-36,9993,-354,13,-55,9993,-372,6,-69,9992,-399,6,-81,9991,-424,9,-91,9990,-439,12,-98,9989,-441,21,-101,9989,-435,32,-95,9989,-422,46,-84,9990,-405,59,-70,9990,-379,73,-61,9991,-345,90,-54,9992,-311,103,-44,9994,-287,105,-21,9994,-275,93,17,9995,-270,72,64,9995,-269,46,114,9995,-267,22,160,9994],Bip01_L_Thigh:[-2229,-9719,-628,390,-2349,-9697,-566,337,-2478,-9670,-492,282,-2588,-9645,-442,231,-2648,-9629,-453,189,-2647,-9624,-573,158,-2604,-9622,-770,137,-2540,-9623,-960,125,-2476,-9629,-1058,121,-2422,-9647,-1017,130,-2373,-9671,-890,150,-2318,-9697,-747,162,-2252,-9719,-649,153,-2151,-9744,-636,89,-2065,-9762,-648,22,1943,9786,666,33,1799,9812,677,70,1680,9831,710,86,1518,9855,738,102,1326,9881,764,117,1117,9904,793,132,915,9927,759,140,735,9944,727,149,577,9958,686,156,418,9969,639,161,410,9970,619,160,367,9973,599,163,297,9976,580,169,213,9979,564,179,55,9984,496,208,-92,9986,436,244,-240,9986,369,275,-402,9982,299,283,-515,9979,258,259,-625,9975,220,218,-715,9970,177,167,-763,9968,131,111,355,-9991,-178,23,-52,-9995,-211,166,-463,-9981,-244,300,-881,-9948,-284,402,-1318,-9896,-348,446,-1713,-9831,-433,447,-1994,-9775,-528,421,-2229,-9719,-628,390],Bip01_L_Calf:[0,0,-5639,8257,0,0,-5115,8592,0,0,-4577,8890,0,0,-4009,9160,0,0,-3393,9406,0,0,-2644,9643,0,0,-1795,9836,0,0,-1020,9947,0,0,-498,9987,0,0,-329,9994,0,0,-405,9991,0,0,-596,9981,0,0,-769,9969,0,0,-896,9959,0,0,-1119,9936,0,0,-1282,9916,0,0,-1377,9904,0,0,-1488,9888,0,0,-1510,9884,0,0,-1469,9891,0,0,-1384,9903,0,0,-1285,9916,0,0,-1213,9925,0,0,-1159,9932,0,0,-1073,9941,0,0,-1235,9922,0,0,-1326,9911,0,0,-1368,9905,0,0,-1400,9901,0,0,-1395,9901,0,0,-1441,9895,0,0,-1480,9889,0,0,-1507,9885,0,0,-1711,9851,0,0,-1915,9814,0,0,-2117,9772,0,0,-2319,9726,0,0,-3170,9483,0,0,-4015,9157,0,0,-4790,8777,0,0,-5439,8390,0,0,-5844,8114,0,0,-5989,8007,0,0,-5871,8094,0,0,-5639,8257],Bip01_L_Foot:[-376,30,-98,9991,-338,9,-44,9993,-302,-10,12,9994,-270,-20,67,9995,-235,-21,116,9996,-182,-27,172,9996,-107,-72,228,9996,-37,-159,259,9994,6,-237,247,9993,16,-258,170,9994,4,-237,46,9996,-13,-198,-83,9997,-26,-155,-173,9996,-13,-93,-219,9996,-14,-13,-201,9997,-15,77,-208,9997,-12,162,-252,9994,2,203,-34,9997,15,243,140,9995,29,282,281,9991,50,321,400,9986,16,276,509,9982,-13,232,632,9976,-44,190,763,9968,-75,148,878,9959,-74,143,996,9948,-68,138,1085,9939,-57,133,1147,9932,-38,128,1185,9928,-47,117,1230,9922,-32,106,1278,9916,-20,95,1293,9915,-18,84,1267,9918,-14,86,1184,9928,-13,88,1030,9945,-16,88,762,9970,-17,86,311,9994,-39,9,134,9998,-51,-52,-47,9999,-57,-88,-223,9996,-74,-102,-384,9991,-128,-97,-538,9983,-211,-74,-581,9980,-301,-29,-383,9987,-376,30,-98,9991],Bip01_L_Toe0:[12,4,6880,7256,11,7,6854,7280,6,15,6792,7338,1,22,6729,7396,-1,25,6703,7419,22,41,6714,7410,77,79,6739,7386,132,116,6764,7362,155,132,6775,7351,133,111,6857,7275,81,62,7053,7087,28,13,7244,6893,6,-7,7321,6811,-6,-17,7295,6838,-35,-40,7232,6904,-63,-63,7169,6970,-75,-73,7143,6997,-78,-79,7134,7005,-44,-45,7108,7032,-10,-10,7082,7059,-12,-17,7073,7067,-1,-9,7077,7064,-3,-9,7087,7054,-6,-8,7096,7044,5,0,7100,7040,3,-2,7135,7005,4,0,7112,7028,5,1,7091,7050,2,0,7134,7006,-1,2,7219,6918,4,3,7317,6815,10,4,7431,6690,6,9,7564,6540,7,-1,7790,6269,28,-6,8022,5969,48,-6,8297,5580,48,-2,8645,5024,32,-14,8534,5211,-7,-42,8249,5651,-45,-71,7941,6076,-61,-83,7806,6247,-43,-61,7588,6511,-24,-39,7361,6767,-6,-18,7125,7016,12,4,6880,7256],Bip01_R_Thigh:[-582,-9975,212,311,-494,-9980,180,310,-353,-9987,146,306,-186,-9992,112,307,-26,-9993,77,322,71,-9992,22,362,159,-9989,-34,419,277,-9983,-90,475,455,-9974,-148,513,565,-9967,-202,531,749,-9953,-258,534,903,-9939,-317,523,1039,-9925,-378,499,980,-9935,-362,435,879,-9948,-347,363,750,-9960,-336,311,554,-9974,-329,280,101,-9996,-177,147,-370,-9992,-18,13,823,9964,-125,101,1226,9919,-232,174,1599,9864,-286,192,1958,9799,-307,172,2270,9732,-320,124,2498,9675,-354,72,2586,9650,-404,21,-2561,-9655,453,31,-2491,-9671,502,73,-2433,-9683,539,101,-2425,-9683,578,109,-2477,-9667,618,95,-2528,-9654,627,77,-2517,-9659,593,69,-2450,-9682,487,68,-2350,-9713,328,69,-2239,-9744,150,74,-2138,-9767,-12,83,-2126,-9769,27,128,-1972,-9801,73,186,-1750,-9841,112,245,-1501,-9880,143,290,-1309,-9907,166,310,-1103,-9931,181,314,-870,-9954,198,311,-582,-9975,212,311],Bip01_R_Calf:[0,0,-896,9959,0,0,-959,9953,0,0,-918,9957,0,0,-824,9965,0,0,-743,9971,0,0,-775,9969,0,0,-812,9966,0,0,-802,9967,0,0,-710,9974,0,0,-849,9963,0,0,-857,9962,0,0,-917,9957,0,0,-985,9950,0,0,-1444,9894,0,0,-1938,9809,0,0,-2386,9710,0,0,-2801,9599,0,0,-3559,9344,0,0,-4364,8996,0,0,-5040,8636,0,0,-5444,8387,0,0,-5576,8300,0,0,-5527,8332,0,0,-5308,8474,0,0,-4915,8707,0,0,-4200,9074,0,0,-3167,9484,0,0,-2075,9781,0,0,-1199,9927,0,0,-675,9976,0,0,-457,9989,0,0,-391,9991,0,0,-370,9992,0,0,-457,9989,0,0,-672,9976,0,0,-938,9955,0,0,-1178,9929,0,0,-1597,9871,0,0,-1731,9848,0,0,-1726,9849,0,0,-1664,9860,0,0,-1546,9879,0,0,-1399,9901,0,0,-1201,9927,0,0,-896,9959],Bip01_R_Foot:[363,-306,460,9977,369,-301,596,9970,374,-298,680,9964,376,-296,737,9960,368,-294,800,9956,380,-276,927,9945,384,-258,1057,9932,380,-240,1163,9921,372,-222,1216,9915,370,-169,1324,9903,356,-117,1369,9898,348,-60,1386,9896,359,-1,1350,9901,328,36,1254,9915,299,75,1022,9942,279,118,548,9979,265,163,-312,9989,401,235,-351,9982,543,288,-387,9973,674,311,-402,9963,762,300,-374,9958,778,263,-262,9962,725,209,-86,9970,644,155,89,9977,573,109,199,9980,531,73,208,9982,488,49,153,9986,433,50,80,9989,381,84,22,9991,351,170,31,9991,348,292,128,9988,355,388,211,9983,352,399,209,9983,338,293,109,9988,328,114,-59,9993,331,-80,-261,9990,343,-243,-455,9980,356,-235,-103,9989,364,-233,109,9989,369,-235,251,9986,359,-242,362,9983,372,-257,425,9980,375,-272,472,9977,368,-289,493,9976,363,-306,460,9977],Bip01_R_Toe0:[0,2,7103,7038,-1,-1,7113,7028,-2,-2,7103,7038,-2,-3,7092,7048,-3,-6,7102,7038,-13,-10,7111,7029,-7,-9,7103,7038,-1,-8,7095,7046,-11,-12,7111,7029,-34,-23,7196,6942,-28,-29,7277,6857,-23,-34,7390,6735,-46,-45,7537,6570,-82,-60,7852,6189,-149,-109,8239,5662,-206,-166,8681,4954,-218,-196,9174,3967,-184,-155,8938,4477,-99,-53,8253,5644,-13,49,7415,6708,23,91,7027,7113,24,84,7010,7129,24,68,6969,7170,25,53,6928,7210,26,46,6911,7226,16,29,6875,7260,-7,-11,6788,7342,-30,-51,6700,7422,-40,-68,6663,7455,-35,-62,6732,7393,-23,-48,6897,7239,-11,-33,7059,7082,-6,-27,7125,7016,1,-15,7148,6992,16,13,7203,6935,32,41,7258,6878,38,53,7280,6854,45,46,7262,6873,35,45,7159,6981,27,45,7054,7087,33,38,7035,7106,24,41,7044,7097,17,20,7069,7072,10,-1,7093,7047,0,2,7103,7038],Bip01_Spine1:[131,159,-114,9996,159,144,-119,9996,189,128,-124,9996,216,116,-130,9995,237,113,-143,9995,251,126,-166,9994,258,152,-197,9993,264,177,-227,9991,277,192,-245,9990,301,194,-247,9990,331,189,-239,9989,359,177,-227,9988,374,159,-215,9988,372,121,-203,9989,366,80,-190,9990,342,53,-180,9991,299,42,-170,9993,249,34,-159,9995,194,29,-148,9996,138,27,-138,9997,84,26,-131,9998,36,25,-128,9998,-4,24,-130,9998,-33,25,-142,9998,-53,28,-162,9998,-66,33,-188,9997,-77,37,-214,9996,-89,39,-239,9996,-104,39,-256,9995,-124,30,-262,9995,-145,14,-257,9995,-166,1,-251,9994,-181,2,-245,9994,-188,19,-240,9994,-190,48,-235,9994,-187,83,-229,9994,-177,118,-220,9994,-160,158,-210,9994,-136,205,-197,9994,-105,245,-184,9994,-69,265,-170,9994,-26,256,-156,9994,25,228,-142,9995,79,191,-128,9996,131,159,-114,9996],Bip01_Spine2:[102,128,-85,9997,126,119,-87,9997,150,109,-88,9997,172,101,-92,9997,190,99,-100,9996,202,105,-116,9996,210,117,-139,9995,217,130,-161,9995,227,137,-175,9994,245,141,-178,9993,266,142,-174,9993,286,139,-167,9993,296,128,-161,9992,298,99,-156,9993,296,66,-151,9993,279,44,-145,9994,246,35,-138,9995,207,28,-130,9996,164,23,-121,9997,120,21,-113,9998,77,19,-107,9998,38,18,-103,9998,5,17,-103,9998,-21,18,-109,9998,-41,21,-120,9998,-57,25,-134,9998,-70,28,-150,9998,-83,31,-164,9997,-97,31,-175,9997,-111,25,-181,9997,-122,13,-183,9997,-133,3,-183,9996,-141,4,-183,9996,-145,17,-181,9996,-147,38,-177,9996,-145,64,-172,9996,-138,90,-167,9996,-126,119,-162,9996,-111,153,-156,9996,-90,182,-149,9996,-63,197,-140,9996,-28,192,-128,9996,14,173,-114,9997,59,149,-99,9997,102,128,-85,9997],Bip01_Neck:[-326,17,1527,9876,-332,10,1511,9879,-339,3,1496,9881,-344,-3,1481,9883,-343,-9,1467,9885,-333,-14,1455,9887,-316,-19,1444,9889,-298,-23,1433,9891,-280,-25,1422,9893,-266,-24,1407,9896,-253,-21,1390,9899,-239,-17,1377,9901,-223,-16,1373,9902,-207,-18,1392,9899,-190,-21,1416,9896,-165,-26,1433,9894,-129,-33,1442,9894,-87,-42,1450,9893,-43,-50,1457,9892,1,-59,1463,9891,42,-68,1467,9890,77,-77,1469,9890,104,-84,1470,9890,120,-91,1467,9890,127,-97,1461,9890,127,-102,1453,9892,123,-107,1443,9893,118,-113,1433,9894,113,-118,1424,9896,104,-124,1415,9897,89,-131,1405,9898,73,-137,1397,9900,56,-140,1393,9900,38,-140,1394,9900,18,-139,1400,9900,-3,-135,1407,9899,-29,-130,1415,9898,-58,-122,1421,9897,-91,-113,1428,9895,-126,-101,1437,9894,-163,-85,1448,9892,-202,-63,1465,9889,-243,-38,1485,9885,-284,-10,1506,9881,-326,17,1527,9876],Bip01_Head:[-337,-145,-191,9990,-346,-154,-216,9990,-357,-163,-243,9988,-365,-173,-263,9987,-363,-180,-267,9987,-348,-184,-252,9988,-324,-185,-225,9990,-298,-183,-192,9991,-277,-179,-159,9992,-264,-174,-133,9993,-252,-168,-116,9994,-241,-163,-106,9994,-227,-159,-99,9995,-215,-160,-84,9995,-203,-162,-68,9995,-179,-162,-63,9996,-140,-159,-71,9997,-94,-155,-84,9997,-45,-151,-98,9997,4,-148,-114,9997,50,-144,-129,9997,90,-142,-144,9997,120,-140,-156,9996,139,-138,-167,9996,149,-137,-177,9995,153,-136,-186,9995,151,-135,-193,9995,148,-135,-199,9995,146,-136,-202,9995,138,-139,-198,9995,122,-143,-185,9996,105,-148,-173,9996,89,-152,-161,9996,73,-157,-150,9996,57,-161,-144,9996,39,-165,-140,9997,15,-170,-135,9997,-13,-177,-120,9997,-45,-184,-99,9997,-81,-190,-83,9997,-121,-190,-82,9996,-169,-184,-101,9995,-223,-173,-131,9994,-281,-159,-164,9992,-337,-145,-191,9990],Bip01_L_Clavicle:[6043,-1267,7807,953,6046,-1262,7808,938,6049,-1258,7808,922,6051,-1252,7809,908,6052,-1241,7810,899,6053,-1223,7813,898,6052,-1200,7816,903,6051,-1175,7820,909,6049,-1151,7825,913,6044,-1127,7832,914,6038,-1102,7841,912,6032,-1079,7848,912,6032,-1063,7850,920,6038,-1066,7842,942,6048,-1074,7831,965,6061,-1071,7818,988,6074,-1049,7807,1017,6085,-1014,7799,1054,6094,-971,7791,1097,6101,-925,7785,1139,6108,-881,7779,1178,6113,-843,7774,1211,6116,-810,7771,1236,6118,-782,7770,1254,6118,-757,7770,1265,6117,-731,7772,1275,6115,-704,7775,1283,6111,-677,7779,1289,6108,-654,7783,1295,6104,-636,7787,1296,6100,-624,7792,1292,6095,-617,7797,1285,6089,-620,7803,1277,6080,-636,7810,1267,6069,-662,7819,1254,6059,-695,7827,1239,6050,-731,7832,1222,6046,-766,7835,1204,6043,-803,7837,1185,6041,-849,7836,1162,6041,-908,7834,1133,6041,-985,7830,1096,6042,-1077,7823,1050,6043,-1174,7815,1001,6043,-1267,7807,953],Bip01_L_UpperArm:[2620,5132,-1712,7991,2632,5120,-1683,8e3,2640,5106,-1653,8013,2645,5099,-1617,8023,2646,5106,-1568,8028,2649,5131,-1508,8023,2652,5167,-1442,8010,2649,5210,-1368,7996,2635,5254,-1282,7986,2606,5299,-1183,7981,2565,5345,-1078,7979,2508,5389,-980,7981,2434,5426,-901,7988,2313,5467,-825,8004,2176,5507,-750,8022,2043,5541,-692,8039,1950,5556,-686,8052,1950,5532,-772,8061,2021,5475,-926,8066,2101,5400,-1106,8073,2132,5326,-1270,8090,2100,5256,-1421,8120,2050,5179,-1576,8153,2011,5103,-1723,8181,2e3,5034,-1846,8200,2002,4964,-1955,8216,1996,4893,-2054,8236,1985,4836,-2129,8254,1972,4809,-2165,8263,1943,4820,-2159,8265,1901,4862,-2121,8260,1866,4921,-2056,8249,1854,4981,-1985,8234,1881,5046,-1906,8207,1934,5116,-1818,8171,2008,5176,-1736,8133,2099,5210,-1677,8100,2241,5203,-1657,8071,2431,5161,-1667,8041,2606,5111,-1685,8014,2725,5074,-1703,7994,2759,5064,-1713,7987,2731,5076,-1716,7988,2673,5102,-1716,7992,2620,5132,-1712,7991],Bip01_L_Forearm:[0,0,-1671,9858,0,0,-1813,9833,0,0,-1965,9804,0,0,-2097,9777,0,0,-2178,9759,0,0,-2196,9755,0,0,-2168,9761,0,0,-2112,9773,0,0,-2046,9787,0,0,-1971,9803,0,0,-1879,9821,0,0,-1774,9840,0,0,-1657,9861,0,0,-1515,9883,0,0,-1352,9907,0,0,-1196,9927,0,0,-1077,9941,0,0,-999,9949,0,0,-948,9954,0,0,-925,9956,0,0,-932,9955,0,0,-972,9952,0,0,-1043,9944,0,0,-1139,9934,0,0,-1254,9920,0,0,-1401,9900,0,0,-1580,9873,0,0,-1759,9843,0,0,-1909,9815,0,0,-2036,9789,0,0,-2153,9764,0,0,-2235,9746,0,0,-2260,9740,0,0,-2202,9753,0,0,-2080,9780,0,0,-1938,9809,0,0,-1821,9832,0,0,-1732,9848,0,0,-1650,9862,0,0,-1586,9872,0,0,-1549,9878,0,0,-1552,9878,0,0,-1586,9872,0,0,-1631,9865,0,0,-1671,9858],Bip01_L_Hand:[-6353,85,-251,7717,-6468,94,-264,7621,-6587,103,-278,7517,-6705,113,-289,7411,-6815,124,-293,7310,-6916,138,-287,7215,-7008,152,-275,7126,-7087,166,-260,7047,-7151,178,-246,6983,-7204,188,-235,6928,-7245,196,-227,6885,-7257,204,-214,6873,-7222,211,-192,6909,-7113,220,-152,7023,-6946,231,-99,7188,-6776,240,-46,7349,-6664,247,-9,7451,-6631,253,12,7480,-6647,258,21,7465,-6692,258,19,7425,-6746,251,4,7376,-6815,231,-28,7314,-6904,201,-77,7229,-6998,169,-130,7138,-7081,144,-177,7056,-7160,125,-219,6975,-7239,109,-261,6891,-7304,98,-297,6822,-7337,92,-322,6785,-7328,95,-334,6794,-7290,104,-337,6835,-7243,108,-340,6884,-7207,97,-351,6922,-7178,73,-368,6951,-7145,42,-385,6985,-7107,13,-394,7023,-7065,-6,-390,7065,-7006,-2,-346,7126,-6926,27,-267,7206,-6841,61,-190,7290,-6743,94,-140,7382,-6638,112,-136,7476,-6537,114,-166,7564,-6441,103,-210,7645,-6353,85,-251,7717],Bip01_R_Clavicle:[-6032,928,7827,1217,-6009,887,7847,1229,-5986,843,7867,1243,-5964,803,7886,1254,-5942,770,7905,1261,-5921,746,7923,1264,-5900,729,7940,1263,-5880,717,7957,1258,-5863,710,7971,1248,-5846,706,7987,1232,-5830,706,8002,1211,-5818,714,8013,1188,-5817,736,8015,1167,-5828,779,8004,1160,-5852,832,7983,1150,-5878,890,7961,1127,-5896,951,7945,1092,-5905,1014,7936,1054,-5908,1079,7930,1013,-5912,1142,7924,971,-5919,1201,7915,928,-5934,1256,7900,886,-5953,1305,7882,846,-5973,1340,7864,811,-5988,1358,7852,786,-5996,1361,7847,772,-5999,1352,7847,766,-6e3,1339,7849,764,-6001,1328,7850,760,-6001,1316,7853,758,-6e3,1299,7856,758,-5999,1280,7860,761,-6002,1262,7859,770,-6010,1244,7855,786,-6020,1226,7847,807,-6033,1206,7838,833,-6047,1182,7828,862,-6067,1151,7813,895,-6092,1115,7794,933,-6113,1078,7778,975,-6121,1044,7771,1018,-6110,1015,7777,1065,-6087,986,7792,1115,-6058,958,7811,1166,-6032,928,7827,1217],Bip01_R_UpperArm:[-3220,-4803,-2177,7861,-3290,-4721,-2314,7843,-3327,-4608,-2499,7838,-3357,-4504,-2662,7832,-3372,-4430,-2775,7828,-3357,-4398,-2829,7834,-3318,-4395,-2841,7847,-3279,-4409,-2825,7862,-3267,-4428,-2793,7868,-3292,-4445,-2750,7863,-3337,-4464,-2693,7853,-3383,-4493,-2628,7839,-3416,-4535,-2559,7823,-3434,-4604,-2484,7799,-3441,-4701,-2381,7770,-3460,-4788,-2281,7738,-3493,-4835,-2208,7715,-3529,-4835,-2156,7714,-3561,-4808,-2107,7729,-3572,-4781,-2057,7754,-3548,-4781,-2003,7780,-3459,-4826,-1917,7813,-3320,-4904,-1796,7854,-3183,-4989,-1664,7886,-3100,-5053,-1561,7900,-3091,-5083,-1533,7889,-3126,-5093,-1564,7863,-3178,-5096,-1617,7830,-3219,-5101,-1652,7801,-3243,-5109,-1665,7784,-3260,-5113,-1674,7772,-3278,-5118,-1677,7761,-3289,-5123,-1680,7752,-3286,-5139,-1669,7745,-3269,-5159,-1653,7742,-3253,-5171,-1648,7742,-3253,-5159,-1671,7745,-3283,-5109,-1734,7752,-3335,-5030,-1824,7761,-3384,-4948,-1917,7770,-3404,-4887,-1993,7781,-3387,-4857,-2042,7794,-3347,-4844,-2078,7810,-3298,-4837,-2107,7827,-3220,-4803,-2177,7861],Bip01_R_Forearm:[0,0,-2200,9754,0,0,-2222,9749,0,0,-2245,9744,0,0,-2267,9739,0,0,-2285,9734,0,0,-2306,9729,0,0,-2330,9724,0,0,-2341,9721,0,0,-2328,9724,0,0,-2285,9734,0,0,-2220,9749,0,0,-2137,9768,0,0,-2039,9789,0,0,-1901,9817,0,0,-1731,9848,0,0,-1577,9874,0,0,-1489,9888,0,0,-1495,9887,0,0,-1565,9876,0,0,-1659,9860,0,0,-1739,9847,0,0,-1809,9834,0,0,-1884,9820,0,0,-1947,9808,0,0,-1981,9801,0,0,-1977,9802,0,0,-1944,9808,0,0,-1899,9817,0,0,-1860,9824,0,0,-1833,9829,0,0,-1809,9834,0,0,-1779,9839,0,0,-1737,9847,0,0,-1667,9859,0,0,-1578,9874,0,0,-1497,9886,0,0,-1451,9893,0,0,-1444,9894,0,0,-1461,9892,0,0,-1507,9885,0,0,-1585,9873,0,0,-1705,9853,0,0,-1863,9824,0,0,-2036,9790,0,0,-2200,9754],Bip01_R_Hand:[6842,392,-233,7277,6878,389,-235,7244,6915,386,-237,7208,6948,383,-239,7176,6972,381,-243,7153,6983,379,-250,7142,6985,378,-260,7140,6983,376,-269,7142,6981,373,-274,7143,6981,368,-275,7144,6980,363,-275,7145,6979,356,-270,7147,6978,351,-258,7149,6980,346,-234,7147,6985,342,-200,7144,6985,337,-168,7145,6976,332,-147,7154,6954,326,-142,7176,6924,319,-147,7206,6887,312,-156,7240,6850,307,-164,7276,6809,304,-172,7314,6762,303,-181,7357,6718,301,-189,7398,6683,296,-191,7429,6659,286,-184,7451,6643,273,-171,7466,6634,260,-156,7475,6629,249,-145,7480,6631,243,-137,7479,6640,238,-132,7471,6651,235,-128,7461,6662,234,-125,7452,6669,234,-122,7446,6675,238,-120,7440,6684,242,-120,7431,6701,248,-124,7416,6731,253,-135,7389,6769,258,-151,7353,6807,266,-169,7317,6833,280,-185,7292,6844,303,-198,7280,6846,331,-210,7278,6843,362,-221,7278,6842,392,-233,7277]},p:[0,.8943,0,0,.8947,.0224,0,.8953,.0445,0,.8955,.0666,0,.8945,.089,0,.8918,.112,0,.8879,.1359,0,.8838,.1612,0,.8802,.188,0,.8773,.2158,0,.8746,.2444,0,.8724,.2738,0,.871,.3042,0,.8706,.3349,0,.8705,.3655,0,.8717,.3952,0,.8745,.4236,0,.8779,.4506,0,.8816,.4769,0,.8854,.5027,0,.889,.5281,0,.8919,.5532,0,.8939,.5784,0,.8949,.6036,0,.8951,.6291,0,.8945,.6545,0,.8935,.6796,0,.8923,.7049,0,.8909,.7308,0,.8887,.7576,0,.8854,.7858,0,.8821,.816,0,.8794,.8492,0,.8767,.8865,0,.8741,.9263,0,.8722,.9663,0,.8715,1.0037,0,.8727,1.0391,0,.8751,1.0734,0,.8783,1.1051,0,.8814,1.1327,0,.8844,1.1546,0,.8876,1.172,0,.891,1.1876,0,.8943,1.2041],n:45,dur:1.4666666649281979,r:[-768,-6493,840,7518,-752,-6519,827,7499,-736,-6544,816,7479,-718,-6572,801,7459,-691,-6607,773,7433,-647,-6650,721,7404,-592,-6699,654,7371,-540,-6751,588,7333,-507,-6804,543,7289,-497,-6866,523,7233,-503,-6934,519,7167,-517,-6997,525,7105,-535,-7042,536,7058,-563,-7058,561,7038,-592,-7068,588,7023,-615,-7069,610,7019,-635,-7062,631,7022,-658,-7053,656,7027,-681,-7041,680,7034,-700,-7029,702,7043,-714,-7015,718,7053,-720,-7003,725,7064,-714,-6991,721,7077,-691,-6982,700,7090,-651,-6976,661,7104,-600,-6969,611,7119,-547,-6960,559,7137,-496,-6946,511,7158,-456,-6925,473,7183,-434,-6884,456,7224,-426,-6826,454,7280,-420,-6768,455,7335,-424,-6716,466,7381,-438,-6678,487,7414,-460,-6645,518,7439,-486,-6616,552,7462,-510,-6587,580,7483,-531,-6557,599,7506,-550,-6527,612,7530,-571,-6502,628,7549,-599,-6485,654,7559,-636,-6479,692,7557,-679,-6482,740,7547,-724,-6489,791,7532,-768,-6493,840,7518]},m_walk_fast_01:{q:{Bip01_Pelvis:[7371,6755,-85,93,7321,6809,-37,116,7264,6870,20,144,7206,6929,77,171,7154,6982,125,194,7113,7023,156,207,7090,7046,162,206,7110,7028,103,172,7168,6971,-14,108,7226,6910,-130,38,-7252,-6882,185,12,-7239,-6895,168,42,-7210,-6926,116,70,-7172,-6967,46,92,-7130,-7009,-25,107,-7094,-7046,-82,114,-7070,-7070,-109,109,-7059,-7080,-97,85,-7056,-7084,-57,43,7059,7082,3,9,7063,7077,-52,60,7068,7072,-98,100,7069,7069,-119,119,7064,7075,-96,96,7055,7086,-38,38,-7053,-7088,-22,23,-7070,-7070,-52,52,-7107,-7033,-47,46,-7154,-6985,-29,27,7208,6930,3,1,7264,6871,-28,33,7320,6811,-59,65,7371,6755,-85,93],Bip01_Spine:[-7,24,-118,9998,-50,46,-119,9998,-93,66,-128,9998,-137,86,-137,9997,-181,106,-138,9996,-228,130,-124,9995,-277,158,-88,9994,-348,212,6,9991,-432,290,150,9984,-494,359,290,9976,-502,378,374,9972,-455,335,398,9975,-377,258,397,9981,-279,163,381,9987,-174,69,357,9991,-74,-7,334,9993,7,-51,319,9994,73,-55,304,9994,135,-30,282,9994,190,10,258,9994,235,53,241,9993,267,85,238,9992,283,93,258,9991,261,56,347,9989,199,-17,496,9985,125,-89,626,9978,73,-126,660,9976,49,-124,594,9980,34,-105,482,9987,23,-76,340,9993,15,-41,182,9997,6,-6,25,9999,-7,24,-118,9998],Bip01_L_Thigh:[-392,-9960,-783,66,-105,-9965,-814,55,173,-9961,-849,51,437,-9950,-880,52,687,-9935,-896,56,915,-9917,-892,58,1116,-9899,-861,53,1267,-9887,-789,22,-1359,9883,682,36,-1235,9902,630,59,-1213,9908,575,62,-749,9953,603,16,332,-9974,-622,38,-420,-9971,-611,70,-1036,-9932,-516,55,-1615,-9860,-396,16,2060,9779,343,14,2293,9724,399,5,-2378,-9698,-516,28,-2429,-9678,-644,55,-2446,-9663,-787,57,-2412,-9658,-943,49,-2328,-9668,-1041,36,-2340,-9666,-1034,19,2406,9650,1036,9,2429,9646,1015,38,2359,9672,926,44,2158,9731,785,56,1868,9802,632,73,1641,9840,673,41,1307,9888,710,5,-871,-9933,-746,30,-392,-9960,-783,66],Bip01_L_Calf:[0,0,-1862,9824,0,0,-1910,9815,0,0,-1956,9806,0,0,-2003,9796,0,0,-2050,9787,0,0,-2097,9777,0,0,-2144,9767,0,0,-2190,9756,0,0,-2237,9746,0,0,-2675,9635,0,0,-3108,9504,0,0,-4023,9154,0,0,-4900,8716,0,0,-5592,8289,0,0,-5785,8156,0,0,-5764,8170,0,0,-5532,8329,0,0,-5019,8648,0,0,-4257,9047,0,0,-3407,9401,0,0,-2419,9702,0,0,-1424,9897,0,0,-931,9956,0,0,-1194,9927,0,0,-1591,9872,0,0,-1895,9818,0,0,-2142,9767,0,0,-2167,9761,0,0,-2030,9791,0,0,-2265,9739,0,0,-2298,9731,0,0,-2135,9768,0,0,-1862,9824],Bip01_L_Foot:[281,137,975,9946,293,137,1361,9901,320,136,1637,9858,348,134,1799,9829,364,133,1843,9820,357,133,1757,9836,315,133,1521,9877,208,127,1112,9934,46,101,477,9987,-47,27,219,9996,-135,-56,-39,9998,-133,-125,-7,9997,-135,-184,24,9996,-189,-235,-297,9990,-319,-343,-343,9982,-486,-443,-300,9973,-623,-454,-164,9968,-660,-360,121,9970,-591,-239,494,9966,-460,-150,783,9957,-278,-82,829,9960,-57,-75,798,9967,140,-116,902,9957,327,-132,758,9964,505,-128,569,9969,604,-78,398,9972,597,26,351,9975,479,162,248,9983,342,289,57,9989,322,272,430,9981,304,239,705,9967,290,193,896,9953,281,137,975,9946],Bip01_L_Toe0:[-16,-24,7133,7007,-25,-75,7106,7034,-43,-109,7155,6984,-68,-129,7280,6853,-100,-137,7478,6635,-135,-141,7744,6322,-171,-147,8072,5897,-203,-161,8451,5338,-225,-188,8871,4605,-87,-96,8730,4874,51,-4,8578,5138,310,240,7953,6048,565,481,7221,6876,801,738,6859,7193,813,783,6823,7221,835,873,6751,7276,847,919,6714,7303,767,693,6867,7194,604,240,7155,6954,522,14,7289,6825,234,-151,7216,6916,-54,-316,7133,6999,-284,-344,7198,6926,-213,-235,7238,6892,-72,-15,7312,6820,-1,94,7347,6782,-42,75,7383,6742,-46,19,7177,6961,-85,-64,7185,6953,-44,-83,7195,6943,-51,-45,7156,6983,-58,-7,7105,7035,-16,-24,7133,7007],Bip01_R_Thigh:[2176,9742,-573,66,2366,9693,-652,70,2539,9644,-720,71,2626,9618,-756,79,2607,9622,-769,107,2532,9642,-767,146,2434,9670,-719,180,2309,9711,-550,200,2198,9746,-341,217,2080,9777,-161,214,1945,9806,-39,195,1724,9848,-19,168,1345,9907,-21,135,906,9957,-37,98,440,9989,-58,60,-24,9999,-76,23,422,-9990,83,10,707,-9974,81,40,974,-9951,70,68,1217,-9924,45,90,1420,-9897,7,103,1589,-9871,-45,108,1724,-9848,-113,109,1819,-9829,-203,118,-1403,9900,-7,9,-869,9957,-245,142,-273,9987,-334,214,339,9982,-403,245,853,9946,-524,234,1304,9892,-617,197,1610,9848,-615,154,1888,9800,-595,111,2176,9742,-573,66],Bip01_R_Calf:[0,0,-5004,8657,0,0,-4376,8991,0,0,-3726,9279,0,0,-3091,9509,0,0,-2443,9696,0,0,-1821,9832,0,0,-1365,9905,0,0,-1325,9911,0,0,-1505,9885,0,0,-1722,9850,0,0,-2e3,9797,0,0,-2186,9757,0,0,-2111,9774,0,0,-1929,9811,0,0,-1681,9857,0,0,-1411,9899,0,0,-1220,9924,0,0,-1203,9926,0,0,-1196,9927,0,0,-1223,9924,0,0,-1321,9911,0,0,-1461,9892,0,0,-1611,9868,0,0,-1740,9846,0,0,-2773,9607,0,0,-3919,9199,0,0,-4883,8725,0,0,-5603,8282,0,0,-5819,8131,0,0,-5839,8117,0,0,-5600,8284,0,0,-5305,8475,0,0,-5004,8657],Bip01_R_Foot:[112,713,-19,9973,205,386,-462,9979,227,56,-897,9956,212,-161,-1030,9942,226,-185,-602,9977,279,-86,121,9994,340,-3,638,9973,379,-25,542,9977,406,-62,217,9988,395,-99,15,9991,417,-112,15,9990,465,-94,303,9983,507,-78,533,9972,545,-53,693,9960,581,-20,799,9950,617,22,871,9942,654,75,949,9932,683,140,1072,9917,699,210,1180,9902,716,295,1231,9893,740,404,1186,9893,780,537,974,9906,852,686,513,9926,1004,838,-263,9910,782,1084,-849,9873,530,1171,-1365,9822,459,1090,-1682,9785,441,913,-1820,9780,410,633,-1814,9804,343,435,-1529,9866,258,498,-1054,9927,180,608,-538,9964,112,713,-19,9973],Bip01_R_Toe0:[-309,-484,7108,7009,-225,-382,7032,7095,-57,-177,6873,7260,27,-74,6791,7339,11,-51,6838,7295,-21,-6,6932,7206,-36,17,6978,7161,7,30,7100,7041,51,43,7219,6918,120,49,7427,6694,115,84,7527,6581,87,93,7579,6521,56,81,7558,6545,22,49,7525,6585,-16,8,7491,6623,-60,-32,7469,6647,-111,-60,7482,6633,-169,-65,7541,6563,-232,-44,7640,6446,-290,-38,7778,6277,-331,-78,7958,6045,-359,-133,8218,5683,-383,-154,8586,5107,-410,-83,9049,4234,-501,-237,8814,4690,-592,-390,8553,5131,-157,-83,8029,5956,275,269,7104,7026,313,374,7274,6843,393,333,7136,6986,218,129,7136,6999,-134,-280,7123,7011,-309,-484,7108,7009],Bip01_Spine1:[-51,15,539,9984,-88,9,524,9985,-129,2,512,9985,-169,-4,499,9985,-206,-10,484,9985,-236,-15,465,9985,-256,-20,439,9986,-257,-24,389,9988,-240,-27,318,9991,-213,-29,258,9993,-181,-30,238,9994,-150,-29,264,9994,-118,-28,317,9993,-83,-26,382,9991,-44,-24,449,9989,0,-20,506,9986,51,-15,539,9984,117,-4,546,9983,198,11,537,9983,285,27,517,9982,366,41,492,9980,431,49,467,9979,469,47,449,9978,459,20,434,9979,404,-28,419,9982,330,-75,410,9985,265,-98,411,9987,213,-95,424,9987,160,-80,443,9988,107,-58,466,9987,55,-33,491,9987,2,-7,516,9986,-51,15,539,9984],Bip01_Spine2:[-41,3,494,9987,-76,-2,466,9988,-113,-6,436,9989,-151,-11,405,9990,-186,-15,377,9990,-214,-19,355,9990,-232,-22,339,9991,-235,-23,338,9990,-221,-23,351,9990,-197,-22,371,9990,-169,-20,389,9990,-142,-18,407,9990,-113,-17,429,9989,-82,-15,451,9988,-47,-12,471,9988,-6,-8,486,9987,41,-3,494,9987,103,7,489,9986,181,21,474,9986,264,35,453,9985,342,48,433,9984,406,56,420,9982,445,56,418,9980,442,37,442,9979,399,1,487,9979,337,-35,533,9979,280,-54,557,9979,230,-55,559,9981,177,-48,552,9982,123,-37,539,9984,68,-23,523,9985,13,-9,507,9986,-41,3,494,9987],Bip01_Neck:[-105,45,1762,9842,-116,42,1768,9841,-127,39,1774,9840,-138,36,1779,9838,-148,33,1785,9837,-159,30,1791,9836,-170,27,1797,9835,-181,24,1803,9833,-192,21,1809,9832,-202,18,1815,9831,-211,15,1820,9830,-219,13,1824,9829,-227,11,1828,9828,-234,9,1832,9827,-240,7,1835,9826,-243,6,1837,9826,-244,6,1838,9826,-242,7,1836,9826,-236,8,1833,9827,-228,11,1829,9828,-219,13,1824,9829,-210,16,1819,9830,-201,18,1814,9831,-193,20,1810,9832,-184,23,1805,9833,-174,26,1799,9834,-164,28,1794,9835,-155,31,1789,9836,-145,34,1783,9838,-135,36,1778,9839,-125,39,1773,9840,-115,42,1767,9841,-105,45,1762,9842],Bip01_Head:[59,44,-894,9959,117,-31,-883,9959,182,-109,-871,9959,249,-187,-861,9957,314,-260,-857,9954,370,-324,-860,9950,414,-373,-872,9945,435,-401,-905,9940,432,-408,-956,9935,409,-401,-1005,9932,373,-382,-1035,9931,328,-351,-1044,9933,276,-308,-1042,9936,220,-256,-1036,9939,160,-200,-1029,9943,98,-144,-1026,9945,35,-94,-1032,9945,-39,-51,-1045,9944,-128,-12,-1064,9941,-222,23,-1088,9937,-311,53,-1117,9931,-382,80,-1148,9925,-426,107,-1182,9919,-414,138,-1231,9913,-351,173,-1293,9907,-269,203,-1341,9903,-200,215,-1345,9904,-151,205,-1303,9911,-105,184,-1237,9920,-61,153,-1155,9931,-20,117,-1066,9941,19,79,-976,9951,59,44,-894,9959],Bip01_L_Clavicle:[5912,-1750,7825,861,5888,-1732,7844,888,5861,-1710,7865,918,5833,-1687,7887,949,5807,-1665,7908,978,5784,-1647,7925,1003,5768,-1636,7937,1021,5761,-1635,7941,1031,5767,-1648,7934,1029,5786,-1674,7917,1014,5814,-1709,7891,990,5849,-1749,7861,959,5886,-1791,7827,926,5933,-1837,7786,887,5991,-1888,7734,840,6050,-1939,7681,789,6099,-1987,7635,739,6127,-2027,7606,695,6130,-2065,7597,655,6115,-2104,7602,615,6089,-2139,7615,580,6062,-2165,7632,554,6042,-2174,7646,541,6029,-2165,7658,545,6019,-2140,7672,563,6010,-2104,7687,589,6e3,-2062,7703,621,5988,-2019,7721,654,5975,-1973,7740,690,5960,-1920,7761,731,5945,-1864,7783,774,5928,-1806,7804,818,5912,-1750,7825,861],Bip01_L_UpperArm:[998,5592,-907,8179,913,5522,-911,8235,825,5440,-922,8298,737,5349,-938,8363,653,5259,-962,8425,573,5175,-994,8478,500,5106,-1036,8520,419,5056,-1131,8542,345,5054,-1229,8533,310,5116,-1245,8495,332,5222,-1139,8444,396,5343,-946,8389,461,5445,-755,8339,512,5540,-554,8289,556,5643,-316,8230,607,5739,-65,8165,677,5820,173,8100,803,5871,370,8045,991,5892,546,7999,1202,5892,725,7956,1405,5870,886,7922,1572,5832,1008,7904,1674,5789,1068,7907,1652,5755,1075,7936,1521,5728,1051,7985,1365,5696,993,8043,1274,5655,899,8098,1246,5625,760,8137,1211,5623,533,8162,1168,5628,215,8179,1118,5630,-156,8186,1060,5620,-543,8184,998,5592,-907,8179],Bip01_L_Forearm:[0,0,-2666,9637,0,0,-2950,9554,0,0,-3268,9450,0,0,-3593,9331,0,0,-3894,9210,0,0,-4146,9099,0,0,-4323,9016,0,0,-4400,8979,0,0,-4304,9025,0,0,-4030,9151,0,0,-3651,9308,0,0,-3248,9457,0,0,-2905,9568,0,0,-2607,9653,0,0,-2297,9732,0,0,-2003,9796,0,0,-1755,9844,0,0,-1580,9873,0,0,-1489,9888,0,0,-1463,9891,0,0,-1489,9887,0,0,-1552,9878,0,0,-1637,9864,0,0,-1768,9842,0,0,-1953,9806,0,0,-2158,9763,0,0,-2348,9720,0,0,-2486,9685,0,0,-2565,9665,0,0,-2606,9653,0,0,-2626,9648,0,0,-2641,9644,0,0,-2666,9637],Bip01_L_Hand:[-6413,-245,-737,7632,-6448,-236,-780,7599,-6490,-226,-828,7558,-6534,-217,-879,7515,-6574,-207,-926,7474,-6604,-198,-966,7443,-6619,-187,-993,7426,-6615,-176,-1004,7429,-6582,-163,-991,7460,-6519,-149,-954,7520,-6433,-134,-898,7601,-6327,-119,-828,7697,-6208,-104,-749,7802,-6063,-88,-652,7924,-5885,-71,-533,8066,-5692,-54,-406,8211,-5505,-39,-287,8342,-5346,-28,-188,8448,-5215,-22,-110,8531,-5097,-19,-44,8602,-4997,-19,11,8661,-4918,-18,51,8706,-4862,-16,75,8737,-4813,-7,88,8764,-4771,8,91,8787,-4758,21,77,8794,-4800,25,40,8771,-4920,13,-26,8705,-5139,-21,-130,8576,-5438,-70,-268,8386,-5775,-129,-425,8151,-6111,-190,-586,7890,-6413,-245,-737,7632],Bip01_R_Clavicle:[-6189,1674,7620,902,-6176,1712,7625,877,-6162,1754,7630,848,-6147,1796,7635,820,-6133,1834,7640,795,-6120,1864,7645,776,-6107,1883,7652,767,-6097,1884,7659,774,-6089,1866,7667,798,-6081,1836,7677,833,-6069,1801,7691,871,-6053,1761,7708,912,-6035,1715,7726,960,-6016,1665,7746,1009,-5996,1614,7766,1058,-5975,1566,7786,1102,-5953,1524,7805,1139,-5930,1486,7825,1170,-5905,1449,7847,1198,-5879,1415,7869,1222,-5855,1385,7889,1241,-5833,1361,7907,1256,-5817,1343,7921,1265,-5804,1335,7931,1266,-5796,1340,7938,1256,-5801,1357,7934,1237,-5827,1386,7915,1207,-5872,1425,7881,1168,-5929,1472,7836,1121,-5993,1523,7785,1069,-6060,1575,7730,1013,-6127,1626,7673,957,-6189,1674,7620,902],Bip01_R_UpperArm:[-577,-5846,88,8091,-799,-5811,325,8091,-1027,-5754,590,8091,-1247,-5676,855,8092,-1445,-5584,1091,8094,-1612,-5495,1273,8097,-1740,-5426,1374,8101,-1819,-5406,1327,8105,-1846,-5432,1133,8111,-1825,-5470,869,8122,-1767,-5501,612,8137,-1680,-5533,366,8149,-1567,-5567,91,8156,-1433,-5593,-194,8162,-1284,-5602,-470,8169,-1127,-5587,-716,8184,-973,-5544,-913,8214,-804,-5464,-1058,8268,-613,-5350,-1163,8344,-421,-5215,-1236,8431,-249,-5075,-1283,8516,-114,-4951,-1311,8587,-32,-4866,-1329,8633,-57,-4851,-1327,8642,-184,-4901,-1291,8617,-336,-4990,-1217,8572,-438,-5098,-1102,8520,-479,-5220,-947,8462,-506,-5354,-763,8395,-524,-5491,-558,8321,-538,-5622,-341,8244,-554,-5742,-122,8166,-577,-5846,88,8091],Bip01_R_Forearm:[0,0,-1566,9876,0,0,-1725,9849,0,0,-1898,9817,0,0,-2070,9782,0,0,-2227,9748,0,0,-2353,9718,0,0,-2434,9698,0,0,-2410,9704,0,0,-2289,9733,0,0,-2160,9763,0,0,-2109,9774,0,0,-2132,9769,0,0,-2166,9761,0,0,-2224,9749,0,0,-2313,9728,0,0,-2444,9696,0,0,-2627,9648,0,0,-2897,9570,0,0,-3252,9455,0,0,-3643,9312,0,0,-4023,9154,0,0,-4348,9004,0,0,-4577,8890,0,0,-4696,8828,0,0,-4710,8820,0,0,-4613,8871,0,0,-4393,8982,0,0,-4055,9140,0,0,-3629,9317,0,0,-3140,9493,0,0,-2613,9652,0,0,-2078,9781,0,0,-1566,9876],Bip01_R_Hand:[5477,35,-268,8361,5417,33,-208,8402,5361,33,-146,8439,5305,33,-84,8475,5244,32,-24,8513,5173,27,29,8557,5089,18,75,8607,4925,-9,122,8701,4698,-51,166,8825,4529,-84,179,8913,4543,-85,135,8906,4767,-48,26,8790,5103,11,-123,8598,5489,81,-294,8352,5868,150,-466,8081,6191,209,-620,7825,6413,245,-737,7632,6536,257,-817,7518,6602,254,-875,7454,6627,239,-916,7427,6628,219,-946,7424,6620,199,-969,7428,6620,184,-990,7426,6627,174,-1009,7418,6620,164,-1017,7423,6584,153,-1001,7457,6504,140,-951,7534,6379,124,-867,7650,6225,107,-762,7787,6049,89,-642,7935,5859,71,-516,8086,5665,53,-388,8230,5477,35,-268,8361]},p:[0,.8893,0,0,.8842,.0507,0,.8786,.1013,0,.8731,.152,0,.8679,.2027,0,.8635,.2534,0,.8602,.3041,0,.8586,.355,0,.8587,.406,0,.8604,.4568,0,.8634,.5071,0,.8684,.5566,0,.8752,.6056,0,.8827,.6545,0,.8895,.7032,0,.8943,.752,0,.8958,.801,0,.8931,.8504,0,.887,.9004,0,.8789,.9512,0,.8703,1.004,0,.8623,1.0589,0,.8565,1.1147,0,.8529,1.1702,0,.851,1.2241,0,.8509,1.2752,0,.8529,1.3177,0,.8571,1.3537,0,.8626,1.3939,0,.869,1.4416,0,.876,1.4922,0,.8829,1.5439,0,.8893,1.5951],n:33,dur:1.0666666887700558,r:[-485,-6895,507,7207,-417,-6819,445,7288,-339,-6732,373,7376,-261,-6643,301,7462,-193,-6562,239,7538,-145,-6498,197,7596,-127,-6461,186,7628,-177,-6478,244,7611,-291,-6545,366,7544,-414,-6631,495,7456,-489,-6705,573,7379,-513,-6766,595,7320,-519,-6827,597,7262,-512,-6889,586,7205,-498,-6950,565,7149,-480,-7012,541,7092,-465,-7073,518,7034,-445,-7141,489,6967,-414,-7219,448,6891,-381,-7296,403,6815,-352,-7363,363,6746,-334,-7411,336,6695,-334,-7433,331,6672,-376,-7398,376,6706,-455,-7308,466,6793,-534,-7202,557,6893,-579,-7121,609,6969,-584,-7071,616,7018,-575,-7031,606,7061,-555,-6996,584,7099,-530,-6964,556,7134,-505,-6931,529,7170,-485,-6895,507,7207]},m_idle_neutral_01:{q:{Bip01_Pelvis:[-7068,-7068,-197,197,-7068,-7068,-195,195,-7068,-7068,-192,192,-7068,-7068,-192,192,-7068,-7068,-191,191,-7068,-7068,-192,192,-7068,-7068,-188,188,-7068,-7068,-187,187,-7068,-7068,-187,187,-7068,-7068,-185,185,-7068,-7068,-184,184,-7068,-7068,-184,184,-7068,-7068,-183,183,-7068,-7068,-178,178,-7068,-7068,-177,177,-7068,-7068,-175,175,-7068,-7068,-173,173,-7068,-7068,-172,172,-7068,-7068,-170,170,-7068,-7068,-169,169,-7068,-7068,-167,167,-7068,-7068,-167,167,-7068,-7068,-164,164,-7068,-7068,-164,164,-7069,-7069,-161,161,-7069,-7069,-160,160,-7069,-7069,-158,158,-7069,-7069,-157,157,-7069,-7069,-155,155,-7069,-7069,-153,153,-7069,-7069,-153,153,-7069,-7069,-151,151,-7069,-7069,-151,151,-7069,-7069,-150,150,-7069,-7069,-149,149,-7069,-7069,-149,149,-7069,-7069,-149,149,-7069,-7069,-150,150,-7069,-7069,-149,149,-7069,-7069,-151,151,-7069,-7069,-151,151,-7069,-7069,-152,152,-7069,-7069,-151,151,-7069,-7069,-152,152,-7069,-7069,-154,154,-7069,-7069,-153,153,-7069,-7069,-153,153,-7069,-7069,-152,152,-7069,-7069,-153,153,-7069,-7069,-152,152,-7069,-7069,-152,152,-7069,-7069,-150,150,-7069,-7069,-151,151,-7069,-7069,-152,152,-7069,-7069,-152,152,-7069,-7069,-151,151,-7069,-7069,-150,150,-7069,-7069,-153,153,-7069,-7069,-152,152,-7069,-7069,-154,154,-7069,-7069,-154,154,-7069,-7069,-155,155,-7069,-7069,-156,156,-7069,-7069,-155,155,-7069,-7069,-156,156,-7069,-7069,-157,157,-7069,-7069,-157,157,-7069,-7069,-155,155,-7069,-7069,-156,156,-7069,-7069,-155,155,-7069,-7069,-156,156,-7069,-7069,-156,156,-7069,-7069,-156,156,-7069,-7069,-157,157,-7069,-7069,-156,156,-7069,-7069,-157,157,-7069,-7069,-156,156,-7069,-7069,-159,159,-7069,-7069,-157,157,-7069,-7069,-157,157,-7069,-7069,-159,159,-7069,-7069,-158,158,-7069,-7069,-159,159,-7069,-7069,-159,159,-7069,-7069,-159,159,-7069,-7069,-158,158,-7069,-7069,-160,160,-7069,-7069,-158,158,-7069,-7069,-159,159,-7069,-7069,-160,160,-7069,-7069,-160,160],Bip01_Spine:[10,-94,-222,9996,11,-94,-221,9996,12,-93,-219,9996,12,-93,-217,9996,13,-92,-215,9996,13,-92,-213,9996,13,-91,-212,9996,13,-91,-210,9996,12,-90,-209,9996,12,-89,-206,9996,12,-88,-205,9997,11,-88,-202,9997,10,-87,-200,9997,10,-85,-198,9997,9,-84,-196,9997,9,-84,-194,9997,9,-84,-192,9997,10,-83,-190,9997,10,-83,-188,9997,10,-82,-187,9997,10,-82,-186,9997,10,-82,-184,9997,9,-81,-183,9997,8,-80,-183,9997,7,-80,-182,9997,7,-80,-181,9997,7,-79,-180,9997,7,-79,-180,9997,8,-78,-180,9997,8,-78,-179,9997,8,-78,-179,9997,8,-78,-178,9997,7,-78,-178,9997,7,-78,-178,9997,8,-77,-177,9997,8,-77,-177,9997,9,-77,-178,9997,9,-77,-178,9997,10,-77,-179,9997,9,-77,-180,9997,9,-77,-180,9997,9,-77,-180,9997,9,-77,-181,9997,9,-77,-182,9997,8,-77,-183,9997,8,-77,-183,9997,9,-77,-185,9997,9,-77,-186,9997,9,-78,-187,9997,10,-78,-188,9997,9,-78,-189,9997,10,-78,-190,9997,11,-79,-190,9997,11,-80,-191,9997,12,-80,-192,9997,12,-81,-193,9997,13,-81,-194,9997,13,-82,-195,9997,13,-82,-195,9997,13,-82,-196,9997,13,-83,-196,9997,13,-83,-196,9997,13,-83,-197,9997,13,-83,-197,9997,13,-84,-198,9997,13,-84,-198,9997,12,-84,-199,9997,13,-84,-199,9997,12,-84,-199,9997,12,-83,-199,9997,12,-84,-199,9997,12,-84,-200,9997,12,-84,-201,9997,12,-84,-203,9997,12,-84,-204,9997,13,-84,-205,9997,13,-84,-205,9997,13,-84,-204,9997,13,-84,-203,9997,13,-84,-203,9997,13,-85,-203,9997,13,-85,-204,9997,13,-85,-204,9997,13,-85,-205,9997,13,-85,-205,9997,13,-85,-205,9997,13,-84,-205,9997,12,-84,-206,9997,12,-84,-206,9997,13,-84,-206,9997,13,-84,-206,9997],Bip01_L_Thigh:[5,9985,520,91,2,9985,520,88,-1,9985,518,82,-9,9985,517,82,-13,9985,516,80,-22,9985,516,81,-23,9985,516,77,-31,9985,516,76,-42,9985,517,76,-47,9985,517,73,-54,9985,517,72,-65,9985,517,70,-73,9985,517,69,-69,9985,517,61,-75,9985,516,59,-79,9985,518,55,-83,9985,517,53,-87,9985,515,50,-91,9985,517,46,-93,9985,517,45,-92,9985,515,43,-95,9985,514,43,-93,9985,516,38,-94,9985,517,38,-90,9985,520,34,-90,9985,518,34,-90,9985,518,32,-88,9985,518,29,-88,9985,517,28,-85,9985,516,25,-85,9985,517,25,-81,9985,517,22,-82,9985,519,24,-80,9985,519,22,-78,9985,517,23,-75,9985,517,24,-73,9985,516,26,-73,9985,516,28,-71,9985,516,27,-74,9985,514,31,-77,9985,516,32,-82,9985,517,36,-81,9985,517,35,-85,9985,517,37,-89,9985,518,39,-88,9985,518,38,-86,9985,516,38,-83,9985,517,38,-81,9985,517,40,-75,9985,517,39,-71,9985,517,40,-67,9985,517,39,-66,9985,516,40,-65,9985,517,41,-61,9985,515,41,-61,9985,515,41,-61,9985,516,40,-65,9985,514,43,-67,9985,514,43,-71,9985,515,45,-72,9985,514,45,-73,9985,516,47,-73,9985,516,48,-68,9985,514,47,-68,9985,514,49,-67,9985,515,48,-67,9985,515,49,-63,9985,515,46,-63,9985,516,47,-57,9985,516,45,-57,9985,515,46,-56,9985,515,46,-48,9985,516,46,-45,9985,516,48,-40,9985,517,46,-41,9986,515,49,-38,9986,515,46,-45,9985,517,50,-43,9986,513,47,-41,9986,515,47,-42,9986,515,49,-40,9986,515,48,-41,9986,515,49,-42,9986,515,49,-42,9985,517,50,-39,9986,515,48,-40,9986,515,50,-36,9986,516,48,-36,9986,516,49,-38,9986,515,50,-35,9985,517,49],Bip01_L_Calf:[0,0,-680,9976,0,0,-690,9975,0,0,-704,9974,0,0,-704,9974,0,0,-714,9974,0,0,-714,9973,0,0,-727,9973,0,0,-728,9972,0,0,-727,9973,0,0,-734,9972,0,0,-738,9972,0,0,-740,9972,0,0,-745,9971,0,0,-772,9969,0,0,-782,9968,0,0,-794,9967,0,0,-801,9967,0,0,-808,9966,0,0,-815,9966,0,0,-820,9965,0,0,-831,9964,0,0,-832,9964,0,0,-844,9963,0,0,-847,9963,0,0,-858,9962,0,0,-861,9962,0,0,-866,9961,0,0,-874,9961,0,0,-878,9960,0,0,-885,9960,0,0,-884,9960,0,0,-891,9959,0,0,-886,9960,0,0,-889,9959,0,0,-891,9959,0,0,-891,9959,0,0,-890,9959,0,0,-888,9959,0,0,-893,9959,0,0,-887,9960,0,0,-885,9960,0,0,-878,9960,0,0,-881,9960,0,0,-876,9961,0,0,-869,9961,0,0,-869,9961,0,0,-868,9961,0,0,-868,9961,0,0,-863,9962,0,0,-869,9961,0,0,-870,9961,0,0,-875,9961,0,0,-872,9961,0,0,-870,9961,0,0,-872,9961,0,0,-872,9961,0,0,-872,9961,0,0,-862,9962,0,0,-858,9962,0,0,-849,9963,0,0,-848,9963,0,0,-844,9963,0,0,-841,9964,0,0,-845,9963,0,0,-842,9963,0,0,-843,9963,0,0,-841,9964,0,0,-847,9963,0,0,-844,9963,0,0,-851,9963,0,0,-847,9963,0,0,-846,9963,0,0,-845,9963,0,0,-839,9964,0,0,-839,9964,0,0,-832,9964,0,0,-836,9964,0,0,-827,9965,0,0,-835,9964,0,0,-838,9964,0,0,-834,9964,0,0,-835,9964,0,0,-831,9964,0,0,-831,9964,0,0,-829,9965,0,0,-834,9964,0,0,-828,9965,0,0,-834,9964,0,0,-832,9964,0,0,-828,9965,0,0,-828,9965],Bip01_L_Foot:[-352,-84,525,9979,-352,-86,535,9978,-356,-87,547,9977,-361,-87,551,9977,-366,-88,560,9976,-367,-88,564,9976,-371,-88,575,9975,-373,-88,580,9975,-372,-87,583,9975,-375,-88,590,9974,-381,-88,595,9974,-385,-89,600,9973,-387,-90,605,9973,-391,-92,623,9971,-394,-92,631,9971,-396,-93,641,9970,-399,-94,648,9970,-405,-94,654,9969,-406,-95,660,9969,-409,-95,664,9968,-414,-96,672,9967,-417,-96,674,9967,-417,-96,681,9967,-417,-96,684,9966,-416,-96,689,9966,-421,-96,692,9966,-423,-96,696,9965,-427,-97,700,9965,-430,-97,703,9964,-434,-97,708,9964,-436,-97,708,9964,-439,-97,712,9963,-437,-96,709,9964,-437,-96,711,9964,-439,-96,712,9963,-440,-95,713,9963,-441,-94,714,9963,-443,-94,715,9963,-444,-93,718,9963,-446,-93,717,9963,-444,-91,717,9963,-442,-90,715,9963,-444,-89,718,9963,-444,-89,717,9963,-443,-89,714,9963,-444,-89,714,9963,-447,-90,714,9963,-446,-89,714,9963,-446,-89,712,9963,-448,-89,716,9963,-447,-88,716,9963,-448,-88,719,9963,-448,-87,718,9963,-446,-87,717,9963,-450,-86,718,9963,-451,-86,719,9963,-450,-85,719,9963,-450,-85,714,9963,-450,-85,712,9963,-446,-84,706,9964,-446,-84,705,9964,-443,-83,702,9964,-441,-83,700,9964,-443,-83,702,9964,-443,-83,700,9964,-441,-83,699,9964,-440,-83,696,9965,-442,-83,699,9964,-440,-83,695,9965,-443,-84,697,9964,-442,-84,694,9965,-439,-84,692,9965,-438,-84,690,9965,-436,-84,685,9966,-435,-84,685,9966,-436,-84,680,9966,-438,-85,681,9966,-432,-84,675,9966,-435,-84,678,9966,-431,-84,678,9966,-428,-83,675,9967,-428,-83,675,9967,-427,-83,672,9967,-426,-83,672,9967,-423,-83,670,9967,-423,-83,672,9967,-421,-83,668,9967,-422,-84,670,9967,-419,-83,668,9967,-417,-83,665,9968,-414,-83,664,9968],Bip01_L_Toe0:[0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070],Bip01_R_Thigh:[818,9923,-714,587,811,9923,-714,585,799,9924,-717,581,794,9925,-718,582,787,9925,-720,581,781,9925,-720,583,772,9926,-721,580,764,9927,-720,580,752,9928,-720,580,741,9928,-722,579,734,9929,-723,578,724,9930,-723,578,716,9930,-723,578,704,9932,-722,571,695,9932,-723,571,686,9933,-726,569,678,9934,-724,567,671,9934,-727,565,663,9934,-728,562,660,9935,-728,562,656,9935,-729,560,653,9935,-729,560,646,9936,-729,556,644,9936,-728,556,639,9937,-728,553,638,9937,-728,552,634,9937,-727,550,632,9937,-729,548,629,9937,-730,546,625,9938,-731,543,627,9938,-731,543,625,9938,-731,539,627,9938,-728,541,626,9938,-730,539,625,9938,-731,539,628,9938,-731,540,633,9937,-731,541,635,9937,-732,543,635,9937,-732,543,637,9937,-731,547,635,9937,-731,548,634,9937,-729,552,633,9937,-731,551,633,9937,-730,553,634,9937,-731,555,634,9937,-729,554,636,9937,-729,553,639,9936,-730,553,645,9936,-729,554,647,9936,-730,552,652,9936,-729,554,652,9936,-730,552,654,9935,-730,553,658,9935,-731,554,662,9935,-731,553,662,9935,-731,553,660,9935,-732,552,662,9935,-731,555,660,9935,-732,554,660,9935,-731,557,659,9935,-731,556,660,9935,-731,558,662,9935,-731,560,665,9934,-731,558,667,9934,-731,560,667,9934,-730,559,668,9934,-728,560,666,9934,-730,556,668,9934,-729,557,671,9934,-730,555,673,9934,-730,556,673,9934,-730,555,679,9934,-729,554,687,9933,-728,556,689,9933,-729,554,693,9933,-729,555,692,9933,-730,553,691,9933,-729,557,687,9933,-730,554,687,9933,-728,554,688,9933,-729,556,688,9933,-729,556,690,9933,-729,557,689,9933,-729,556,689,9933,-729,557,688,9933,-729,555,691,9933,-728,558,691,9933,-728,555,691,9933,-728,556,691,9933,-727,557,692,9933,-728,557],Bip01_R_Calf:[0,0,-1496,9886,0,0,-1498,9886,0,0,-1495,9887,0,0,-1498,9886,0,0,-1498,9886,0,0,-1503,9885,0,0,-1498,9886,0,0,-1497,9886,0,0,-1495,9887,0,0,-1491,9887,0,0,-1491,9887,0,0,-1492,9887,0,0,-1496,9887,0,0,-1491,9887,0,0,-1494,9887,0,0,-1492,9887,0,0,-1492,9887,0,0,-1490,9887,0,0,-1486,9888,0,0,-1488,9888,0,0,-1488,9888,0,0,-1489,9887,0,0,-1483,9888,0,0,-1483,9888,0,0,-1477,9889,0,0,-1475,9890,0,0,-1472,9890,0,0,-1469,9890,0,0,-1466,9891,0,0,-1460,9892,0,0,-1460,9892,0,0,-1454,9893,0,0,-1454,9893,0,0,-1450,9893,0,0,-1448,9894,0,0,-1448,9894,0,0,-1450,9893,0,0,-1452,9893,0,0,-1452,9893,0,0,-1456,9892,0,0,-1454,9893,0,0,-1457,9892,0,0,-1454,9893,0,0,-1455,9893,0,0,-1459,9892,0,0,-1457,9892,0,0,-1456,9892,0,0,-1455,9893,0,0,-1457,9892,0,0,-1455,9893,0,0,-1458,9892,0,0,-1455,9893,0,0,-1455,9893,0,0,-1457,9892,0,0,-1458,9892,0,0,-1456,9892,0,0,-1453,9893,0,0,-1455,9893,0,0,-1452,9893,0,0,-1454,9893,0,0,-1452,9893,0,0,-1454,9893,0,0,-1455,9893,0,0,-1454,9893,0,0,-1455,9893,0,0,-1456,9892,0,0,-1456,9892,0,0,-1451,9893,0,0,-1452,9893,0,0,-1451,9893,0,0,-1452,9893,0,0,-1449,9893,0,0,-1448,9894,0,0,-1450,9893,0,0,-1446,9894,0,0,-1447,9894,0,0,-1443,9894,0,0,-1449,9894,0,0,-1444,9894,0,0,-1444,9894,0,0,-1447,9894,0,0,-1445,9894,0,0,-1447,9894,0,0,-1446,9894,0,0,-1446,9894,0,0,-1443,9894,0,0,-1446,9894,0,0,-1443,9894,0,0,-1444,9894,0,0,-1444,9894,0,0,-1443,9894],Bip01_R_Foot:[1111,349,497,9919,1110,350,503,9918,1106,350,506,9919,1100,351,510,9919,1094,352,513,9920,1092,353,518,9919,1087,354,519,9920,1087,356,522,9920,1087,357,524,9919,1081,358,525,9920,1075,358,527,9921,1070,358,530,9921,1067,358,534,9921,1063,357,535,9921,1060,358,540,9922,1054,359,542,9922,1053,359,544,9922,1047,359,544,9923,1042,359,544,9923,1038,359,546,9923,1035,359,547,9924,1033,359,549,9924,1031,359,546,9924,1031,359,547,9924,1030,359,544,9924,1027,359,544,9925,1026,359,542,9925,1021,359,541,9926,1018,358,539,9926,1014,358,536,9927,1012,358,536,9927,1009,357,533,9927,1011,358,533,9927,1010,358,531,9927,1009,359,530,9927,1009,359,530,9927,1007,360,531,9927,1005,361,533,9927,1005,362,534,9927,1005,364,537,9927,1005,365,538,9927,1008,367,540,9927,1005,368,539,9927,1004,369,540,9927,1004,369,543,9927,1005,369,542,9927,1004,368,542,9927,1004,369,542,9927,1003,369,543,9927,1002,369,542,9927,1003,370,543,9927,1003,370,541,9927,1002,371,542,9927,1002,372,543,9927,1e3,372,542,9927,1e3,373,542,9927,999,373,540,9927,1001,373,541,9927,1001,373,539,9927,1005,374,540,9927,1005,374,539,9927,1006,374,539,9927,1008,375,539,9926,1008,374,538,9926,1009,374,538,9926,1010,374,538,9926,1013,374,537,9926,1010,372,533,9927,1012,372,533,9926,1009,371,530,9927,1011,370,530,9927,1014,370,528,9927,1016,369,526,9927,1017,369,526,9926,1017,368,524,9927,1018,367,523,9926,1017,367,520,9927,1021,367,522,9926,1021,366,519,9926,1024,367,518,9926,1026,367,519,9926,1026,367,517,9926,1027,367,518,9926,1028,367,518,9926,1030,366,517,9926,1031,366,515,9926,1033,366,517,9925,1033,366,515,9925,1035,366,515,9925,1040,366,515,9925,1039,365,513,9925],Bip01_R_Toe0:[0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070,0,0,7070,7070],Bip01_Spine1:[-3,-184,-137,9996,-3,-183,-134,9996,-1,-181,-129,9997,2,-180,-123,9997,4,-180,-117,9997,4,-178,-112,9997,4,-176,-108,9997,2,-175,-104,9997,0,-172,-99,9997,-1,-170,-92,9997,-1,-168,-88,9997,-3,-167,-81,9997,-5,-164,-75,9997,-8,-160,-68,9997,-12,-158,-64,9998,-13,-156,-58,9998,-12,-156,-51,9998,-11,-155,-46,9998,-10,-154,-41,9998,-11,-153,-36,9998,-11,-151,-33,9998,-13,-151,-30,9998,-16,-149,-27,9998,-19,-147,-25,9998,-22,-146,-22,9998,-23,-145,-21,9998,-24,-143,-19,9998,-24,-142,-18,9998,-24,-142,-16,9998,-23,-141,-15,9998,-24,-141,-14,9998,-25,-141,-13,9998,-27,-139,-13,9998,-28,-140,-11,9998,-27,-139,-9,9998,-25,-139,-9,9998,-24,-139,-11,9998,-22,-138,-13,9998,-21,-138,-15,9998,-21,-138,-17,9998,-22,-138,-17,9998,-22,-137,-19,9998,-23,-137,-20,9998,-23,-137,-23,9998,-24,-138,-25,9998,-24,-138,-27,9998,-23,-138,-30,9998,-23,-139,-35,9998,-21,-140,-38,9998,-21,-141,-40,9998,-22,-141,-44,9998,-21,-141,-45,9998,-18,-143,-46,9998,-17,-145,-50,9998,-15,-147,-52,9998,-14,-148,-54,9998,-13,-148,-57,9998,-12,-150,-60,9998,-12,-152,-60,9998,-12,-153,-62,9998,-11,-154,-63,9998,-10,-154,-64,9998,-10,-155,-66,9998,-10,-155,-67,9998,-10,-156,-68,9998,-12,-157,-69,9998,-12,-156,-70,9998,-12,-156,-71,9998,-14,-156,-72,9998,-14,-155,-72,9998,-13,-156,-72,9998,-13,-156,-73,9998,-14,-157,-77,9997,-13,-157,-82,9997,-13,-157,-86,9997,-11,-157,-88,9997,-11,-157,-87,9997,-11,-158,-85,9997,-11,-157,-82,9997,-11,-158,-82,9997,-11,-159,-84,9997,-10,-159,-85,9997,-10,-159,-87,9997,-10,-159,-87,9997,-10,-158,-88,9997,-11,-158,-88,9997,-11,-157,-89,9997,-12,-157,-90,9997,-12,-157,-90,9997,-11,-157,-90,9997,-11,-158,-90,9997],Bip01_Spine2:[2,-129,156,9997,2,-128,158,9997,3,-126,162,9997,6,-126,166,9997,7,-125,171,9997,7,-124,175,9997,7,-123,178,9997,6,-121,181,9997,4,-119,186,9997,3,-118,190,9996,3,-116,194,9996,2,-115,199,9996,0,-113,204,9996,-2,-110,209,9996,-5,-108,213,9996,-6,-106,218,9996,-5,-106,223,9996,-4,-105,227,9996,-4,-104,231,9996,-4,-103,234,9996,-4,-102,237,9996,-6,-102,239,9996,-8,-100,242,9996,-10,-99,243,9996,-13,-98,245,9996,-14,-97,247,9995,-14,-96,248,9995,-14,-95,249,9995,-14,-94,250,9995,-14,-94,251,9995,-14,-94,252,9995,-15,-94,253,9995,-17,-93,253,9995,-17,-93,254,9995,-16,-92,256,9995,-15,-92,255,9995,-14,-92,254,9995,-13,-92,253,9995,-12,-91,251,9995,-12,-91,250,9995,-12,-91,249,9995,-12,-91,248,9996,-13,-91,247,9996,-14,-91,245,9996,-14,-92,243,9996,-14,-92,242,9996,-14,-92,239,9996,-13,-92,236,9996,-12,-93,233,9996,-12,-94,231,9996,-12,-94,228,9996,-12,-94,227,9996,-10,-95,227,9996,-8,-97,224,9996,-7,-99,222,9996,-6,-99,220,9996,-6,-100,218,9996,-5,-102,216,9996,-5,-103,215,9996,-5,-103,214,9996,-4,-104,213,9996,-4,-105,213,9996,-4,-106,212,9996,-3,-106,210,9996,-3,-106,209,9996,-5,-107,209,9996,-5,-106,208,9996,-5,-106,207,9996,-7,-106,207,9996,-7,-106,206,9996,-6,-106,206,9996,-6,-106,206,9996,-6,-107,202,9996,-6,-107,198,9996,-6,-107,196,9997,-4,-107,194,9997,-4,-107,195,9997,-4,-108,196,9996,-4,-107,198,9996,-4,-107,198,9996,-4,-108,197,9996,-4,-109,196,9996,-3,-109,195,9997,-4,-109,195,9997,-3,-108,194,9997,-4,-108,194,9997,-4,-107,193,9997,-5,-107,192,9997,-5,-107,192,9997,-4,-107,192,9997,-4,-107,192,9997],Bip01_Neck:[0,0,1684,9856,-3,-3,1675,9858,-5,-5,1666,9859,-7,-8,1658,9861,-7,-10,1652,9862,-6,-13,1648,9862,-4,-16,1644,9863,-2,-20,1641,9863,-1,-24,1639,9864,0,-27,1636,9864,3,-29,1635,9864,7,-30,1635,9864,12,-32,1634,9864,15,-31,1631,9865,18,-31,1628,9865,16,-29,1623,9866,13,-25,1615,9868,11,-23,1607,9869,10,-22,1601,9870,12,-23,1594,9871,14,-25,1588,9872,14,-26,1583,9873,16,-26,1577,9874,16,-26,1573,9874,16,-25,1569,9875,16,-24,1566,9876,17,-25,1565,9876,19,-25,1564,9876,21,-25,1565,9876,22,-24,1565,9876,23,-24,1566,9876,24,-23,1567,9875,24,-24,1566,9876,22,-23,1564,9876,21,-22,1560,9877,20,-22,1559,9877,19,-21,1560,9876,19,-22,1563,9876,18,-22,1565,9876,19,-22,1567,9875,18,-22,1567,9875,17,-22,1566,9876,17,-22,1564,9876,18,-23,1564,9876,17,-25,1563,9876,17,-27,1562,9876,16,-27,1563,9876,15,-27,1566,9876,14,-26,1567,9875,13,-24,1567,9875,13,-26,1569,9875,12,-26,1570,9875,10,-25,1570,9875,8,-24,1573,9874,7,-23,1577,9874,7,-24,1581,9873,6,-25,1587,9872,5,-25,1593,9871,6,-25,1597,9871,7,-25,1601,9870,7,-25,1603,9870,7,-25,1605,9869,8,-26,1608,9869,8,-27,1611,9868,9,-29,1613,9868,11,-29,1615,9868,12,-30,1618,9867,12,-30,1620,9867,13,-31,1622,9867,14,-32,1622,9866,13,-31,1621,9867,12,-30,1621,9867,11,-29,1623,9866,9,-28,1627,9866,9,-27,1629,9865,9,-27,1629,9865,10,-27,1628,9866,10,-27,1628,9866,8,-26,1627,9866,6,-25,1629,9865,5,-24,1632,9865,6,-24,1635,9864,7,-24,1636,9864,7,-24,1635,9864,6,-24,1634,9865,5,-25,1632,9865,4,-26,1630,9865,6,-28,1628,9866,5,-29,1625,9866,4,-28,1621,9867,4,-26,1619,9867],Bip01_Head:[41,122,-543,9983,38,119,-543,9983,36,117,-543,9983,34,115,-543,9984,34,114,-540,9984,36,112,-536,9984,38,110,-531,9984,41,107,-526,9984,42,104,-519,9985,44,102,-513,9985,47,101,-506,9986,52,101,-498,9986,56,101,-491,9986,59,103,-486,9986,60,104,-480,9987,57,106,-477,9987,52,110,-476,9987,49,113,-477,9987,48,114,-475,9987,49,114,-473,9987,51,114,-471,9987,52,113,-469,9987,52,114,-467,9987,52,114,-463,9987,51,114,-460,9988,51,115,-454,9988,51,116,-448,9988,53,117,-441,9988,55,118,-433,9989,57,119,-425,9989,58,121,-416,9989,58,122,-409,9990,58,120,-402,9990,56,121,-397,9990,54,123,-394,9990,53,123,-387,9991,52,125,-379,9991,53,125,-369,9991,53,125,-360,9992,53,125,-352,9992,53,125,-345,9992,52,126,-339,9992,52,126,-335,9992,52,125,-329,9993,53,123,-323,9993,53,122,-318,9993,53,121,-311,9993,52,122,-303,9994,50,123,-296,9994,50,125,-290,9994,51,123,-282,9994,50,123,-275,9994,48,124,-270,9994,47,125,-262,9995,46,126,-253,9995,46,126,-243,9995,47,125,-233,9995,47,124,-222,9996,48,124,-213,9996,49,124,-205,9996,50,125,-198,9996,51,125,-192,9996,52,124,-185,9996,52,123,-179,9997,54,122,-173,9997,57,121,-167,9997,58,120,-161,9997,58,120,-156,9997,59,119,-151,9997,60,119,-148,9997,59,120,-146,9997,58,120,-144,9997,57,122,-139,9997,56,122,-133,9997,56,123,-128,9997,55,123,-126,9997,56,123,-125,9997,56,123,-124,9997,54,124,-123,9997,52,124,-120,9997,51,124,-116,9997,52,124,-112,9997,53,125,-110,9997,54,124,-110,9997,52,123,-111,9997,51,123,-113,9997,50,121,-116,9997,52,119,-118,9997,52,118,-121,9997,50,119,-126,9997,49,120,-129,9997],Bip01_L_Clavicle:[5832,-1254,7939,1171,5835,-1250,7938,1162,5838,-1248,7938,1153,5841,-1245,7937,1145,5844,-1241,7937,1140,5845,-1237,7936,1139,5847,-1232,7936,1138,5848,-1228,7936,1136,5850,-1226,7935,1136,5851,-1225,7934,1134,5853,-1222,7934,1135,5853,-1217,7933,1138,5854,-1214,7933,1140,5855,-1209,7934,1139,5853,-1209,7935,1136,5853,-1207,7936,1131,5854,-1204,7937,1123,5856,-1201,7937,1115,5858,-1197,7937,1109,5861,-1193,7936,1104,5864,-1188,7935,1101,5868,-1183,7933,1098,5869,-1179,7934,1094,5872,-1176,7933,1090,5872,-1175,7933,1086,5873,-1174,7933,1083,5875,-1173,7932,1082,5876,-1171,7931,1083,5879,-1170,7929,1084,5881,-1169,7927,1085,5883,-1169,7926,1086,5884,-1170,7925,1086,5884,-1172,7925,1085,5886,-1170,7924,1083,5889,-1167,7923,1080,5890,-1165,7923,1080,5891,-1165,7922,1082,5892,-1166,7920,1084,5892,-1167,7920,1087,5891,-1167,7920,1088,5889,-1167,7922,1089,5888,-1166,7922,1089,5888,-1166,7923,1086,5888,-1168,7923,1085,5889,-1167,7922,1084,5888,-1167,7923,1083,5887,-1170,7923,1083,5884,-1172,7925,1084,5883,-1173,7926,1084,5880,-1174,7928,1084,5877,-1176,7930,1085,5875,-1178,7931,1086,5875,-1176,7931,1087,5874,-1177,7931,1089,5872,-1180,7932,1092,5870,-1182,7932,1097,5868,-1185,7933,1102,5867,-1188,7932,1107,5865,-1190,7933,1111,5863,-1191,7934,1115,5861,-1191,7935,1117,5859,-1193,7936,1119,5859,-1195,7935,1121,5859,-1197,7935,1122,5860,-1199,7934,1124,5860,-1201,7933,1126,5861,-1202,7932,1128,5861,-1203,7931,1130,5861,-1206,7931,1130,5861,-1206,7930,1130,5862,-1204,7930,1130,5862,-1203,7930,1131,5861,-1205,7931,1132,5860,-1208,7931,1134,5859,-1210,7931,1135,5860,-1208,7930,1137,5860,-1206,7930,1137,5860,-1205,7931,1137,5859,-1206,7931,1136,5858,-1208,7932,1136,5857,-1210,7932,1139,5857,-1212,7931,1141,5856,-1212,7932,1142,5856,-1212,7932,1141,5856,-1213,7932,1140,5856,-1214,7933,1136,5858,-1214,7932,1133,5859,-1215,7931,1131,5861,-1211,7930,1129,5862,-1209,7930,1126,5862,-1208,7931,1124],Bip01_L_UpperArm:[1173,5231,57,8440,1171,5230,55,8441,1175,5226,48,8443,1173,5226,44,8443,1170,5227,41,8443,1166,5228,43,8443,1170,5228,41,8443,1169,5230,43,8442,1163,5233,49,8441,1166,5233,42,8440,1165,5233,38,8440,1167,5232,34,8441,1171,5232,24,8440,1174,5232,12,8440,1178,5231,2,8440,1172,5230,-6,8441,1162,5231,-13,8442,1157,5230,-24,8443,1151,5229,-32,8445,1144,5228,-41,8446,1146,5225,-50,8448,1148,5225,-59,8447,1155,5225,-71,8446,1159,5227,-75,8444,1161,5228,-80,8444,1161,5230,-83,8443,1159,5231,-84,8442,1158,5231,-85,8442,1153,5232,-83,8442,1151,5232,-86,8443,1149,5231,-88,8443,1148,5228,-92,8445,1149,5226,-95,8446,1153,5223,-104,8448,1149,5224,-106,8448,1145,5222,-108,8449,1141,5222,-106,8449,1140,5224,-105,8448,1142,5224,-106,8448,1145,5225,-104,8447,1147,5226,-104,8447,1144,5228,-97,8446,1148,5230,-96,8444,1147,5232,-89,8443,1147,5234,-84,8442,1146,5234,-79,8442,1144,5234,-73,8442,1146,5233,-69,8443,1143,5232,-65,8444,1137,5231,-58,8445,1135,5231,-49,8445,1133,5231,-41,8446,1127,5233,-30,8445,1130,5234,-21,8445,1133,5233,-13,8444,1135,5234,-4,8444,1139,5237,5,8442,1143,5239,12,8440,1149,5240,13,8438,1149,5242,19,8437,1147,5243,23,8436,1146,5244,26,8436,1144,5245,27,8436,1142,5245,27,8436,1143,5244,26,8436,1142,5243,26,8437,1139,5242,29,8438,1138,5240,29,8439,1134,5241,33,8440,1134,5239,33,8441,1133,5239,33,8441,1133,5238,34,8441,1134,5237,35,8442,1134,5239,38,8441,1136,5239,39,8440,1136,5242,39,8439,1137,5243,38,8438,1137,5245,39,8437,1138,5246,38,8436,1138,5247,40,8435,1137,5247,43,8435,1137,5247,46,8435,1132,5248,52,8435,1132,5247,54,8436,1133,5246,56,8437,1135,5244,52,8438,1133,5245,53,8437,1132,5244,53,8438,1128,5244,52,8438,1130,5244,48,8438,1131,5242,44,8439],Bip01_L_Forearm:[0,0,-2096,9777,0,0,-2093,9777,0,0,-2097,9777,0,0,-2099,9776,0,0,-2101,9776,0,0,-2104,9775,0,0,-2103,9775,0,0,-2101,9776,0,0,-2100,9776,0,0,-2101,9776,0,0,-2101,9776,0,0,-2103,9775,0,0,-2103,9775,0,0,-2104,9775,0,0,-2105,9775,0,0,-2103,9775,0,0,-2102,9776,0,0,-2104,9775,0,0,-2107,9775,0,0,-2107,9774,0,0,-2109,9774,0,0,-2109,9774,0,0,-2107,9774,0,0,-2108,9774,0,0,-2111,9774,0,0,-2112,9773,0,0,-2113,9773,0,0,-2113,9773,0,0,-2114,9773,0,0,-2113,9773,0,0,-2111,9774,0,0,-2110,9774,0,0,-2109,9774,0,0,-2109,9774,0,0,-2110,9774,0,0,-2111,9774,0,0,-2111,9774,0,0,-2112,9773,0,0,-2113,9773,0,0,-2114,9773,0,0,-2114,9773,0,0,-2114,9773,0,0,-2113,9773,0,0,-2112,9773,0,0,-2112,9773,0,0,-2112,9773,0,0,-2111,9774,0,0,-2112,9773,0,0,-2113,9773,0,0,-2113,9773,0,0,-2112,9773,0,0,-2113,9773,0,0,-2112,9773,0,0,-2112,9773,0,0,-2113,9773,0,0,-2110,9774,0,0,-2108,9774,0,0,-2108,9774,0,0,-2109,9774,0,0,-2111,9774,0,0,-2111,9774,0,0,-2112,9773,0,0,-2112,9773,0,0,-2112,9773,0,0,-2110,9774,0,0,-2111,9774,0,0,-2109,9774,0,0,-2107,9775,0,0,-2105,9775,0,0,-2105,9775,0,0,-2104,9775,0,0,-2105,9775,0,0,-2104,9775,0,0,-2102,9775,0,0,-2104,9775,0,0,-2106,9775,0,0,-2107,9775,0,0,-2107,9774,0,0,-2109,9774,0,0,-2109,9774,0,0,-2107,9774,0,0,-2108,9774,0,0,-2105,9775,0,0,-2106,9775,0,0,-2104,9775,0,0,-2103,9775,0,0,-2101,9776,0,0,-2101,9776,0,0,-2101,9776,0,0,-2102,9776,0,0,-2104,9775],Bip01_L_Hand:[-5826,27,225,8123,-5826,28,228,8123,-5829,28,228,8121,-5829,28,228,8121,-5830,28,228,8120,-5828,26,228,8121,-5831,26,227,8119,-5832,25,226,8119,-5829,24,223,8121,-5831,24,224,8120,-5828,25,226,8121,-5828,30,228,8122,-5831,33,230,8119,-5837,36,231,8115,-5841,39,233,8112,-5840,39,231,8113,-5840,37,232,8113,-5840,36,232,8113,-5838,36,233,8115,-5838,37,234,8114,-5842,37,234,8112,-5845,37,235,8109,-5855,38,233,8102,-5855,40,235,8102,-5858,41,235,8100,-5858,42,236,8100,-5857,41,237,8101,-5858,41,235,8100,-5853,42,237,8103,-5852,44,236,8104,-5850,44,237,8105,-5851,44,236,8105,-5852,43,237,8104,-5858,41,235,8100,-5859,44,235,8099,-5854,47,235,8102,-5850,46,235,8106,-5853,44,236,8103,-5853,44,234,8103,-5853,43,235,8103,-5855,45,236,8102,-5850,45,235,8106,-5854,45,232,8103,-5850,46,232,8106,-5848,44,231,8107,-5846,45,230,8109,-5843,46,231,8111,-5844,44,230,8110,-5843,43,231,8110,-5838,42,229,8114,-5835,42,230,8117,-5833,38,230,8118,-5828,39,230,8122,-5826,39,230,8123,-5825,40,227,8124,-5827,40,227,8123,-5823,39,225,8125,-5822,39,225,8126,-5827,40,223,8122,-5824,39,224,8124,-5823,38,222,8126,-5821,37,221,8127,-5821,35,220,8127,-5820,35,220,8128,-5822,32,221,8126,-5821,31,222,8127,-5818,30,224,8129,-5818,30,223,8129,-5813,30,223,8133,-5814,29,221,8132,-5815,28,220,8131,-5813,28,220,8132,-5812,26,219,8133,-5813,26,219,8133,-5812,28,219,8133,-5811,28,219,8134,-5813,29,219,8133,-5811,27,218,8134,-5813,26,217,8133,-5812,26,216,8134,-5810,25,214,8135,-5809,27,214,8136,-5804,27,214,8139,-5803,27,214,8140,-5803,27,214,8140,-5805,28,214,8139,-5802,25,214,8141,-5802,25,213,8141,-5801,24,213,8142,-5804,24,212,8140,-5804,23,212,8139],Bip01_R_Clavicle:[-5862,1095,7922,1289,-5861,1088,7925,1284,-5860,1081,7927,1278,-5859,1074,7930,1272,-5857,1070,7933,1268,-5857,1070,7933,1263,-5855,1070,7935,1257,-5854,1069,7937,1254,-5853,1069,7938,1252,-5853,1068,7938,1249,-5853,1068,7939,1248,-5855,1070,7937,1246,-5859,1072,7934,1244,-5866,1071,7930,1240,-5873,1068,7926,1238,-5879,1064,7922,1235,-5886,1060,7919,1229,-5892,1052,7916,1224,-5896,1049,7914,1218,-5900,1046,7913,1212,-5901,1044,7913,1206,-5903,1041,7913,1202,-5907,1038,7911,1198,-5911,1034,7909,1195,-5916,1031,7906,1192,-5919,1029,7904,1191,-5923,1027,7901,1190,-5925,1028,7900,1188,-5926,1030,7899,1188,-5928,1032,7897,1186,-5929,1034,7896,1186,-5931,1034,7895,1187,-5933,1032,7893,1187,-5933,1031,7894,1185,-5934,1031,7894,1180,-5935,1032,7893,1178,-5934,1035,7894,1178,-5933,1037,7894,1180,-5931,1039,7895,1180,-5929,1039,7896,1182,-5929,1040,7896,1183,-5929,1038,7896,1183,-5928,1036,7897,1182,-5926,1034,7899,1184,-5922,1032,7902,1184,-5919,1031,7905,1184,-5916,1030,7907,1186,-5914,1030,7907,1189,-5913,1030,7908,1190,-5911,1029,7909,1191,-5909,1028,7910,1195,-5906,1031,7913,1194,-5902,1032,7915,1193,-5898,1034,7918,1195,-5894,1037,7920,1197,-5890,1040,7922,1201,-5885,1043,7925,1206,-5881,1047,7927,1211,-5879,1050,7927,1214,-5877,1052,7928,1217,-5875,1054,7929,1219,-5874,1054,7929,1221,-5872,1053,7930,1225,-5870,1055,7931,1226,-5869,1055,7932,1229,-5868,1057,7932,1231,-5867,1059,7932,1233,-5867,1061,7931,1234,-5868,1060,7931,1237,-5868,1062,7931,1236,-5867,1064,7931,1233,-5867,1065,7931,1232,-5866,1067,7931,1233,-5866,1068,7931,1237,-5866,1069,7931,1239,-5865,1070,7931,1239,-5864,1070,7932,1238,-5864,1068,7932,1238,-5865,1067,7932,1238,-5865,1066,7932,1241,-5864,1067,7931,1245,-5864,1068,7931,1247,-5864,1069,7931,1248,-5864,1068,7930,1248,-5865,1067,7930,1248,-5865,1063,7931,1247,-5865,1062,7931,1245,-5864,1059,7932,1245,-5862,1059,7934,1242,-5863,1058,7934,1237,-5864,1056,7934,1236],Bip01_R_UpperArm:[-952,-5512,38,8288,-952,-5510,35,8289,-956,-5508,28,8290,-960,-5507,24,8291,-959,-5506,20,8291,-951,-5508,26,8291,-946,-5509,30,8291,-939,-5509,37,8291,-934,-5510,43,8292,-931,-5509,43,8292,-934,-5509,37,8292,-936,-5510,29,8291,-937,-5509,19,8292,-935,-5510,9,8292,-940,-5512,-1,8289,-945,-5512,-13,8289,-947,-5515,-23,8286,-954,-5518,-34,8284,-957,-5519,-40,8283,-956,-5520,-44,8282,-956,-5521,-48,8282,-954,-5522,-50,8281,-957,-5521,-58,8281,-958,-5524,-61,8279,-959,-5529,-68,8276,-962,-5531,-75,8274,-967,-5532,-79,8273,-971,-5533,-84,8271,-974,-5535,-89,8269,-976,-5536,-95,8269,-975,-5538,-98,8267,-968,-5540,-99,8267,-966,-5542,-100,8266,-965,-5540,-105,8267,-961,-5542,-106,8266,-965,-5544,-108,8265,-974,-5543,-115,8264,-972,-5544,-110,8264,-969,-5543,-107,8265,-965,-5543,-102,8265,-964,-5541,-100,8267,-964,-5541,-99,8267,-963,-5540,-98,8268,-961,-5539,-93,8268,-961,-5539,-91,8269,-957,-5537,-86,8270,-956,-5536,-81,8271,-956,-5536,-76,8271,-953,-5537,-69,8271,-951,-5536,-64,8272,-941,-5537,-50,8273,-941,-5534,-48,8274,-932,-5533,-40,8276,-929,-5534,-33,8276,-923,-5533,-26,8277,-921,-5533,-21,8278,-922,-5531,-19,8279,-923,-5531,-16,8279,-923,-5530,-16,8279,-921,-5529,-9,8280,-916,-5530,-3,8280,-914,-5531,0,8279,-913,-5531,1,8279,-912,-5531,1,8280,-914,-5531,-1,8280,-916,-5530,-2,8280,-917,-5529,-1,8280,-917,-5530,-1,8280,-914,-5531,2,8279,-912,-5532,3,8279,-909,-5532,6,8280,-909,-5532,7,8280,-914,-5532,5,8279,-911,-5533,11,8278,-911,-5534,14,8278,-911,-5533,15,8279,-915,-5532,10,8279,-911,-5532,12,8279,-908,-5532,14,8279,-906,-5532,16,8280,-906,-5532,17,8280,-904,-5533,21,8280,-907,-5532,20,8280,-907,-5531,21,8280,-915,-5530,15,8280,-916,-5530,12,8280,-911,-5532,13,8279,-912,-5531,12,8280,-905,-5532,17,8280,-904,-5533,17,8279,-904,-5533,16,8279],Bip01_R_Forearm:[0,0,-1895,9818,0,0,-1896,9818,0,0,-1897,9817,0,0,-1899,9817,0,0,-1899,9817,0,0,-1899,9817,0,0,-1901,9817,0,0,-1903,9816,0,0,-1906,9816,0,0,-1907,9815,0,0,-1906,9816,0,0,-1902,9816,0,0,-1902,9816,0,0,-1903,9816,0,0,-1902,9816,0,0,-1902,9816,0,0,-1899,9817,0,0,-1896,9818,0,0,-1897,9817,0,0,-1900,9817,0,0,-1899,9817,0,0,-1899,9817,0,0,-1901,9817,0,0,-1902,9816,0,0,-1900,9817,0,0,-1901,9817,0,0,-1902,9816,0,0,-1902,9817,0,0,-1901,9817,0,0,-1903,9816,0,0,-1903,9816,0,0,-1904,9816,0,0,-1907,9816,0,0,-1910,9815,0,0,-1911,9815,0,0,-1909,9815,0,0,-1908,9815,0,0,-1909,9815,0,0,-1908,9815,0,0,-1906,9816,0,0,-1909,9815,0,0,-1909,9815,0,0,-1910,9815,0,0,-1911,9815,0,0,-1909,9815,0,0,-1908,9815,0,0,-1910,9815,0,0,-1909,9815,0,0,-1910,9815,0,0,-1913,9814,0,0,-1913,9814,0,0,-1914,9814,0,0,-1913,9814,0,0,-1912,9814,0,0,-1913,9814,0,0,-1913,9814,0,0,-1913,9814,0,0,-1914,9814,0,0,-1916,9814,0,0,-1918,9813,0,0,-1918,9813,0,0,-1916,9814,0,0,-1915,9814,0,0,-1914,9814,0,0,-1914,9814,0,0,-1914,9814,0,0,-1915,9814,0,0,-1916,9814,0,0,-1915,9814,0,0,-1916,9814,0,0,-1917,9813,0,0,-1917,9814,0,0,-1915,9814,0,0,-1917,9814,0,0,-1916,9814,0,0,-1915,9814,0,0,-1916,9814,0,0,-1915,9814,0,0,-1917,9814,0,0,-1917,9813,0,0,-1917,9813,0,0,-1916,9814,0,0,-1917,9814,0,0,-1917,9813,0,0,-1917,9813,0,0,-1917,9813,0,0,-1916,9814,0,0,-1916,9814,0,0,-1916,9814,0,0,-1914,9814,0,0,-1913,9814],Bip01_R_Hand:[5826,-27,225,8123,5822,-38,241,8126,5825,-50,257,8123,5826,-61,272,8121,5830,-71,284,8119,5827,-79,296,8120,5830,-86,306,8117,5830,-92,315,8117,5828,-96,323,8118,5830,-101,330,8116,5830,-105,335,8116,5827,-107,336,8118,5825,-107,337,8119,5820,-107,339,8123,5817,-107,341,8125,5819,-108,342,8124,5818,-109,340,8124,5824,-111,342,8120,5824,-112,344,8120,5826,-115,345,8118,5826,-116,346,8118,5825,-116,347,8119,5830,-117,349,8115,5831,-117,349,8114,5833,-119,348,8113,5836,-120,349,8111,5838,-119,348,8109,5840,-118,349,8108,5842,-121,350,8107,5843,-121,349,8105,5840,-122,349,8108,5837,-125,349,8110,5833,-126,351,8113,5833,-126,350,8113,5832,-126,349,8113,5833,-127,350,8113,5835,-126,349,8111,5833,-126,349,8113,5831,-127,348,8114,5830,-125,347,8115,5833,-123,346,8113,5833,-122,346,8113,5835,-122,346,8112,5832,-121,345,8114,5830,-120,342,8116,5826,-119,341,8118,5825,-117,339,8119,5825,-116,337,8119,5825,-113,335,8119,5828,-112,333,8117,5822,-110,332,8122,5827,-107,330,8119,5825,-106,329,8120,5823,-107,329,8121,5819,-105,326,8124,5818,-104,324,8125,5819,-103,323,8124,5818,-99,320,8125,5819,-99,319,8125,5816,-96,318,8127,5814,-95,316,8128,5814,-95,313,8128,5810,-96,311,8131,5810,-94,308,8132,5811,-93,305,8131,5813,-91,304,8130,5813,-89,303,8130,5815,-88,301,8128,5814,-86,299,8129,5815,-84,296,8128,5815,-80,293,8128,5818,-79,291,8126,5821,-76,288,8124,5817,-75,287,8128,5815,-75,286,8129,5816,-73,283,8128,5820,-72,282,8125,5817,-70,280,8128,5816,-69,277,8128,5814,-68,273,8130,5815,-67,271,8130,5814,-67,268,8130,5815,-65,266,8129,5814,-62,263,8130,5822,-58,260,8125,5822,-57,257,8125,5815,-55,255,8130,5818,-55,252,8128,5811,-53,250,8133,5811,-51,248,8133,5815,-50,246,8131]},p:[0,.8952,0,-1e-4,.8951,8e-4,-1e-4,.8951,.0015,0,.895,.0021,1e-4,.895,.0026,2e-4,.8949,.0032,3e-4,.8949,.0038,5e-4,.8949,.0045,6e-4,.8948,.005,7e-4,.8948,.0055,7e-4,.8948,.006,7e-4,.8947,.0064,6e-4,.8947,.0069,6e-4,.8946,.0075,6e-4,.8945,.008,6e-4,.8944,.0085,7e-4,.8944,.009,7e-4,.8943,.0093,7e-4,.8943,.0096,7e-4,.8943,.0099,7e-4,.8942,.0101,7e-4,.8942,.0104,8e-4,.8942,.0106,8e-4,.8942,.0107,9e-4,.8942,.0107,9e-4,.8942,.0109,9e-4,.8941,.011,.001,.8941,.011,.001,.8941,.0111,.001,.8941,.0111,.0011,.8941,.0112,.0011,.8941,.0112,.0011,.8942,.0112,.0012,.8942,.0112,.0013,.8942,.0113,.0015,.8942,.0114,.0016,.8942,.0115,.0017,.8942,.0117,.0018,.8942,.0119,.002,.8942,.0121,.0022,.8942,.0124,.0023,.8942,.0126,.0025,.8942,.0128,.0026,.8942,.0129,.0026,.8942,.013,.0025,.8942,.013,.0025,.8942,.0131,.0026,.8942,.0131,.0026,.8942,.0132,.0027,.8942,.0132,.0027,.8942,.0132,.0028,.8942,.0133,.0029,.8943,.0133,.003,.8943,.0133,.0031,.8943,.0133,.0032,.8943,.0133,.0033,.8943,.0134,.0033,.8943,.0133,.0033,.8943,.0133,.0033,.8944,.0132,.0034,.8944,.0131,.0034,.8944,.0131,.0035,.8944,.013,.0035,.8944,.0129,.0034,.8944,.0128,.0034,.8944,.0126,.0033,.8944,.0124,.0033,.8944,.0122,.0032,.8944,.012,.0031,.8944,.0118,.003,.8945,.0116,.003,.8945,.0113,.003,.8945,.0111,.0029,.8946,.011,.0028,.8946,.0108,.0027,.8946,.0106,.0027,.8946,.0105,.0027,.8946,.0103,.0027,.8946,.0101,.0027,.8946,.0099,.0027,.8946,.0098,.0027,.8946,.0097,.0027,.8946,.0097,.0027,.8946,.0096,.0026,.8947,.0095,.0026,.8947,.0094,.0026,.8947,.0094,.0026,.8947,.0093,.0025,.8947,.0092,.0025,.8947,.009,.0025,.8947,.0088],n:91,dur:2.9999999664723873,r:[0,-7070,0,7070,-3,-7070,2,7070,-9,-7073,8,7068,-13,-7077,12,7064,-18,-7081,16,7060,-24,-7082,21,7059,-27,-7085,24,7056,-31,-7086,27,7055,-38,-7085,33,7056,-44,-7088,39,7053,-49,-7091,43,7049,-58,-7094,51,7046,-65,-7096,57,7044,-71,-7099,62,7041,-78,-7100,68,7040,-84,-7102,74,7038,-89,-7105,78,7035,-94,-7107,83,7032,-99,-7111,87,7029,-103,-7113,90,7026,-106,-7116,92,7023,-109,-7116,95,7022,-111,-7118,97,7021,-113,-7118,98,7021,-114,-7118,100,7021,-115,-7120,100,7019,-117,-7122,102,7017,-118,-7124,103,7014,-119,-7127,104,7012,-121,-7129,105,7009,-120,-7131,104,7007,-119,-7133,103,7006,-118,-7133,102,7006,-118,-7133,102,7006,-117,-7133,102,7006,-115,-7133,100,7005,-111,-7135,97,7004,-109,-7136,95,7003,-108,-7136,94,7002,-106,-7136,92,7002,-106,-7136,92,7003,-106,-7135,92,7004,-105,-7136,91,7003,-104,-7136,90,7002,-104,-7136,90,7003,-103,-7136,89,7003,-100,-7137,87,7002,-96,-7138,83,7001,-91,-7138,79,7001,-88,-7139,76,7e3,-84,-7139,73,7001,-82,-7139,71,7e3,-81,-7139,70,7e3,-78,-7139,67,7e3,-74,-7141,64,6998,-74,-7141,64,6998,-73,-7142,63,6998,-71,-7141,62,6999,-72,-7141,62,6999,-72,-7138,62,7001,-72,-7138,62,7002,-71,-7137,62,7002,-71,-7135,61,7004,-68,-7136,59,7004,-67,-7135,58,7004,-68,-7134,59,7005,-67,-7134,58,7006,-68,-7135,58,7005,-68,-7134,59,7006,-66,-7135,57,7004,-66,-7135,57,7005,-65,-7133,57,7007,-59,-7132,52,7008,-54,-7131,47,7009,-50,-7131,44,7009,-48,-7131,42,7009,-48,-7132,42,7008,-52,-7129,45,7011,-55,-7129,48,7011,-56,-7127,49,7012,-56,-7125,49,7015,-55,-7125,48,7015,-54,-7125,47,7015,-55,-7123,48,7016,-54,-7122,47,7018,-54,-7122,47,7018,-53,-7120,46,7020,-52,-7121,45,7019,-52,-7119,46,7021,-54,-7117,47,7023,-52,-7116,45,7024]}};var Jh=$c("Iz9SQURJQU5DRQpGT1JNQVQ9MzItYml0X3JsZV9yZ2JlCgotWSA2NCArWCAxMjgKAgIAgIDw+ouMjoyJjZCRkY6RkpKRk5KTlJaUk5OSl5SVlpWPmpmYl5qbmJ+bmpmcnp2hoJ2cmpmYmp2gmpqZmJ2emp2dmp2YlZOYl5mVlpmZmJiYmZmZlpeXm5uanZ+en56bnJiknp2dnqSknqWlop6gop6Zm5aWl5yYmZaTlJCTk5aIfwzS5nV3eXd1eHl4eHmEenB9fX5/f31+fn+CgYB/fn6GhYSEhoaEhYODhIWGh4iHhoWEgoGDhYWBhIOBgYODhoaEhoOCgYKChYGBhYSDhISCgYF/f3+AgIGCgYKDg4GAgIWEhoWEiIaCh4aGhoiLiYaHg4OCgn+Afn6Af4KEj4KDH7CrWFtbWFdYWllZWVtZWlxeXl9fYF9fXV1gXl5bW1yFYjFhYWRhYV9hYWFiYWBhYF9gYWJgXF5fXl9fX2FgXmFfYGBjY2NgYGNjYWJhYGFhYF9fhGAnX15eXl1dXGFfYmFfYWFgZWRhYGJkY2JjYGBhY2BgXVxdXV9hZWBwgn3+fgICAIAIio2SkY6NjI+GkEGSk5KSk5STk5OUk5OUlJKUlZaXmJmYnJucnJyfnp6dnp2dnp2cm5ybm5uampmZm5qbnp6fnp6bmpqcnZ2cnJuZmYSYJpmam5qbnJucmpqan5+ipKKipKanp6aipKOioaGenpucm5qYmJeThJIDk5KSDXp1ent4eHd4eHl5enuEejZ7fH18fHx+fX5/f31+fX+AgoGBhISDgoOEhYWFh4aFhoSDgoOCg4OEg4GBgoKDhYWGhIWCg4KFhDSDg4KBgYB/gICBgIGBgYKBgYGEg4aGh4eGh4eHhoSGhoaHh4aGhISEgoB/fnt7fH9/hHt/C1ZRXFpZWVhXWVhZhFoaW1tcXV5eXl1dXV5fX1tbXF9gYGBfYGBhYGCEYQViYmFiYoRgDl9eX2BgX2BgYWFhYmFih2EBYolhFGJgYWFfX15eXl9fYGJjYmJjY2NkhGITY2RkZGJiY2NhYF5cXFxdXWJcXv9+AX4CAgCAC5SQk5OPjY2Pj46PhJAIkZGRkpOTkpSElhKVlJWXlpeamZaZmpmamp2bnJuEnE+amZmYmJiZmJmYl5iZmpydnJ2dnJmZnJycm5uamZmYl5iYmpmYmJqampubm5yfoaGjoKGioqOkop+hoqGgoJ6cnJuZmJaVlpSSkI+PjY+NBnh4fXt3d4R4AXmGegZ7e318fH6FfyR+f4CAgYODgoSEgoKDhYSFhIWFhYSCgoKBgYGCgoGBgIGBgoOEhASDgYGChIQ0g4OCgYCAgIGBgIGCgYGCgoODhIWGh4aHh4aGhoSChYaGh4aFhISDgoB/fn59e3l7e3t5fyRUWV9dW1pbWlpaW1xbXF1dXV5eX19eX2BgYGFhYGBhYWNkYmGFYoZjCGRjY2JiYGBghGEOYGFiYmNjY2JjYmBgYWKGYwliYmJjY2NiYmOJYh9jY2RjZGRlZGNkZWVlZmVkZGRjYmFgYF5dXV5eX19c/34BfgICAIAElJaSkIaPEJCQkpKTk5SVlZaVlZeXmJmEmAiamZqbm5qamYWaEJubm5qampmZmJmZmZiZmJiGmQGahJsJnJybnJycm5qahJmEmimbm5ycnJ6goaOjo6GgoJ+fn6CgoaCgoZ+enJuamZiWlJOSkpCOjYyPkQR7enl4hXcCeHmFegl7e3t9fX1+fn+FgAOBgoKEgxCBgYGAgYGCgoKBgYGAgICBhIAHf39/gH9/gImBhoIEgYGAgIWBIoKCgoOEhISFhoaGhYSCgYGCgoODhIWEg4GBgH9+fnx7enmEdwJ5fBNXWFpYWFlZWFhZWVpaW1tbXFxdhV4BX4dgBGFhYGCGX4RgBV9gYF9ehF8HXl5eX19fXoRfhF4FX15fX2CIYYtiC2FhYWJiYmFgYGFhh2IQYWFhYF9fXl1bW1lZWFlbXf9+AX4CAgCACJGSkZGPkI+PhJAlkZGTk5SVlZWWlpeYmZmYmJiZmpydnp6bmpiZmZiZmZqampmZmYaYAZeKmAeZmpqam5uahJsGmpqZmpmZiZoknJ+io6OjoZ2cmpucnZ6enp+fnp2cm5qYlpWTkpGQj46MjI6PFHx6eHh3eHd3eHl5enp6e3t7fHt9hH6EfwmAgYKEhoaFhISGgQaCgYKBgYGIgAZ/f4B/f3+EgISBiIKIgSmCgoGBgoKEhYeIh4aEgoB/gICCgoODhIODgoGAfn19e3p5eHZ2dnV1eBlZWVpZWVpZWVlaWltbW1xcXF1dXl9eX15fhmAIYWNiYWBgX1+KYJhfBmBhYWJiYoRhkGIGYWBfX2Bgh2IQYWFgX15eXVxbWllZWFhYXP9+AX4CAgCABY+RkJCOhY8bkJCRkZKTlJSUlZaWl5eZmZmYl5WXmZidn5qahJgSmZmampqZmZmYmJeXl5aWl5eWhpcomJiZmJiZmJiZmpmZmJmYmZiYmZmamZmbm5uam5mZmpufn5ubmpqanIWdEpybm5qZl5WVk5KQkI+PjYyNkAZ3eXl4d3eEeIR5H3p7e3x8fX5+fn+AgIGBf3+BhIOGh4aFg4KAgIGAgYCEgYOAhn+FfoV/g4CNgQWCgoGBgoSDDIGChoaIiYaEgoCAgIiCD4F/fn19e3p4dnZ2dXV1eAVZWltZWIRZhFoaW1tbXF1dXl9eXl5gYGFgXl5fYGBjZGJgX1+IYAVhYGBfX4ReBF9eXl+MXgRfYGBghmELYGFiYWFhYmNkY2KEXwhiZWNiYWBgYYdiEGFhYF9eXl1cW1pZWlhZV1r/fgF+AgIAgASPkpGRho8okJCRkZKTlJSUlpeXl5iZl5eZmZSPkpmcnZ6bmJmYmJqam5uampqYmISXGJaWlpeXl5iXmJiYl5eYmJiXl5eYmJmZmISZF5iZmZqamZybnJ6dk5WVl5igoZ+dnJubhJwTm5qampmZl5aVk5GPj4+OjY2OkAV4eXh4d4V4hHkbent7e3x9fn5/f4GAf39/fHh8gIF/goKCg4GAhYEHgoKBgYGAgIV/hX6Ff4WAhoEEgoKCgYSCEoGEhIOCgXp7fH1+hIWFhYSCgYaCCoGBgH9+fX16eniGdgF5BVhZWllYhFmCWoRbG1xcXV1eXl5fXmBhYWFfXltdYF5eX19gYWBgYYZgg1+RXoVfg2CHYRZiYmJhYWNlZmdkXl5cXl9kZWVjY2JhhGITYWFhYGBfXl5eXFxbWVlZWFlXWf9+AX4CAgCAFJGTkZGPkI+Qj4+QkZGRkpOUlJSVhJYRl5aZl6DT4tfc6OOwmpiYl5eFmgeZmZiYl5eXhZYBl4eWAZWGlgSXmJiZhpiFmSibm5+husO3t8fTxaumoJ2dm5ycnJuamZmZmJeWlZORj46Ojo2MjI2OhHgBd4Z4Hnl5eXp7fHx8fX19fn6BgICAirvMyMzQxZ2FgoSBgYmCBIGAgICFf4N+jX8HgIGAgYGCgoaBKIWFiI6msqSms7uzmIyGhYOCgoODg4KCgoGAf318e3l5eHZ2dnV1dnkFV1laWViGWSFaWltbXFxdXF1eXl5dX2FiYmaToZ+iopd1Y2FiYGBiYWGFYIJfk14GX15fX2BghWGGYhJhZGZqcISQhoaUnY50bWdkY2GEYhNhYWBgX19dXVxbW1pZWVlYWVdZ/34BfgICAIAplZSTko+QkJCPj5CQkZGSk5OUlJSVlpaWl5efpvaDp5mXkoyFrZ2YmJiEmgGZhZgGl5eVlZWUhJUBlIeVO5SVlZWWl5eYl5iXl5iYmZiZmpmbnKe8sYONmpyN39u5qp6dmpuampqZmZiYl5aVk5KPj4yNjYyLi4yNCnl4eXh3d3d4d3eEeBx5e3t7fH19fn5+gYGHldx5nJCPioOEn4aEgYCChIEJgoKCgYCAgH9/hH6DfYt+An9+hX8BgISBJoKCgYaHkq2heISSkojV0qeOhoOBgoKBgoGBgYB/fn17enh4d3Z2hHUBeQVVWFpZWIZZCFpaW1tbXFxchV0dXmFmdLlqjIOEfnlyd2RjYGBiYWBgYF9fYF9fXl+HXoZdh14KX19gYWFgYGFhYYRiE2FkZ3KLim15hoh+wK2CbmZjYWKEYRJgYF9eXl1cW1tbWllZWVdYVlqcfgF/hoIBgLh+AYCFggKBf5x+AgIAgASWk5KQho4xj4+QkJGSk5OTlJSVlZWWlaO2ms2Bgfb23dumnJqYl5mYmJmYmJiXl5aWlZSUlZSUlYSUhJWCloSUh5UwlpaWmJeYmJibnKe3n9X/+fD10InbqZ+cmpqZmJmYl5eWlZSTkpCPjoyLjIuKiouMBHl5eHeHdh93d3d4eXp6e3t8fX19foGMpYy/eXrq587LlIWEgH+BhoAEf39+f4R+Bn19fn19fYd+hH0Bfod9Gn5/f3+AgX+FiJOojsTx7OXnwYPGjISCgIGAhH8Rfn59fHt6eXh3dnV1dXR0dXYFVlhaWFeEWIRZBlpbW1xcXIRdFVxeYWqCgbRvc+HfwLJuZGRhYGJhYIZfhV4BXYReBV1eXV1diV6GX4hgKGNncYaFuODd29+6d55uZ2NgYWBfYF9fX15dXVxbW1paWVhYWFdYVlmcfgiBg4SEg4ODgLh+AYGGgwGBnH4CAgCABJSTko+FjQqOj4+QkJGSkpOThJQok5OTmrKvo4KBgIarq5ufnJiXmJiZmZiZl5aWlZSUk5OUk5OUlJOTk4SUB5aVlJOTk5SEkzKUk5SVlZaWmJeYmpuhr72Y/4H+gKfIzqafnJmamZiZmJeWlZSTkZCPjYyKioqJiIiIigR4eHd2hnUgdnZ3d3d5eXp7e3t9fXt9f4SgoZl7e3uAnqGIhIN/f4CGf4J+iX2DfIR9Pn5+fn19fXx9fHt7e3x8fX19fn6AgH+Eh4ufq430e/N6n7q7hoKBf4B/f39+fn59fHt6eXh3dnV0dHNzc3R3BFZYWliFVyZYWFlZWlpbXFxcXV1dXFtdYGN+io1xdHN3k4VnZ2RhYGFgYF9fX4ReCV1eXl5dXV1eXoVdjF4CX16EX4VgEmJman6Tg+J043OTn5drZmJfYIVfEV5eXVxbWlpaWVhXV1dWV1ZXnH4CgIOEhAKDf7h+CICDg4SDhIOAnH4CAgCABJKSkY+FjSuOj4+QkJGSkpKTk5OUlJOTk5izgr6AgoH+x92dnJqYl5iYmZqYmJeWlZWUhJMBkoSTAZKFkwuUlJOSkpGSkpOUlIWVLZaWlpeYmZqcp7bE+YWC/tf2sKCcmZeZmJiYl5aVlZSTkpCPjYyKiYmIiIaIhwR2d3d2hnUgdnd3d3h4eXl6e3t8fHt8fn+efK57fHvuv9SFgYF/f4CGfwZ+fn19fXyHfQR8fX18hH0HfHx8e3x7e4R8hX0Zfn9+gYSFkqS47n578s/sm4OBfn1/f35+foR9Dnx6eXh3dnV0dHNzcnNzBVhaWllXhVgDWVlahVuGXBVdYGJ+YqNydnTfrLFmZGJhYGFgYGCFX5deiV8BXoVfFWFlZ3R/p953dePAyn9pZGBeYF9fX4ReCF1dW1taWllYhVeCVpx+B3+ChISEg4K5fgh/goOEhIOCf5x+AgIAgA6QkY+OjYyMjYyNjo+QkISRApKThZIjkZas7eXwg4DvjKujm5iWlpeXmJiXl5aWlpWVk5OSkpGQkZKFkQmSkpOTkpGRkJGEkjKTk5OUlJWVlpaXmZqdq9j784GB7dywoZqZl5aYl5aYlpWVlZOSkY+OjIqIh4eGhYSGhQ13eHZ2dXV1dHR1dnd3hHgBeYZ6Dnt8fpXN2+N/feJ+loeCiH4If35/fn18fHyGfYZ8g32IewR6enp7hHwrfX5+goSFmMjk63195NOpioF/fH1+fn5/fXx9fXt7eXh3dnV0c3NycnFwcRJZWllZV1hYV1hYWFlZWltaW1uEXBJbW1xfYniox9Z4dNB5dmdjYWCEXwleXl5fX19eXl2FXgdfXl5dXl1dh14BXY5eIl9hY2Z3hNzadXTSw4ltZWFeXV5eXl9eXV5dXFxaWlpZWFeFVgJVVp1+BoGDhISDgrp+B4GDhISDgX+cfgICAIAtjJGPjoyLjIyMjY2Pj5CQkZKRkpKRkZCRkY+ToOr80ISC29Sco5qYlpWWlZaWhJUilJSVlJOTkpGRkpKRkJCRkZKRkpKRkZCPkJCQkZKTkpOUlISVKZaXl5mmu5fbgoPUg7mbmpiXlpeVlZaVlJOTkZCPjo6LiYeHhoWFg4SGBHd3dnaEdQp0dXZ3d3d4eHl4hHkSeHh6enyL1ezGf33TvYmGg39+hH2Dfox9Bn59fHx8e4V8J3t7ent7enp6e3t8fXx8fHt8fICBgI6hkdJ+f8x7rIGBfXt7fHx8fYR7D3p6eHh4dnV0c3NycnFwcxBaWlpZWFhYV1dXWFlZWlpahlsSWlpbXl9tq9W4d3TBrmdmZGFhhF+HXg5dXV5eXl9fYF9eXl1dXZFehV0RXl9hY3F8gsN2dbx0h2NjYF6EXQ1eXV1dXFxbWVlZWFhXhVYCVFWdfgaAg4SEg4C6fgaBg4SEg4GdfgICAIAHi4+MjIyJi4SMBo6Oj4+QkYWQGo+QkJCSmMehvIKEu/KhnpmXlpWVlJSVlJWVhJQRk5STkpGQkZGQj5CPj5GQkZKFkTaSkJCRkZGSkpOUlZSUlZaWl5uolbiCgLqbl5qYl5eWlpSUlZSUk5KRkI+NjIqIhoaGhYSCg4ULdXZ1dXV0dXR1dXWFdxh4d3d3eHh3eHl7fIKrk7N+frDXiYSCfn6GfYl+DXx9e3x+fXx9fHt9fHyEfQp8fHt6eXp6e3t8hnsVfn+AhZSHsH98spKJgYB7enp7ent8hXsOenl5eHZ1c3NycnJxb3EoWlpaWVhXWFdXVldZWFpaWltaWlpZWllZW15eZYuDp3Z2pbdlY2NgYIZfAl5fhV4MX19eXl5fX19eXl1dhV4EX19eX4Veg12GXBZeX2Fmc3Okd3OlgmZgYF1cW1xcXF1chF0OXFpaWVhXV1ZWVlVWU1OdfgaAg4SEg3+6fgaAg4SEg4CdfgICAIAHi4yKioqIi4SKBo2Njo+PkIWPEo6Pj5GSl6muloGCnfublpeVlISTK5STk5STkpGRkJCPj4+Mj4+NjY2MjI2Oj5GRkpGPjo+Pj5GSk5OTlJSVlJSElRCWmdyigIGPxIOTk5aXlJWUhJMRkpGQj42MiomJiIaGhoSCgoEHdnVzdHRzdYR0BnZ2d3d2eIR3O3h4eHl7fIKUmI18fpfnhH9/fX18e3x8fX19fn5+fX5/f39+fnt8fX18fHt6e3t9gIGBgX17enl4eXp6h3spfX5+foGBx5l6fYi4cnt7enp5enp6e3p8e3l6eXh4d3Z2dnNzcnFwcHIrWllZWFZVVlRUVFVYWVpbWltaWlpZWllZWl1eZHqDhnR0iL1gX2BfYF9eXoRfC2BfXl1dXV5dXFxbhl0SXF1dX2BgYF9cW1pbXF1eXl9ehF0jXF1eX2BjaKmKcnR/mVVdXVtbW1xbW1xcXV1cXFtZWFhXV1eEVANVVFWdfgZ/g4SEg3+6fgZ/g4SEg3+dfgICAIALjIqIiIaFiYuLioyEjUaOj42MjY2NjI6OkZGVouDlgv7xnJqUlJOTkpKRkpKTlZaVlZWWlZSRkpGMjpCOjYuKioyNj5OXmpOTkY+QkZOTkpKRk5SUhZMmkpKb2oSA/eThhI+QkpSTlJOTkZGSkI+OjYyMjIqMh4aIh4aDhINPeXVzdHJydXZ2d3h5eHZ2dXd2dnd2d3d4eXp7f4zP1n724ZKCfX18fHt6enx8fX6AgIGDhoaFgYB/fH6AgIB/fHt8fX+Dh4eDgoJ/fn19fIR6IXt7ent7e3x7fYTIeX321tByd3d3eXh5eHl5eXt6eHh4eYR6CHd1d3V0cnF0ElxaWVdVVVZVVlZXWVpaWVlaWoZZI1pdXWBvrch15NJ2XlxeXl9eXl5fX19gYWFgYGFhX1xcXVtdhF4KXVxdXmBiYmRgX4RdBF5eXV2EXBJbW1xdXV5faKtydeXLo1RZWliFWhRbW11cW1paWVpaWVpXVldVVVZVV55+BYKEg4J/u34Eg4SDgp5+AgIAgHmSi4mGhYWHjIyLiomJioqMjYyLi4uKioyNj42NmMeg+YHH2J2VkpGRkI+Oj4+Qk5SVlpOVlJKLiImBiZOMjYuIiouOlJafp5GTlpWUlJSQj46Oj5KSkpGSkpKQj5Wiuvf/rbGJjo6RlJOTkpKPj4+MjYqIhoaFh46OhIiDhxGAeHZ0cXJ0dHNzdXl5eHZ1doR1a3Z2d3h5eXqFsJrtebrBgnt6ent6eXh6ent9gIGEg4WIh397fHJ1fXyAf3x8fH6DiJGajoGEfHt+gX17eXh5enl6ent7e3p6f4yt6vCko3R0dnZ5d3h4eXh4eXh5eHd3dnN3enxzc3N1dnV6gF9bWldUVVdXVlRWWVlZV1hZWFhYWVlYWlpcXFxnlo3eca2QXFxdXV9eXFxeXV5gYWFhX2BiX1xZXVhbX11gX11dXmBjZ2pyYWFgXltbXVtaWVlZWlpbWlxdXV5eY3eg3eOYfldXWVhaWlpZWllaXFtbWVdWV1ZXWlpWVlZXWVdbnn4EgoOEgrx+BIKDg4KefgICAIAomI6IhYKGnojs+oaOko+Nj4yKi4mJiIiLjI6MipGq+Pj3jLiSko+Pj4WOU4yPk5eYl5L7gpi7nuaJlJGLiouNj5Sdqce67KGA6fqMmJmTkI6PkZGRj5GQj4uJkpSM+P/2n4iKi4+RkJGQj4yNjYyLjIiDgvX26uuBiY6Pi4uMVYZ8dnVydpBxz91wdnd3eHp3dXV0dHV0dnd4d3d/me/r6oOid3h3eHp5eXl7fHt+gYSHjofqdo61ltR/hoKEhIWGhoqOmKej2ZJv0Oh4fHd3e3p7e3iEeSd4d3d9h4Xm8eSMdHJzdHZ2dnd4eHh6enh4dHJ12dnO0Hd8e3l5eHxXY11aV1ZbclqfoVZYWVlZW1lYWFdYWVhZWltbWWB80d7efH9ZW1tcXl1dXV5eXV9hYWJjXapYcZZ7sWVlY2JiY2Rlam1xfYWdc1KksFtaV1lbWlpbWltahFwMW2FteNvk225YVldXhFkVWllaXFxaWVZUVqKmpKtfYF1bXVtfiH6CfZR+BIGDg4KSfgV9fn5+f41+Bn9+fn59fZJ+BIKDg4GTfoR9h34CAgCAgJSKhorzoKGpsoGcg4KIjpWLh4iIiYqKjI2Oi4iHivfUxb2aiY6Ljo+Pj46PjYqLlI//j6mc9Ifto6WRrbKakZOXn6/HyoyequGJ5K67joeNjYuMj5CRkJGQjoqHjY+su62dhoOIiYuNjY6NjIuJjIyPhv2Lncnm6b3H6J2QiYqMgIR7dn7ego+fom6JdXR4eHlycXNyc3V2dnd3dnZ0ed/At6V7cXZ1eHp6eXl7eXZ6hoXphZGN2Hzcl5yGs62Yj5OYn7DAyHiSmtqC0KKaeW1uc3R2eHh5eXp6eXd2d4Cer6GRdm5ycXJ0dXR0dXV1d3mCeeh/jarI0ay51It5eHV4Z2NcWV2qboOSll51XVhZXGBZVlZWWFlZW1tcWlpZYcW/tpldVllZW11dXF1eXVpeZV+pW156zHfLjJlzhIBxbG5yeIWMmGSLlMl6vouFYlFQVldXWVhaW1xdXVtbXWaOrJqCXVVXVVWFVxRYWFtcYVmvX2+GrcSiqLZtXF1aX4R+Bn1/gYGAf5R+BH+CgoCPfgp9fn5/gIKCg4J/in4Hf4KDgoKAf5J+BICCgoCQfgl9fn5+f4CBgX+FfgICAIBqioSEiv3Jo+PLqODVsYeXnIqGhYaJiomLjIyJhoaAipu0hvqBioiLjY+QkZGKjIOBrbmj4b/azLyT/aCXp5uMh4aKkau97NOMsuHSrrKwkuOQhYqLjZCPj4+Ni4eKhqyyt4P2gYaGiIqKi4WKEYuinbDa/82iycj68paSiIiIgHt4dnvxupjVvp7Yy6R4jJJ4bnFzdXZ1dXZ2dXV0cHaKmW7FbHNzdnl6e31/dnd0c5mplNC0y72tgeWNlqyWi4iJjZq3zfXGgKHVy6apqniqfnBzdnl7eXh4eHd2dnWTnZluy2twbnB0c3NzdXV2eH6Zhp/D68CZvLTj0YZ8eHR2gGFaV12+q5LHsZnMtpBmc3RgV1ZWWFpZWVlaWVlZV114iliXVVlZWl1eXl9gWltXVXmTiMCwvbaneuV2bn5xaWRkaHOCmMO6eJrEuZ+fl2qKXlNVV1hbWltbXFtaW1lugn5UnlNUU1RWVlZXV1hZW151a4yw4baQsq/rxmlfXVlehH4CfYCEgwSCgYB/lH4BfY5+A3+BgoWDAoF/i34BgYWDA4KBgJN+AX2Pfgl/gIGCg4ODgn+FfgICAICA/Pn/goD6jYHu1qO0r4yIld75+P+EioaFiIiHhIH9/en8/f/8goKHi4uMjY+FhvuLnbDCo8jIvKaTm6P26Ovp5ubg49/d7pWel8/TyqHMp8WR9vWEio+OiYqLiISGiY6LmI38/IaFhomIhYSIiY2RtvSOkLW7jciKjYGMiIiFg4KA4uHgcnfug3nfyJmtpYGBkc7R0dpxd3VydHNzcnHb08fY1s/Ubm5zeHl7fn90ddx3kKOynr7Ctpd9kZzq5N7d4+fo8+nt+42bjsbLvZnDn7eK5M5wdXd5dXZ3dXN0c3Jzf3XU1W9sb3NzcXF0dnp9mdp6hKuwh72BhHiCeHh3cnSAua+uVlrOenHQuo+im4B3fLCkoKdVV1ZVVlZXVlSopJqopKKpV1ZYW1tcX19XWKltg5SnmLCypn9geHCZo52jpauvubCuuWx5fLi9sY+1kal3r5lSVVhYV1dZWVdZWFNUXlekpVRTU1VVU1NWV1pdd8h0fZ+lgLJ4dW1oW1tbV1gKfX19fn5+gIGBgoSDBoKAfn19fYl+h32Kfg19gIKDg4OCgYB/f39+i30Nfn5/gIGCg4ODgoB9fY9+gn2MfgKAgoSDBIKCgYCGfgICAICA6fD6/frv/YyKrY6PxOqcw5KK8P2Mk42KhIWGgvr14KyPg/Lu8vP/hoqQj4qA/6i6iLzhwcaZioaNiobPv8LExMq3uq6uq67o8/LQ/OuRypyxiMrzhoSKhoiJiYT/g4LGzYX79P6AhIeEhYaKjJOU6sy10OCwtOWjhoOCh4SCgYGA0dfd3dbS4X5+oYCCttaQsn17ytB1eXVzcnFyctjTzZqAdM/Q1dTddHZ7fnds24+nhLnX2suah4OKioPR0M3Mz9TT1r24u7Ll3O6y4M2HvpChgK7Nb3JzcXR2dnXfcmywtXPZ0dhrb3Jtb3NzdX2DxLuqw9WoptKPdHJxdXV2cnSArauvqaSirGFmhXJ4rcuGq21gnKFWWVdXVVZXVqOfmYNqWqCnqaisWFlbXFpSqXGhf6fDtah6Z2JmaVqUl4+Ym6SYmImHh4KjpLaGtr2CsYudaYSZUlVVVFdYWlmsVk2PklKlo6NRU1RSUlRWV11imKqfucOYlLtyVVhXW1lZVVaHfQ1+fn5/gIGCg4KAfn19iH4GfX19fn9+hX2GfgZ9foGDgoCIfo99Cn5+f4GCg4F+fX2IfgF9hX6DfYt+BoKDgoGAf4p+AgIAgIDd5e7s9Pj9gIL+9vGCpJHCtePw8PPmgYmIhoWD+eyd6Iir4t3h5Ovz8uP/693w3pKOiYHs2tDEwsTIVk01QG1kh3l4SklDwZiB1Jh64s64m4D9wtqqtoCCh4iEgvqEkL7Mlurw+4CEiovyj5iSopOz7uCujYH6+oSIioSCgv7+/oDFz9TQ0dTdcXTg3tJ0k4a5qdbW0NLHdHZwcXJ01c6M1X+kyMPJys/g2NDeyb3Tx3+Sinjm0MzH0t3/h4yHj7nE0MrBnoiA9KJ6tY+B5c+tlH34q7uMmW5xcnByctdvbq+0f8rN1mtwd3nbg4d/iH6b2M2dhXjg43Z1dnFydefh3YCkpKWfoKWsWVuys6ldc3Soi6eho6OWV1tXV1ZXoZ5rx3+ImJyhoKKopJ21oJSlmWl+cFiopqGepa26V1ZMWn58koh+WVFNrX9fdGdesqqThm3Hgo1mdlRVWFdXV6RUTaq6Y5mio1JTV1eYYGhhaGJ9vr6GaVuur1lcXlpZV6ypqod9Cn5+fX19fn5/f36FfYZ+Bn19foGCfo19hH6HfYx+Dn1+f35+fn19fn9/fX19iH4JfX5+gYF+fX19hH4BfYZ+B39/fn5+fX2GfoN9AgIAgIDT2OXm6+nn7vj+/vrv6+Hb2+eCio2S8on7hv2B9OfopLDe4NfR0cy3y6SKipr88YWAeHLZwaKIfW8xMi8UQrrNvqtWFhUoPbPp4oJ+ianJva+xvuab/Oqk7oCA/PX7j6ilu+Tu9YKG9oH4rrCvo6KZ9+n08vX7/4OEg4OBgoGHj4C+yczJy83N1eDm6uPY2cvIy8x3eoOI2ILacNtx1MrLk5fe07+7ubOisJV9eorn33l/goP/6dbK2OGI0vSBh9Pu5sOVkoDgou3x2pe+tsjUuqaiq86O8deP225u3M/dgZSKmMzN1G5z02zTl6OelY2G3NXd293c23BzdXZzdHR1eYCenp2anZ+gqLO4vbiuqJ6fnZ5da359tWirVqhWpJ6rlJfBnpmYlZCDmYl5cm61rl1gYF25q5uOjY5IXWc0VcDIybNnOzRfW7TPtmV9fJSnk4ODiaV/2sx6r1VXq5+qaJCKZpOhpFRWnlWshJaBcW9orqSmp62srFlcW1tXV1ZWWJJ9EH5/gYF+fn1+fX59fX6Dg36GfQd+gIKBfn19hH6GfQR+fn5/hoAIf39+fn5/f36JfRiAgYB+fX5+fX19foODfn19fX5+fX5+gYGEfod9iX4CAgCAc+jq8PDq6OLd3+rz8PDs8/Pw9oHQ5Ia2j5iC//7w89DI05Ld0cXJzYW1+7qkjPSE761/Vk5JVFxdOEM9Kyd/cI58dDotKiMtfL+1YiktMlFyorLH4p3I+d+67vPz8/SR5NOf0+jygIiC3NCN6viC++rl6fSEggmDhYeIiIqMkqyA0tHO0c3MyMjK0dnSzc7R0c3Wc7vQeJ6Kh2va3dLOu7/Dj9O6tLazbbHmppN+433+zLWjtLvR5uuEqMS2qf2hwrOugtnBr4Smw7aQjoWDiJOkqrXOjL7gxq/X09TM1YjWvZi8xdNweGu9v4Lb9XvkzcnL0G5xcnJ0dXd6eHt9g5eAo6Ken5udm5qfqbKurKmpp6OnV5/GeaB4a0+nqqKgl7S9eqKWkZOPYZ/eoYlmsWLBlX9ka2x7hIRMXV9RS6B7k4V4SlxVTEZ9pJ1lS0hJX2uCipeoeKvZxZSkpqifpmvItnmNnKVWXFm6vHjQxl+0p5+folZZWVhZWVpcW1xeYWmSfQh+foGDgoB+foR9BH6Cgn6FfQh/gYKCgH59fol9hn6Ff4V+A39/fol9BX+CgoF+hX0QfoKCfn19fX5+foCCg4F9foV9jX4CAgCAgJ2enqCZmpOMhPbv4t3Y2dbU1tPUjPjckpny+O/j3vGd0bzIv7/I6/Lbgp+F+/m9bEo2O0VYb51ubsC23eHUuMXY94CDiXeMz52je29PREB2XKvd19nJjoSY+PXs4Ofl9YH/6faDhYaWyvvwlLfa19bf6/KAgoeNlZmcoKChopmwgIWGhYuHh4F8ddzVzMjGwr+8u73GetnHjJLS0tLKxd2Ywre2q6q2z+HPeJF53eHkyZqHjaCsvt2HgO7g9vXcusHk9IKIi4iY1J2pmsq0rJD1k7vKwb+qf3qL59HLxMrM4HPwxstwdHiCt+zeiKzExcDK1uFzdHh9hYiKjIuOj4uagF5hZWlmaGNfWquoop+cnJmUkZCXadS/hHKdn5+cm7COr5iVjY2TpdHDcH5kr7augGBQVWBqfZdfX6yis7OmjJGqsmFnamR2q4GKcntnYlaaZo+knJaMfH1/taejmp6f02m9l59XWl1pqOXNb4ienZmcpKhXV1pfZWhnaWhpbGhxiX6LfQV+f4GBfoZ9gn+GfQV/gYF/fot9gn6JfYZ+A39/foR9AXyFfQR+gYJ/hn0Ff4B9fX2EfgSBgX9+h32NfgICAICAurCurKemoqCcl5OKhPTm2NXBtK6y04OK0LjR0c7Rx8qI1dDBvLq6kpr39IGD3XlffJLO6vbpgpSKgo6Tmfvf4N7SrfKCyMnO84XAd9Hi1quMxPHWysKs1c3L2tPR1tzm+8rO2ODn4vXSzLupt8fN1uPz/oeNlJeZnqOmqKmoo6WAnJuXmJOSkZGOiYV9d9nJv7umnZ2pyHqBxqSvtre7tMB9x72xqKushYzo5XZ0z5mRnarb7Pvvgp2Si5eUjcqhmr2/iKBck5i433KwgOX678Sx5ufAu7Wfx7a5x7u5wMPK2ba2v8PMyNjBuq+fqLG5wMra5Hl+hIiJjI+TlJWXkpSAcnNydHFxcG5saWZfWaWak5KBfH2GnmJll32GjY6TkqBkop2NioqJbXW5s19eqXFbZnegucGsX3Vva3V2Z49jXnV+YYtPhIibtVuLaba8tpSEr7uelY2Ep5OVnJeWnJ6nrpOSlJmjoKqip49+ipGSlpumrVxgZmttb3BxcnJzcXKNfol9gn6IfQF+hn0Gfn59fX5+iX2HfoV9A35+f4R+A39+fpx9gn6JfY1+AgIAgIC4t7GuqaimpqSjoJycmJWMguvRwbOprK+0s7a8xMzR2uXu5NrUx7/AwMXP3faCgoCHr+b1suX9k8fWw7eNwtmQq8nsiP/u7uyateSXvdDn4M9/gr+unZyln6OuuMPN1OPZwLO4ytnV07ClnKCsv9bt/omQlpufoaOmqqutrq+usASkn5qYhJV4lJKQjYyIg3xxzLipoqCln52eoKiutrfBydPLxL+yqquwtLrK33Rzb2ViYWhYp9+l2+7bzZKNkV94jKFQoIqNxoFujo2sw9jj74h2raSUlJeNkpyorLO3yL2noqm5xLy6pZeRk5yuwNbjen+Fio2PkJOWl5ianpydBHp4dnaEdXhzcm9ramdkX1edjYN+e3x5fHt9goSJj5mgo56Wlo6Ih4uRmaWxXlpKR0M4PjVqoH2tu7CpZlBGNDtFX0GMgoKjaVRzhoR4nKG2cWGMg3V0dm1xeYGFjJKdk4R8g5GblY9/dG9yeYWUprJgZWptcHFydHZ2d3d7eXqRfpx9iH6CfYZ+gn2EfgF/iH6FfYJ+nn2PfgICAICAs7SwrqqqqammpaWjop+bk4n75djBsbfBxcfL0dne6PH59/fx7u3k4+Hc0crM7ufgnMi4tKip1quak4TMwbOKmKSs1YWE/PPLsb3HuaKZoIrDjJTHlaKyub7R4tza3d3r7d/Wz9DKyc7SyqOat83lgYyTl5ueoqSmqq2wsrO0tbmApJ+bm5iZmJiXlpWSkY2JgXnezcComqClqbC1vsTGys/W1NfY2NXMy8a+trWyvZGdZm9ufX+IuKCUjHq4tZ94f4eMnFVas8Goj5OLn4qMf2/binisho2Zn6W5ysjHxL/O0L68urqxrbG0q42HpLrPdX6Dh4qNkJOVmJqdn6CkoqWAfXt4eXd4eHh1dXRxcG1qZF6snpODeH2ChYiNkpWWnKWsqqqop6Sen52Zko2MlXNgP0tLV1VXj4F7c2aennhQWFxnb0FEjJiDbmlre1dXU0OcfFyCZ212fH+NmZeXmJWgnZGPj5GKhoeMhG1pfY6gXGNmaWxvcnV2eXl7fHx/foGRfp99h36Gf4Z9BH5+fX2JfgN9fn6cfZF+AgIAgAS1s6+vhKx4qqmopaWhnJaL/ubWxrO/zdbZ3uHn6/T6gYSCgP/79PPv7unm0Ojd0dTQ2OjP17qghZfJup+3kozKn42IkpGlgPLj0dTl393YyIaQ2K+9ytHg8v6D//Pui6aH4d/g3dvc3NSro8Pc9oaQmZ6ipairrbCztrm5u72+gKSenJ2bnJybmpmXlZSQi4V7487CsZ6rt7/BxcrP09rdcXZ1dOfk3d3X1s7KsMGmnrO8sb+2xKmYeoiopZO3l4qYh3d0c2pzV8O0oqCQl6+ts3d+wp6ps7rL2uN069rafpZ2yMfGwb6+uraUjrDH3nmCiI2Qk5SYm56ho6WlqaeogH98ent6e3t6eXh3dXRwbWhhsqKXiXuDjJKUmJueoKesWV1dWrSvqqqnpqOgiZiDeIaIh5CWlIiBaXSKiICNZ2d/d2hjU0pUQJB1b29nbYJ0dVFblHmCipGdqa1YtKypZnVZmpqalpOTkIpxboaZrF9nbG9ydHZ5e35/gIKBhISFkX6PfYR+kn0BfoZ/in0Bfol9gn6IfQd+fX19fn5+jX2RfgICAIADtbOxhLB5rqysq6mopJ+YjYHr2Mm3xs7W2uDk6vH4gIKEg4KC/v379/Xw79r+gteznbnOxdKTnqeyvKuTY3+ak5WN/vP+mtyY8YyUoYSSgqX7meTI1OLtg/juztfz7ou50/Po5N7c293WqanL5YOMl6Cmqq6xtLW3ur2/v8DCw4Ckn5+goKCfnJuZmZeVk46HfnTUxbaisLjAw8rP1t3kdHV3dnZ36unm4uDX07nDNWmJjXt3ncuPipGRlZeSg6uoV3eB6q2QUXFwkFBZUE1mU5DAf8ezvsnSeOLdv83h2oSnqNfNy8XDw8G8lZS40Xd/iI+Ul5qcn6Gkpqiqqq2rrAGBhH57f359e3t6eHZzb2tkW6WZjX+JjpSYnaClqK9aXF5eXV21srGvrqiolpgiRFVQP0KNlmNyeHl+gXdXb39QdYfzfUgsTlZOIS0vLks7YXdgm4mTnaRbq6aVo7u5dYZ2o6GfmpaVlY9yco2iXGVrcXV3eXt+f4GDhIaEhoaKkn6NfYZ+iX0Bfod9AX6Gfw1+fX1+fn59fX1+fn59hn4DfX1+hX0BfoZ9A39/fox9kn4CAgCAA7Wzs4SyebGwr66sqqehmI+D7tzJu8bQ2d3l7PX8gYWFhoWFhoSDgoGB/vzf9oSG39bm5+zY8dPb1ci8zayr1qO6sqy1qpq4oZ+emJiFi4zu/5Hg0OH0gYTCrNH73fWc1c758ezm4uDh3Kqs2PSJk56mrK+ztrm6u72/wcLDxcghpKGhoqGioZ+enZyZmJWQiH911cWypbC5wcfQ1+HoeHl4hHpbeHd3dnbn48fZY2i9t7CvxcnoxMa/s6m9tqjHe6Kbn5eHfoqIfnl7e3B3dc/Rfsa7ytpzd6yWr7OK0oylmt/V0szJycfDlpnE33yEjpWZnKCipKWnqKqrra+ur4CBf4CAgIGBf359fXt5dnFsZVynnI2Ei5KZnaOorrNdX19hYGBhXl1dXFy1tqKoSkd/gHV4lYmsmZucloychH6SX4WGinZeXWNiUE1PUEpUVJSXYJmSnapZXI15hGVNpXNwYqmmpJ+cnJyYc3WYr2FocHZ6e35/gYOEhYaIh4mJi5J+jH2MfoR9gn6HfYd+gn2QfgN9fX6EfQt+fn19fX+AfX5+fox9kn4CAgCAgLKxs7S0tbW1s7Kyr6ypo5uRhPHdysTM1d3l8PWAhIeKi4yLi4yKioyKiYWB7P+bjsisz9C7tJqPq6i+xduBi5ClucLF4v+AioPlz8HK1+Pe5/6J4tnp/ISPhPeo8LG0jqajgPrx7Ofp5t2rs9+Aj5ijq7C0t7q7vr7AwsPFxsrMgKSipKOjpaSjoqCfnZqXkouCd9bEsa23v8fO2N10eHx+foB/f399fX5+fXl2091wV4OJmoJ7ent9oJinqrZub3qNp6muydtwe3vbx7u8ucTAvcN3x8TS43aCedNzoHl4eZKMcdvU0c3Ry8OWnsp1gYmSmJ+ipqiprKurrK2usrK2JYF/gYGBg4OCgoGAfXp3c21mXambjYmQl52jq6xaXWBiY2VlZGSEYldhX12nqVQ8VWR/bGRVVlZ2ZnVpe0tMVWqBgoaTn1JaWp+Rh4qKjoSOm1yYmKKwXWZgpUBGOD9SbWpWp6KfnaKhmXF5nFplbHJ4fX+Cg4SGh4iJioqMi42Sfop9kH4EfX1+foh9hXyJfYN+iX0BfoR9DH5+fn2AgoKAf35+fop9k34CAgCAgLKxtLS2tre2tbKwr66rp5+ThvHczsrW3N3j7fP+hIeIiIuLi42Ki4yLiof66OiCnYvum9DJxOXzvqOuxMzjsLOpi+DjhObtgfVzZmN02tTU+pOJ5eD1g4yRlYy1hOa40aqijYL48evs5+Cuu92BkZulrbO2ury9v7/Bw8THyc3QgKKipaSlpqalo6GfnZyZlY+EeNrHtbK/wsfO2d/qeXx9fX9+f4F/f4F/f3vdx8NWV0yrW2djX4S0lHZ+eXmSZmdrc8TFfuXjdPWRjIqNrJuvvGh1ycTceH+DiXuWULaYr5SPe3La19TV0Meap8l2g4uTm6ClqaqrrKyurq+xtba4gIB/gYKChISDgoF/fXx5dW9nXaqdkI2ZoKKor7K5YGJjZGZlZWdlZWVjZGKynpZBOSpfTGFSKztoYkVIMjVXQ0JLWZ6fWpqUVbNcUk9UdWpviFRbm5ysXWJna2RwLnZyg3JqXFepp6Wnpp11gZxcZ210en6ChYWGh4iJioyMjpCQkn6LfY5+B319fX5+fn2GfoZ9hH4GfX1+fX1+iX0Ffn59fX2GfgGAh36JfZN+AgIAgIC3sra2t7i3trSxsK+vraaek4b02szCyt/k8oGGio+Rj46PkZKSj46PjYqF8t/EvMHT6emYsLrV7qGD6/qMver92p2Aj5qQhYuRtrfC2oWAgYCH/dHU3u2Eip6lpbOii/rEqJqTif7z7ejftr/V8IiVn6ivtru/wsTDxcbGyMbN0YCloqampqempaSgoJ6em5SNg3ncx7avtsnO1G1ydXp8fICChIODgYGBf3152Mism6e3w65qgHiRu3lToaVXZmJwfoV2gYyHfHmMurfC0G5sY2dw4rq7xdN2fouLe1o/PIiejn1zbM3O0tLHn6rB2XuEjZaepKmrra+usLGxs7O2tnqBf4ODg4SEg4F/f358eXRuZl6rmoyFi5uhpVJVWFpcXmVoaWhoZmZlY2Ffq52Fdnd/goJSYkdXg08tV08mMzVDWW1maVpUTlhsf3l+iE1LRUlUrpGTmaRcYm9uVy0VHVFyZVpSTpadoqSae4aXqGBocHd8gYSGh4iIi4SMApCSkn6IfZF+iH2HfoJ9jX6EfYV+hX2FfgR/gIB/hX6JfZJ+AgIAgIC3s7i5u7m5uLSysq+tqqWbjIT43dbO3YWhvNHT09zj1ayenJybm5mYl5WQiPzy7Pba89m5wPKB7Mmt0+L99vT29/3l+aKeififhPHAqMC6pKWKiO39/ff2iJi9qrvvppzdy83Kxr2tjd+/qbHT5vWJlJ6osbi/wcLAwsPCxsfL1YCmoqioqKeopqOhop+bmZOLf3fdx8O/yXeGjJSTlp2jnZSNjouIiYiHhoeFfunMmLWUmo19jMByzaGHo6u/vbe8wcfBz4aAdduNbb6niYFjXH5oeNrm5N3cen6CSkFcREaah4eFg357cr+lkZ2+zdt4g46YoKarrK6sra2usrS4wSSBf4ODhIODg4GAgX98eXRuY12vnJWQk1ZeXV1ZXGBlaHBvcG6EbFhra2plvKJvfVNHS0Rgjleec1l2d4OBgImNkJChXVxUpGxJdF9LRSsfQEVdrre2r69gZl8jFBseIFlLTktMS09QkH1yfpiir2BncXqBhIeHiIaIiIiKjJCWkn6FfZV+in0Bfo19Bn5+fn1+fod9gn6FfQh+fn5/f4CAgIh+h32RfgICAICAuba5ubu6urq4tLOupp+TjYSEge7x3eS74/H39u/0+eS+tbm4s7KvrKyqpZ+Q7tODiK7q4eSpjpKP4dba8vvhwL7LvbGsnJzgl4XOscH6gez4jbKhqaWhl5yhv+DQ4ZKZmIWF+u7q48uh99XsiqSfk5aZnaWwub2+v8G/vcDFyNuApKOop6inp6ilo6KelpCGgnl4ddnezcWLoaOoqaWpramkoqeloJ2bmZmZl5CGxpBgZ36ko6N9bXhGa2JhbJOHkY6GcniKbpTJdEx0cXGHSKPGc6aWl5SSioyGdE9Ma0hWaFNSm5eUkYZ0xrfOeJKOg4aKjZSdpqmrrKysq66yt8eAg4GEhISDg4SEgoF9d3BoZV9fW6muoZVfY2FkZWNmaG18fYKCfn19fHx9e3Vup3NMRk1UVnpfVFwvUlVQUmpnZl9YS0tRQWKXTRogKSw1IVd9VYd4e3l1bm5vSxgaJxwmOC0tVVFQTkxLj4ukYXNzaWpsbnR9goKDhIWFhYeKjZWTfoR9ln6CfYp+j32CfoR9A359fYx+Bn+BgH9/f4Z+g32UfgICAICAuri3tLW2uLaxqKWjpKWfm5ONjvizv4fQ6/T88vH1+ubLwsHDxcjDvr+9t7Oql5/ujNCAiaCgm5jfpZ+Ypb+8+9uCme6doZj+l4HX6PX438Sn3NC5wr+5qJ2ShOi/m8uh/ZmgmZWNiYWD48LGu7zAubi8wLWrqa+vs7a2tba8w+CApqWkoqKio6Kdl5aVlpqUkYd/fuGiq2iIoqWrpaWnrKiwra+vsLCsqqurpqGbdlCcY710dYKBdH6HT0lHRUdHsatIPpywpKzqdVumv7SgoaOZwrylqamnmIuEcplxTnhsvFxfW1lVU1BQk46io6aupqeqqKGYl5ycoKSkoqOnsM2AhYSCgICAgYF+eHZ1d3h0c2tlZbOEjk5WYmNnY2NlaHKMiYyMjo+NjIyMiISAXzRqR41SVWRiW2RZRURDOCssj4soEkZkZm+sVjRudXZqamZhlJaGi4qHfHJtWWdGJDs7fTIzMC8tLCorVl93gIKLhIKFgXt2dXd4e319fn+CipiTfgR9fXx9mH4DfX59jX4EfX1+foV9gn6IfYl+Bn19f4B/foh/l34CAgCAgKKfp66utre1trO0tLKyt7uf+KvC68j64PL8/vn7/Pvq0snJysrNysjFxMLDwK2ZjZX+raG/je6OvZ+Xj5Kim5OTkaudj42Ki5Pqm+Ki8/yB9ojIxtHPzsWrlN21rZrEmdybp6WnqqijnZuVlYfi19jVzcbCvrq3tLGxs7KwsKu4gJeTmJ6coqalpaGhoaCipqmO3KCr07e+laarrqurra2ttrO2trW3tbOxsK6vr5h4aFq3RkN5fMR+oHx2dXZ1bXqBdXp+fXh6d3eXefdvlI1f4H2utLu5urOXhLhkWVp/V5taY2FhY2JfXFpbZ2m+wL67ubKvqaSioJ2eoJ+dmJaegHd1en99g4aEg4GCgoKEh4lzt4KQsIyNW2JlZmNlZmV0kY6Sk5OUlJSSkZCQj3tXST55JiJFUIZjb1teXVZPS1dbUkpRUlNVXVxrUI9AY1k4kVmKkJaWlpJ9b5c8KzROLmoxNDIyMzMyMTA0QEySm5iVk4uIhIF/fnx8fn17enl6kX4GfX18e3t8mn4GfX5+fX19kn4IfX18fX19fn2JfoV9gn6Mf5N+AgIAgIDEur6/vsfIw8DBwL6/wcjEzKnUws3c+OPw+Pr49/j269jS09TU2dvb1dHOz9HDrpSI/5OjjPW7iquI+vHf3+7tx5m5rsX2iIiej4fR+o+CgIak0N3g4+LYvo/BnJqKsanrmLOxtLKyrqSgoKGc/cTHxcTL08zEwMC9uri7wMK/yAqupqutq7S4tLCthKxys6+3m8OqsMS8maWorKqpqaiwvb3Av7/CxMS/vLi6u66agXHKZFhQd3BpZU+co627xrWRnKmiqbRgeIdXXNLTcGpxeJG1wcXIyMKog6BkWWR+db1ZZ2hpaGhkXlxfZmaxm6uqq7G2squoqammpKarrKyygIyGiYyKk5SRjo2Mi4yMkIyXhaGHkJ+NXmJkZWNjY2J4l5ebmpueoKKem5iZmY57ZlibRDcvPDdOQjFpeH2Lj4BkaHRraW88XWg+PnuETk1TWnCPm56goJuKbIFCMkddWJgyNTQ0NDU1MzM2OTpwcISGiY6Tj4iGhoWEg4SHiomOkH4CfXyEewF8mn4JfX5+fn19fn5+jH2FfoJ9jX6FfYJ+jH+TfgICAICA4M7Q0M/Qz87S0c3Pz9TY0P62tL/B0oDZ6Orw7+/29e3a1tja2tzd3dvZ2NfX0MrFv6yglI+Y7pC2uMO+tsrY893M/vDviY2HlpedkpWXpbvH3O3x8/T07tWko4b6isqc2oixr7OxsLCup5Ofo5fvsrKzvsjIx8fKycXEw8bM0M6Awba6u7q8vb2/vLq4tbO0p8SdnaSlvWGSoKCjoqKmprTBwsTDw8XIx8XDwcHBuK+rp5mMfnNzunFiTUlHPaG2oHaN6e3RTVFyg3J/fn6BjKGvwc3R0dLT1b+Rj2++aKeKu1VnZ2loZ2ZlZ15nZ2CafouWo6uusLK0tLGwsLK1urdimJOXlpaXl5ebnJmYlo+KeZeBg42LnUpbYF9gXmBjY36anJ+fn6CjpKShn5+elIyIhHpwZVhSjVlALCYnIGl8dl1RjJR5IiZVZU5ZVlxgbH6JmKKkpaeqq5t6dlaIR4JulzGFNBk1Nzo6Ojg0Vk1fcYKLiomMjY2Mi4yPkpaWkH4BfIV7AX2ffgF9hn6IfZd+BX1+fX5+jX+SfgICAICA9OHX19zd29jd4NPIysrGwf6kpKaC1K3k3uXq5+fz8u7c2dzf4OLj4+Lj49/d2dbTzMfGwbivoJeF/IKImIeCiY2RjYj79e+EmJOhrr7L0tvm8Pb3+Pr7/OCmn5Ouxpb65/qpr62usK+urY+knZ6Xgsy1w8HM0NHQzMzNzs7R1uB618fEw8TFxcLIybitoZSOhr2TlZFzuYOYmZ2gnZ2lpLbCw8fIycrLzMrLysfFwb+8sq2up6GXi4JtxGtreHhsbm10eHLXzM91hICKlqKssrvEz9TT09bb4MaJi4CcsoLRvZtiZmVnaGdqcFRpYmRhVIJ4j5ulsbi6ubmEuwLAyoCppJ+en6CgnqKilop2ZVhPiHuCg2KVXV9cXV1bXWJjgpydoqOkpaaoqKimpKKem5iQi42KhHlvZk+QTk5XV09PTUlRTJiPnlllXmdxfIaLkpqipaWlqKyznm1uY4CNZ6eQWDI0MjM1NjlAOzs2NzYvR0VZbn+Lk5STk5OVlZidqJB+AXyFewF9on4BfYp+g32YfgN9fX6Of5B+AgIAgIDFvLKyyejo4NjHiuqhxMzH8aCNjMmajs/W29zm5fH27eHf4eTo6uvr6ejn5eLg397a19XV2dbZ1L+zrqakpqelo6Ginp2eoqi1w8rP1d3j6O/2+Pn4+fTszaOhpI6F+qXKmaiup6epqqie9aCsnJiK+bTdvYygvM7R092+tbO8uYC7paWjr8XCua2cZapxhpCKwZKHeqyCbZecmpicmaOntsXHysvP0dPS0M/OysjFxcTCv7y5vby6uKacnJSQkJCNi4qKh4eIjJCdq7GztrzCxs3R09TT1dLPs42OlIR54ZGRWWFlYmNkZWZpnnBrY2FZpIPo3H+KnamvtsGpqaKoqYCajIWGjZ2Wi39vRmI+UFVUkoB1bpxsTWViXFtbW2BmhKChpaWpq6ysrKqpp6SjoaCempiWmpmak357fX13dXBtZ2dnZmhqb3B8hYqMjZOXm6GlpaWkpqamkXFzdmpfrm9gLzI0MTIzNTg/d0k7NjUxWEiFhlFfcn2DipOKhoOIhot+AX2EfgZ8e3t7enzIfgN9fn6JfwF+hX8Efn59fYx+AgIAgICTmYmLsrzU09fF38Ca1Mie1JiG8Kq8h5iipq/C2/CA8ejk5OXo6+7t7Oro5+bl5ufl5OHd39zd4d3Tz87R0crExMXEx8vIy87T3uTn6Ovx8/j9/fz59Ozgx7CpopiPiqv1oaSppaSmo6OgtuOVl5qL6OtYRElffLy2yLaH8e+A+oCMjH1/l4yUlJOMi4NdmZiBu4+B2ZKreIiOjI+Qk6RXu83MzMzQ0tTU09DPzczLy83Ny8nFxsLDx8K4tLK1ta+pqqyqrq+tr7O4wcXHx8jNz9PX19bSz8rBrJuVkYV8eZapW19hYGFiYWJlgJ9eX2FWl92dmKauuceFj4Jz29d254B9fW5xflxaWFdXVj81YGJinnhvxIybZ3J1cG9iWGA0iqalpqWpq66vrqyrqqinp6impKKgoZ+goJuWkpKTkoyGhYiIiouIjI6SmJqampufoqWoqKilpKKdjH15dWtjX3VwMDEyMDEyMjU5TmAzNDYxV4ppaHF4f39PU1dfwr5juIV9hX6CfYR+Bnx7e3p6fIh+AX/Cfol/gn6EfwF+h30Ifn5+fXx8fXwCAgCAgOjH0dCZ7M/X3+SmyZKWkf+5tPqK3dyCio2Mj5jX7fvw6ePi5Ofp6+zs7ezr6ujq6err6efm4+Tk5eTh3drb3d7d3uPm6Ojn6O3x9ff7/YCAgP/8+vXw6NzGta6nqJ+btIqgnqOioKCen5fI7YWKjI2L/nVwWkhOh9jIuunQz8jALta9v8eHq4+Tmp5ym3OBgOyxr++Dy9Z7goSGhneRo6u90M3Ly9DR09TU1NHR0M6EzzHOy8rIysvMysbCv77BwL/AxcjJysnLztLT09XWbG1s2dfV0c/Jwa6gmZSRh4SeXVtchF8ZXmBfhZhRV1lbWb2JlpKSjXaUhn/Pv7rCujXEoqywd3hVWF1fQ2FYaWzNmZDeebi9a3N0dndaV19mjKqmpqWoqayur6+trKupqqqpqqmopoSlR6SgnZuampmYmZ2enZ+foKOlpaWmplRVVKmoqKamo52OgXx4dm9uezsvLzAvLzAxNDRPWi0xMjI0fWp3Z2JjSFRNWL2wqamhhHsCfH2Ffgt9fn5+fXx7e3x6fLh+g3+Pfop/gn6Ff4J+hH0Efn5+fYV7AgIAgC/O0+HtheCv2dvr3dGFiIaBjIetvInCgYCDh/SJ6vX39O3k4uTn6Ort7/Dv7u7s7YbuS+np6ejq6enp6Onp6uzv8/b29/v/gICBgoKBgP769vPv7ejYxbOvr7CpprqHnZqbnp2YmZealJiRh4f8jEotUtnTgNXZk5rv9/Pu2TC/zNjjfMN7lpiilaN5f397iIartofAfXp9hOBjnKeow9bOzMzP0NLV19fU1NTT09OE0kzRzs/Pz9DOzMvKzcvKzdDU19fX2tttbW1ubm5t2dfT0c/Oy7+uoJ2dn5iUpmBcWltdXltcXGBdXVhSVKdxd2R2xKFlkpJlht/m3tvDMLO8ydZylk1bXGJdgGlvb2x2eJyoeq1vb3B2xUhcYmSRrqmmpqiprLCysrCvrqysrYSsL6upqamoqaimpqOjoqKjpKepqaqsrVZVVVZWVlWpp6Slpaamno+CgH+AfX2GQDAthC4ZLzEzMjMwLS5maaGYmKRmP1ZTPnPW1tLMtYR7gnyFfgF9hH6GfYR+AX2ufod/kH6Pfwd+f4CAfnx9hH4BfIV7AgIAgDHb2uDu/JHIxdnj5tee4f6E/vT1gPv+gfmC/86f8fjv+PHo5OTn6ezx9PPy7+/u7/DxhPBL7+/t7PDw8vPx8/P09fX7/P2ChIWFhIWEg4KA/Pj29PT28+HHtrGxsaywwYCgmJmem5WWk5GXlY+H5vd0Pjew/MXQ1LWFh4SC/+jlPs/Q1uLqgJSLk5ucpo7V8n/y6+588vZ+8H33sG2iqaHJ2tLOzdDS1trc2tfW1dbX1tXU1NTV09PS0dPV1dXThNU+19vd3nFyc3JxcnFxb27Z1tPT1tjVybCinp+fmZiqXV9aWl1cWltZW15dWFKOtpN3dtu6gYuReWZ+e3bo2cwvvbrC0NxzblRYXmCBebrcdNnV2HDh5XTcc+STRV9jYJe1rKinqKqus7a1s7Kvr6+GrhWtrKuqq6ysrKurq6qqqq2ur1laWVmEWDJXVqqnpaaqr7GpkoSCgYF+gItAMS0uLy8tLy8vNDIvLE9/sau4+H1KUlRKT3Nva9nMuYV7Anx9hH6EfQx+fX19fn19fn1+fX2rfop/kH6Ofwd+fX6AgH19hH4HfXx8fHt7ewICAIAvxNXj7f+ErofW1dCPno2u64GHiImIhoKBhdvhy/T86/P27uno6Orv8/X29O/u7/KE803y8/X08/L19vb5+Pn7/f35+vyAg4WHh4aGhYSBgPv49PX/hoHqwrOysK+ts83roJiVm5qTkJGPjpaUiOCDh4yvh9Dc4NX4pZeOh4P/goDJzNfh8X2aY4+Tj2eBg6fheH+CgoGBgH6AzK6Gpaqeyd/X0c7Q0tjb3d7a19bX2NfX1tfX2drY19fZ2dnb2tvc3t7b291wcnN0dHNzcnFwbtrX1NbheHXXq6CfnZyboLm3YltZXV1aWVpaWl1bVItXbpKkYYiSlo+umI6EfHnvbi62u8bR33SFQVdYVkNmbo/Mb3Z4eXd3dHR4toNOYGVfmrqxq6mpqrC0t7i1sq+vhLAXr7CxsbCvra+vsLGwsLGzsq6ur1lbW1uEWjNZWVesqairtmJitI6Cg4GBgYaaizUuLi8wLi4vLy8yMS1NNlOEhUFQVllTdoiAdnFu02OFe4J8hX6EfYl+gn2qfot/hX6Cf4p+jX8Ffn59fX2FfgF9hXwCe3wCAgCAgNDN3uvw6evlqcW1n/elgY2r2v2GhoiJhufHluDy++j0/Pfu6efo7fH19vbx8fL09ff39/b3+Pn49vn6+vz9/oCAgPn5/YOHiYmIh4eFhIKA/Pn3+IiN8827tLWxr7C91OCemZKVmpSOjI2Ki4+LgerJos3j2Nndq7qKjIqB++TZgMjC1dvg1tq9c4R4ZqqDcoGdzPCAgYOFgNqsapekqp7N497Vz83P1Nne3t3Y19ja2drb29rd3d7b2tzd3d/g4HFxcNva3nJ1dnZ1dHVzc3Fw3djW2HeB3bmmoaGenJ6pv7RlXlpbXlxYV1lXV1lXUpiFbYePi42RcqOAhIF46NnGMLu3xMrNxsSPR1FJPWVgXW6Itt55eXt8ecmHQldhZF+fv7auqaiprrK3t7azsLCxsYSzTLS0tLKwsbKys7S1Wltar6+xWl1dXFxbXFtbWlmwrKuuYWm4mYeDg4GBg46iizgxMDAyMC4uLy4uMC8sUUk/TFJTVlVFgXV5dm7Rw7eHewF8hH6HfYV+gn2lfgZ/f39+fn6Lf4R+gn+Lfo5/iX6FfIN7AgIAgEfJwMnMzs/hn4uzsaWV/7yQ6+WOwfL/g/G59s7j7fbn6YH68evo6ezx9fb28/Pz9vv7+vr3+Pr6+vn6+vr9/f+AgP/5+f2BhYSHNYaDgoD++/j39vvtzb+7t7azsrW9ytmVmpSSlZWOjoyLiYiGhIL69OjZ0NTUlPzP4OPa1L/agLWstLO1tLqFX3l2bGGkgG/Eyn2s3+994aW5iJifpp/FdOPZ0s/Q1Nnc3d3a2Nnb397e3tze4N/e3N3c3eDg4nFy4tva3nFzdXR1dXRzc3Li39rY19zTuKmmo6Kfn6GqtrdiX15bXl1aWVhXVlRVVFKfmJSMhoqMYtm6x8m7sajAOKObnZuXlJlnO0hHQDlfT0+bqGyZxd52zoyBTllfY2KbYbqwqqqqrbG1tra0sbGytbW1trW2t7a0hLIwtLW2W1u1sK+yWlxdXFxcXVxcW7WzsK+us6+WiYeFhIKChY2bjjg0NDIzMjAvLy8uhC0QVFFRUU9RUTylnq2roJuUrod7AXyFfgV9fX18fIR9BH59fX2GfgF/nn6Cf4R+in+Sfo9/iH6IewICAICAt7vAxc/g86eGqqqmnJKK36+TgYGMnbHAzbrm4PP27eSD+vHs6enr7/L08/Ly8/b5/f39+/r6/fz8/v38/v6AgID++Pj+gYOFhoeHh4aFgoD++vfu4dDFwLy7uba3uLvB04uZlJORlpOOkIqHhYSA+/j16eHYz8iO57fJzc7Et7ozpqeorLG8x4xdcnNvaGFakHZsYWFxhqKoo3qWlqKmp8N35NnU0NDU19nb2djX2dzf4eHih+BG397g4HBwceDb2t5wcnN0dXV2dnV0c+Pe29TIubCrqKWjo6OkqK+0XmBeXVxfXVpbV1VTU1CdnZ2XkYyJhl7Anq2tqp+ZoICKiIeMjJaeajtFREE8NjFORkxHSVZvh4VzRlZYYWNqmmK6sKuqqqyvsrOzsrGxs7W3uLm4uLe3trW0s7O1tVtbW7Svr7JaW1xcXV1eX19eXbizsKuilo6LiIaGhIWGipOMNzY2NDM0MjAxLy4tLCtVVldVU1FQTDiPgIyJhX+Bi4d7AXyHfop9h34Bf51+g3+Efot/kX6Of4l+iHsCAgCAgMO6wr+51oCt4aGssKuelI2Mi/rVqZOp/6nf5Oj28+nihPvw7Orp6+7y9PLy8vP2+f6AgP/9/YD//4CA/f6AgYCB/vj4/YCChYaHiYmJiIaFgvrz5dfLx8K/vby7vbu+wM6El46RjY6UkY6MiIaEgPz89evl4dC00om+x7+4t7/OPaWkqqaes2qOpGxydXBnYFpYVp+Pe2+Mx3SSlZqmpajFd+LY09HQ09bZ29jX19nc3+Nyc+Xj43Hj43Bw4OGEcT/g2tncb3F0dXZ4ent5eHdz39nNwLezrqqopqaoqKutslthXV1aW15cWllWVFNQn5+blpOTi3qcc5qjmZKTnamAf4ONi4KTVnBzQ0NDQDo0MC8uWVZXVGiHQ1RXXGNjbZ1jua+rqqqrrrCwr7CwsbO2ul1eu7q6Xbi2WlqztVtcW1u0r6+yWVtcXV5hY2RjYmFetbCmm5OQjYqIh4aHiIqPizc4NTUzMzQyMTEvLi0rVlZUU1NTT0dsXH6Gf3h2eoiGewN8fH2JfoZ9iH4Bf5B+DH9/fn5+f35+f39+foR/hH6Mf5B+jn+IfgJ9fId7AgIAgDe+tLC3xuWDjbSXtrWztLe0raOfnZeJmszb5OTw/Pjd6IL99O/s6uvt7/Hx8fDw9PuAgYKAgIGBhIBF/v/+//79+/b3+/6GjpKZmpeTjoqGgfTq3tPNysPAwcLBwcHFydP7k4yRjYyQkI+LiYeDgfz28url4NWm2Lynku3cwayegJubl5+swGx1k2t3dnJ0eHZwamhoZFtpiZSWlqGrp6TLdOPb1dLQ0tXW19jX1tfb4nNzdHNzc3JycXFw4OLh4uHg3djZ3eB2fYGIiYeEgH15c9nRxr24tK+rqqurrK6wtLWyYV1eW1lcW1pYV1RTUaCdm5iVkot2waiRe8i+qJiHKHh+hIePn1pedEdFREJBQkE+Ozo6NzM9TlNXWGFmZW2jYrqyraurrK2FrlOws7heXl9fX2BeXlxbWrS1tbe2tLKur7K1X2VpcHNxbmlmYl2wqaCYk5CNi4uLioqLjZOPcTk2NzQyMzMyMDAuLSxXVVRTU1JOTp6Of2uupZSCeIZ8g32XfgF/j36Lf4t+i3+Rfo1/iH6EfYV8AgIAgDfKvbW5ubnAwMqd0dXZ19DGvLrBys3K0+Xj5e/7/f3T8oH+9O3r6uzs7e7u7+3v8vf9/YCBgoGBhIBF/oD9/P36+PX4+4GMnrS+t6aXj4iA9eri29POycXFx8jGxcbGztfpjY+MjoqLkI2LiIaFgf348+rn5N+S0OTx7d3RwbOsgLWjm5+dm6Cfp3OMjYyLiYN9fYKJi4eMmJiWnqmtq6HXdOTZ09LR09TU1NXW09TY3ePjc3R0c3NycXFw4HHg4ODe2tja3nJ8jKGrpZeIgXxz29DJw724s7Cvr6+wr7KzuLitYF9bXFhZW1lXVlVUUaKgnpmWlJBptb/Kx765rqWbJomDgoJ+e4B9g09RUVFOTElFRUlNTUtOVldYXmZoaHCtYLqxq6urhKwtq6ytrrC1urpeX2BgX15dXFu1W7W2tbKwrrC0XWV0h5GMgHNrZV2vp6Gcl5OQhI8ljIuNjpORcjg4NTUyMjMyMC8uLixYV1ZUUlRPRZGdqaafnJWMgIl9l34Bf5F+iX8Cfn+Ifot/kn6Nf4h+iX0CAgCAJb+/wcXJyc3W3aPd3djT0NXa4OPh4uDl6OXq+YH9gtD6goDy7OuH7FTr7e7x8/X3+/39gICA/fz8/fv6+vj39Pb6go2gtbellIqD+vLp4d3W0s3Kx8vNzc3Jx8nEtb2Ak46Oi4eMkIuKiYWB+/Xu6Onn24mrr7e4tKunqrOAq6aop6inrLO3eJWUjoqIjZGWmJeXlZaZl5mlVqlYpOB1c9jT09LT0tPS0tLR09TX2tze4ePjc3Nx397e397d3dvZ2NrddH6OoaKThn124NnQycS/u7a0srW2tbOwr7Otn5VXYl1dWVZZW1hXV1VSoZ6al5eWj2KSkJaZmJORmpwjf4CFhYWEhoqNUFNSUExMT1JUVVRVVFZYV1pjNWk2d7ZfXrGFqxKqqamqqqytr7Kztbi7u19eXLWFs0Gyr66tr7NeaHaFh3xxZ2C1raWgnZmWk5GQk5SRjYqJjIp9ZzM5NzUzMTIzMTAvLi1YVlRSUlNOQHBrcHV2dHV9f4l9kn4Hf35/fn5/f5R+g3+Mfol/lH6Nf4h+iX0CAgCAgNbR0dfb3+b2h7jX2d3m7O3r6Ofo6ejl5ej5goOCg839h4X26+zs6+zs6+vq6err7e/w8fP19vn5+/r7+/r49vf19PLy9fiAh46Lgv318u3o497a1dDNysjLzc/R0/me+LKh4I2TjI+LhIeOjYeEgf759O3o5N7DnpOLgfHm07q1I66uqqqpqrG4YXqKjY+Xm5ybmpianJqXlpikVldYW6njfHjchdIY0dDQz8/Q0dPV19fa3Nzf3t3c3N3d29rZhNc8295zeX58dOTc2dTOy8XBvLi1srG1tra3ttOE0ZmDll5gW1xZU1ZaWVZVU6Ohn5uXk5KFc2pkX7WtoZyXgHx8gIJ/foKEQUdKTVBUV1hYV1dXWVdXVldhNDU2N366ZGO0qqusq6uqqaioqKmpqqytr7GztLe1tLOxsrGwsLCuraysr7NdYmdmX7iwrKijoJ2al5SRj46QkZCPjJ9joHheVzg6NTUyLjAyMjAvLlpYV1RSUU9PTUhHRoOAenVwiH2SfoR/BH5+f3+kfoV/k34Bf4R+jH+MfoV9AgIAgIC3r6u0uLnByNDi7/Hz8fLu7+/v6+Xg4ej5goSEjujKh5KQgu3r7Ovq6unp6Ofo6Onq6+vu7/Hy8vP29ff18vL08vDv8O7t7e/v8Pb07+3p4t7b2NPQzMjIy87U2OyiuYDOoMODkZGJjI2C/4WIhoH79/X18/Hx7ujn6N/d2cuynjV3cnB2d3d5fYGPmpydnZ+dnJ2dmpaUlJmmV1hYX6GqeYaCddTS09HPzs7NzczOztDR0dLU1YTXR9nZ2tjX19jW09TV1dPU1dbX29nW08/JxsPAu7i0sLCytbm7yIeaa7aJhldfXllZWlKhVFZVUqCfnp+dnJ6bmJeYkY2JfXBnPEQ9QENBQUJERU1TV1hZWllZWVhXVVRVWWEzNTY6aIJkbWxhrqusq6mop6alpKamp6mqq6ytrq+vrrCur4SuAayHqyisra+uqqiloJ2amZaTj42Mjo+QkZlkcFGPZ1MzOTYyMzItWC4vLy1ZhFcMVlVUUlBSTkxLRTo8mX6Ef4J+hH+6fgZ/f39+fn6HfwF+hH+RfgICAIAr59nU2tfa4ebo7fL19PHx7e3m4N/g6PD4gIKEi4LE2ImZmY748O3t6ujo6ITnUejo6ejr7Ozt7vDw8fDv7e7v7uzr6+no6urr7vHw7erm4NzY1dHNysrJy9Dd5oGilY2F25zgho6KhoiLhvvy8/P59/Pw6+rs7vDy7urr5dvTx4COiIaLjI6Sk5SYm56fnp+cmpaSkpOZn6ZWWFlcVpW7e4yLguHX09HOzMzMy8vNzc3Ozs7Q0dLS09PU1dTT0tPT0dDQ0dDQ0dHT1dfW0s7KxcO/vbq1srGwsrbAyHGNf354w3iSWV1aVldYVZ2XmJqenp2bmJiam5ydnZiWkYuGfgtOSUpNTE5QUFFVV4RZKVdWVFFSU1dcYjM0NDc0aZhmdXRrt6+sq6impaSko6Skpaamp6ipqaqqhatDqqqrqaioqaenqKipqqurp6ShnZuYlpSQjoyMjY+WnVhtZmhjnVJUNDUzMDAxL1dTU1RXV1ZVVFRVVlZYV1RRTUpER5h+hX+CfoR/uX6Ff4N+h3+VfgICAICA7ODi4tvc3d/h5OXl4tzZ1dfc4Ovw9fj7+v2Egs/D542alor38e7u6+no5+fn5ubm5+bm5+no6enr7Ozs6unq7Ovp6Ojn5ufm6Ovs7evn5ODc2NTRzczMzdHY5/qSyNXQrYzfoueHhoOCgYKFgvjo5OHg4eLj5uXk5eXh4uDc4tk4ko2Rj4yMjo+Qk5SVk46MiYuPk5ugo6apqqtYV5KmzICNiX/h2dbU0M3NzMvMzMzLzcvLzc7Oz8+F0AbPz9DOzs6EzznO0NLS1NDLyMXDv7y4s7Kys7e+y+KGt8K8mXq1bZZWV1VUU1RVU56Tj46PkJGSlJOTk5KPjoyKjYdnT01OTkxNTk5PUFFSUU9PTU5QUldbXmBiYmM0M16Bpmh1cWi1r62rqKalpKSjpKSjpKOkpaalpaanqKipqKioqaimpqalpKWkpaemqKWioJyal5WSkI6NjZCWobVslqGgg2WKQ1UxMYQvBDAuV1GETwJQUYRSB1FPTktLS0qafgV/f35+foR/uX6Gf4N+iH+TfgICAIAsy8jLysbFx8rN0dXX2t7h5uvt8PP08/Pz8uzbw7vF24WNiYDy7+/s6uno5uaG5U7k5ebl5ubm5+jm5eXl5uXl5eTl5ebl5ebo6Ofj4N3a19TRzs3P0dff7oux2NvYvZaL2aTW9oKAgYD7+Pf08+3m4NvY1s7OzsvKysnExsAUf36Af319foCDhomKjZCTl5udn6KEpCuinJKJma3DeYB9dNnX1tPQzs3KysrJysnKysrLzMzNzczNzMvKysnKycnKhc04zM3OzsvHxMG/vbq4tLOztrzD036jx8XApoV1q22EmVFSU1KioJ+cm5iVkY2LiYSEhIOCgYB9gnwuRUVGRkRFRUZISkxOT1FTVFdYWVtcXV5fX11XV3OKnGJraF+wrayqqKalo6KioYaiFKOio6SkpaSko6OjpKOjo6Sko6OihKM0oJ6cmZeWk5KQj4+QlZupZoerqKOIbFt9Q0pVLS4uLVlXV1ZWVVJRT01MSUlJR0ZGRENEQ59+hH+4foh/hH6Ef5V+AgIAgIDHwczW1tfd4uTm6ebm5uPg4d/i4ODg4dnLvbe0trnD4PDw8Ono6urn5ufm4+Pi4+Xl5eTk5uTk5ebl5ebj4eLi4N7f4+Lg4+Pj5OTl5ubj3dfW0s/Nz9HT197pg5ustqyM5NC4nZm509vj7fHw6ubh39zh4uHg29fU1NDR0srTyICDgIGIiYmOkpSXmZeXl5WUlZSVk5KRko6Iho2YnKKuyNrZ2NHQ0dHQzs3LysrKyMjIycrLzMrLzczKysnIx8fIxcXGysrJy8rKy8rIycjFv7q7t7a1tLW4vcXSdoyapZyAzragg3N9h4uSmJqYlpOQkI+Sk5ORjo6MjYmJioaKgRFIREdJSkpMT1BRUlJTU1NSU4VSFVNSUldnd32BjKO0tbKtqqqqqKWko4WiNaOjpKSko6SlpKSko6KhoqOhoKGkpKGio6OioaCfnpyYlZaTkZCQkZOXnKphdISLg2mokX5ihE4KUVRVU1JQT09PUIVPCE1MSklIR0hF236Gf59+AgIAgD6ttMHJy8fQ0MzQ09PX1tLS083U0dDOycG0tra6ubq+y9ne5eTl5+jp5+bm5eHj4+Xl5uTk5uXk4ubk5ePi4oXfPeDi3+Dj4+Ti4+bl4d7Z29vZ1tXV19jb4Obw7+/hx721p6KVmLrb5fH18+ve2NPQ0M3Nz9DPx8XDwMPFysOAfHp7gIB/f4SEiYqLi42MjY6NkpWYmpqalZmcoKCiq7bBx8rNzM/S09DNy8jHyMbHycvMzc7Ozc3Ky8nHx8XBw8TDxMXIycjLzcvKycfFwb27ur2/vLu7vcDFzNDX19XGsqelmJOGhZirrrSzqqGTjImIiYeFhIGFgH9+foCBhHqART9ER0dKR0pKTU9QUFFSU1NVWV1jZmhtbXR9f39/hoyXoaKlo6WnpqOhnp2dn52doKGhoaOjpKSioqCenJucnZybnZ6gn56hpKKfnZqYl5OQj5SWlJSTlZibpKmvra6klIuIe3VnZG92dXVxaGFWUk9OUE1MTEhKR0VERERFPkP/fgF+AgIAgICgstvg49fh1tbT0MrM0NLV0dbe3uLg39HBvcG7t7m9w9DX4N/l6Obl3uHk4tvd4OPj5uTk4uTg4+Tj5uXf39vZ2Nre4ODe3uLh4d7c3+Db19bd29zb3dfX197i3tjRxrykvcS/r6mu1+70gYaGhOjb4Ozl18vDwLq7wM/V1tPProCMlqGorKShoqmpp6Gip6mqrq60ucC/vLClpKKjoaSqr7i8wcXMzdDPy8XEwb3DwcbJzM7Nzc7NycfKysfDwbu7vb7FwsPGx8vLxsXFwL64tbe3usS/wr++vsrMx8O7sKWVo66qnZSYssbMbHNxa7qurrSzqZuSi4qLk5+joqWil4BxZ292c29kbXd6eHR0d3h5enx9h42NiouGf4SJhICIio6YmZ+goqeoo6CcmJugm5ygpKSjo6SkpaOkoZ+bmJibmpiam5+hnqCjoaGblpWTjo6Nk5iXm5mbnJ2opaOYko57go2KfXNzjJuVTFJRS4J4cneAem9hWFhaXWVrbGNia+p+hH+Sfg==");var ea=(i,e=0,t=1)=>i<e?e:i>t?t:i,yi=(i,e,t)=>i+(e-i)*t;var ei=new D(1,0,0),Qh=new D(0,1,0),ti=new D,ni=new D,Mi=new D,zc=new D,Dt=new Lt,cn=new Lt,ln=new Lt,Vc=new Be,Hc=new Be,z9="m_walk_neutral_01",$h="m_idle_neutral_01",ta=.125,mn=10,na=440,ia=352,Gc=64,V9=11,cs=[0,1.243,-.645],Wc=[0,1.1,.05],H9=[[-.43,-1.78,.24],[.44,-1.85,-.24],[-.23,-2.3,.1],[.27,-2.35,-.12],[-.72,-2.45,.3]];function G9(i){let e=new Pr({canvas:i,antialias:!0});e.outputColorSpace=lt,e.toneMapping=Jo,e.toneMappingExposure=1.5,e.shadowMap.enabled=!0,e.shadowMap.type=Ko;let t=new Ir,n=new mt(Gc,.5,.05,60);n.position.set(0,1.56,.4),t.background=new Ie("#20231f");{let S=new $r().parse(Jh.buffer),Q=new ns(e);t.environment=Q.fromEquirectangular(W9(S)).texture,t.environmentIntensity=1.1}let s=new rs("#fff6e8",2.2);s.position.set(-.5,3.2,.5),s.target.position.set(0,1,-1),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-1.2,right:1.2,top:1.6,bottom:-1.4,near:.5,far:6}),s.shadow.bias=-6e-4,s.shadow.normalBias=.01,s.shadow.radius=6,t.add(s,s.target);let r=Math.PI,a=V9*r/180,o={cast:{},bg:0};{let S=new xi().load("a/bg.webp",()=>{o.bg=1});S.colorSpace=lt;let Q=2*Math.tan(34*r/180)*40,z=new ot(new gi(Q*.72,Q),new Ot({map:S,toneMapped:!1,depthWrite:!1}));z.rotation.x=-a,z.position.set(0,1.56-Math.sin(a)*40,.4-Math.cos(a)*40),z.renderOrder=-9,t.add(z)}{let S=new Ot({colorWrite:!1}),Q=(z,te,ne,$,ie,A)=>{let g=new ot(new mi(te-z,$-ne,A-ie),S);g.position.set((z+te)/2,(ne+$)/2,(ie+A)/2),g.renderOrder=-5,t.add(g)};Q(-3,3,0,.919,-.98,-.16),Q(-.105,.105,.9,1.105,-.8,-.6),Q(-.095,.095,1.1,1.235,-.79,-.59),Q(-.66,-.3,.9,1.03,-.86,-.5),Q(-.63,-.33,1.1,1.3,-.7,-.675),Q(-.5,-.46,1,1.2,-.72,-.68)}{let S=new ot(new gi(3,.84),new zr({opacity:.38}));S.rotation.x=-r/2,S.position.set(0,.9215,-.57),S.receiveShadow=!0,t.add(S)}let c=10,l=4,h=[],u=new Map,d=()=>{},p=new on({color:"#dcdad2",roughness:.75,side:Et,envMapIntensity:.8});function _(){let S=document.createElement("canvas");S.width=na,S.height=ia;let Q=new Ns(S);Q.colorSpace=lt,Q.anisotropy=8;let z=new Mt,te=(c+1)*(l+1),ne=[];z.setAttribute("position",new ft(new Float32Array(te*3),3)),z.setAttribute("normal",new ft(new Float32Array(te*3),3)),z.setAttribute("uv",new ft(new Float32Array(te*2),2));for(let ie=0;ie<c;ie++)for(let A=0;A<l;A++){let g=ie*(l+1)+A,I=g+l+1;ne.push(g,g+1,I,I,g+1,I+1)}z.setIndex(ne);let $=new ot(z,new on({map:Q,roughness:.5,side:qt,alphaTest:.5,envMapIntensity:.8}));return $.add(new ot(z,p)),$.children[0].frustumCulled=$.frustumCulled=!1,$.castShadow=$.receiveShadow=!0,$.children[0].castShadow=!0,t.add($),{c:S,t:Q,m:$,g:z}}let b=[0,1,2,3].map(()=>new D),m=Array.from({length:61},()=>new D),f=new Float32Array(61),T=(S,Q)=>{let z=1-S,te=z*z*z,ne=3*z*z*S,$=3*z*S*S,ie=S*S*S;return Q.set(0,0,0).addScaledVector(b[0],te).addScaledVector(b[1],ne).addScaledVector(b[2],$).addScaledVector(b[3],ie)},w=S=>{R(S);let Q=0;for(let z=0;z<=60;z++)T(z/60,m[z]),z&&(Q+=m[z].distanceTo(m[z-1])),f[z]=Q;return Q},x=new D(...cs),U=0,E=0;function R(S){b[0].copy(x),b[3].set(...Wc),b[1].set(x.x+U*.3,x.y+S*(1-E)+.01,x.z+.16-Math.min(.12,S*.2)),b[2].set(U,Wc[1]+.03+S*.75,Wc[2]-.2-S*.12)}let P=(R(0),w(0));o.L0=P*100;function M(S){let Q=0,z=2;for(let te=0;te<18;te++){let ne=(Q+z)/2;w(ne)<S?Q=ne:z=ne}return w(z)}let v=(S,Q,z)=>{let te=1;for(;te<60&&f[te]<S;)te++;let ne=ea((S-f[te-1])/(f[te]-f[te-1]||1),0,1.5);return Q.copy(m[te-1]).lerp(m[te],ne),z.copy(m[te]).sub(m[te-1]).normalize(),Q};function C(S,Q){let z=Q.ten>.3?(Q.ten-.3)*.006:0;U=Math.sin(S*1.9)*.006*(1+Q.slack/12)+Math.sin(S*70)*z,E=Q.fall||0,x.set(cs[0]+E*.05,yi(cs[1],.945,E*E),yi(cs[2],-.42,Math.sqrt(E)));let te=M(P+Q.slack/100+5e-4),ne=Q.out,$=ne-te*100,ie=Math.floor($/mn),A=Math.floor((ne-.001)/mn);for(let[g,I]of u)(g<ie||g>A)&&(u.delete(g),I.m.visible=!1,h.push(I));for(let g=ie;g<=A;g++){let I=u.get(g);I||(I=h.pop()||_(),I.m.visible=!0,u.set(g,I),d(I.c.getContext("2d"),g),I.t.needsUpdate=!0);let Z=I.g.attributes.position.array,Y=I.g.attributes.normal.array,G=I.g.attributes.uv.array;for(let ue=0;ue<=c;ue++){let ae=Math.min(ne,g*mn+ue*mn/c),pe=(ne-ae)/100;v(pe,ti,ni),Mi.set(0,-ni.z,ni.y),Mi.y<0;let Ce=Math.min(1,pe/.05);for(let K=0;K<=l;K++){let re=ue*(l+1)+K,fe=K/l-.5,ye=(fe*fe*4-.35)*.0055*Ce;Z[re*3]=ti.x+fe*ta,Z[re*3+1]=ti.y-Mi.y*ye*-1,Z[re*3+2]=ti.z+Mi.z*ye;let de=-fe*.5*Ce;zc.set(de,-Mi.y*-1,-Mi.z*-1),Y[re*3]=zc.x,Y[re*3+1]=ni.z,Y[re*3+2]=-ni.y,G[re*2]=K/l,G[re*2+1]=(ae-g*mn)/mn}}for(let ue of["position","normal","uv"])I.g.attributes[ue].needsUpdate=!0}}o.rip=S=>{let Q=Math.floor((S-.001)/mn),z=u.get(Q);if(!z)return;let te=z.c.getContext("2d"),ne=ia-(S-Q*mn)/mn*ia;te.save(),te.globalCompositeOperation="destination-out",te.beginPath(),te.moveTo(0,-9);let $=18;for(let ie=0;ie<=na;ie+=13)$=ea($+(Math.random()-.5)*26,4,46),te.lineTo(ie,ne+$);te.lineTo(na,-9),te.fill(),te.restore(),z.t.needsUpdate=!0},o.repaint=()=>{for(let[S,Q]of u)Q.m.visible=!1,h.push(Q);u.clear()};let W=[-1,1].map(S=>{let Q=new Mt;Q.setAttribute("position",new ft([0,-.004,0,-S*1,.002,0,0,.008,0],3));let z=new ot(Q,new Ot({color:"#16171a",side:Tt}));return z.position.set(S*(ta/2+.001),cs[1]+.006,cs[2]+.014),z.renderOrder=3,t.add(z),z}),O=new Vt;t.add(O);let B=null,J=1,k=()=>(J=J*16807%2147483647)/2147483647;o.heapTex=S=>{B=new Ns(S),B.colorSpace=lt,B.wrapT=Cn,B.anisotropy=4};function se(S){J=S*7919+13;let Q=S%2?1:-1,z=Math.floor(S/2),te=Q*(.155+.1*k()+.02*Math.min(z,5)),ne=-.34+.16*(k()-.5)-.01*z,$=.924+Math.min(.16,z*.016),ie=(k()-.5)*2.4,A=new Mt,g=[],I=[],Z=[],Y=90,G=0,ue=.004,ae=0,pe=0,Ce=5+k()*3,K=.13+k()*.07;for(let fe=0;fe<=Y;fe++){let ye=fe/Y,de=ye*Ce,Ue=Math.floor(de),Ne=de-Ue,Ge=Ue%2?1:-1,L=Ge*(K/2-K*(.5-.5*Math.cos(Ne*r))),he=.004+de*.006+Math.sin(Ne*r)*(.012+.02*(Ue*37%10/10))*(1-.3*ye)+ye*.012,q=L-G,ee=he-ue;fe&&(pe+=Math.hypot(q,ee)),G=L,ue=he;let be=Math.cos(ie+ye*.5),xe=Math.sin(ie+ye*.5);for(let Fe of[-.5,.5]){let st=Fe*ta;g.push(te+L*be-st*xe,$+he,ne+L*xe+st*be),I.push(Fe+.5,pe/.4)}fe<Y&&Z.push(fe*2,fe*2+1,fe*2+2,fe*2+2,fe*2+1,fe*2+3)}A.setAttribute("position",new ft(g,3)),A.setAttribute("uv",new ft(I,2)),A.setIndex(Z),A.computeVertexNormals();let re=new ot(A,new on({map:B,color:"#f4f2ec",roughness:.6,side:Tt,envMapIntensity:.7}));re.castShadow=re.receiveShadow=!0,O.add(re)}o.pile=S=>{let Q=Math.min(26,Math.floor(S/.8));for(;O.children.length>Q;){let z=O.children.pop();z.geometry.dispose(),z.material.dispose()}for(;O.children.length<Q;)se(O.children.length)};let X=new Jr;X.setMeshoptDecoder(jh),X.register(S=>(S.textureLoader=new xi(S.options.manager),{name:"img"}));let oe=o.cast;o.load=(S,Q={})=>{if(oe[S])return oe[S].p;let z=oe[S]={id:S,ok:!1};return z.p=fetch("a/"+S+".glb").then(te=>{if(!te.ok)throw 0;return te.arrayBuffer()}).then(te=>X.parseAsync(te,"")).then(te=>{let ne=new Vt;ne.add(te.scene),t.add(ne),ne.visible=!1;let $={},ie=[];te.scene.traverse(g=>{if($[g.name]||($[g.name]=g),g.isMesh){g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1;let I=g.material,Z=I.name;I.metalness=0,Z==="head"?(I.roughness=.52,I.normalScale.set(.8,.8),Te(I)):Z==="opacity"?(I.transparent=!0,I.depthWrite=!1,I.side=Tt,I.alphaTest=.02,I.roughness=.55,g.renderOrder=1,g.castShadow=!1):(I.roughness=.82,Q.apron&&ie.push(g))}}),ne.updateMatrixWorld(!0);for(let g of ie)g.skeleton.update(),me(g,$);Object.assign(z,{root:ne,B:$,ph:Math.random(),t:Math.random()*9,rest:{},x:null,in:0,nodT:9});for(let g in $)$[g].isBone&&(z.rest[g]={q:$[g].quaternion.clone(),p:$[g].position.clone()});let A=$.Bip01;return z.base={q:A.quaternion.clone(),p:A.position.clone()},z.ok=!0,z}),z.p};function me(S,Q){let z=new D,te=S.geometry.attributes.position,ne=[];for(let K=0;K<te.count;K++)S.getVertexPosition(K,z),z.applyMatrix4(S.matrixWorld),Math.abs(z.x)<.26&&z.y>.84&&z.y<1.58&&z.z>-.04&&ne.push([z.x,z.y,z.z]);let $=26,ie=40,A=-.21,g=.88,I=.42/$,Z=.66/ie,Y=[];for(let K=0;K<=ie;K++)for(let re=0;re<=$;re++){let fe=A+re*I,ye=g+K*Z,de=-1;for(let Ue of ne)Math.abs(Ue[0]-fe)<.032&&Math.abs(Ue[1]-ye)<.032&&Ue[2]>de&&(de=Ue[2]);Y.push(de<-.5?0:de)}for(let K=0;K<4;K++)Y=Y.map((re,fe)=>{let ye=fe%($+1),de=fe/($+1)|0,Ue=0,Ne=0;for(let Ge=-1;Ge<=1;Ge++)for(let L=-1;L<=1;L++)ye+L>=0&&ye+L<=$&&de+Ge>=0&&de+Ge<=ie&&(Ue+=Y[fe+L+Ge*($+1)],Ne++);return Ue/Ne});let G=new Mt,ue=[],ae=[];Y.forEach((K,re)=>ue.push(A+re%($+1)*I,g+(re/($+1)|0)*Z,K+.006));for(let K=0;K<ie;K++)for(let re=0;re<$;re++){let fe=K*($+1)+re,ye=fe+$+1;ae.push(fe,fe+1,ye,ye,fe+1,ye+1)}G.setAttribute("position",new ft(ue,3)),G.setIndex(ae),G.computeVertexNormals();let pe=new on({color:"#0e5a35",roughness:.88,side:Tt});pe.onBeforeCompile=K=>{K.vertexShader=`varying vec3 vW;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),K.fragmentShader=`varying vec3 vW;
`+K.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   float ax=abs(vW.x),by=vW.y,w=by>1.08?mix(.17,.10,smoothstep(1.08,1.33,by)):.2;
   bool strap=by>=1.33&&abs(ax-mix(.088,.078,smoothstep(1.33,1.5,by)))<.013;
   if(!((by<1.345&&ax<w)||strap))discard;
   float ed=by<1.345?min(w-ax,1.345-by):1.;if(ed>.008&&ed<.0105)diffuseColor.rgb*=1.5;
   diffuseColor.rgb*=.94+.06*sin(vW.x*1800.)*sin(vW.y*1800.);
   vec2 b=vec2(vW.x-.052,by-1.285);if(abs(b.x)<.034&&abs(b.y)<.013){diffuseColor.rgb=vec3(.9);if(abs(b.y-.003)<.0035&&abs(b.x)<.024&&fract(b.x*140.)>.22)diffuseColor.rgb=vec3(.06);if(abs(b.y+.007)<.0015&&abs(b.x)<.028)diffuseColor.rgb=vec3(.03,.35,.18);}`)};let Ce=new ot(G,pe);Ce.frustumCulled=!1,Ce.castShadow=Ce.receiveShadow=!0,t.add(Ce),Ce.updateMatrixWorld(!0),Q.Bip01_Spine1.attach(Ce)}function Te(S){S.onBeforeCompile=Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.014)*(1.-abs(dot(normal,normalize(vViewPosition))));
#include <opaque_fragment>`)}}function Re(S,Q,z,te){let ne=Kh[Q],$=ne.n-1,ie=(z%1+1)%1*$,A=ie|0,g=ie-A,I=A+1;for(let G in ne.q){let ue=S.B[G];if(!ue)continue;let ae=ne.q[G];Dt.fromArray(ae,A*4),cn.fromArray(ae,I*4),Dt.normalize(),cn.normalize(),Dt.slerp(cn,g),te>=1?ue.quaternion.copy(Dt):ue.quaternion.slerp(Dt,te)}Dt.fromArray(ne.r,A*4).normalize(),cn.fromArray(ne.r,I*4).normalize(),Dt.slerp(cn,g);let Z=yi(ne.p[A*3+1],ne.p[I*3+1],g)-ne.p[1],Y=S.B.Bip01;te>=1?(Y.quaternion.copy(Dt),S.dy=Z):(Y.quaternion.slerp(Dt,te),S.dy=yi(S.dy,Z,te)),Y.position.set(S.base.p.x,S.base.p.y+S.dy,S.base.p.z)}function Le(S,Q,z){z&&(S.parent.getWorldQuaternion(ln),Dt.setFromAxisAngle(Q,z),cn.copy(ln).invert().multiply(Dt).multiply(ln),S.quaternion.premultiply(cn))}function j(S,Q,z,te,ne){let $=S.B[Q];$&&(ti.set(z,te,ne).applyQuaternion(S.root.quaternion),$.parent.getWorldQuaternion(ln).invert(),ti.applyQuaternion(ln),$.parent.getWorldScale(ni),$.position.copy(S.rest[Q].p).addScaledVector(ti,1/ni.x))}let ce=(S,Q,z)=>{Dt.setFromUnitVectors(Q.normalize(),z.normalize()),S.parent.getWorldQuaternion(ln),cn.copy(ln).invert().multiply(Dt).multiply(ln),S.quaternion.premultiply(cn),S.updateMatrixWorld(!0)};function Me(S,Q,z,te,ne,$,ie){if(ne<=0)return;let A=S.B[`Bip01_${Q}_UpperArm`],g=S.B[`Bip01_${Q}_Forearm`],I=S.B[`Bip01_${Q}_Hand`],Z=[A,g,I].map(L=>L.quaternion.clone()),Y=A.getWorldPosition(new D),G=g.getWorldPosition(new D),ue=I.getWorldPosition(new D),ae=Y.distanceTo(G),pe=G.distanceTo(ue),Ce=Math.min(Y.distanceTo(z),(ae+pe)*.998),K=z.clone().sub(Y).normalize(),re=(ae*ae+Ce*Ce-pe*pe)/(2*ae*Ce),fe=ae*Math.sqrt(Math.max(0,1-re*re)),ye=te.clone().addScaledVector(K,-te.dot(K)).normalize(),de=Y.clone().addScaledVector(K,ae*re).addScaledVector(ye,fe);ce(A,G.sub(Y),de.clone().sub(Y)),g.getWorldPosition(G),I.getWorldPosition(ue),ce(g,ue.sub(G),Y.clone().addScaledVector(K,Ce).sub(G)),I.getWorldPosition(ue);let Ue=S.B[`Bip01_${Q}_Finger2`].getWorldPosition(new D).sub(ue).normalize(),Ne=S.B[`Bip01_${Q}_Finger4`].getWorldPosition(new D).sub(S.B[`Bip01_${Q}_Finger1`].getWorldPosition(zc)).normalize(),Ge=(L,he,q)=>{let ee=ti.crossVectors(he,q).normalize(),be=ni.crossVectors(ee,he).normalize();return L.makeBasis(he,be,ee)};Ge(Vc,Ue,Ne),Ge(Hc,$.clone().normalize(),ie.clone().normalize()),Vc.transpose(),Hc.multiply(Vc),Dt.setFromRotationMatrix(Hc),I.parent.getWorldQuaternion(ln),cn.copy(ln).invert().multiply(Dt).multiply(ln),I.quaternion.premultiply(cn),ne<1&&[A,g,I].forEach((L,he)=>L.quaternion.copy(Z[he].slerp(L.quaternion,ne))),A.updateMatrixWorld(!0)}function _e(S,Q,z,te,ne=0){j(S,"Bip01_LEyeBlinkTop",0,-z*.0105,0),j(S,"Bip01_REyeBlinkTop",0,-z*.0105,0);let ie=S.B.Bip01_MJaw;ie.quaternion.copy(S.rest.Bip01_MJaw.q),Q>0&&Le(ie,Mi.copy(ei).applyQuaternion(S.root.quaternion),Q*.11),j(S,"Bip01_LInnerEyebrow",0,(te*.35+ne*.5)*.01,0),j(S,"Bip01_RInnerEyebrow",0,(te*.35+ne*.5)*.01,0),j(S,"Bip01_LOuterEyebrow",0,(-te*.3+ne*.5)*.01,0),j(S,"Bip01_ROuterEyebrow",0,(-te*.3+ne*.5)*.01,0),j(S,"Bip01_MMiddleEyebrow",0,(te*.15+ne*.4)*.01,0),j(S,"Bip01_LMouthCorner",0,-te*.35*.01,0),j(S,"Bip01_RMouthCorner",0,-te*.35*.01,0)}let De=(S,Q)=>Le(S.B.Bip01_Neck,ei,Q),Pe=0,ke=0,et=.3,Ye=0;o.draw=(S,Q)=>{Pe+=S,C(Pe,Q),W.forEach((te,ne)=>{let $=ea((Q.ten-.35)/.65)*(Q.fall?0:1);te.visible=$>0,te.scale.set(.004+$*.04,1,1)});for(let te in oe)oe[te].ok&&(oe[te].root.visible=!1);let z=oe.beige;z&&z.ok&&(z.root.visible=!0,z.t+=S,Re(z,$h,z.t/3,1),z.root.position.set(0,0,-1.25),z.root.updateMatrixWorld(!0),et+=(yi(.36,.06,Q.look)-et)*Math.min(1,S*6),Le(z.B.Bip01_Spine1,ei,.07),z.B.Bip01_Spine1.updateMatrixWorld(!0),Le(z.B.Bip01_Neck,ei,et*.5),z.B.Bip01_Neck.updateMatrixWorld(!0),Le(z.B.Bip01_Head,ei,et*.5+Math.sin(Pe*.9)*.015+(Q.lips.beige||0)*.03),Le(z.B.Bip01_Head,Qh,Math.sin(Pe*.43)*.05*(1-Q.look)),z.root.updateMatrixWorld(!0),Me(z,"R",new D(-.155,.975,-.86),new D(-.8,-.5,-.5),1,new D(.35,-.12,1),new D(-1,0,.35)),Me(z,"L",new D(.155,.975,-.86),new D(.8,-.5,-.5),1,new D(-.35,-.12,1),new D(1,0,.35)),z.bl=ct(z,S),_e(z,Q.lips.beige||0,Math.max(z.bl,(1-Q.look)*.28),.1,Q.look*.7)),Q.guests.forEach((te,ne)=>{let $=oe[te.id],ie=H9[ne];if(!$||!$.ok||!ie)return;$.root.visible=!0,$.t+=S;let A=ie[0]+Math.sign(ie[0])*1.5,g=1.5/.85,I=ea(te.t/g),Z=yi(A,ie[0],I),Y=I<1?1:Math.max(0,1-(te.t-g)*3);I<1&&($.ph+=.85*S/1.25),Re($,$h,$.t/3,1),Y>0&&Re($,z9,$.ph,Y),$.root.position.set(Z,0,ie[1]),$.root.rotation.y=yi(ie[2],-Math.sign(ie[0])*1.45,Y),$.root.updateMatrixWorld(!0);let G=1-Y,ue=Q.lips[te.id]||0;$.nodT-=S,$.nodT<0&&($.nodT=3+Math.random()*5);let ae=$.nodT<1?Math.max(0,Math.sin($.nodT*12.6))*.14:0;Le($.B.Bip01_Spine1,ei,G*.14),$.B.Bip01_Spine1.updateMatrixWorld(!0),Le($.B.Bip01_Neck,ei,G*.1+ae+(Q.sad||0)*.25),$.B.Bip01_Neck.updateMatrixWorld(!0),Le($.B.Bip01_Head,ei,G*.1+(Q.sad||0)*.2),Le($.B.Bip01_Head,Qh,G*.1*Math.sin($.t*.5+ne)),$.bl=ct($,S),_e($,ue,$.bl,.15+(Q.sad||0)*.6,.3+(Q.sad||0)*.5)}),ke+=((Q.zoom||0)-ke)*Math.min(1,S*3),n.fov=Gc-ke*6,n.rotation.x=-a+ke*.02+Math.sin(Pe*.6)*.0016,n.rotation.y=Math.sin(Pe*.47)*.0016,n.updateProjectionMatrix(),e.render(t,n)},o.size=(S,Q,z)=>{e.setPixelRatio(z),e.setSize(S,Q,!1),n.aspect=S/Q,n.updateProjectionMatrix(),o.cmpx=2*Math.tan(Gc*r/360)*.54/Q*100},o.painter=S=>d=S;function ct(S,Q){return S.bt=(S.bt??2)-Q,S.bt<0&&(S.bt=2+Math.random()*3.5),S.bt<.16?Math.sin(S.bt/.16*3.14):0}return o}function W9(i){let e=new _i(i.data,i.width,i.height,Nt,i.type||jt);return e.minFilter=e.magFilter=ht,e.mapping=As,e.colorSpace=pt,e.flipY=!0,e.needsUpdate=!0,e}return cu(X9);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
