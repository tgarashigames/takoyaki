/*! 神社からの脱出 3D — three.js (MIT License, Copyright 2010-2024 three.js authors) */
(()=>{var Am=Object.defineProperty;var Du=(n,t)=>{for(var e in t)Am(n,e,{get:t[e],enumerable:!0})};var ch="162";var Rm=0,Uu=1,Cm=2;var vf=1,hh=2,Mi=3,oi=0,je=1,ke=2,ri=0,or=1,Xn=2,Nu=3,ku=4,Pm=5,_s=100,Im=101,Lm=102,Fu=103,Ou=104,Dm=200,Um=201,Nm=202,km=203,gc=204,xc=205,Fm=206,Om=207,Bm=208,zm=209,Hm=210,Gm=211,Vm=212,Wm=213,Xm=214,qm=0,Ym=1,Km=2,oa=3,$m=4,Zm=5,Jm=6,jm=7,yf=0,Qm=1,t0=2,Gi=0,uh=1,dh=2,fh=3,uo=4,e0=5,ph=6,mh=7;var Mf=300,cr=301,hr=302,_c=303,vc=304,za=306,jr=1e3,Vn=1001,yc=1002,Ze=1003,Bu=1004;var Or=1005;var _n=1006,Il=1007;var ys=1008;var Vi=1009,n0=1010,i0=1011,gh=1012,bf=1013,Hi=1014,ii=1015,qn=1016,Ef=1017,Sf=1018,bs=1020,s0=1021,Wn=1023,r0=1024,o0=1025,Es=1026,ur=1027,Tf=1028,wf=1029,a0=1030,Af=1031,Rf=1033,Ll=33776,Dl=33777,Ul=33778,Nl=33779,zu=35840,Hu=35841,Gu=35842,Vu=35843,Cf=36196,Wu=37492,Xu=37496,qu=37808,Yu=37809,Ku=37810,$u=37811,Zu=37812,Ju=37813,ju=37814,Qu=37815,td=37816,ed=37817,nd=37818,id=37819,sd=37820,rd=37821,kl=36492,od=36494,ad=36495,l0=36283,ld=36284,cd=36285,hd=36286;var aa=2300,la=2301,Fl=2302,ud=2400,dd=2401,fd=2402;var c0=3200,h0=3201,Pf=0,u0=1,zi="",hn="srgb",Ji="srgb-linear",xh="display-p3",Ha="display-p3-linear",ca="linear",xe="srgb",ha="rec709",ua="p3";var ks=7680;var pd=519,d0=512,f0=513,p0=514,If=515,m0=516,g0=517,x0=518,_0=519,Mc=35044;var md="300 es",bc=1035,Ei=2e3,da=2001,Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,Ec=180/Math.PI;function Si(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function v0(n,t){return(n%t+t)%t}function Bl(n,t,e){return(1-e)*n+e*t}function gd(n){return(n&n-1)===0&&n!==0}function Sc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var it=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],E=s[1],v=s[4],S=s[7],P=s[2],A=s[5],R=s[8];return r[0]=o*x+a*E+l*P,r[3]=o*m+a*v+l*A,r[6]=o*p+a*S+l*R,r[1]=c*x+h*E+u*P,r[4]=c*m+h*v+u*A,r[7]=c*p+h*S+u*R,r[2]=d*x+f*E+g*P,r[5]=d*m+f*v+g*A,r[8]=d*p+f*S+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zl.makeScale(t,e)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new oe;function Lf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y0(){let n=fa("canvas");return n.style.display="block",n}var xd={};function Df(n){n in xd||(xd[n]=!0,console.warn(n))}var _d=new oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),vd=new oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Co={[Ji]:{transfer:ca,primaries:ha,toReference:n=>n,fromReference:n=>n},[hn]:{transfer:xe,primaries:ha,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ha]:{transfer:ca,primaries:ua,toReference:n=>n.applyMatrix3(vd),fromReference:n=>n.applyMatrix3(_d)},[xh]:{transfer:xe,primaries:ua,toReference:n=>n.convertSRGBToLinear().applyMatrix3(vd),fromReference:n=>n.applyMatrix3(_d).convertLinearToSRGB()}},M0=new Set([Ji,Ha]),de={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!M0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Co[t].toReference,s=Co[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Co[n].primaries},getTransfer:function(n){return n===zi?ca:Co[n].transfer}};function ar(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,pa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=fa("canvas")),Fs.width=t.width,Fs.height=t.height;let i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ar(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ar(e[i]/255)*255):e[i]=ar(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b0=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?pa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E0=0,vn=class n extends Xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vn,s=Vn,r=_n,o=ys,a=Wn,l=Vi,c=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Si(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Mf;vn.DEFAULT_ANISOTROPY=1;var Te=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,S=(f+1)/2,P=(p+1)/2,A=(h+d)/4,R=(u+x)/4,k=(g+m)/4;return v>S&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=R/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=k/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=k/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends Xi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ga=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wc=class extends vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),A=Math.atan2(P,p*E);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}let S=a*E;if(l=l*m+d*S,c=c*m+f*S,h=h*m+g*S,u=u*m+x*S,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new I,yd=new gn,Yn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),Io.subVectors(this.max,Br),Os.subVectors(t.a,Br),Bs.subVectors(t.b,Br),zs.subVectors(t.c,Br),Ui.subVectors(Bs,Os),Ni.subVectors(zs,Bs),us.subVectors(Os,zs);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-us.z,us.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,us.z,0,-us.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-us.y,us.x,0];return!Wl(e,Os,Bs,zs,Io)||(e=[1,0,0,0,1,0,0,0,1],!Wl(e,Os,Bs,zs,Io))?!1:(Lo.crossVectors(Ui,Ni),e=[Lo.x,Lo.y,Lo.z],Wl(e,Os,Bs,zs,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gi=[new I,new I,new I,new I,new I,new I,new I,new I],zn=new I,Po=new Yn,Os=new I,Bs=new I,zs=new I,Ui=new I,Ni=new I,us=new I,Br=new I,Io=new I,Lo=new I,ds=new I;function Wl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ds.fromArray(n,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var S0=new Yn,zr=new I,Xl=new I,qi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):S0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Xl)),this.expandByPoint(zr.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new I,ql=new I,Do=new I,ki=new I,Yl=new I,Uo=new I,Kl=new I,Qr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ql.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(ql);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=ki.dot(this.direction),l=-ki.dot(Do),c=ki.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ql).addScaledVector(Do,d),f}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,s,r){Yl.subVectors(e,t),Uo.subVectors(i,t),Kl.crossVectors(Yl,Uo);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);let l=a*this.direction.dot(Uo.crossVectors(ki,Uo));if(l<0)return null;let c=a*this.direction.dot(Yl.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(Kl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(T0,t,w0)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Fi.crossVectors(i,wn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Fi.crossVectors(i,wn)),Fi.normalize(),No.crossVectors(wn,Fi),s[0]=Fi.x,s[4]=No.x,s[8]=wn.x,s[1]=Fi.y,s[5]=No.y,s[9]=wn.y,s[2]=Fi.z,s[6]=No.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],E=i[3],v=i[7],S=i[11],P=i[15],A=s[0],R=s[4],k=s[8],Q=s[12],_=s[1],M=s[5],O=s[9],V=s[13],L=s[2],Z=s[6],H=s[10],tt=s[14],Y=s[3],N=s[7],X=s[11],J=s[15];return r[0]=o*A+a*_+l*L+c*Y,r[4]=o*R+a*M+l*Z+c*N,r[8]=o*k+a*O+l*H+c*X,r[12]=o*Q+a*V+l*tt+c*J,r[1]=h*A+u*_+d*L+f*Y,r[5]=h*R+u*M+d*Z+f*N,r[9]=h*k+u*O+d*H+f*X,r[13]=h*Q+u*V+d*tt+f*J,r[2]=g*A+x*_+m*L+p*Y,r[6]=g*R+x*M+m*Z+p*N,r[10]=g*k+x*O+m*H+p*X,r[14]=g*Q+x*V+m*tt+p*J,r[3]=E*A+v*_+S*L+P*Y,r[7]=E*R+v*M+S*Z+P*N,r[11]=E*k+v*O+S*H+P*X,r[15]=E*Q+v*V+S*tt+P*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],E=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,S=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,P=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=e*E+i*v+s*S+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=E*R,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*R,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*R,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*R,t[4]=v*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*R,t[8]=S*R,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*R,t[12]=P*R,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,E=l*c,v=l*h,S=l*u,P=i.x,A=i.y,R=i.z;return s[0]=(1-(x+p))*P,s[1]=(f+S)*P,s[2]=(g-v)*P,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(d+p))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+v)*R,s[9]=(m-E)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let c=1/r,h=1/o,u=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ei){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===Ei)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===da)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ei){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,x;if(a===Ei)g=(o+r)*u,x=-2*u;else if(a===da)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hs=new I,Hn=new he,T0=new I(0,0,0),w0=new I(1,1,1),Fi=new I,No=new I,wn=new I,Md=new he,bd=new gn,yn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Md,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,Ed=new I,Gs=new gn,_i=new he,ko=new I,Hr=new I,R0=new I,C0=new gn,Sd=new I(1,0,0),Td=new I(0,1,0),wd=new I(0,0,1),P0={type:"added"},I0={type:"removed"},$l={type:"childadded",child:null},Zl={type:"childremoved",child:null},en=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new yn,i=new gn,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new oe}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Sd,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(wd,t)}translateOnAxis(t,e){return Ed.copy(t).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sd,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ko.copy(t):ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Hr,ko,this.up):_i.lookAt(ko,Hr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(_i),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(P0),$l.child=t,this.dispatchEvent($l),$l.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new I(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new I,vi=new I,Jl=new I,yi=new I,Vs=new I,Ws=new I,Ad=new I,jl=new I,Ql=new I,tc=new I,Ms=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),vi.subVectors(i,e),Jl.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(vi),l=Gn.dot(Jl),c=vi.dot(vi),h=vi.dot(Jl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),vi.subVectors(t,e),Gn.cross(vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Gn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,i),Ws.subVectors(r,i),jl.subVectors(t,i);let l=Vs.dot(jl),c=Ws.dot(jl);if(l<=0&&c<=0)return e.copy(i);Ql.subVectors(t,s);let h=Vs.dot(Ql),u=Ws.dot(Ql);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Vs,o);tc.subVectors(t,r);let f=Vs.dot(tc),g=Ws.dot(tc);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ws,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ad.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ad,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Vs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function ec(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=v0(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=Uf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}copyLinearToSRGB(t){return this.r=Hl(t.r),this.g=Hl(t.g),this.b=Hl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return de.fromWorkingColorSpace(cn.copy(this),t),Math.round(Ke(cn.r*255,0,255))*65536+Math.round(Ke(cn.g*255,0,255))*256+Math.round(Ke(cn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(cn.copy(this),e);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=hn){de.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,s=cn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Fo);let i=Bl(Oi.h,Fo.h,e),s=Bl(Oi.s,Fo.s,e),r=Bl(Oi.l,Fo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Vt;Vt.NAMES=Uf;var L0=0,Ti=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=or,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=xc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gc&&(i.blendSrc=this.blendSrc),this.blendDst!==xc&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Be=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new I,Oo=new it,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Df("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mc&&(t.usage=this.usage),t}};var xa=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _a=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},D0=0,Dn=new he,nc=new en,Xs=new I,An=new Yn,Gr=new Yn,Ye=new I,we=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lf(t)?_a:xa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(An.min,Gr.min),An.expandByPoint(Ye),Ye.addVectors(An.max,Gr.max),An.expandByPoint(Ye)):(An.expandByPoint(Gr.min),An.expandByPoint(Gr.max))}An.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),Ye.add(Xs)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<i.count;k++)a[k]=new I,l[k]=new I;let c=new I,h=new I,u=new I,d=new it,f=new it,g=new it,x=new I,m=new I;function p(k,Q,_){c.fromBufferAttribute(i,k),h.fromBufferAttribute(i,Q),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,k),f.fromBufferAttribute(r,Q),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(M),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(M),a[k].add(x),a[Q].add(x),a[_].add(x),l[k].add(m),l[Q].add(m),l[_].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let k=0,Q=E.length;k<Q;++k){let _=E[k],M=_.start,O=_.count;for(let V=M,L=M+O;V<L;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new I,S=new I,P=new I,A=new I;function R(k){P.fromBufferAttribute(s,k),A.copy(P);let Q=a[k];v.copy(Q),v.sub(P.multiplyScalar(P.dot(Q))).normalize(),S.crossVectors(A,Q);let M=S.dot(l[k])<0?-1:1;o.setXYZW(k,v.x,v.y,v.z,M)}for(let k=0,Q=E.length;k<Q;++k){let _=E[k],M=_.start,O=_.count;for(let V=M,L=M+O;V<L;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rd=new he,fs=new Qr,Bo=new qi,Cd=new I,qs=new I,Ys=new I,Ks=new I,ic=new I,zo=new I,Ho=new it,Go=new it,Vo=new it,Pd=new I,Id=new I,Ld=new I,Wo=new I,Xo=new I,Lt=class extends en{constructor(t=new we,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ic.fromBufferAttribute(u,t),o?zo.addScaledVector(ic,h):zo.addScaledVector(ic.sub(e),h))}e.add(zo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(Bo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Bo,Cd)===null||fs.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Rd.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,P=v;S<P;S+=3){let A=a.getX(S),R=a.getX(S+1),k=a.getX(S+2);s=qo(this,p,t,i,c,h,u,A,R,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let E=a.getX(m),v=a.getX(m+1),S=a.getX(m+2);s=qo(this,o,t,i,c,h,u,E,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=E,P=v;S<P;S+=3){let A=S,R=S+1,k=S+2;s=qo(this,p,t,i,c,h,u,A,R,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let E=m,v=m+1,S=m+2;s=qo(this,o,t,i,c,h,u,E,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function U0(n,t,e,i,s,r,o,a){let l;if(t.side===je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===oi,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xo);return c<e.near||c>e.far?null:{distance:c,point:Xo.clone(),object:n}}function qo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,qs),n.getVertexPosition(l,Ys),n.getVertexPosition(c,Ks);let h=U0(n,t,e,i,qs,Ys,Ks,Wo);if(h){s&&(Ho.fromBufferAttribute(s,a),Go.fromBufferAttribute(s,l),Vo.fromBufferAttribute(s,c),h.uv=Ms.getInterpolation(Wo,qs,Ys,Ks,Ho,Go,Vo,new it)),r&&(Ho.fromBufferAttribute(r,a),Go.fromBufferAttribute(r,l),Vo.fromBufferAttribute(r,c),h.uv1=Ms.getInterpolation(Wo,qs,Ys,Ks,Ho,Go,Vo,new it)),o&&(Pd.fromBufferAttribute(o,a),Id.fromBufferAttribute(o,l),Ld.fromBufferAttribute(o,c),h.normal=Ms.getInterpolation(Wo,qs,Ys,Ks,Pd,Id,Ld,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Ms.getNormal(qs,Ys,Ks,u.normal),h.face=u}return h}var _e=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(x,m,p,E,v,S,P,A,R,k,Q){let _=S/R,M=P/k,O=S/2,V=P/2,L=A/2,Z=R+1,H=k+1,tt=0,Y=0,N=new I;for(let X=0;X<H;X++){let J=X*M-V;for(let pt=0;pt<Z;pt++){let Ot=pt*_-O;N[x]=Ot*E,N[m]=J*v,N[p]=L,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[p]=A>0?1:-1,h.push(N.x,N.y,N.z),u.push(pt/R),u.push(1-X/k),tt+=1}}for(let X=0;X<k;X++)for(let J=0;J<R;J++){let pt=d+J+Z*X,Ot=d+J+Z*(X+1),z=d+(J+1)+Z*(X+1),rt=d+(J+1)+Z*X;l.push(pt,Ot,rt),l.push(Ot,z,rt),Y+=6}a.addGroup(f,Y,Q),f+=Y,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=dr(n[e]);for(let s in i)t[s]=i[s]}return t}function N0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nf(n){return n.getRenderTarget()===null?n.outputColorSpace:de.workingColorSpace}var ji={clone:dr,merge:mn},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=N0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},va=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new I,Dd=new it,Ud=new it,Je=class extends va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Ud),e.subVectors(Ud,Dd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ol*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$s=-90,Zs=1,Ac=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je($s,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Je($s,Zs,t,e);r.layers=this.layers,this.add(r);let o=new Je($s,Zs,t,e);o.layers=this.layers,this.add(o);let a=new Je($s,Zs,t,e);a.layers=this.layers,this.add(a);let l=new Je($s,Zs,t,e);l.layers=this.layers,this.add(l);let c=new Je($s,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ya=class extends vn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:cr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rc=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _e(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:ri});r.uniforms.tEquirect.value=e;let o=new Lt(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=_n),new Ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},sc=new I,O0=new I,B0=new oe,bi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sc.subVectors(i,e).cross(O0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(sc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||B0.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new qi,Yo=new I,eo=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],E=s[13],v=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,m-f,S-p).normalize(),i[1].setComponents(l+r,d+c,m+f,S+p).normalize(),i[2].setComponents(l+o,d+h,m+g,S+E).normalize(),i[3].setComponents(l-o,d-h,m-g,S-E).normalize(),i[4].setComponents(l-a,d-u,m-x,S-v).normalize(),e===Ei)i[5].setComponents(l+a,d+u,m+x,S+v).normalize();else if(e===da)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yo.x=s.normal.x>0?t.max.x:t.min.x,Yo.y=s.normal.y>0?t.max.y:t.min.y,Yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function z0(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var ve=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let E=p*d-o;for(let v=0;v<c;v++){let S=v*u-r;g.push(S,-E,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let v=E+c*p,S=E+c*(p+1),P=E+1+c*(p+1),A=E+1+c*p;f.push(v,S,A),f.push(S,P,A)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,hg=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,zg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Hg=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,ix=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,Kx=`#if DEPTH_PACKING == 3200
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
	#endif
}`,$x=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,o_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,c_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,d_=`#define STANDARD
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
}`,f_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,__=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,y_=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:H0,alphahash_pars_fragment:G0,alphamap_fragment:V0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:K0,batching_pars_vertex:$0,batching_vertex:Z0,begin_vertex:J0,beginnormal_vertex:j0,bsdfs:Q0,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:hg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:dg,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:_g,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Ug,envmap_vertex:Eg,fog_vertex:Sg,fog_pars_vertex:Tg,fog_fragment:wg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_fragment:Cg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Lg,lights_pars_begin:Dg,lights_toon_fragment:Ng,lights_toon_pars_fragment:kg,lights_phong_fragment:Fg,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:zg,lights_fragment_begin:Hg,lights_fragment_maps:Gg,lights_fragment_end:Vg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:Kg,map_pars_fragment:$g,map_particle_fragment:Zg,map_particle_pars_fragment:Jg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ox,normal_pars_fragment:ax,normal_pars_vertex:lx,normal_vertex:cx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:xx,project_vertex:_x,dithering_fragment:vx,dithering_pars_fragment:yx,roughnessmap_fragment:Mx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Sx,shadowmap_vertex:Tx,shadowmask_pars_fragment:wx,skinbase_vertex:Ax,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Ux,transmission_fragment:Nx,transmission_pars_fragment:kx,uv_pars_fragment:Fx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:zx,background_vert:Hx,background_frag:Gx,backgroundCube_vert:Vx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:Yx,depth_frag:Kx,distanceRGBA_vert:$x,distanceRGBA_frag:Zx,equirect_vert:Jx,equirect_frag:jx,linedashed_vert:Qx,linedashed_frag:t_,meshbasic_vert:e_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:o_,meshnormal_vert:a_,meshnormal_frag:l_,meshphong_vert:c_,meshphong_frag:h_,meshphysical_vert:u_,meshphysical_frag:d_,meshtoon_vert:f_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:x_,shadow_frag:__,sprite_vert:v_,sprite_frag:y_},Tt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ni={basic:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:mn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:mn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:mn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:mn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:mn([Tt.points,Tt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:mn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:mn([Tt.common,Tt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:mn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:mn([Tt.sprite,Tt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:mn([Tt.common,Tt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:mn([Tt.lights,Tt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ni.physical={uniforms:mn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ko={r:0,b:0,g:0},ms=new yn,M_=new he;function b_(n,t,e,i,s,r,o){let a=new Vt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let E=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===za)?(h===void 0&&(h=new Lt(new _e(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:dr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ms.copy(p.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(ms)),h.material.toneMapped=de.getTransfer(v.colorSpace)!==xe,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Lt(new ve(2,2),new He({name:"BackgroundMaterial",uniforms:dr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=de.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(Ko,Nf(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function E_(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(L,Z,H,tt,Y){let N=!1;if(o){let X=x(tt,H,Z);c!==X&&(c=X,f(c.object)),N=p(L,tt,H,Y),N&&E(L,tt,H,Y)}else{let X=Z.wireframe===!0;(c.geometry!==tt.id||c.program!==H.id||c.wireframe!==X)&&(c.geometry=tt.id,c.program=H.id,c.wireframe=X,N=!0)}Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,k(L,Z,H,tt),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,Z,H){let tt=H.wireframe===!0,Y=a[L.id];Y===void 0&&(Y={},a[L.id]=Y);let N=Y[Z.id];N===void 0&&(N={},Y[Z.id]=N);let X=N[tt];return X===void 0&&(X=m(d()),N[tt]=X),X}function m(L){let Z=[],H=[],tt=[];for(let Y=0;Y<s;Y++)Z[Y]=0,H[Y]=0,tt[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:H,attributeDivisors:tt,object:L,attributes:{},index:null}}function p(L,Z,H,tt){let Y=c.attributes,N=Z.attributes,X=0,J=H.getAttributes();for(let pt in J)if(J[pt].location>=0){let z=Y[pt],rt=N[pt];if(rt===void 0&&(pt==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),pt==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor)),z===void 0||z.attribute!==rt||rt&&z.data!==rt.data)return!0;X++}return c.attributesNum!==X||c.index!==tt}function E(L,Z,H,tt){let Y={},N=Z.attributes,X=0,J=H.getAttributes();for(let pt in J)if(J[pt].location>=0){let z=N[pt];z===void 0&&(pt==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),pt==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));let rt={};rt.attribute=z,z&&z.data&&(rt.data=z.data),Y[pt]=rt,X++}c.attributes=Y,c.attributesNum=X,c.index=tt}function v(){let L=c.newAttributes;for(let Z=0,H=L.length;Z<H;Z++)L[Z]=0}function S(L){P(L,0)}function P(L,Z){let H=c.newAttributes,tt=c.enabledAttributes,Y=c.attributeDivisors;H[L]=1,tt[L]===0&&(n.enableVertexAttribArray(L),tt[L]=1),Y[L]!==Z&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,Z),Y[L]=Z)}function A(){let L=c.newAttributes,Z=c.enabledAttributes;for(let H=0,tt=Z.length;H<tt;H++)Z[H]!==L[H]&&(n.disableVertexAttribArray(H),Z[H]=0)}function R(L,Z,H,tt,Y,N,X){X===!0?n.vertexAttribIPointer(L,Z,H,Y,N):n.vertexAttribPointer(L,Z,H,tt,Y,N)}function k(L,Z,H,tt){if(i.isWebGL2===!1&&(L.isInstancedMesh||tt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let Y=tt.attributes,N=H.getAttributes(),X=Z.defaultAttributeValues;for(let J in N){let pt=N[J];if(pt.location>=0){let Ot=Y[J];if(Ot===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Ot=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Ot=L.instanceColor)),Ot!==void 0){let z=Ot.normalized,rt=Ot.itemSize,ut=e.get(Ot);if(ut===void 0)continue;let Mt=ut.buffer,yt=ut.type,xt=ut.bytesPerElement,Wt=i.isWebGL2===!0&&(yt===n.INT||yt===n.UNSIGNED_INT||Ot.gpuType===bf);if(Ot.isInterleavedBufferAttribute){let wt=Ot.data,C=wt.stride,gt=Ot.offset;if(wt.isInstancedInterleavedBuffer){for(let st=0;st<pt.locationSize;st++)P(pt.location+st,wt.meshPerAttribute);L.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let st=0;st<pt.locationSize;st++)S(pt.location+st);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let st=0;st<pt.locationSize;st++)R(pt.location+st,rt/pt.locationSize,yt,z,C*xt,(gt+rt/pt.locationSize*st)*xt,Wt)}else{if(Ot.isInstancedBufferAttribute){for(let wt=0;wt<pt.locationSize;wt++)P(pt.location+wt,Ot.meshPerAttribute);L.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let wt=0;wt<pt.locationSize;wt++)S(pt.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let wt=0;wt<pt.locationSize;wt++)R(pt.location+wt,rt/pt.locationSize,yt,z,rt*xt,rt/pt.locationSize*wt*xt,Wt)}}else if(X!==void 0){let z=X[J];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(pt.location,z);break;case 3:n.vertexAttrib3fv(pt.location,z);break;case 4:n.vertexAttrib4fv(pt.location,z);break;default:n.vertexAttrib1fv(pt.location,z)}}}}A()}function Q(){O();for(let L in a){let Z=a[L];for(let H in Z){let tt=Z[H];for(let Y in tt)g(tt[Y].object),delete tt[Y];delete Z[H]}delete a[L]}}function _(L){if(a[L.id]===void 0)return;let Z=a[L.id];for(let H in Z){let tt=Z[H];for(let Y in tt)g(tt[Y].object),delete tt[Y];delete Z[H]}delete a[L.id]}function M(L){for(let Z in a){let H=a[Z];if(H[L.id]===void 0)continue;let tt=H[L.id];for(let Y in tt)g(tt[Y].object),delete tt[Y];delete H[L.id]}}function O(){V(),h=!0,c!==l&&(c=l,f(c.object))}function V(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:O,resetDefaultState:V,dispose:Q,releaseStatesOfGeometry:_,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:S,disableUnusedAttributes:A}}function S_(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function T_(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,S=o||t.has("OES_texture_float"),P=v&&S,A=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:E,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:P,maxSamples:A}}function w_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new bi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:i,v=E*4,S=p.clippingState||null;l.value=S,S=h(g,d,v,f);for(let P=0;P!==v;++P)S[P]=e[P];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,S=f;v!==x;++v,S+=4)o.copy(u[v]).applyMatrix4(E,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function A_(n){let t=new WeakMap;function e(o,a){return a===_c?o.mapping=cr:a===vc&&(o.mapping=hr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===_c||a===vc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Rc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var fr=class extends va{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ir=4,Nd=[.125,.215,.35,.446,.526,.582],vs=20,rc=new fr,kd=new Vt,oc=null,ac=0,lc=0,xs=(1+Math.sqrt(5))/2,Js=1/xs,Fd=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,xs,Js),new I(0,xs,-Js),new I(Js,0,xs),new I(-Js,0,xs),new I(xs,Js,0),new I(-xs,Js,0)],Ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oc,ac,lc),t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:qn,format:Wn,colorSpace:Ji,depthBuffer:!1},s=Od(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R_(r)),this._blurMaterial=C_(r,t,e)}return s}_compileMaterial(t){let e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,rc)}_sceneToCubeUV(t,e,i,s){let a=new Je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kd),h.toneMapping=Gi,h.autoClear=!1;let f=new Be({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new Lt(new _e,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(kd),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;$o(s,E*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===cr||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$o(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,rc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fd[(s-1)%Fd.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let p=[],E=0;for(let R=0;R<vs;++R){let k=R/x,Q=Math.exp(-k*k/2);p.push(Q),R===0?E+=Q:R<m&&(E+=2*Q)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let S=this._sizeLods[s],P=3*S*(s>v-ir?s-v+ir:0),A=4*(this._cubeSize-S);$o(e,P,A,3*S,2*S),l.setRenderTarget(e),l.render(u,rc)}};function R_(n){let t=[],e=[],i=[],s=n,r=n-ir+1+Nd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ir?l=Nd[o-n+ir-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*f),v=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,k=A>2?0:-1,Q=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];E.set(Q,x*g*A),v.set(d,m*g*A);let _=[A,A,A,A,A,A];S.set(_,p*g*A)}let P=new we;P.setAttribute("position",new Qe(E,x)),P.setAttribute("uv",new Qe(v,m)),P.setAttribute("faceIndex",new Qe(S,p)),t.push(P),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Od(n,t,e){let i=new tn(n,t,e);return i.texture.mapping=za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $o(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function C_(n,t,e){let i=new Float32Array(vs),s=new I(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Bd(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function zd(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function P_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===_c||l===vc,h=l===cr||l===hr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ma(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ma(n));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function I_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L_(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let v=0,S=E.length;v<S;v+=3){let P=E[v+0],A=E[v+1],R=E[v+2];d.push(P,A,A,R,R,P)}}else if(g!==void 0){let E=g.array;x=g.version;for(let v=0,S=E.length/3-1;v<S;v+=3){let P=v+0,A=v+1,R=v+2;d.push(P,A,A,R,R,P)}}else return;let m=new(Lf(d)?_a:xa)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function D_(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){n.drawElements(r,g,a,f*l),e.update(g,r,1)}function u(f,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,x),e.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let E=0;E<x;E++)p+=g[E];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function U_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function N_(n,t){return n[0]-t[0]}function k_(n,t){return Math.abs(t[1])-Math.abs(n[1])}function F_(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Te,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let O=function(){_.dispose(),r.delete(h),h.removeEventListener("dispose",O)};x!==void 0&&x.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],A=0;m===!0&&(A=1),p===!0&&(A=2),E===!0&&(A=3);let R=h.attributes.position.count*A,k=1;R>t.maxTextureSize&&(k=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let Q=new Float32Array(R*k*4*g),_=new ga(Q,R,k,g);_.type=ii,_.needsUpdate=!0;let M=A*4;for(let V=0;V<g;V++){let L=v[V],Z=S[V],H=P[V],tt=R*k*4*V;for(let Y=0;Y<L.count;Y++){let N=Y*M;m===!0&&(o.fromBufferAttribute(L,Y),Q[tt+N+0]=o.x,Q[tt+N+1]=o.y,Q[tt+N+2]=o.z,Q[tt+N+3]=0),p===!0&&(o.fromBufferAttribute(Z,Y),Q[tt+N+4]=o.x,Q[tt+N+5]=o.y,Q[tt+N+6]=o.z,Q[tt+N+7]=0),E===!0&&(o.fromBufferAttribute(H,Y),Q[tt+N+8]=o.x,Q[tt+N+9]=o.y,Q[tt+N+10]=o.z,Q[tt+N+11]=H.itemSize===4?o.w:1)}}x={count:g,texture:_,size:new it(R,k)},r.set(h,x),h.addEventListener("dispose",O)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let m=0;for(let E=0;E<d.length;E++)m+=d[E];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];i[h.id]=g}for(let v=0;v<f;v++){let S=g[v];S[0]=v,S[1]=d[v]}g.sort(k_);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(N_);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let S=a[v],P=S[0],A=S[1];P!==Number.MAX_SAFE_INTEGER&&A?(x&&h.getAttribute("morphTarget"+v)!==x[P]&&h.setAttribute("morphTarget"+v,x[P]),m&&h.getAttribute("morphNormal"+v)!==m[P]&&h.setAttribute("morphNormal"+v,m[P]),s[v]=A,p+=A):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let E=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",E),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function O_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ba=class extends vn{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Es,h!==Es&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Es&&(i=Hi),i===void 0&&h===ur&&(i=bs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=l!==void 0?l:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ff=new vn,Of=new ba(1,1);Of.compareFunction=If;var Bf=new ga,zf=new wc,Hf=new ya,Hd=[],Gd=[],Vd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function vr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ga(n,t){let e=Gd[t];e===void 0&&(e=new Int32Array(t),Gd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function B_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function H_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function V_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Xd.set(i),n.uniformMatrix2fv(this.addr,!1,Xd),Ve(e,i)}}function W_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Wd.set(i),n.uniformMatrix3fv(this.addr,!1,Wd),Ve(e,i)}}function X_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Vd.set(i),n.uniformMatrix4fv(this.addr,!1,Vd),Ve(e,i)}}function q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function Z_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Of:Ff;e.setTexture2D(t||r,s)}function ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zf,s)}function nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hf,s)}function iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bf,s)}function sv(n){switch(n){case 5126:return B_;case 35664:return z_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return K_;case 35669:case 35673:return $_;case 5125:return Z_;case 36294:return J_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(n,t){n.uniform1fv(this.addr,t)}function ov(n,t){let e=vr(t,this.size,2);n.uniform2fv(this.addr,e)}function av(n,t){let e=vr(t,this.size,3);n.uniform3fv(this.addr,e)}function lv(n,t){let e=vr(t,this.size,4);n.uniform4fv(this.addr,e)}function cv(n,t){let e=vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function hv(n,t){let e=vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function uv(n,t){let e=vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dv(n,t){n.uniform1iv(this.addr,t)}function fv(n,t){n.uniform2iv(this.addr,t)}function pv(n,t){n.uniform3iv(this.addr,t)}function mv(n,t){n.uniform4iv(this.addr,t)}function gv(n,t){n.uniform1uiv(this.addr,t)}function xv(n,t){n.uniform2uiv(this.addr,t)}function _v(n,t){n.uniform3uiv(this.addr,t)}function vv(n,t){n.uniform4uiv(this.addr,t)}function yv(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ff,r[o])}function Mv(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function bv(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hf,r[o])}function Ev(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bf,r[o])}function Sv(n){switch(n){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Ev}}var Cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sv(e.type)}},Pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sv(e.type)}},Ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},cc=/(\w+)(\])?(\[|\.)?/g;function qd(n,t){n.seq.push(t),n.map[t.id]=t}function Tv(n,t,e){let i=n.name,s=i.length;for(cc.lastIndex=0;;){let r=cc.exec(i),o=cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qd(e,c===void 0?new Cc(a,n,t):new Pc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ic(a),qd(e,u)),e=u}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Tv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Yd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wv=37297,Av=0;function Rv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Cv(n){let t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(n),i;switch(t===e?i="":t===ua&&e===ha?i="LinearDisplayP3ToLinearSRGB":t===ha&&e===ua&&(i="LinearSRGBToLinearDisplayP3"),n){case Ji:case Ha:return[i,"LinearTransferOETF"];case hn:case xh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Kd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rv(n.getShaderSource(t),o)}else return s}function Pv(n,t){let e=Cv(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Iv(n,t){let e;switch(t){case uh:e="Linear";break;case dh:e="Reinhard";break;case fh:e="OptimizedCineon";break;case uo:e="ACESFilmic";break;case ph:e="AgX";break;case mh:e="Neutral";break;case e0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Lv(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(sr).join(`
`)}function Dv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function Uv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Nv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sr(n){return n!==""}function $d(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(kv,Ov)}var Fv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ov(n,t){let e=re[t];if(e===void 0){let i=Fv.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(n){return n.replace(Bv,zv)}function zv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(t+=`precision ${n.precision} sampler3D;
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
		`),n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Gv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case hr:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case hr:t="ENVMAP_MODE_REFRACTION";break}return t}function Wv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yf:t="ENVMAP_BLENDING_MULTIPLY";break;case Qm:t="ENVMAP_BLENDING_MIX";break;case t0:t="ENVMAP_BLENDING_ADD";break}return t}function Xv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function qv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hv(e),c=Gv(e),h=Vv(e),u=Wv(e),d=Xv(e),f=e.isWebGL2?"":Lv(e),g=Dv(e),x=Uv(r),m=s.createProgram(),p,E,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sr).join(`
`),p.length>0&&(p+=`
`),E=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sr).join(`
`),E.length>0&&(E+=`
`)):(p=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),E=[f,jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?re.tonemapping_pars_fragment:"",e.toneMapping!==Gi?Iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=Lc(o),o=$d(o,e),o=Zd(o,e),a=Lc(a),a=$d(a,e),a=Zd(a,e),o=Jd(o),a=Jd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let S=v+p+o,P=v+E+a,A=Yd(s,s.VERTEX_SHADER,S),R=Yd(s,s.FRAGMENT_SHADER,P);s.attachShader(m,A),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function k(O){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(A).trim(),Z=s.getShaderInfoLog(R).trim(),H=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,R);else{let Y=Kd(s,A,"vertex"),N=Kd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+V+`
`+Y+`
`+N)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||Z==="")&&(tt=!1);tt&&(O.diagnostics={runnable:H,programLog:V,vertexShader:{log:L,prefix:p},fragmentShader:{log:Z,prefix:E}})}s.deleteShader(A),s.deleteShader(R),Q=new lr(s,m),_=Nv(s,m)}let Q;this.getUniforms=function(){return Q===void 0&&k(this),Q};let _;this.getAttributes=function(){return _===void 0&&k(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,wv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var Yv=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uc(t),e.set(t,i)),i}},Uc=class{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}};function Kv(n,t,e,i,s,r,o){let a=new to,l=new Dc,c=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,M,O,V,L){let Z=V.fog,H=L.geometry,tt=_.isMeshStandardMaterial?V.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||tt),N=Y&&Y.mapping===za?Y.image.height:null,X=x[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=J!==void 0?J.length:0,Ot=0;H.morphAttributes.position!==void 0&&(Ot=1),H.morphAttributes.normal!==void 0&&(Ot=2),H.morphAttributes.color!==void 0&&(Ot=3);let z,rt,ut,Mt;if(X){let ye=ni[X];z=ye.vertexShader,rt=ye.fragmentShader}else z=_.vertexShader,rt=_.fragmentShader,l.update(_),ut=l.getVertexShaderID(_),Mt=l.getFragmentShaderID(_);let yt=n.getRenderTarget(),xt=L.isInstancedMesh===!0,Wt=L.isBatchedMesh===!0,wt=!!_.map,C=!!_.matcap,gt=!!Y,st=!!_.aoMap,mt=!!_.lightMap,ot=!!_.bumpMap,Pt=!!_.normalMap,Ct=!!_.displacementMap,Nt=!!_.emissiveMap,ie=!!_.metalnessMap,w=!!_.roughnessMap,y=_.anisotropy>0,j=_.clearcoat>0,nt=_.iridescence>0,at=_.sheen>0,U=_.transmission>0,ht=y&&!!_.anisotropyMap,lt=j&&!!_.clearcoatMap,et=j&&!!_.clearcoatNormalMap,dt=j&&!!_.clearcoatRoughnessMap,At=nt&&!!_.iridescenceMap,ct=nt&&!!_.iridescenceThicknessMap,ue=at&&!!_.sheenColorMap,Xt=at&&!!_.sheenRoughnessMap,Bt=!!_.specularMap,zt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,ce=U&&!!_.transmissionMap,ee=U&&!!_.thicknessMap,be=!!_.gradientMap,F=!!_.alphaMap,Rt=_.alphaTest>0,q=!!_.alphaHash,bt=!!_.extensions,It=Gi;_.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(It=n.toneMapping);let le={isWebGL2:u,shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:z,fragmentShader:rt,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Wt,instancing:xt,instancingColor:xt&&L.instanceColor!==null,instancingMorph:xt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Ji,alphaToCoverage:!!_.alphaToCoverage,map:wt,matcap:C,envMap:gt,envMapMode:gt&&Y.mapping,envMapCubeUVHeight:N,aoMap:st,lightMap:mt,bumpMap:ot,normalMap:Pt,displacementMap:f&&Ct,emissiveMap:Nt,normalMapObjectSpace:Pt&&_.normalMapType===u0,normalMapTangentSpace:Pt&&_.normalMapType===Pf,metalnessMap:ie,roughnessMap:w,anisotropy:y,anisotropyMap:ht,clearcoat:j,clearcoatMap:lt,clearcoatNormalMap:et,clearcoatRoughnessMap:dt,iridescence:nt,iridescenceMap:At,iridescenceThicknessMap:ct,sheen:at,sheenColorMap:ue,sheenRoughnessMap:Xt,specularMap:Bt,specularColorMap:zt,specularIntensityMap:Ht,transmission:U,transmissionMap:ce,thicknessMap:ee,gradientMap:be,opaque:_.transparent===!1&&_.blending===or&&_.alphaToCoverage===!1,alphaMap:F,alphaTest:Rt,alphaHash:q,combine:_.combine,mapUv:wt&&m(_.map.channel),aoMapUv:st&&m(_.aoMap.channel),lightMapUv:mt&&m(_.lightMap.channel),bumpMapUv:ot&&m(_.bumpMap.channel),normalMapUv:Pt&&m(_.normalMap.channel),displacementMapUv:Ct&&m(_.displacementMap.channel),emissiveMapUv:Nt&&m(_.emissiveMap.channel),metalnessMapUv:ie&&m(_.metalnessMap.channel),roughnessMapUv:w&&m(_.roughnessMap.channel),anisotropyMapUv:ht&&m(_.anisotropyMap.channel),clearcoatMapUv:lt&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:et&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&m(_.sheenRoughnessMap.channel),specularMapUv:Bt&&m(_.specularMap.channel),specularColorMapUv:zt&&m(_.specularColorMap.channel),specularIntensityMapUv:Ht&&m(_.specularIntensityMap.channel),transmissionMapUv:ce&&m(_.transmissionMap.channel),thicknessMapUv:ee&&m(_.thicknessMap.channel),alphaMapUv:F&&m(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Pt||y),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(wt||F),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,useLegacyLights:n._useLegacyLights,decodeVideoTexture:wt&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ke,flipSided:_.side===je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:bt&&_.extensions.derivatives===!0,extensionFragDepth:bt&&_.extensions.fragDepth===!0,extensionDrawBuffers:bt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:bt&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:bt&&_.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function E(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)M.push(O),M.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(v(M,_),S(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function S(_,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.instancingMorph&&a.enable(4),M.matcap&&a.enable(5),M.envMap&&a.enable(6),M.normalMapObjectSpace&&a.enable(7),M.normalMapTangentSpace&&a.enable(8),M.clearcoat&&a.enable(9),M.iridescence&&a.enable(10),M.alphaTest&&a.enable(11),M.vertexColors&&a.enable(12),M.vertexAlphas&&a.enable(13),M.vertexUv1s&&a.enable(14),M.vertexUv2s&&a.enable(15),M.vertexUv3s&&a.enable(16),M.vertexTangents&&a.enable(17),M.anisotropy&&a.enable(18),M.alphaHash&&a.enable(19),M.batching&&a.enable(20),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),_.push(a.mask)}function P(_){let M=x[_.type],O;if(M){let V=ni[M];O=ji.clone(V.uniforms)}else O=_.uniforms;return O}function A(_,M){let O;for(let V=0,L=h.length;V<L;V++){let Z=h[V];if(Z.cacheKey===M){O=Z,++O.usedTimes;break}}return O===void 0&&(O=new qv(n,M,_,r),h.push(O)),O}function R(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function k(_){l.remove(_)}function Q(){l.dispose()}return{getParameters:p,getProgramCacheKey:E,getUniforms:P,acquireProgram:A,releaseProgram:R,releaseShaderCache:k,programs:h,dispose:Q}}function $v(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Zv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Qd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function tf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Zv),i.length>1&&i.sort(d||Qd),s.length>1&&s.sort(d||Qd)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Jv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new tf,n.set(i,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function jv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function Qv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ty=0;function ey(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ny(n,t){let e=new jv,i=Qv(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,o=new he,a=new he;function l(h,u){let d=0,f=0,g=0;for(let O=0;O<9;O++)s.probe[O].set(0,0,0);let x=0,m=0,p=0,E=0,v=0,S=0,P=0,A=0,R=0,k=0,Q=0;h.sort(ey);let _=u===!0?Math.PI:1;for(let O=0,V=h.length;O<V;O++){let L=h[O],Z=L.color,H=L.intensity,tt=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=Z.r*H*_,f+=Z.g*H*_,g+=Z.b*H*_;else if(L.isLightProbe){for(let N=0;N<9;N++)s.probe[N].addScaledVector(L.sh.coefficients[N],H);Q++}else if(L.isDirectionalLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity*_),L.castShadow){let X=L.shadow,J=i.get(L);J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,s.directionalShadow[x]=J,s.directionalShadowMap[x]=Y,s.directionalShadowMatrix[x]=L.shadow.matrix,S++}s.directional[x]=N,x++}else if(L.isSpotLight){let N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(Z).multiplyScalar(H*_),N.distance=tt,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,s.spot[p]=N;let X=L.shadow;if(L.map&&(s.spotLightMap[R]=L.map,R++,X.updateMatrices(L),L.castShadow&&k++),s.spotLightMatrix[p]=X.matrix,L.castShadow){let J=i.get(L);J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,s.spotShadow[p]=J,s.spotShadowMap[p]=Y,A++}p++}else if(L.isRectAreaLight){let N=e.get(L);N.color.copy(Z).multiplyScalar(H),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),s.rectArea[E]=N,E++}else if(L.isPointLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity*_),N.distance=L.distance,N.decay=L.decay,L.castShadow){let X=L.shadow,J=i.get(L);J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,s.pointShadow[m]=J,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=L.shadow.matrix,P++}s.point[m]=N,m++}else if(L.isHemisphereLight){let N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(H*_),N.groundColor.copy(L.groundColor).multiplyScalar(H*_),s.hemi[v]=N,v++}}E>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let M=s.hash;(M.directionalLength!==x||M.pointLength!==m||M.spotLength!==p||M.rectAreaLength!==E||M.hemiLength!==v||M.numDirectionalShadows!==S||M.numPointShadows!==P||M.numSpotShadows!==A||M.numSpotMaps!==R||M.numLightProbes!==Q)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=E,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=A+R-k,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=Q,M.directionalLength=x,M.pointLength=m,M.spotLength=p,M.rectAreaLength=E,M.hemiLength=v,M.numDirectionalShadows=S,M.numPointShadows=P,M.numSpotShadows=A,M.numSpotMaps=R,M.numLightProbes=Q,s.version=ty++)}function c(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let E=0,v=h.length;E<v;E++){let S=h[E];if(S.isDirectionalLight){let P=s.directional[d];P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),d++}else if(S.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let P=s.rectArea[x];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(p),a.identity(),o.copy(S.matrixWorld),o.premultiply(p),a.extractRotation(o),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function ef(n,t){let e=new ny(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function iy(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new ef(n,t),e.set(r,[l])):o>=a.length?(l=new ef(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Nc=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kc=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`;function oy(n,t,e){let i=new eo,s=new it,r=new it,o=new Te,a=new Nc({depthPacking:h0}),l=new kc,c={},h=e.maxTextureSize,u={[oi]:je,[je]:oi,[ke]:ke},d=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vf;let p=this.type;this.render=function(A,R,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let Q=n.getRenderTarget(),_=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ri),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=p!==Mi&&this.type===Mi,L=p===Mi&&this.type!==Mi;for(let Z=0,H=A.length;Z<H;Z++){let tt=A[Z],Y=tt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let N=Y.getFrameExtents();if(s.multiply(N),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,Y.mapSize.y=r.y)),Y.map===null||V===!0||L===!0){let J=this.type!==Mi?{minFilter:Ze,magFilter:Ze}:{};Y.map!==null&&Y.map.dispose(),Y.map=new tn(s.x,s.y,J),Y.map.texture.name=tt.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let X=Y.getViewportCount();for(let J=0;J<X;J++){let pt=Y.getViewport(J);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),O.viewport(o),Y.updateMatrices(tt,J),i=Y.getFrustum(),S(R,k,Y.camera,tt,this.type)}Y.isPointLightShadow!==!0&&this.type===Mi&&E(Y,k),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(Q,_,M)};function E(A,R){let k=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new tn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,k,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,k,f,x,null)}function v(A,R,k,Q){let _=null,M=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(M!==void 0)_=M;else if(_=k.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=_.uuid,V=R.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let Z=L[V];Z===void 0&&(Z=_.clone(),L[V]=Z,R.addEventListener("dispose",P)),_=Z}if(_.visible=R.visible,_.wireframe=R.wireframe,Q===Mi?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,k.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=n.properties.get(_);O.light=k}return _}function S(A,R,k,Q,_){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Mi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);let V=t.update(A),L=A.material;if(Array.isArray(L)){let Z=V.groups;for(let H=0,tt=Z.length;H<tt;H++){let Y=Z[H],N=L[Y.materialIndex];if(N&&N.visible){let X=v(A,N,Q,_);A.onBeforeShadow(n,A,R,k,V,X,Y),n.renderBufferDirect(k,null,V,X,A,Y),A.onAfterShadow(n,A,R,k,V,X,Y)}}}else if(L.visible){let Z=v(A,L,Q,_);A.onBeforeShadow(n,A,R,k,V,Z,null),n.renderBufferDirect(k,null,V,Z,A,null),A.onAfterShadow(n,A,R,k,V,Z,null)}}let O=A.children;for(let V=0,L=O.length;V<L;V++)S(O[V],R,k,Q,_)}function P(A){A.target.removeEventListener("dispose",P);for(let k in c){let Q=c[k],_=A.target.uuid;_ in Q&&(Q[_].dispose(),delete Q[_])}}}function ay(n,t,e){let i=e.isWebGL2;function s(){let F=!1,Rt=new Te,q=null,bt=new Te(0,0,0,0);return{setMask:function(It){q!==It&&!F&&(n.colorMask(It,It,It,It),q=It)},setLocked:function(It){F=It},setClear:function(It,le,ye,$e,In){In===!0&&(It*=$e,le*=$e,ye*=$e),Rt.set(It,le,ye,$e),bt.equals(Rt)===!1&&(n.clearColor(It,le,ye,$e),bt.copy(Rt))},reset:function(){F=!1,q=null,bt.set(-1,0,0,0)}}}function r(){let F=!1,Rt=null,q=null,bt=null;return{setTest:function(It){It?xt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(It){Rt!==It&&!F&&(n.depthMask(It),Rt=It)},setFunc:function(It){if(q!==It){switch(It){case qm:n.depthFunc(n.NEVER);break;case Ym:n.depthFunc(n.ALWAYS);break;case Km:n.depthFunc(n.LESS);break;case oa:n.depthFunc(n.LEQUAL);break;case $m:n.depthFunc(n.EQUAL);break;case Zm:n.depthFunc(n.GEQUAL);break;case Jm:n.depthFunc(n.GREATER);break;case jm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}q=It}},setLocked:function(It){F=It},setClear:function(It){bt!==It&&(n.clearDepth(It),bt=It)},reset:function(){F=!1,Rt=null,q=null,bt=null}}}function o(){let F=!1,Rt=null,q=null,bt=null,It=null,le=null,ye=null,$e=null,In=null;return{setTest:function(Me){F||(Me?xt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(Me){Rt!==Me&&!F&&(n.stencilMask(Me),Rt=Me)},setFunc:function(Me,fn,ei){(q!==Me||bt!==fn||It!==ei)&&(n.stencilFunc(Me,fn,ei),q=Me,bt=fn,It=ei)},setOp:function(Me,fn,ei){(le!==Me||ye!==fn||$e!==ei)&&(n.stencilOp(Me,fn,ei),le=Me,ye=fn,$e=ei)},setLocked:function(Me){F=Me},setClear:function(Me){In!==Me&&(n.clearStencil(Me),In=Me)},reset:function(){F=!1,Rt=null,q=null,bt=null,It=null,le=null,ye=null,$e=null,In=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,E=null,v=null,S=null,P=null,A=null,R=null,k=null,Q=new Vt(0,0,0),_=0,M=!1,O=null,V=null,L=null,Z=null,H=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,N=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=N>=1):X.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=N>=2);let J=null,pt={},Ot=n.getParameter(n.SCISSOR_BOX),z=n.getParameter(n.VIEWPORT),rt=new Te().fromArray(Ot),ut=new Te().fromArray(z);function Mt(F,Rt,q,bt){let It=new Uint8Array(4),le=n.createTexture();n.bindTexture(F,le),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<q;ye++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(Rt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(Rt+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return le}let yt={};yt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(yt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),xt(n.DEPTH_TEST),l.setFunc(oa),Ct(!1),Nt(Uu),xt(n.CULL_FACE),ot(ri);function xt(F){d[F]!==!0&&(n.enable(F),d[F]=!0)}function Wt(F){d[F]!==!1&&(n.disable(F),d[F]=!1)}function wt(F,Rt){return f[F]!==Rt?(n.bindFramebuffer(F,Rt),f[F]=Rt,i&&(F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Rt),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Rt)),!0):!1}function C(F,Rt){let q=x,bt=!1;if(F){q=g.get(Rt),q===void 0&&(q=[],g.set(Rt,q));let It=F.textures;if(q.length!==It.length||q[0]!==n.COLOR_ATTACHMENT0){for(let le=0,ye=It.length;le<ye;le++)q[le]=n.COLOR_ATTACHMENT0+le;q.length=It.length,bt=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,bt=!0);if(bt)if(e.isWebGL2)n.drawBuffers(q);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(q);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function gt(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let st={[_s]:n.FUNC_ADD,[Im]:n.FUNC_SUBTRACT,[Lm]:n.FUNC_REVERSE_SUBTRACT};if(i)st[Fu]=n.MIN,st[Ou]=n.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&(st[Fu]=F.MIN_EXT,st[Ou]=F.MAX_EXT)}let mt={[Dm]:n.ZERO,[Um]:n.ONE,[Nm]:n.SRC_COLOR,[gc]:n.SRC_ALPHA,[Hm]:n.SRC_ALPHA_SATURATE,[Bm]:n.DST_COLOR,[Fm]:n.DST_ALPHA,[km]:n.ONE_MINUS_SRC_COLOR,[xc]:n.ONE_MINUS_SRC_ALPHA,[zm]:n.ONE_MINUS_DST_COLOR,[Om]:n.ONE_MINUS_DST_ALPHA,[Gm]:n.CONSTANT_COLOR,[Vm]:n.ONE_MINUS_CONSTANT_COLOR,[Wm]:n.CONSTANT_ALPHA,[Xm]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(F,Rt,q,bt,It,le,ye,$e,In,Me){if(F===ri){p===!0&&(Wt(n.BLEND),p=!1);return}if(p===!1&&(xt(n.BLEND),p=!0),F!==Pm){if(F!==E||Me!==M){if((v!==_s||A!==_s)&&(n.blendEquation(n.FUNC_ADD),v=_s,A=_s),Me)switch(F){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ku:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ku:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,P=null,R=null,k=null,Q.set(0,0,0),_=0,E=F,M=Me}return}It=It||Rt,le=le||q,ye=ye||bt,(Rt!==v||It!==A)&&(n.blendEquationSeparate(st[Rt],st[It]),v=Rt,A=It),(q!==S||bt!==P||le!==R||ye!==k)&&(n.blendFuncSeparate(mt[q],mt[bt],mt[le],mt[ye]),S=q,P=bt,R=le,k=ye),($e.equals(Q)===!1||In!==_)&&(n.blendColor($e.r,$e.g,$e.b,In),Q.copy($e),_=In),E=F,M=!1}function Pt(F,Rt){F.side===ke?Wt(n.CULL_FACE):xt(n.CULL_FACE);let q=F.side===je;Rt&&(q=!q),Ct(q),F.blending===or&&F.transparent===!1?ot(ri):ot(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),a.setMask(F.colorWrite);let bt=F.stencilWrite;c.setTest(bt),bt&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),w(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(F){O!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),O=F)}function Nt(F){F!==Rm?(xt(n.CULL_FACE),F!==V&&(F===Uu?n.cullFace(n.BACK):F===Cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),V=F}function ie(F){F!==L&&(Y&&n.lineWidth(F),L=F)}function w(F,Rt,q){F?(xt(n.POLYGON_OFFSET_FILL),(Z!==Rt||H!==q)&&(n.polygonOffset(Rt,q),Z=Rt,H=q)):Wt(n.POLYGON_OFFSET_FILL)}function y(F){F?xt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function j(F){F===void 0&&(F=n.TEXTURE0+tt-1),J!==F&&(n.activeTexture(F),J=F)}function nt(F,Rt,q){q===void 0&&(J===null?q=n.TEXTURE0+tt-1:q=J);let bt=pt[q];bt===void 0&&(bt={type:void 0,texture:void 0},pt[q]=bt),(bt.type!==F||bt.texture!==Rt)&&(J!==q&&(n.activeTexture(q),J=q),n.bindTexture(F,Rt||yt[F]),bt.type=F,bt.texture=Rt)}function at(){let F=pt[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function U(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(F){rt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),rt.copy(F))}function Ht(F){ut.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ut.copy(F))}function ce(F,Rt){let q=u.get(Rt);q===void 0&&(q=new WeakMap,u.set(Rt,q));let bt=q.get(F);bt===void 0&&(bt=n.getUniformBlockIndex(Rt,F.name),q.set(F,bt))}function ee(F,Rt){let bt=u.get(Rt).get(F);h.get(Rt)!==bt&&(n.uniformBlockBinding(Rt,bt,F.__bindingPointIndex),h.set(Rt,bt))}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},J=null,pt={},f={},g=new WeakMap,x=[],m=null,p=!1,E=null,v=null,S=null,P=null,A=null,R=null,k=null,Q=new Vt(0,0,0),_=0,M=!1,O=null,V=null,L=null,Z=null,H=null,rt.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:xt,disable:Wt,bindFramebuffer:wt,drawBuffers:C,useProgram:gt,setBlending:ot,setMaterial:Pt,setFlipSided:Ct,setCullFace:Nt,setLineWidth:ie,setPolygonOffset:w,setScissorTest:y,activeTexture:j,bindTexture:nt,unbindTexture:at,compressedTexImage2D:U,compressedTexImage3D:ht,texImage2D:Xt,texImage3D:Bt,updateUBOMapping:ce,uniformBlockBinding:ee,texStorage2D:ct,texStorage3D:ue,texSubImage2D:lt,texSubImage3D:et,compressedTexSubImage2D:dt,compressedTexSubImage3D:At,scissor:zt,viewport:Ht,reset:be}}function ly(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,u=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,y){return g?new OffscreenCanvas(w,y):fa("canvas")}function m(w,y,j,nt){let at=1,U=ie(w);if((U.width>nt||U.height>nt)&&(at=nt/Math.max(U.width,U.height)),at<1||y===!0)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let ht=y?Sc:Math.floor,lt=ht(at*U.width),et=ht(at*U.height);d===void 0&&(d=x(lt,et));let dt=j?x(lt,et):d;return dt.width=lt,dt.height=et,dt.getContext("2d").drawImage(w,0,0,lt,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+lt+"x"+et+")."),dt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),w;return w}function p(w){let y=ie(w);return gd(y.width)&&gd(y.height)}function E(w){return a?!1:w.wrapS!==Vn||w.wrapT!==Vn||w.minFilter!==Ze&&w.minFilter!==_n}function v(w,y){return w.generateMipmaps&&y&&w.minFilter!==Ze&&w.minFilter!==_n}function S(w){n.generateMipmap(w)}function P(w,y,j,nt,at=!1){if(a===!1)return y;if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let U=y;if(y===n.RED&&(j===n.FLOAT&&(U=n.R32F),j===n.HALF_FLOAT&&(U=n.R16F),j===n.UNSIGNED_BYTE&&(U=n.R8)),y===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(U=n.R8UI),j===n.UNSIGNED_SHORT&&(U=n.R16UI),j===n.UNSIGNED_INT&&(U=n.R32UI),j===n.BYTE&&(U=n.R8I),j===n.SHORT&&(U=n.R16I),j===n.INT&&(U=n.R32I)),y===n.RG&&(j===n.FLOAT&&(U=n.RG32F),j===n.HALF_FLOAT&&(U=n.RG16F),j===n.UNSIGNED_BYTE&&(U=n.RG8)),y===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(U=n.RG8UI),j===n.UNSIGNED_SHORT&&(U=n.RG16UI),j===n.UNSIGNED_INT&&(U=n.RG32UI),j===n.BYTE&&(U=n.RG8I),j===n.SHORT&&(U=n.RG16I),j===n.INT&&(U=n.RG32I)),y===n.RGBA){let ht=at?ca:de.getTransfer(nt);j===n.FLOAT&&(U=n.RGBA32F),j===n.HALF_FLOAT&&(U=n.RGBA16F),j===n.UNSIGNED_BYTE&&(U=ht===xe?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function A(w,y,j){return v(w,j)===!0||w.isFramebufferTexture&&w.minFilter!==Ze&&w.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){return w===Ze||w===Bu||w===Or?n.NEAREST:n.LINEAR}function k(w){let y=w.target;y.removeEventListener("dispose",k),_(y),y.isVideoTexture&&u.delete(y)}function Q(w){let y=w.target;y.removeEventListener("dispose",Q),O(y)}function _(w){let y=i.get(w);if(y.__webglInit===void 0)return;let j=w.source,nt=f.get(j);if(nt){let at=nt[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&M(w),Object.keys(nt).length===0&&f.delete(j)}i.remove(w)}function M(w){let y=i.get(w);n.deleteTexture(y.__webglTexture);let j=w.source,nt=f.get(j);delete nt[y.__cacheKey],o.memory.textures--}function O(w){let y=i.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(y.__webglFramebuffer[nt]))for(let at=0;at<y.__webglFramebuffer[nt].length;at++)n.deleteFramebuffer(y.__webglFramebuffer[nt][at]);else n.deleteFramebuffer(y.__webglFramebuffer[nt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[nt])}else{if(Array.isArray(y.__webglFramebuffer))for(let nt=0;nt<y.__webglFramebuffer.length;nt++)n.deleteFramebuffer(y.__webglFramebuffer[nt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let nt=0;nt<y.__webglColorRenderbuffer.length;nt++)y.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[nt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let j=w.textures;for(let nt=0,at=j.length;nt<at;nt++){let U=i.get(j[nt]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),o.memory.textures--),i.remove(j[nt])}i.remove(w)}let V=0;function L(){V=0}function Z(){let w=V;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function H(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function tt(w,y){let j=i.get(w);if(w.isVideoTexture&&Ct(w),w.isRenderTargetTexture===!1&&w.version>0&&j.__version!==w.version){let nt=w.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(j,w,y);return}}e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+y)}function Y(w,y){let j=i.get(w);if(w.version>0&&j.__version!==w.version){ut(j,w,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+y)}function N(w,y){let j=i.get(w);if(w.version>0&&j.__version!==w.version){ut(j,w,y);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+y)}function X(w,y){let j=i.get(w);if(w.version>0&&j.__version!==w.version){Mt(j,w,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+y)}let J={[jr]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[yc]:n.MIRRORED_REPEAT},pt={[Ze]:n.NEAREST,[Bu]:n.NEAREST_MIPMAP_NEAREST,[Or]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[Il]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},Ot={[d0]:n.NEVER,[_0]:n.ALWAYS,[f0]:n.LESS,[If]:n.LEQUAL,[p0]:n.EQUAL,[x0]:n.GEQUAL,[m0]:n.GREATER,[g0]:n.NOTEQUAL};function z(w,y,j){if(y.type===ii&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===_n||y.magFilter===Il||y.magFilter===Or||y.magFilter===ys||y.minFilter===_n||y.minFilter===Il||y.minFilter===Or||y.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),j?(n.texParameteri(w,n.TEXTURE_WRAP_S,J[y.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,J[y.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,J[y.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,pt[y.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,pt[y.minFilter])):(n.texParameteri(w,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(w,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(y.wrapS!==Vn||y.wrapT!==Vn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(w,n.TEXTURE_MAG_FILTER,R(y.magFilter)),n.texParameteri(w,n.TEXTURE_MIN_FILTER,R(y.minFilter)),y.minFilter!==Ze&&y.minFilter!==_n&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ot[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ze||y.minFilter!==Or&&y.minFilter!==ys||y.type===ii&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===qn&&t.has("OES_texture_half_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function rt(w,y){let j=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",k));let nt=y.source,at=f.get(nt);at===void 0&&(at={},f.set(nt,at));let U=H(y);if(U!==w.__cacheKey){at[U]===void 0&&(at[U]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),at[U].usedTimes++;let ht=at[w.__cacheKey];ht!==void 0&&(at[w.__cacheKey].usedTimes--,ht.usedTimes===0&&M(y)),w.__cacheKey=U,w.__webglTexture=at[U].texture}return j}function ut(w,y,j){let nt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=n.TEXTURE_3D);let at=rt(w,y),U=y.source;e.bindTexture(nt,w.__webglTexture,n.TEXTURE0+j);let ht=i.get(U);if(U.version!==ht.__version||at===!0){e.activeTexture(n.TEXTURE0+j);let lt=de.getPrimaries(de.workingColorSpace),et=y.colorSpace===zi?null:de.getPrimaries(y.colorSpace),dt=y.colorSpace===zi||lt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let At=E(y)&&p(y.image)===!1,ct=m(y.image,At,!1,s.maxTextureSize);ct=Nt(y,ct);let ue=p(ct)||a,Xt=r.convert(y.format,y.colorSpace),Bt=r.convert(y.type),zt=P(y.internalFormat,Xt,Bt,y.colorSpace,y.isVideoTexture);z(nt,y,ue);let Ht,ce=y.mipmaps,ee=a&&y.isVideoTexture!==!0&&zt!==Cf,be=ht.__version===void 0||at===!0,F=U.dataReady,Rt=A(y,ct,ue);if(y.isDepthTexture)zt=n.DEPTH_COMPONENT,a?y.type===ii?zt=n.DEPTH_COMPONENT32F:y.type===Hi?zt=n.DEPTH_COMPONENT24:y.type===bs?zt=n.DEPTH24_STENCIL8:zt=n.DEPTH_COMPONENT16:y.type===ii&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Es&&zt===n.DEPTH_COMPONENT&&y.type!==gh&&y.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Hi,Bt=r.convert(y.type)),y.format===ur&&zt===n.DEPTH_COMPONENT&&(zt=n.DEPTH_STENCIL,y.type!==bs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=bs,Bt=r.convert(y.type))),be&&(ee?e.texStorage2D(n.TEXTURE_2D,1,zt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,zt,ct.width,ct.height,0,Xt,Bt,null));else if(y.isDataTexture)if(ce.length>0&&ue){ee&&be&&e.texStorage2D(n.TEXTURE_2D,Rt,zt,ce[0].width,ce[0].height);for(let q=0,bt=ce.length;q<bt;q++)Ht=ce[q],ee?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Ht.width,Ht.height,Xt,Bt,Ht.data):e.texImage2D(n.TEXTURE_2D,q,zt,Ht.width,Ht.height,0,Xt,Bt,Ht.data);y.generateMipmaps=!1}else ee?(be&&e.texStorage2D(n.TEXTURE_2D,Rt,zt,ct.width,ct.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,Xt,Bt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,zt,ct.width,ct.height,0,Xt,Bt,ct.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ee&&be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,zt,ce[0].width,ce[0].height,ct.depth);for(let q=0,bt=ce.length;q<bt;q++)Ht=ce[q],y.format!==Wn?Xt!==null?ee?F&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Ht.width,Ht.height,ct.depth,Xt,Ht.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,zt,Ht.width,Ht.height,ct.depth,0,Ht.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Ht.width,Ht.height,ct.depth,Xt,Bt,Ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,zt,Ht.width,Ht.height,ct.depth,0,Xt,Bt,Ht.data)}else{ee&&be&&e.texStorage2D(n.TEXTURE_2D,Rt,zt,ce[0].width,ce[0].height);for(let q=0,bt=ce.length;q<bt;q++)Ht=ce[q],y.format!==Wn?Xt!==null?ee?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Ht.width,Ht.height,Xt,Ht.data):e.compressedTexImage2D(n.TEXTURE_2D,q,zt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Ht.width,Ht.height,Xt,Bt,Ht.data):e.texImage2D(n.TEXTURE_2D,q,zt,Ht.width,Ht.height,0,Xt,Bt,Ht.data)}else if(y.isDataArrayTexture)ee?(be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,zt,ct.width,ct.height,ct.depth),F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Xt,Bt,ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,ct.width,ct.height,ct.depth,0,Xt,Bt,ct.data);else if(y.isData3DTexture)ee?(be&&e.texStorage3D(n.TEXTURE_3D,Rt,zt,ct.width,ct.height,ct.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Xt,Bt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,zt,ct.width,ct.height,ct.depth,0,Xt,Bt,ct.data);else if(y.isFramebufferTexture){if(be)if(ee)e.texStorage2D(n.TEXTURE_2D,Rt,zt,ct.width,ct.height);else{let q=ct.width,bt=ct.height;for(let It=0;It<Rt;It++)e.texImage2D(n.TEXTURE_2D,It,zt,q,bt,0,Xt,Bt,null),q>>=1,bt>>=1}}else if(ce.length>0&&ue){if(ee&&be){let q=ie(ce[0]);e.texStorage2D(n.TEXTURE_2D,Rt,zt,q.width,q.height)}for(let q=0,bt=ce.length;q<bt;q++)Ht=ce[q],ee?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Xt,Bt,Ht):e.texImage2D(n.TEXTURE_2D,q,zt,Xt,Bt,Ht);y.generateMipmaps=!1}else if(ee){if(be){let q=ie(ct);e.texStorage2D(n.TEXTURE_2D,Rt,zt,q.width,q.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Xt,Bt,ct)}else e.texImage2D(n.TEXTURE_2D,0,zt,Xt,Bt,ct);v(y,ue)&&S(nt),ht.__version=U.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Mt(w,y,j){if(y.image.length!==6)return;let nt=rt(w,y),at=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+j);let U=i.get(at);if(at.version!==U.__version||nt===!0){e.activeTexture(n.TEXTURE0+j);let ht=de.getPrimaries(de.workingColorSpace),lt=y.colorSpace===zi?null:de.getPrimaries(y.colorSpace),et=y.colorSpace===zi||ht===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let dt=y.isCompressedTexture||y.image[0].isCompressedTexture,At=y.image[0]&&y.image[0].isDataTexture,ct=[];for(let q=0;q<6;q++)!dt&&!At?ct[q]=m(y.image[q],!1,!0,s.maxCubemapSize):ct[q]=At?y.image[q].image:y.image[q],ct[q]=Nt(y,ct[q]);let ue=ct[0],Xt=p(ue)||a,Bt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),Ht=P(y.internalFormat,Bt,zt,y.colorSpace),ce=a&&y.isVideoTexture!==!0,ee=U.__version===void 0||nt===!0,be=at.dataReady,F=A(y,ue,Xt);z(n.TEXTURE_CUBE_MAP,y,Xt);let Rt;if(dt){ce&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,F,Ht,ue.width,ue.height);for(let q=0;q<6;q++){Rt=ct[q].mipmaps;for(let bt=0;bt<Rt.length;bt++){let It=Rt[bt];y.format!==Wn?Bt!==null?ce?be&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt,0,0,It.width,It.height,Bt,It.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt,Ht,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?be&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt,0,0,It.width,It.height,Bt,zt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt,Ht,It.width,It.height,0,Bt,zt,It.data)}}}else{if(Rt=y.mipmaps,ce&&ee){Rt.length>0&&F++;let q=ie(ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,F,Ht,q.width,q.height)}for(let q=0;q<6;q++)if(At){ce?be&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ct[q].width,ct[q].height,Bt,zt,ct[q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ht,ct[q].width,ct[q].height,0,Bt,zt,ct[q].data);for(let bt=0;bt<Rt.length;bt++){let le=Rt[bt].image[q].image;ce?be&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt+1,0,0,le.width,le.height,Bt,zt,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt+1,Ht,le.width,le.height,0,Bt,zt,le.data)}}else{ce?be&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Bt,zt,ct[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ht,Bt,zt,ct[q]);for(let bt=0;bt<Rt.length;bt++){let It=Rt[bt];ce?be&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt+1,0,0,Bt,zt,It.image[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,bt+1,Ht,Bt,zt,It.image[q])}}}v(y,Xt)&&S(n.TEXTURE_CUBE_MAP),U.__version=at.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function yt(w,y,j,nt,at,U){let ht=r.convert(j.format,j.colorSpace),lt=r.convert(j.type),et=P(j.internalFormat,ht,lt,j.colorSpace);if(!i.get(y).__hasExternalTextures){let At=Math.max(1,y.width>>U),ct=Math.max(1,y.height>>U);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,U,et,At,ct,y.depth,0,ht,lt,null):e.texImage2D(at,U,et,At,ct,0,ht,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),Pt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,at,i.get(j).__webglTexture,0,ot(y)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,at,i.get(j).__webglTexture,U),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(w,y,j){if(n.bindRenderbuffer(n.RENDERBUFFER,w),y.depthBuffer&&!y.stencilBuffer){let nt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(j||Pt(y)){let at=y.depthTexture;at&&at.isDepthTexture&&(at.type===ii?nt=n.DEPTH_COMPONENT32F:at.type===Hi&&(nt=n.DEPTH_COMPONENT24));let U=ot(y);Pt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,nt,y.width,y.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,U,nt,y.width,y.height)}else n.renderbufferStorage(n.RENDERBUFFER,nt,y.width,y.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,w)}else if(y.depthBuffer&&y.stencilBuffer){let nt=ot(y);j&&Pt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,y.width,y.height):Pt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,w)}else{let nt=y.textures;for(let at=0;at<nt.length;at++){let U=nt[at],ht=r.convert(U.format,U.colorSpace),lt=r.convert(U.type),et=P(U.internalFormat,ht,lt,U.colorSpace),dt=ot(y);j&&Pt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,et,y.width,y.height):Pt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,et,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,et,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),tt(y.depthTexture,0);let nt=i.get(y.depthTexture).__webglTexture,at=ot(y);if(y.depthTexture.format===Es)Pt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(y.depthTexture.format===ur)Pt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function wt(w){let y=i.get(w),j=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Wt(y.__webglFramebuffer,w)}else if(j){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]=n.createRenderbuffer(),xt(y.__webglDepthbuffer[nt],w,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=n.createRenderbuffer(),xt(y.__webglDepthbuffer,w,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function C(w,y,j){let nt=i.get(w);y!==void 0&&yt(nt.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&wt(w)}function gt(w){let y=w.texture,j=i.get(w),nt=i.get(y);w.addEventListener("dispose",Q);let at=w.textures,U=w.isWebGLCubeRenderTarget===!0,ht=at.length>1,lt=p(w)||a;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=y.version,o.memory.textures++),U){j.__webglFramebuffer=[];for(let et=0;et<6;et++)if(a&&y.mipmaps&&y.mipmaps.length>0){j.__webglFramebuffer[et]=[];for(let dt=0;dt<y.mipmaps.length;dt++)j.__webglFramebuffer[et][dt]=n.createFramebuffer()}else j.__webglFramebuffer[et]=n.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){j.__webglFramebuffer=[];for(let et=0;et<y.mipmaps.length;et++)j.__webglFramebuffer[et]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(ht)if(s.drawBuffers)for(let et=0,dt=at.length;et<dt;et++){let At=i.get(at[et]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&w.samples>0&&Pt(w)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let et=0;et<at.length;et++){let dt=at[et];j.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[et]);let At=r.convert(dt.format,dt.colorSpace),ct=r.convert(dt.type),ue=P(dt.internalFormat,At,ct,dt.colorSpace,w.isXRRenderTarget===!0),Xt=ot(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,ue,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,j.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(j.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),z(n.TEXTURE_CUBE_MAP,y,lt);for(let et=0;et<6;et++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)yt(j.__webglFramebuffer[et][dt],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt);else yt(j.__webglFramebuffer[et],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(y,lt)&&S(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){for(let et=0,dt=at.length;et<dt;et++){let At=at[et],ct=i.get(At);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),z(n.TEXTURE_2D,At,lt),yt(j.__webglFramebuffer,w,At,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,0),v(At,lt)&&S(n.TEXTURE_2D)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(a?et=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(et,nt.__webglTexture),z(et,y,lt),a&&y.mipmaps&&y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)yt(j.__webglFramebuffer[dt],w,y,n.COLOR_ATTACHMENT0,et,dt);else yt(j.__webglFramebuffer,w,y,n.COLOR_ATTACHMENT0,et,0);v(y,lt)&&S(et),e.unbindTexture()}w.depthBuffer&&wt(w)}function st(w){let y=p(w)||a,j=w.textures;for(let nt=0,at=j.length;nt<at;nt++){let U=j[nt];if(v(U,y)){let ht=w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,lt=i.get(U).__webglTexture;e.bindTexture(ht,lt),S(ht),e.unbindTexture()}}}function mt(w){if(a&&w.samples>0&&Pt(w)===!1){let y=w.textures,j=w.width,nt=w.height,at=n.COLOR_BUFFER_BIT,U=[],ht=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(w),et=y.length>1;if(et)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){U.push(n.COLOR_ATTACHMENT0+dt),w.depthBuffer&&U.push(ht);let At=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(At===!1&&(w.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),et&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[dt]),At===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ht]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ht])),et){let ct=i.get(y[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,j,nt,0,0,j,nt,at,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,U)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[dt]);let At=i.get(y[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function ot(w){return Math.min(s.maxSamples,w.samples)}function Pt(w){let y=i.get(w);return a&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(w){let y=o.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function Nt(w,y){let j=w.colorSpace,nt=w.format,at=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===bc||j!==Ji&&j!==zi&&(de.getTransfer(j)===xe?a===!1?t.has("EXT_sRGB")===!0&&nt===Wn?(w.format=bc,w.minFilter=_n,w.generateMipmaps=!1):y=pa.sRGBToLinear(y):(nt!==Wn||at!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),y}function ie(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=L,this.setTexture2D=tt,this.setTexture2DArray=Y,this.setTexture3D=N,this.setTextureCube=X,this.rebindTextures=C,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Pt}function cy(n,t,e){let i=e.isWebGL2;function s(r,o=zi){let a,l=de.getTransfer(o);if(r===Vi)return n.UNSIGNED_BYTE;if(r===Ef)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Sf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===n0)return n.BYTE;if(r===i0)return n.SHORT;if(r===gh)return n.UNSIGNED_SHORT;if(r===bf)return n.INT;if(r===Hi)return n.UNSIGNED_INT;if(r===ii)return n.FLOAT;if(r===qn)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===s0)return n.ALPHA;if(r===Wn)return n.RGBA;if(r===r0)return n.LUMINANCE;if(r===o0)return n.LUMINANCE_ALPHA;if(r===Es)return n.DEPTH_COMPONENT;if(r===ur)return n.DEPTH_STENCIL;if(r===bc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Tf)return n.RED;if(r===wf)return n.RED_INTEGER;if(r===a0)return n.RG;if(r===Af)return n.RG_INTEGER;if(r===Rf)return n.RGBA_INTEGER;if(r===Ll||r===Dl||r===Ul||r===Nl)if(l===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ll)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ll)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ul)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===zu||r===Hu||r===Gu||r===Vu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===zu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Cf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Wu||r===Xu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Wu)return l===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Xu)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===qu||r===Yu||r===Ku||r===$u||r===Zu||r===Ju||r===ju||r===Qu||r===td||r===ed||r===nd||r===id||r===sd||r===rd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===qu)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Yu)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ku)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$u)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zu)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ju)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ju)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qu)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===td)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ed)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===nd)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===id)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===sd)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===rd)return l===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===kl||r===od||r===ad)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===kl)return l===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===od)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ad)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===l0||r===ld||r===cd||r===hd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===kl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ld)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===cd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===hd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bs?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Fc=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Et=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},hy={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new He({extensions:{fragDepth:!0},vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Lt(new ve(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Bc=class extends Xi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Oc,m=e.getContextAttributes(),p=null,E=null,v=[],S=[],P=new it,A=null,R=new Je;R.layers.enable(1),R.viewport=new Te;let k=new Je;k.layers.enable(2),k.viewport=new Te;let Q=[R,k],_=new Fc;_.layers.enable(1),_.layers.enable(2);let M=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let rt=v[z];return rt===void 0&&(rt=new $r,v[z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(z){let rt=v[z];return rt===void 0&&(rt=new $r,v[z]=rt),rt.getGripSpace()},this.getHand=function(z){let rt=v[z];return rt===void 0&&(rt=new $r,v[z]=rt),rt.getHandSpace()};function V(z){let rt=S.indexOf(z.inputSource);if(rt===-1)return;let ut=v[rt];ut!==void 0&&(ut.update(z.inputSource,z.frame,c||o),ut.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Z);for(let z=0;z<v.length;z++){let rt=S[z];rt!==null&&(S[z]=null,v[z].disconnect(rt))}M=null,O=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,E=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let rt={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new tn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,ut=null,Mt=null;m.depth&&(Mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?ur:Es,ut=m.stencil?bs:Hi);let yt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new tn(d.textureWidth,d.textureHeight,{format:Wn,type:Vi,depthTexture:new ba(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let xt=t.properties.get(E);xt.__ignoreDepthValues=d.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Z(z){for(let rt=0;rt<z.removed.length;rt++){let ut=z.removed[rt],Mt=S.indexOf(ut);Mt>=0&&(S[Mt]=null,v[Mt].disconnect(ut))}for(let rt=0;rt<z.added.length;rt++){let ut=z.added[rt],Mt=S.indexOf(ut);if(Mt===-1){for(let xt=0;xt<v.length;xt++)if(xt>=S.length){S.push(ut),Mt=xt;break}else if(S[xt]===null){S[xt]=ut,Mt=xt;break}if(Mt===-1)break}let yt=v[Mt];yt&&yt.connect(ut)}}let H=new I,tt=new I;function Y(z,rt,ut){H.setFromMatrixPosition(rt.matrixWorld),tt.setFromMatrixPosition(ut.matrixWorld);let Mt=H.distanceTo(tt),yt=rt.projectionMatrix.elements,xt=ut.projectionMatrix.elements,Wt=yt[14]/(yt[10]-1),wt=yt[14]/(yt[10]+1),C=(yt[9]+1)/yt[5],gt=(yt[9]-1)/yt[5],st=(yt[8]-1)/yt[0],mt=(xt[8]+1)/xt[0],ot=Wt*st,Pt=Wt*mt,Ct=Mt/(-st+mt),Nt=Ct*-st;rt.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Nt),z.translateZ(Ct),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let ie=Wt+Ct,w=wt+Ct,y=ot-Nt,j=Pt+(Mt-Nt),nt=C*wt/w*ie,at=gt*wt/w*ie;z.projectionMatrix.makePerspective(y,j,nt,at,ie,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function N(z,rt){rt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(rt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;x.texture!==null&&(z.near=x.depthNear,z.far=x.depthFar),_.near=k.near=R.near=z.near,_.far=k.far=R.far=z.far,(M!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,O=_.far,R.near=M,R.far=O,k.near=M,k.far=O,R.updateProjectionMatrix(),k.updateProjectionMatrix(),z.updateProjectionMatrix());let rt=z.parent,ut=_.cameras;N(_,rt);for(let Mt=0;Mt<ut.length;Mt++)N(ut[Mt],rt);ut.length===2?Y(_,R,k):_.projectionMatrix.copy(R.projectionMatrix),X(z,_,rt)};function X(z,rt,ut){ut===null?z.matrix.copy(rt.matrixWorld):(z.matrix.copy(ut.matrixWorld),z.matrix.invert(),z.matrix.multiply(rt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(rt.projectionMatrix),z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ec*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null};let J=null;function pt(z,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Mt=!1;ut.length!==_.cameras.length&&(_.cameras.length=0,Mt=!0);for(let xt=0;xt<ut.length;xt++){let Wt=ut[xt],wt=null;if(f!==null)wt=f.getViewport(Wt);else{let gt=u.getViewSubImage(d,Wt);wt=gt.viewport,xt===0&&(t.setRenderTargetTextures(E,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(E))}let C=Q[xt];C===void 0&&(C=new Je,C.layers.enable(xt),C.viewport=new Te,Q[xt]=C),C.matrix.fromArray(Wt.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(Wt.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(wt.x,wt.y,wt.width,wt.height),xt===0&&(_.matrix.copy(C.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Mt===!0&&_.cameras.push(C)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let xt=u.getDepthInformation(ut[0]);xt&&xt.isValid&&xt.texture&&x.init(t,xt,s.renderState)}}for(let ut=0;ut<v.length;ut++){let Mt=S[ut],yt=v[ut];Mt!==null&&yt!==void 0&&yt.update(Mt,rt,c||o)}x.render(t,_),J&&J(z,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let Ot=new kf;Ot.setAnimationLoop(pt),this.setAnimationLoop=function(z){J=z},this.dispose=function(){}}},gs=new yn,fy=new he;function py(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Nf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),v=E.envMap,S=E.envMapRotation;if(v&&(m.envMap.value=v,gs.copy(S),gs.x*=-1,gs.y*=-1,gs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(gs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let P=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*P,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function my(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,v){let S=v.program;i.uniformBlockBinding(E,S)}function c(E,v){let S=s[E.id];S===void 0&&(g(E),S=h(E),s[E.id]=S,E.addEventListener("dispose",m));let P=v.program;i.updateUBOMapping(E,P);let A=t.render.frame;r[E.id]!==A&&(d(E),r[E.id]=A)}function h(E){let v=u();E.__bindingPointIndex=v;let S=n.createBuffer(),P=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let v=s[E.id],S=E.uniforms,P=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,R=S.length;A<R;A++){let k=Array.isArray(S[A])?S[A]:[S[A]];for(let Q=0,_=k.length;Q<_;Q++){let M=k[Q];if(f(M,A,Q,P)===!0){let O=M.__offset,V=Array.isArray(M.value)?M.value:[M.value],L=0;for(let Z=0;Z<V.length;Z++){let H=V[Z],tt=x(H);typeof H=="number"||typeof H=="boolean"?(M.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,O+L,M.__data)):H.isMatrix3?(M.__data[0]=H.elements[0],M.__data[1]=H.elements[1],M.__data[2]=H.elements[2],M.__data[3]=0,M.__data[4]=H.elements[3],M.__data[5]=H.elements[4],M.__data[6]=H.elements[5],M.__data[7]=0,M.__data[8]=H.elements[6],M.__data[9]=H.elements[7],M.__data[10]=H.elements[8],M.__data[11]=0):(H.toArray(M.__data,L),L+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,v,S,P){let A=E.value,R=v+"_"+S;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let k=P[R];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return P[R]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function g(E){let v=E.uniforms,S=0,P=16;for(let R=0,k=v.length;R<k;R++){let Q=Array.isArray(v[R])?v[R]:[v[R]];for(let _=0,M=Q.length;_<M;_++){let O=Q[_],V=Array.isArray(O.value)?O.value:[O.value];for(let L=0,Z=V.length;L<Z;L++){let H=V[L],tt=x(H),Y=S%P;Y!==0&&P-Y<tt.boundary&&(S+=P-Y),O.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=tt.storage}}}let A=S%P;return A>0&&(S+=P-A),E.__size=S,E.__cache={},this}function x(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){let v=E.target;v.removeEventListener("dispose",m);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var no=class{constructor(t={}){let{canvas:e=y0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this._useLegacyLights=!1,this.toneMapping=Gi,this.toneMappingExposure=1;let v=this,S=!1,P=0,A=0,R=null,k=-1,Q=null,_=new Te,M=new Te,O=null,V=new Vt(0),L=0,Z=e.width,H=e.height,tt=1,Y=null,N=null,X=new Te(0,0,Z,H),J=new Te(0,0,Z,H),pt=!1,Ot=new eo,z=!1,rt=!1,ut=null,Mt=new he,yt=new it,xt=new I,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function wt(){return R===null?tt:1}let C=i;function gt(T,B){for(let K=0;K<T.length;K++){let $=T[K],W=e.getContext($,B);if(W!==null)return W}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ch}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),C===null){let B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),C=gt(B,T),C===null)throw gt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let st,mt,ot,Pt,Ct,Nt,ie,w,y,j,nt,at,U,ht,lt,et,dt,At,ct,ue,Xt,Bt,zt,Ht;function ce(){st=new I_(C),mt=new T_(C,st,t),st.init(mt),Bt=new cy(C,st,mt),ot=new ay(C,st,mt),Pt=new U_(C),Ct=new $v,Nt=new ly(C,st,ot,Ct,mt,Bt,Pt),ie=new A_(v),w=new P_(v),y=new z0(C,mt),zt=new E_(C,st,y,mt),j=new L_(C,y,Pt,zt),nt=new O_(C,j,y,Pt),ct=new F_(C,mt,Nt),et=new w_(Ct),at=new Kv(v,ie,w,st,mt,zt,et),U=new py(v,Ct),ht=new Jv,lt=new iy(st,mt),At=new b_(v,ie,w,ot,nt,d,l),dt=new oy(v,nt,mt),Ht=new my(C,Pt,mt,ot),ue=new S_(C,st,Pt,mt),Xt=new D_(C,st,Pt,mt),Pt.programs=at.programs,v.capabilities=mt,v.extensions=st,v.properties=Ct,v.renderLists=ht,v.shadowMap=dt,v.state=ot,v.info=Pt}ce();let ee=new Bc(v,C);this.xr=ee,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(T){T!==void 0&&(tt=T,this.setSize(Z,H,!1))},this.getSize=function(T){return T.set(Z,H)},this.setSize=function(T,B,K=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,H=B,e.width=Math.floor(T*tt),e.height=Math.floor(B*tt),K===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Z*tt,H*tt).floor()},this.setDrawingBufferSize=function(T,B,K){Z=T,H=B,tt=K,e.width=Math.floor(T*K),e.height=Math.floor(B*K),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(X)},this.setViewport=function(T,B,K,$){T.isVector4?X.set(T.x,T.y,T.z,T.w):X.set(T,B,K,$),ot.viewport(_.copy(X).multiplyScalar(tt).round())},this.getScissor=function(T){return T.copy(J)},this.setScissor=function(T,B,K,$){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,B,K,$),ot.scissor(M.copy(J).multiplyScalar(tt).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(T){ot.setScissorTest(pt=T)},this.setOpaqueSort=function(T){Y=T},this.setTransparentSort=function(T){N=T},this.getClearColor=function(T){return T.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(T=!0,B=!0,K=!0){let $=0;if(T){let W=!1;if(R!==null){let Ut=R.texture.format;W=Ut===Rf||Ut===Af||Ut===wf}if(W){let Ut=R.texture.type,Gt=Ut===Vi||Ut===Hi||Ut===gh||Ut===bs||Ut===Ef||Ut===Sf,Yt=At.getClearColor(),$t=At.getClearAlpha(),ae=Yt.r,Qt=Yt.g,ne=Yt.b;Gt?(f[0]=ae,f[1]=Qt,f[2]=ne,f[3]=$t,C.clearBufferuiv(C.COLOR,0,f)):(g[0]=ae,g[1]=Qt,g[2]=ne,g[3]=$t,C.clearBufferiv(C.COLOR,0,g))}else $|=C.COLOR_BUFFER_BIT}B&&($|=C.DEPTH_BUFFER_BIT),K&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),ht.dispose(),lt.dispose(),Ct.dispose(),ie.dispose(),w.dispose(),nt.dispose(),zt.dispose(),Ht.dispose(),at.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",In),ee.removeEventListener("sessionend",Me),ut&&(ut.dispose(),ut=null),fn.stop()};function be(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=Pt.autoReset,B=dt.enabled,K=dt.autoUpdate,$=dt.needsUpdate,W=dt.type;ce(),Pt.autoReset=T,dt.enabled=B,dt.autoUpdate=K,dt.needsUpdate=$,dt.type=W}function Rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function q(T){let B=T.target;B.removeEventListener("dispose",q),bt(B)}function bt(T){It(T),Ct.remove(T)}function It(T){let B=Ct.get(T).programs;B!==void 0&&(B.forEach(function(K){at.releaseProgram(K)}),T.isShaderMaterial&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,K,$,W,Ut){B===null&&(B=Wt);let Gt=W.isMesh&&W.matrixWorld.determinant()<0,Yt=Em(T,B,K,$,W);ot.setMaterial($,Gt);let $t=K.index,ae=1;if($.wireframe===!0){if($t=j.getWireframeAttribute(K),$t===void 0)return;ae=2}let Qt=K.drawRange,ne=K.attributes.position,Ne=Qt.start*ae,Tn=(Qt.start+Qt.count)*ae;Ut!==null&&(Ne=Math.max(Ne,Ut.start*ae),Tn=Math.min(Tn,(Ut.start+Ut.count)*ae)),$t!==null?(Ne=Math.max(Ne,0),Tn=Math.min(Tn,$t.count)):ne!=null&&(Ne=Math.max(Ne,0),Tn=Math.min(Tn,ne.count));let qe=Tn-Ne;if(qe<0||qe===1/0)return;zt.setup(W,$,Yt,K,$t);let mi,Pe=ue;if($t!==null&&(mi=y.get($t),Pe=Xt,Pe.setIndex(mi)),W.isMesh)$.wireframe===!0?(ot.setLineWidth($.wireframeLinewidth*wt()),Pe.setMode(C.LINES)):Pe.setMode(C.TRIANGLES);else if(W.isLine){let se=$.linewidth;se===void 0&&(se=1),ot.setLineWidth(se*wt()),W.isLineSegments?Pe.setMode(C.LINES):W.isLineLoop?Pe.setMode(C.LINE_LOOP):Pe.setMode(C.LINE_STRIP)}else W.isPoints?Pe.setMode(C.POINTS):W.isSprite&&Pe.setMode(C.TRIANGLES);if(W.isBatchedMesh)Pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Pe.renderInstances(Ne,qe,W.count);else if(K.isInstancedBufferGeometry){let se=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Al=Math.min(K.instanceCount,se);Pe.renderInstances(Ne,qe,Al)}else Pe.render(Ne,qe)};function le(T,B,K){T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,Ro(T,B,K),T.side=oi,T.needsUpdate=!0,Ro(T,B,K),T.side=ke):Ro(T,B,K)}this.compile=function(T,B,K=null){K===null&&(K=T),m=lt.get(K),m.init(),E.push(m),K.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),T!==K&&T.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights(v._useLegacyLights);let $=new Set;return T.traverse(function(W){let Ut=W.material;if(Ut)if(Array.isArray(Ut))for(let Gt=0;Gt<Ut.length;Gt++){let Yt=Ut[Gt];le(Yt,K,W),$.add(Yt)}else le(Ut,K,W),$.add(Ut)}),E.pop(),m=null,$},this.compileAsync=function(T,B,K=null){let $=this.compile(T,B,K);return new Promise(W=>{function Ut(){if($.forEach(function(Gt){Ct.get(Gt).currentProgram.isReady()&&$.delete(Gt)}),$.size===0){W(T);return}setTimeout(Ut,10)}st.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ye=null;function $e(T){ye&&ye(T)}function In(){fn.stop()}function Me(){fn.start()}let fn=new kf;fn.setAnimationLoop($e),typeof self!="undefined"&&fn.setContext(self),this.setAnimationLoop=function(T){ye=T,ee.setAnimationLoop(T),T===null?fn.stop():fn.start()},ee.addEventListener("sessionstart",In),ee.addEventListener("sessionend",Me),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(B),B=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,R),m=lt.get(T,E.length),m.init(),E.push(m),Mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ot.setFromProjectionMatrix(Mt),rt=this.localClippingEnabled,z=et.init(this.clippingPlanes,rt),x=ht.get(T,p.length),x.init(),p.push(x),ei(T,B,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(Y,N),this.info.render.frame++,z===!0&&et.beginShadows();let K=m.state.shadowsArray;if(dt.render(K,T,B),z===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1)&&At.render(x,T),m.setupLights(v._useLegacyLights),B.isArrayCamera){let $=B.cameras;for(let W=0,Ut=$.length;W<Ut;W++){let Gt=$[W];Au(x,T,Gt,Gt.viewport)}}else Au(x,T,B);R!==null&&(Nt.updateMultisampleRenderTarget(R),Nt.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,B),zt.resetDefaultState(),k=-1,Q=null,E.pop(),E.length>0?m=E[E.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ei(T,B,K,$){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ot.intersectsSprite(T)){$&&xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let Gt=nt.update(T),Yt=T.material;Yt.visible&&x.push(T,Gt,Yt,K,xt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ot.intersectsObject(T))){let Gt=nt.update(T),Yt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xt.copy(T.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),xt.copy(Gt.boundingSphere.center)),xt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(Yt)){let $t=Gt.groups;for(let ae=0,Qt=$t.length;ae<Qt;ae++){let ne=$t[ae],Ne=Yt[ne.materialIndex];Ne&&Ne.visible&&x.push(T,Gt,Ne,K,xt.z,ne)}}else Yt.visible&&x.push(T,Gt,Yt,K,xt.z,null)}}let Ut=T.children;for(let Gt=0,Yt=Ut.length;Gt<Yt;Gt++)ei(Ut[Gt],B,K,$)}function Au(T,B,K,$){let W=T.opaque,Ut=T.transmissive,Gt=T.transparent;m.setupLightsView(K),z===!0&&et.setGlobalState(v.clippingPlanes,K),Ut.length>0&&bm(W,Ut,B,K),$&&ot.viewport(_.copy($)),W.length>0&&Ao(W,B,K),Ut.length>0&&Ao(Ut,B,K),Gt.length>0&&Ao(Gt,B,K),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function bm(T,B,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;let Ut=mt.isWebGL2;ut===null&&(ut=new tn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")?qn:Vi,minFilter:ys,samples:Ut?4:0})),v.getDrawingBufferSize(yt),Ut?ut.setSize(yt.x,yt.y):ut.setSize(Sc(yt.x),Sc(yt.y));let Gt=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(V),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let Yt=v.toneMapping;v.toneMapping=Gi,Ao(T,K,$),Nt.updateMultisampleRenderTarget(ut),Nt.updateRenderTargetMipmap(ut);let $t=!1;for(let ae=0,Qt=B.length;ae<Qt;ae++){let ne=B[ae],Ne=ne.object,Tn=ne.geometry,qe=ne.material,mi=ne.group;if(qe.side===ke&&Ne.layers.test($.layers)){let Pe=qe.side;qe.side=je,qe.needsUpdate=!0,Ru(Ne,K,$,Tn,qe,mi),qe.side=Pe,qe.needsUpdate=!0,$t=!0}}$t===!0&&(Nt.updateMultisampleRenderTarget(ut),Nt.updateRenderTargetMipmap(ut)),v.setRenderTarget(Gt),v.setClearColor(V,L),v.toneMapping=Yt}function Ao(T,B,K){let $=B.isScene===!0?B.overrideMaterial:null;for(let W=0,Ut=T.length;W<Ut;W++){let Gt=T[W],Yt=Gt.object,$t=Gt.geometry,ae=$===null?Gt.material:$,Qt=Gt.group;Yt.layers.test(K.layers)&&Ru(Yt,B,K,$t,ae,Qt)}}function Ru(T,B,K,$,W,Ut){T.onBeforeRender(v,B,K,$,W,Ut),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(v,B,K,$,T,Ut),W.transparent===!0&&W.side===ke&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,v.renderBufferDirect(K,B,$,W,T,Ut),W.side=oi,W.needsUpdate=!0,v.renderBufferDirect(K,B,$,W,T,Ut),W.side=ke):v.renderBufferDirect(K,B,$,W,T,Ut),T.onAfterRender(v,B,K,$,W,Ut)}function Ro(T,B,K){B.isScene!==!0&&(B=Wt);let $=Ct.get(T),W=m.state.lights,Ut=m.state.shadowsArray,Gt=W.state.version,Yt=at.getParameters(T,W.state,Ut,B,K),$t=at.getProgramCacheKey(Yt),ae=$.programs;$.environment=T.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(T.isMeshStandardMaterial?w:ie).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,ae===void 0&&(T.addEventListener("dispose",q),ae=new Map,$.programs=ae);let Qt=ae.get($t);if(Qt!==void 0){if($.currentProgram===Qt&&$.lightsStateVersion===Gt)return Pu(T,Yt),Qt}else Yt.uniforms=at.getUniforms(T),T.onBuild(K,Yt,v),T.onBeforeCompile(Yt,v),Qt=at.acquireProgram(Yt,$t),ae.set($t,Qt),$.uniforms=Yt.uniforms;let ne=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ne.clippingPlanes=et.uniform),Pu(T,Yt),$.needsLights=Tm(T),$.lightsStateVersion=Gt,$.needsLights&&(ne.ambientLightColor.value=W.state.ambient,ne.lightProbe.value=W.state.probe,ne.directionalLights.value=W.state.directional,ne.directionalLightShadows.value=W.state.directionalShadow,ne.spotLights.value=W.state.spot,ne.spotLightShadows.value=W.state.spotShadow,ne.rectAreaLights.value=W.state.rectArea,ne.ltc_1.value=W.state.rectAreaLTC1,ne.ltc_2.value=W.state.rectAreaLTC2,ne.pointLights.value=W.state.point,ne.pointLightShadows.value=W.state.pointShadow,ne.hemisphereLights.value=W.state.hemi,ne.directionalShadowMap.value=W.state.directionalShadowMap,ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ne.spotShadowMap.value=W.state.spotShadowMap,ne.spotLightMatrix.value=W.state.spotLightMatrix,ne.spotLightMap.value=W.state.spotLightMap,ne.pointShadowMap.value=W.state.pointShadowMap,ne.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Qt,$.uniformsList=null,Qt}function Cu(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=lr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Pu(T,B){let K=Ct.get(T);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Em(T,B,K,$,W){B.isScene!==!0&&(B=Wt),Nt.resetTextureUnits();let Ut=B.fog,Gt=$.isMeshStandardMaterial?B.environment:null,Yt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ji,$t=($.isMeshStandardMaterial?w:ie).get($.envMap||Gt),ae=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ne=!!K.morphAttributes.position,Ne=!!K.morphAttributes.normal,Tn=!!K.morphAttributes.color,qe=Gi;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(qe=v.toneMapping);let mi=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Pe=mi!==void 0?mi.length:0,se=Ct.get($),Al=m.state.lights;if(z===!0&&(rt===!0||T!==Q)){let Ln=T===Q&&$.id===k;et.setState($,T,Ln)}let Ee=!1;$.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Al.state.version||se.outputColorSpace!==Yt||W.isBatchedMesh&&se.batching===!1||!W.isBatchedMesh&&se.batching===!0||W.isInstancedMesh&&se.instancing===!1||!W.isInstancedMesh&&se.instancing===!0||W.isSkinnedMesh&&se.skinning===!1||!W.isSkinnedMesh&&se.skinning===!0||W.isInstancedMesh&&se.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&se.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&se.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&se.instancingMorph===!1&&W.morphTexture!==null||se.envMap!==$t||$.fog===!0&&se.fog!==Ut||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==et.numPlanes||se.numIntersection!==et.numIntersection)||se.vertexAlphas!==ae||se.vertexTangents!==Qt||se.morphTargets!==ne||se.morphNormals!==Ne||se.morphColors!==Tn||se.toneMapping!==qe||mt.isWebGL2===!0&&se.morphTargetsCount!==Pe)&&(Ee=!0):(Ee=!0,se.__version=$.version);let cs=se.currentProgram;Ee===!0&&(cs=Ro($,B,W));let Iu=!1,Fr=!1,Rl=!1,an=cs.getUniforms(),hs=se.uniforms;if(ot.useProgram(cs.program)&&(Iu=!0,Fr=!0,Rl=!0),$.id!==k&&(k=$.id,Fr=!0),Iu||Q!==T){an.setValue(C,"projectionMatrix",T.projectionMatrix),an.setValue(C,"viewMatrix",T.matrixWorldInverse);let Ln=an.map.cameraPosition;Ln!==void 0&&Ln.setValue(C,xt.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&an.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&an.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Fr=!0,Rl=!0)}if(W.isSkinnedMesh){an.setOptional(C,W,"bindMatrix"),an.setOptional(C,W,"bindMatrixInverse");let Ln=W.skeleton;Ln&&(mt.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),an.setValue(C,"boneTexture",Ln.boneTexture,Nt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(an.setOptional(C,W,"batchingTexture"),an.setValue(C,"batchingTexture",W._matricesTexture,Nt));let Cl=K.morphAttributes;if((Cl.position!==void 0||Cl.normal!==void 0||Cl.color!==void 0&&mt.isWebGL2===!0)&&ct.update(W,K,cs),(Fr||se.receiveShadow!==W.receiveShadow)&&(se.receiveShadow=W.receiveShadow,an.setValue(C,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(hs.envMap.value=$t,hs.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),Fr&&(an.setValue(C,"toneMappingExposure",v.toneMappingExposure),se.needsLights&&Sm(hs,Rl),Ut&&$.fog===!0&&U.refreshFogUniforms(hs,Ut),U.refreshMaterialUniforms(hs,$,tt,H,ut),lr.upload(C,Cu(se),hs,Nt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(lr.upload(C,Cu(se),hs,Nt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&an.setValue(C,"center",W.center),an.setValue(C,"modelViewMatrix",W.modelViewMatrix),an.setValue(C,"normalMatrix",W.normalMatrix),an.setValue(C,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Ln=$.uniformsGroups;for(let Pl=0,wm=Ln.length;Pl<wm;Pl++)if(mt.isWebGL2){let Lu=Ln[Pl];Ht.update(Lu,cs),Ht.bind(Lu,cs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return cs}function Sm(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Tm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,B,K){Ct.get(T.texture).__webglTexture=B,Ct.get(T.depthTexture).__webglTexture=K;let $=Ct.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=K===void 0,$.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let K=Ct.get(T);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,K=0){R=T,P=B,A=K;let $=!0,W=null,Ut=!1,Gt=!1;if(T){let $t=Ct.get(T);$t.__useDefaultFramebuffer!==void 0?(ot.bindFramebuffer(C.FRAMEBUFFER,null),$=!1):$t.__webglFramebuffer===void 0?Nt.setupRenderTarget(T):$t.__hasExternalTextures&&Nt.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);let ae=T.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Gt=!0);let Qt=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qt[B])?W=Qt[B][K]:W=Qt[B],Ut=!0):mt.isWebGL2&&T.samples>0&&Nt.useMultisampledRTT(T)===!1?W=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(Qt)?W=Qt[K]:W=Qt,_.copy(T.viewport),M.copy(T.scissor),O=T.scissorTest}else _.copy(X).multiplyScalar(tt).floor(),M.copy(J).multiplyScalar(tt).floor(),O=pt;if(ot.bindFramebuffer(C.FRAMEBUFFER,W)&&mt.drawBuffers&&$&&ot.drawBuffers(T,W),ot.viewport(_),ot.scissor(M),ot.setScissorTest(O),Ut){let $t=Ct.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,$t.__webglTexture,K)}else if(Gt){let $t=Ct.get(T.texture),ae=B||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,$t.__webglTexture,K||0,ae)}k=-1},this.readRenderTargetPixels=function(T,B,K,$,W,Ut,Gt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(Yt=Yt[Gt]),Yt){ot.bindFramebuffer(C.FRAMEBUFFER,Yt);try{let $t=T.texture,ae=$t.format,Qt=$t.type;if(ae!==Wn&&Bt.convert(ae)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ne=Qt===qn&&(st.has("EXT_color_buffer_half_float")||mt.isWebGL2&&st.has("EXT_color_buffer_float"));if(Qt!==Vi&&Bt.convert(Qt)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Qt===ii&&(mt.isWebGL2||st.has("OES_texture_float")||st.has("WEBGL_color_buffer_float")))&&!ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-$&&K>=0&&K<=T.height-W&&C.readPixels(B,K,$,W,Bt.convert(ae),Bt.convert(Qt),Ut)}finally{let $t=R!==null?Ct.get(R).__webglFramebuffer:null;ot.bindFramebuffer(C.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(T,B,K=0){let $=Math.pow(2,-K),W=Math.floor(B.image.width*$),Ut=Math.floor(B.image.height*$);Nt.setTexture2D(B,0),C.copyTexSubImage2D(C.TEXTURE_2D,K,0,0,T.x,T.y,W,Ut),ot.unbindTexture()},this.copyTextureToTexture=function(T,B,K,$=0){let W=B.image.width,Ut=B.image.height,Gt=Bt.convert(K.format),Yt=Bt.convert(K.type);Nt.setTexture2D(K,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,K.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,K.unpackAlignment),B.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,$,T.x,T.y,W,Ut,Gt,Yt,B.image.data):B.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,$,T.x,T.y,B.mipmaps[0].width,B.mipmaps[0].height,Gt,B.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,$,T.x,T.y,Gt,Yt,B.image),$===0&&K.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),ot.unbindTexture()},this.copyTextureToTexture3D=function(T,B,K,$,W=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ut=Math.round(T.max.x-T.min.x),Gt=Math.round(T.max.y-T.min.y),Yt=T.max.z-T.min.z+1,$t=Bt.convert($.format),ae=Bt.convert($.type),Qt;if($.isData3DTexture)Nt.setTexture3D($,0),Qt=C.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)Nt.setTexture2DArray($,0),Qt=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,$.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,$.unpackAlignment);let ne=C.getParameter(C.UNPACK_ROW_LENGTH),Ne=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Tn=C.getParameter(C.UNPACK_SKIP_PIXELS),qe=C.getParameter(C.UNPACK_SKIP_ROWS),mi=C.getParameter(C.UNPACK_SKIP_IMAGES),Pe=K.isCompressedTexture?K.mipmaps[W]:K.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Pe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Pe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,T.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,T.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,T.min.z),K.isDataTexture||K.isData3DTexture?C.texSubImage3D(Qt,W,B.x,B.y,B.z,Ut,Gt,Yt,$t,ae,Pe.data):$.isCompressedArrayTexture?C.compressedTexSubImage3D(Qt,W,B.x,B.y,B.z,Ut,Gt,Yt,$t,Pe.data):C.texSubImage3D(Qt,W,B.x,B.y,B.z,Ut,Gt,Yt,$t,ae,Pe),C.pixelStorei(C.UNPACK_ROW_LENGTH,ne),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ne),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Tn),C.pixelStorei(C.UNPACK_SKIP_ROWS,qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,mi),W===0&&$.generateMipmaps&&C.generateMipmap(Qt),ot.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?Nt.setTextureCube(T,0):T.isData3DTexture?Nt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Nt.setTexture2DArray(T,0):Nt.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){P=0,A=0,R=null,ot.reset(),zt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===xh?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===Ha?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},zc=class extends no{};zc.prototype.isWebGL1Renderer=!0;var Ea=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var io=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Df("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new I,Sa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Kn=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,Vr=new I,Qs=new I,tr=new I,er=new it,Wr=new it,Gf=new he,Zo=new I,Xr=new I,Jo=new I,nf=new it,hc=new it,sf=new it,Ae=class extends en{constructor(t=new Kn){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hc(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Sa(i,3,0,!1)),js.setAttribute("uv",new Sa(i,2,3,!1))}this.geometry=js,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),Gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-tr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;jo(Zo.set(-.5,-.5,0),tr,o,Qs,s,r),jo(Xr.set(.5,-.5,0),tr,o,Qs,s,r),jo(Jo.set(.5,.5,0),tr,o,Qs,s,r),nf.set(0,0),hc.set(1,0),sf.set(1,1);let a=t.ray.intersectTriangle(Zo,Xr,Jo,!1,Vr);if(a===null&&(jo(Xr.set(-.5,.5,0),tr,o,Qs,s,r),hc.set(0,1),a=t.ray.intersectTriangle(Zo,Jo,Xr,!1,Vr),a===null))return;let l=t.ray.origin.distanceTo(Vr);l<t.near||l>t.far||e.push({distance:l,point:Vr.clone(),uv:Ms.getInterpolation(Vr,Zo,Xr,Jo,nf,hc,sf,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jo(n,t,e,i,s,r){er.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Wr.x=r*er.x-s*er.y,Wr.y=s*er.x+r*er.y):Wr.copy(er),n.copy(t),n.x+=Wr.x,n.y+=Wr.y,n.applyMatrix4(Gf)}var Gc=class extends vn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ze,h=Ze,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ta=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new he,rf=new he,Qo=[],of=new Yn,gy=new he,qr=new Lt,Yr=new qi,Ss=class extends Lt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),of.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Yr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),rf.multiplyMatrices(i,nr),qr.matrixWorld=rf,qr.raycast(t,Qo);for(let o=0,a=Qo.length;o<a;o++){let l=Qo[o];l.instanceId=r,l.object=this,e.push(l)}Qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gc(new Float32Array(s*this.count),s,this.count,Tf,ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var so=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},af=new he,Vc=new Qr,ta=new qi,ea=new I,wa=class extends en{constructor(t=new we,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;af.copy(s).invert(),Vc.copy(t.ray).applyMatrix4(af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);ea.fromBufferAttribute(u,m),lf(ea,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)ea.fromBufferAttribute(u,g),lf(ea,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lf(n,t,e,i,s,r,o){let a=Vc.distanceSqToPoint(n);if(a<e){let l=new I;Vc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var Yi=class extends vn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new I,s=[],r=[],o=[],a=new I,l=new he;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ke(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ro=class extends Un{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wc=class extends ro{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var na=new I,uc=new vh,dc=new vh,fc=new vh,Ki=class extends Un{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),c=na);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),uc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),dc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),fc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(uc.calc(l),dc.calc(l),fc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function xy(n,t){let e=1-n;return e*e*t}function _y(n,t){return 2*(1-n)*n*t}function vy(n,t){return n*n*t}function Zr(n,t,e,i){return xy(n,t)+_y(n,e)+vy(n,i)}function yy(n,t){let e=1-n;return e*e*e*t}function My(n,t){let e=1-n;return 3*e*e*n*t}function by(n,t){return 3*(1-n)*n*n*t}function Ey(n,t){return n*n*n*t}function Jr(n,t,e,i,s){return yy(n,t)+My(n,e)+by(n,i)+Ey(n,s)}var Aa=class extends Un{constructor(t=new it,e=new it,i=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xc=class extends Un{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends Un{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Un{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Un{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pr=class extends Un{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(cf(a,l.x,c.x,h.x,u.x),cf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:Ki,CubicBezierCurve:Aa,CubicBezierCurve3:Xc,EllipseCurve:ro,LineCurve:Ra,LineCurve3:qc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:pr,SplineCurve:Pa}),Yc=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ia[s.type]().fromJSON(s))}return this}},La=class extends Yc{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ra(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ca(this.currentPoint.clone(),new it(t,e),new it(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Aa(this.currentPoint.clone(),new it(t,e),new it(i,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Pa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ro(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$i=class n extends we{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new it,f=new I,g=new I,x=new I,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let E=0;E<=e;E++){let v=i+E*h*s,S=Math.sin(v),P=Math.cos(v);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*S,u.y=t[A].y,u.z=t[A].x*P,o.push(u.x,u.y,u.z),d.x=E/e,d.y=A/(t.length-1),a.push(d.x,d.y);let R=l[3*A+0]*S,k=l[3*A+1],Q=l[3*A+0]*P;c.push(R,k,Q)}}for(let E=0;E<e;E++)for(let v=0;v<t.length-1;v++){let S=v+E*t.length,P=S,A=S+t.length,R=S+t.length+1,k=S+1;r.push(P,A,k),r.push(R,k,A)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Zi=class n extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;E(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function E(){let S=new I,P=new I,A=0,R=(e-t)/i;for(let k=0;k<=r;k++){let Q=[],_=k/r,M=_*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,L=V*l+a,Z=Math.sin(L),H=Math.cos(L);P.x=M*Z,P.y=-_*i+m,P.z=M*H,u.push(P.x,P.y,P.z),S.set(Z,R,H).normalize(),d.push(S.x,S.y,S.z),f.push(V,1-_),Q.push(g++)}x.push(Q)}for(let k=0;k<s;k++)for(let Q=0;Q<r;Q++){let _=x[Q][k],M=x[Q+1][k],O=x[Q+1][k+1],V=x[Q][k+1];h.push(_,M,V),h.push(M,O,V),A+=6}c.addGroup(p,A,0),p+=A}function v(S){let P=g,A=new it,R=new I,k=0,Q=S===!0?t:e,_=S===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let M=g;for(let O=0;O<=s;O++){let L=O/s*l+a,Z=Math.cos(L),H=Math.sin(L);R.x=Q*H,R.y=m*_,R.z=Q*Z,u.push(R.x,R.y,R.z),d.push(0,_,0),A.x=Z*.5+.5,A.y=H*.5*_+.5,f.push(A.x,A.y),g++}for(let O=0;O<s;O++){let V=P+O,L=M+O;S===!0?h.push(L,L+1,V):h.push(L+1,L,V),k+=3}c.addGroup(p,k,S===!0?1:2),p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ai=class n extends ze{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wi=class extends La{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new La().fromJSON(s))}return this}},Sy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Vf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=Cy(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return oo(r,o,e,a,l,f,0),o}};function Vf(n,t,e,i,s){let r,o;if(s===zy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=hf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=hf(r,n[r],n[r+1],o);return o&&Va(o,o.next)&&(lo(o),o=o.next),o}function Ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Va(e,e.next)||Ie(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function oo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Uy(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?wy(n,i,s,r):Ty(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),lo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ay(Ts(n),t,e),oo(n,t,e,i,s,r,2)):o===2&&Ry(n,t,e,i,s,r):oo(Ts(n),t,e,i,s,r,1);break}}}function Ty(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&rr(s,a,r,l,o,c,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Kc(f,g,t,e,i),E=Kc(x,m,t,e,i),v=n.prevZ,S=n.nextZ;for(;v&&v.z>=p&&S&&S.z<=E;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&rr(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&rr(a,h,l,u,c,d,S.x,S.y)&&Ie(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&rr(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=E;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&rr(a,h,l,u,c,d,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ay(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Va(s,r)&&Wf(s,i,i.next,r)&&ao(s,r)&&ao(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),lo(i),lo(i.next),i=n=r),i=i.next}while(i!==n);return Ts(i)}function Ry(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fy(o,a)){let l=Xf(o,a);o=Ts(o,o.next),l=Ts(l,l.next),oo(o,t,e,i,s,r,0),oo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Cy(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Vf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(ky(c));for(s.sort(Py),r=0;r<s.length;r++)e=Iy(s[r],e);return e}function Py(n,t){return n.x-t.x}function Iy(n,t){let e=Ly(n,t);if(!e)return t;let i=Xf(e,n);return Ts(i,i.next),Ts(e,e.next)}function Ly(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&rr(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ao(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Dy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Dy(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function Uy(n,t,e,i){let s=n;do s.z===0&&(s.z=Kc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ny(s)}function Ny(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Kc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ky(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function rr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Fy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Oy(n,t)&&(ao(n,t)&&ao(t,n)&&By(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||Va(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Va(n,t){return n.x===t.x&&n.y===t.y}function Wf(n,t,e,i){let s=sa(Ie(n,t,e)),r=sa(Ie(n,t,i)),o=sa(Ie(e,i,n)),a=sa(Ie(e,i,t));return!!(s!==r&&o!==a||s===0&&ia(n,e,t)||r===0&&ia(n,i,t)||o===0&&ia(e,n,i)||a===0&&ia(e,t,i))}function ia(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sa(n){return n>0?1:n<0?-1:0}function Oy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ao(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function By(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xf(n,t){let e=new $c(n.i,n.x,n.y),i=new $c(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hf(n,t,e,i){let s=new $c(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $c(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];uf(t),df(i,t);let o=t.length;e.forEach(uf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,df(i,e[l]);let a=Sy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function uf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function df(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Da=class n extends we{constructor(t=new wi([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Hy,v,S=!1,P,A,R,k;p&&(v=p.getSpacedPoints(h),S=!0,d=!1,P=p.computeFrenetFrames(h,!1),A=new I,R=new I,k=new I),d||(m=0,f=0,g=0,x=0);let Q=a.extractPoints(c),_=Q.shape,M=Q.holes;if(!Wi.isClockWise(_)){_=_.reverse();for(let C=0,gt=M.length;C<gt;C++){let st=M[C];Wi.isClockWise(st)&&(M[C]=st.reverse())}}let V=Wi.triangulateShape(_,M),L=_;for(let C=0,gt=M.length;C<gt;C++){let st=M[C];_=_.concat(st)}function Z(C,gt,st){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(gt,st)}let H=_.length,tt=V.length;function Y(C,gt,st){let mt,ot,Pt,Ct=C.x-gt.x,Nt=C.y-gt.y,ie=st.x-C.x,w=st.y-C.y,y=Ct*Ct+Nt*Nt,j=Ct*w-Nt*ie;if(Math.abs(j)>Number.EPSILON){let nt=Math.sqrt(y),at=Math.sqrt(ie*ie+w*w),U=gt.x-Nt/nt,ht=gt.y+Ct/nt,lt=st.x-w/at,et=st.y+ie/at,dt=((lt-U)*w-(et-ht)*ie)/(Ct*w-Nt*ie);mt=U+Ct*dt-C.x,ot=ht+Nt*dt-C.y;let At=mt*mt+ot*ot;if(At<=2)return new it(mt,ot);Pt=Math.sqrt(At/2)}else{let nt=!1;Ct>Number.EPSILON?ie>Number.EPSILON&&(nt=!0):Ct<-Number.EPSILON?ie<-Number.EPSILON&&(nt=!0):Math.sign(Nt)===Math.sign(w)&&(nt=!0),nt?(mt=-Nt,ot=Ct,Pt=Math.sqrt(y)):(mt=Ct,ot=Nt,Pt=Math.sqrt(y/2))}return new it(mt/Pt,ot/Pt)}let N=[];for(let C=0,gt=L.length,st=gt-1,mt=C+1;C<gt;C++,st++,mt++)st===gt&&(st=0),mt===gt&&(mt=0),N[C]=Y(L[C],L[st],L[mt]);let X=[],J,pt=N.concat();for(let C=0,gt=M.length;C<gt;C++){let st=M[C];J=[];for(let mt=0,ot=st.length,Pt=ot-1,Ct=mt+1;mt<ot;mt++,Pt++,Ct++)Pt===ot&&(Pt=0),Ct===ot&&(Ct=0),J[mt]=Y(st[mt],st[Pt],st[Ct]);X.push(J),pt=pt.concat(J)}for(let C=0;C<m;C++){let gt=C/m,st=f*Math.cos(gt*Math.PI/2),mt=g*Math.sin(gt*Math.PI/2)+x;for(let ot=0,Pt=L.length;ot<Pt;ot++){let Ct=Z(L[ot],N[ot],mt);Mt(Ct.x,Ct.y,-st)}for(let ot=0,Pt=M.length;ot<Pt;ot++){let Ct=M[ot];J=X[ot];for(let Nt=0,ie=Ct.length;Nt<ie;Nt++){let w=Z(Ct[Nt],J[Nt],mt);Mt(w.x,w.y,-st)}}}let Ot=g+x;for(let C=0;C<H;C++){let gt=d?Z(_[C],pt[C],Ot):_[C];S?(R.copy(P.normals[0]).multiplyScalar(gt.x),A.copy(P.binormals[0]).multiplyScalar(gt.y),k.copy(v[0]).add(R).add(A),Mt(k.x,k.y,k.z)):Mt(gt.x,gt.y,0)}for(let C=1;C<=h;C++)for(let gt=0;gt<H;gt++){let st=d?Z(_[gt],pt[gt],Ot):_[gt];S?(R.copy(P.normals[C]).multiplyScalar(st.x),A.copy(P.binormals[C]).multiplyScalar(st.y),k.copy(v[C]).add(R).add(A),Mt(k.x,k.y,k.z)):Mt(st.x,st.y,u/h*C)}for(let C=m-1;C>=0;C--){let gt=C/m,st=f*Math.cos(gt*Math.PI/2),mt=g*Math.sin(gt*Math.PI/2)+x;for(let ot=0,Pt=L.length;ot<Pt;ot++){let Ct=Z(L[ot],N[ot],mt);Mt(Ct.x,Ct.y,u+st)}for(let ot=0,Pt=M.length;ot<Pt;ot++){let Ct=M[ot];J=X[ot];for(let Nt=0,ie=Ct.length;Nt<ie;Nt++){let w=Z(Ct[Nt],J[Nt],mt);S?Mt(w.x,w.y+v[h-1].y,v[h-1].x+st):Mt(w.x,w.y,u+st)}}}z(),rt();function z(){let C=s.length/3;if(d){let gt=0,st=H*gt;for(let mt=0;mt<tt;mt++){let ot=V[mt];yt(ot[2]+st,ot[1]+st,ot[0]+st)}gt=h+m*2,st=H*gt;for(let mt=0;mt<tt;mt++){let ot=V[mt];yt(ot[0]+st,ot[1]+st,ot[2]+st)}}else{for(let gt=0;gt<tt;gt++){let st=V[gt];yt(st[2],st[1],st[0])}for(let gt=0;gt<tt;gt++){let st=V[gt];yt(st[0]+H*h,st[1]+H*h,st[2]+H*h)}}i.addGroup(C,s.length/3-C,0)}function rt(){let C=s.length/3,gt=0;ut(L,gt),gt+=L.length;for(let st=0,mt=M.length;st<mt;st++){let ot=M[st];ut(ot,gt),gt+=ot.length}i.addGroup(C,s.length/3-C,1)}function ut(C,gt){let st=C.length;for(;--st>=0;){let mt=st,ot=st-1;ot<0&&(ot=C.length-1);for(let Pt=0,Ct=h+m*2;Pt<Ct;Pt++){let Nt=H*Pt,ie=H*(Pt+1),w=gt+mt+Nt,y=gt+ot+Nt,j=gt+ot+ie,nt=gt+mt+ie;xt(w,y,j,nt)}}}function Mt(C,gt,st){l.push(C),l.push(gt),l.push(st)}function yt(C,gt,st){Wt(C),Wt(gt),Wt(st);let mt=s.length/3,ot=E.generateTopUV(i,s,mt-3,mt-2,mt-1);wt(ot[0]),wt(ot[1]),wt(ot[2])}function xt(C,gt,st,mt){Wt(C),Wt(gt),Wt(mt),Wt(gt),Wt(st),Wt(mt);let ot=s.length/3,Pt=E.generateSideWallUV(i,s,ot-6,ot-3,ot-2,ot-1);wt(Pt[0]),wt(Pt[1]),wt(Pt[3]),wt(Pt[1]),wt(Pt[2]),wt(Pt[3])}function Wt(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function wt(C){r.push(C.x),r.push(C.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Gy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ia[s.type]().fromJSON(s)),new n(i,t.options)}},Hy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(d,1-g),new it(x,1-p)]:[new it(a,1-l),new it(h,1-u),new it(f,1-g),new it(m,1-p)]}};function Gy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ua=class n extends we{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,g=new it;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let E=p+m,v=E,S=E+i+1,P=E+i+2,A=E+1;a.push(v,S,A),a.push(S,P,A)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},mr=class n extends we{constructor(t=new wi([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Wi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let E=g[m];Wi.isClockWise(E)===!0&&(g[m]=E.reverse())}let x=Wi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let E=g[m];f=f.concat(E)}for(let m=0,p=f.length;m<p;m++){let E=f[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,p=x.length;m<p;m++){let E=x[m],v=E[0]+u,S=E[1]+u,P=E[2]+u;i.push(v,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Vy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Mn=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let E=[],v=p/i,S=0;p===0&&o===0?S=.5/e:p===i&&l===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){let A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+S,1-v),E.push(c++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){let v=h[p][E+1],S=h[p][E],P=h[p+1][E],A=h[p+1][E+1];(p!==0||o>0)&&f.push(v,S,A),(p!==i-1||l<Math.PI)&&f.push(S,P,A)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nn=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,E=(s+1)*f+g;o.push(x,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ai=class n extends we{constructor(t=new pr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new it,h=new I,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),E(),p()}function m(v){h=t.getPointAt(v/e,h);let S=o.normals[v],P=o.binormals[v];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,k=Math.sin(R),Q=-Math.cos(R);l.x=Q*S.x+k*P.x,l.y=Q*S.y+k*P.y,l.z=Q*S.z+k*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let S=1;S<=s;S++){let P=(s+1)*(v-1)+(S-1),A=(s+1)*v+(S-1),R=(s+1)*v+S,k=(s+1)*(v-1)+S;g.push(P,A,k),g.push(A,R,k)}}function E(){for(let v=0;v<=e;v++)for(let S=0;S<=s;S++)c.x=v/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ia[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Na=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pf,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ka=class extends Ft{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ra(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zc=class extends gr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dd:r=t,a=2*e-i;break;case fd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dd:o=t,l=2*i-e;break;case fd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,E=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,S=f*m-f*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+E*o[c+P]+v*o[l+P]+S*o[u+P];return r}},Jc=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},jc=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case Fl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=la;var ws=class extends $n{};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=aa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends $n{};Qc.prototype.ValueTypeName="color";var th=class extends $n{};th.prototype.ValueTypeName="number";var eh=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},co=class extends $n{InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.DefaultInterpolation=la;co.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends $n{};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=aa;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends $n{};nh.prototype.ValueTypeName="vector";var ih=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Xy=new ih,sh=class{constructor(t){this.manager=t!==void 0?t:Xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},xr=class extends ho{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pc=new he,ff=new I,pf=new I,Fa=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(ff),pf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pf),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mf=new he,Kr=new I,mc=new I,rh=class extends Fa{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Kr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Kr),mc.copy(i.position),mc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(mc),i.updateMatrixWorld(),s.makeTranslation(-Kr.x,-Kr.y,-Kr.z),mf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf)}},Ri=class extends ho{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},oh=class extends Fa{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=gf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function gf(){return(typeof performance=="undefined"?Date:performance).now()}var yh="\\[\\]\\.:\\/",qy=new RegExp("["+yh+"]","g"),Mh="[^"+yh+"]",Yy="[^"+yh.replace("\\.","")+"]",Ky=/((?:WC+[\/:])*)/.source.replace("WC",Mh),$y=/(WCOD+)?/.source.replace("WCOD",Yy),Zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),jy=new RegExp("^"+Ky+$y+Zy+Jy+"$"),Qy=["material","materials","bones","map"],ah=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(t){let e=jy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=ah;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);var xf=new he,Ba=class{constructor(t,e,i=0,s=1/0){this.ray=new Qr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xf),this}intersectObject(t,e=!0,i=[]){return lh(t,this,i,e),i.sort(_f),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)lh(t[s],this,i,e);return i.sort(_f),i}};function _f(n,t){return n.distance-t.distance}function lh(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)lh(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ch}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ch);var Wa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},t1=new fr(-1,1,1,-1,0,1),bh=class extends we{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},e1=new bh,Qi=class{constructor(t){this._mesh=new Lt(e1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,t1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xa=class extends Rn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ji.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Qi(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fo=class extends Rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},qa=class extends Rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ya=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new it);this._width=i.width,this._height=i.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xa(Wa),this.copyPass.material.blending=ri,this.clock=new Oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fo!==void 0&&(o instanceof fo?i=!0:o instanceof qa&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ka=class extends Rn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var qf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Mr=class n extends Rn{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,o,{type:qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new tn(r,o,{type:qn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new tn(r,o,{type:qn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=qf;this.highPassUniforms=ji.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new it(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Wa;this.copyUniforms=ji.clone(h.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Vt,this.oldClearAlpha=1,this.basic=new Be,this.fsQuad=new Qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new He({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Mr.BlurDirectionX=new it(1,0);Mr.BlurDirectionY=new it(0,1);var Yf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var $a=class extends Rn{constructor(){super();let t=Yf;this.uniforms=ji.clone(t.uniforms),this.material=new Na({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ph?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Re=(n,t)=>{let e=window.__mkCanvas?window.__mkCanvas(n,t):document.createElement("canvas");return e.width=n,e.height=t,e};function bn(n=1){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}var br='"Dela Gothic One","Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif',Kf='"Zen Antique","Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif';function We(n,{repeat:t,srgb:e=!0,aniso:i=4}={}){let s=new Yi(n);return e&&(s.colorSpace=hn),s.anisotropy=i,t&&(s.wrapS=s.wrapT=jr,s.repeat.set(t[0],t[1])),s}function Er(n="#6b4326",t="#3a2314",e=3,i=256,s=256,r){let o=Re(i,s),a=o.getContext("2d"),l=bn(e);a.fillStyle=n,a.fillRect(0,0,i,s);for(let c=0;c<70;c++){let h=l()*s,u=.05+l()*.18;a.strokeStyle=l()<.5?t:"rgba(255,220,170,.35)",a.globalAlpha=u,a.lineWidth=.6+l()*2.2,a.beginPath();for(let d=0;d<=i;d+=8)a.lineTo(d,h+Math.sin(d*.02+c)*3+Math.sin(d*.07+c*3)*1.2);a.stroke()}for(let c=0;c<6;c++){let h=l()*i,u=l()*s;a.globalAlpha=.35,a.fillStyle=t,a.beginPath(),a.ellipse(h,u,3+l()*5,2+l()*2,0,0,7),a.fill()}return a.globalAlpha=1,We(o,{repeat:r})}function $f(n=5){let i=Re(128,256),s=i.getContext("2d"),r=bn(n);s.fillStyle="#c8321b",s.fillRect(0,0,128,256);for(let o=0;o<260;o++)s.globalAlpha=.06+r()*.1,s.fillStyle=r()<.6?"#7a1708":"#f0603e",s.fillRect(r()*128,r()*256,1+r()*3,2+r()*14);for(let o=0;o<20;o++)s.globalAlpha=.25,s.fillStyle="#4a2a1a",s.beginPath(),s.ellipse(r()*128,r()*256,1+r()*4,1+r()*7,0,0,7),s.fill();return s.globalAlpha=1,We(i)}function Rs(n,t,e=7,i=256,s=6e3,r,o=[1,3]){let a=Re(i,i),l=a.getContext("2d"),c=bn(e);l.fillStyle=n,l.fillRect(0,0,i,i);for(let h=0;h<s;h++){l.globalAlpha=.25+c()*.6,l.fillStyle=t[c()*t.length|0];let u=o[0]+c()*(o[1]-o[0]);l.beginPath(),l.ellipse(c()*i,c()*i,u,u*(.6+c()*.5),c()*3,0,7),l.fill()}return l.globalAlpha=1,We(a,{repeat:r})}function Sr(n="rgba(255,220,160,1)",t="rgba(255,140,60,.35)"){let i=Re(128,128),s=i.getContext("2d"),r=s.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,n),r.addColorStop(.25,t),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),We(i)}function Eh(n="red",t="\u796D"){let s=Re(512,256),r=s.getContext("2d"),o=n==="red"?"#d8361c":n==="white"?"#f3e6c8":"#f0c040";r.fillStyle=o,r.fillRect(0,0,512,256);let a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(0,0,0,.25)"),a.addColorStop(.5,"rgba(255,255,255,.08)"),a.addColorStop(1,"rgba(0,0,0,.25)"),r.fillStyle=a,r.fillRect(0,0,512,256),r.strokeStyle="rgba(60,20,10,.35)",r.lineWidth=2;for(let l=10;l<256;l+=14)r.beginPath(),r.moveTo(0,l),r.lineTo(512,l),r.stroke();r.fillStyle=n==="red"?"#1d1008":"#c22a14",r.font=`${t.length>1?70:120}px ${br}`,r.textAlign="center",r.textBaseline="middle";for(let l of[.25,.75])t.length>1?[...t].forEach((c,h)=>r.fillText(c,l*512,256/2+(h-(t.length-1)/2)*72)):r.fillText(t,l*512,256/2+6);return We(s)}function Sh(n){let i=Re(64,64),s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,64);return r.addColorStop(0,"#552"),r.addColorStop(.5,n==="red"?"#ff7a3a":"#ffd890"),r.addColorStop(1,"#552"),s.fillStyle=r,s.fillRect(0,0,64,64),We(i)}function Th(n=["#d23a24","#f6ecd6"],t=8,e=!0,i=256){let s=Re(i,i),r=s.getContext("2d"),o=i/t;for(let a=0;a<t;a++)r.fillStyle=n[a%n.length],e?r.fillRect(a*o,0,o,i):r.fillRect(0,a*o,i,o);r.globalAlpha=.12;for(let a=0;a<400;a++)r.fillStyle="#000",r.fillRect(Math.random()*i,Math.random()*i,1,1);return r.globalAlpha=1,We(s)}function Zf(n,t="#1f3a7a"){let s=Re(512,256),r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,256),r.fillStyle="rgba(255,255,255,.06)";for(let a=0;a<1600;a++)r.fillRect(Math.random()*512,Math.random()*256,2,1);r.fillStyle="#f6ecd6",r.font=`${n.length>2?120:150}px ${br}`,r.textAlign="center",r.textBaseline="middle";let o=n.length;[...n].forEach((a,l)=>r.fillText(a,512*(l+.5)/o,256*.52)),r.fillStyle="rgba(0,0,0,.55)";for(let a=1;a<o;a++)r.fillRect(512*a/o-2,256*.25,4,256);return We(s)}function Tr(n,{bg:t="#1a120c",fg:e="#e7c66a",vertical:i=!0,w:s=128,h:r=256,size:o=72,border:a="#c9a24a"}={}){let l=Re(s,r),c=l.getContext("2d");c.fillStyle=t,c.fillRect(0,0,s,r),c.strokeStyle=a,c.lineWidth=6,c.strokeRect(6,6,s-12,r-12),c.fillStyle=e,c.font=`${o}px ${br}`,c.textAlign="center",c.textBaseline="middle";let h=[...n];return i?h.forEach((u,d)=>c.fillText(u,s/2,r/2+(d-(h.length-1)/2)*o*1.05)):c.fillText(n,s/2,r/2+4),We(l)}function Jf(){let e=Re(256,256),i=e.getContext("2d");i.fillStyle="#e9dcbc",i.fillRect(0,0,256,256);let s=i.createRadialGradient(256/2,256*.6,10,256/2,256*.6,256*.7);s.addColorStop(0,"rgba(255,190,110,.55)"),s.addColorStop(1,"rgba(120,70,30,.2)"),i.fillStyle=s,i.fillRect(0,0,256,256),i.fillStyle="#4a2b17";for(let r=0;r<=8;r++)i.fillRect(r*256/8-3,0,6,256);for(let r=0;r<=10;r++)i.fillRect(0,r*256/10-3,256,6);return i.fillRect(0,0,12,256),i.fillRect(244,0,12,256),i.fillRect(0,0,256,12),i.fillRect(0,244,256,12),We(e)}var n1={koaka:["#e8401f","#ff9a63"],kuro:["#1b1b22","#55556a"],kin:["#e8c02c","#fff2a8"],shiro:["#f4f1ea","#c9c4b8"],daidai:["#f06a14","#ffae70"],ao:["#3a6fd0","#9cc0ff"],momo:["#f38fb4","#ffd0e0"],murasaki:["#7b3fb0","#c39be6"],gin:["#a9b2bd","#e6ecf2"],sarasa:["#f4f1ea","#e8401f"]};function wh(n,t,e,i,s,r=!1){let o=n1[s];if(n.save(),n.translate(t,e),r&&n.scale(-1,1),n.scale(i,i),n.fillStyle=o[1],n.globalAlpha=.9,n.beginPath(),n.moveTo(-18,0),n.quadraticCurveTo(-40,-22,-46,-14),n.quadraticCurveTo(-34,0,-46,14),n.quadraticCurveTo(-40,22,-18,0),n.fill(),n.globalAlpha=1,n.fillStyle=o[0],n.beginPath(),n.ellipse(0,0,24,14,0,0,7),n.fill(),s==="kin"){n.fillStyle="#fffbe0";for(let[l,c]of[[-8,-5],[4,-7],[12,2],[-2,5]])n.beginPath(),n.moveTo(l,c-3),n.lineTo(l+1,c),n.lineTo(l,c+3),n.lineTo(l-1,c),n.closePath(),n.fill()}s==="sarasa"&&(n.fillStyle="#e8401f",n.beginPath(),n.ellipse(-6,-4,9,7,.3,0,7),n.ellipse(10,4,7,6,0,0,7),n.fill()),(s==="shiro"||s==="gin")&&(n.strokeStyle="rgba(0,0,0,.35)",n.lineWidth=1.2,n.beginPath(),n.ellipse(0,0,24,14,0,0,7),n.stroke()),n.fillStyle=o[1],n.beginPath(),n.moveTo(-4,-12),n.quadraticCurveTo(4,-24,10,-12),n.fill(),n.fillStyle="#fff";let a=s==="kuro";n.beginPath(),n.arc(13,-4,a?5:3.5,0,7),n.fill(),n.fillStyle="#111",n.beginPath(),n.arc(14,-4,a?3:2,0,7),n.fill(),n.restore()}function jf(n,t){let s=Re(256,224),r=s.getContext("2d");r.beginPath(),r.moveTo(20,70),r.lineTo(256/2,12),r.lineTo(236,70),r.lineTo(236,212),r.lineTo(20,212),r.closePath(),r.fillStyle="#d9b27a",r.fill(),r.save(),r.clip();let o=bn(11+n);for(let a=0;a<40;a++){r.globalAlpha=.12,r.strokeStyle=o()<.5?"#8a5f30":"#f2d7a8",r.lineWidth=1+o()*2,r.beginPath();let l=o()*224;r.moveTo(0,l),r.bezierCurveTo(256*.3,l+4,256*.6,l-4,256,l+2),r.stroke()}return r.globalAlpha=1,r.restore(),r.lineWidth=5,r.strokeStyle="#7a5428",r.stroke(),r.fillStyle="#3a2314",r.beginPath(),r.arc(256/2,46,6,0,7),r.fill(),t&&(n<3?wh(r,256/2,140,2.2,["kin","kuro","koaka"][n]):(r.fillStyle="#1d1008",r.font=`34px ${br}`,r.textAlign="center",r.textBaseline="middle",r.fillText("\u5BB6\u5185",256/2,112),r.fillText("\u5B89\u5168",256/2,158))),We(s)}function Qf(){let e=Re(256,224),i=e.getContext("2d");return i.beginPath(),i.moveTo(20,70),i.lineTo(256/2,12),i.lineTo(236,70),i.lineTo(236,212),i.lineTo(20,212),i.closePath(),i.fillStyle="#c99d62",i.fill(),i.lineWidth=5,i.strokeStyle="#7a5428",i.stroke(),i.fillStyle="#3a2314",i.beginPath(),i.arc(256/2,46,6,0,7),i.fill(),i.fillStyle="rgba(60,30,10,.5)",i.font=`22px ${Kf}`,i.textAlign="center",i.fillText("\u5949\u7D0D",256/2,150),We(e)}function tp(n){let i=Re(192,104),s=i.getContext("2d");return s.fillStyle=n==="shiro"||n==="gin"||n==="sarasa"?"#5d8fa8":"#efe2c2",s.fillRect(0,0,192,104),s.strokeStyle="#7a5428",s.lineWidth=6,s.strokeRect(3,3,186,98),wh(s,192/2+12,104/2,1.55,n),We(i)}function ep(){let t=Re(512,512),e=t.getContext("2d"),i=512/2;e.fillStyle="#e8d6ad",e.fillRect(0,0,512,512);let s=e.createRadialGradient(i,i,10,i,i,i);s.addColorStop(0,"rgba(255,255,255,.15)"),s.addColorStop(.85,"rgba(120,80,40,.12)"),s.addColorStop(1,"rgba(80,40,10,.5)"),e.fillStyle=s,e.fillRect(0,0,512,512),e.fillStyle="#c42a17";for(let r=0;r<3;r++)e.save(),e.translate(i,i),e.rotate(r*Math.PI*2/3),e.beginPath(),e.arc(0,-60,48,0,7),e.fill(),e.beginPath(),e.arc(0,-60,48,Math.PI*.5,Math.PI*1.5,!0),e.quadraticCurveTo(-120,-10,-40,80),e.quadraticCurveTo(-70,0,0,-12),e.fill(),e.restore();return We(t)}function np(){return Re(256,256)}function wr(n,t,e=0,i=!1,s=!1,r="#f4d7d9"){typeof r=="number"&&(r="#"+r.toString(16).padStart(6,"0"));let o=n.getContext("2d"),a=n.width,l=a/100;o.clearRect(0,0,a,a),o.fillStyle=r,o.fillRect(0,0,a,a);let c=bn(5);for(let u=0;u<500;u++)o.globalAlpha=.18,o.fillStyle=c()<.5?"#fff":"#c9a0a6",o.fillRect(c()*a,c()*a,2,2);o.globalAlpha=1;let h=(u=0)=>{o.beginPath();for(let d of t.lines)d.forEach(([f,g],x)=>x?o.lineTo(f*l+u,g*l+u):o.moveTo(f*l+u,g*l+u))};if(s&&(h(),o.fillStyle="#2a1a12",o.fill()),o.lineCap=o.lineJoin="round",h(1.5),o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=4,o.stroke(),h(),o.strokeStyle="rgba(120,70,60,.85)",o.lineWidth=5,o.stroke(),e>0){let u=t.len,d=e*u;o.beginPath();t:for(let f of t.lines)for(let g=0;g<f.length;g++){if(g===0){o.moveTo(f[0][0]*l,f[0][1]*l);continue}let[x,m]=f[g-1],[p,E]=f[g],v=Math.hypot(p-x,E-m);if(d<=v){let S=d/v;o.lineTo((x+(p-x)*S)*l,(m+(E-m)*S)*l);break t}o.lineTo(p*l,E*l),d-=v}o.strokeStyle="#fffbe8",o.lineWidth=7,o.shadowColor="#fff6c8",o.shadowBlur=10,o.stroke(),o.shadowBlur=0}if(i){o.strokeStyle="#5a2e26",o.lineWidth=3;let u=bn(9);for(let d=0;d<4;d++){o.beginPath();let f=50*l,g=50*l;o.moveTo(f,g);for(let x=0;x<6;x++)f+=(u()-.5)*60+(d%2?22:-22),g+=(u()-.5)*60+(d<2?22:-22),o.lineTo(f,g);o.stroke()}}}function ip(n){let e=Re(256,256),i=e.getContext("2d"),s=256/100,r=bn(21);i.fillStyle="#8f8c84",i.fillRect(0,0,256,256);for(let a=0;a<3e3;a++)i.globalAlpha=.3,i.fillStyle=r()<.5?"#6d6a63":"#aaa79e",i.fillRect(r()*256,r()*256,2,2);i.globalAlpha=1;let o=a=>{i.beginPath();for(let l of n.lines)l.forEach(([c,h],u)=>u?i.lineTo(70+c*s*.46+a,14+h*s*.5+a):i.moveTo(70+c*s*.46+a,14+h*s*.5+a))};i.lineCap=i.lineJoin="round",o(2),i.strokeStyle="#c9c6bc",i.lineWidth=6,i.stroke(),o(0),i.strokeStyle="#34322e",i.lineWidth=8,i.stroke();for(let a=0;a<300;a++){i.globalAlpha=.35,i.fillStyle="#3f5a2a";let l=256-r()*r()*70;i.fillRect(r()*256,l,3,2)}return i.globalAlpha=1,We(e)}function sp(){let e=Re(64,512),i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,512);return s.addColorStop(0,"#04061a"),s.addColorStop(.38,"#0d1338"),s.addColorStop(.5,"#2a2550"),s.addColorStop(.53,"#3a2c48"),s.addColorStop(1,"#090a14"),i.fillStyle=s,i.fillRect(0,0,64,512),We(e)}function Ah(n,{bg:t="#f1e4c6",fg:e="#1d1510",w:i=256,h:s=96,size:r=56,font:o=br}={}){let a=Re(i,s),l=a.getContext("2d");return l.fillStyle=t,l.fillRect(0,0,i,s),l.fillStyle=e,l.font=`${r}px ${o}`,l.textAlign="center",l.textBaseline="middle",l.fillText(n,i/2,s/2+3),We(a)}function Rh(n=31){let i=Re(256,128),s=i.getContext("2d"),r=bn(n);for(let a=0;a<900;a++){let l=r()*256,c=r()*128,h=3+r()*12;s.globalAlpha=.35+r()*.5,s.fillStyle=["#3d5a26","#4f6e2e","#2c4320","#6a8a3a","#34502a"][a%5],s.beginPath(),s.ellipse(l,c,h,h*(.6+r()*.5),r()*3,0,7),s.fill()}s.globalAlpha=1,s.globalCompositeOperation="destination-in";let o=s.createRadialGradient(256/2,128/2,128*.2,256/2,128/2,256*.62);return o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.8,"rgba(0,0,0,.9)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,256,128),s.globalCompositeOperation="source-over",We(i)}function rp(n){let i=Re(512,256),s=i.getContext("2d"),r=bn(23);s.fillStyle="#8a877f",s.fillRect(0,0,512,256);for(let c=0;c<4e3;c++)s.globalAlpha=.3,s.fillStyle=r()<.5?"#6d6a63":"#aaa79e",s.fillRect(r()*512,r()*256,2,2);s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle";let o=n.length,a=512/(o+1),l=30;return n.forEach((c,h)=>{let u=512-a*(h+1),d=[...c];d.forEach((f,g)=>{let x=128+(g-(d.length-1)/2)*l*1.02;s.font=`${l}px ${Kf}`,s.fillStyle="#c9c6bc",s.fillText(f,u+1.5,x+1.5),s.fillStyle="#2e2c28",s.fillText(f,u,x)})}),We(i)}function op(){let e=Re(600,200),i=e.getContext("2d"),s=i.createLinearGradient(0,0,0,200);return s.addColorStop(0,"#141a2e"),s.addColorStop(1,"#2a1c14"),i.fillStyle=s,i.fillRect(0,0,600,200),i.fillStyle="#6b4526",i.fillRect(0,34,600,8),["kanai","koaka","kuro","kin"].forEach((r,o)=>{let a=78+o*148,l=108;i.save(),i.translate(a,l),i.beginPath(),i.moveTo(-58,-28),i.lineTo(0,-72),i.lineTo(58,-28),i.lineTo(58,72),i.lineTo(-58,72),i.closePath(),i.fillStyle="#d9b27a",i.fill(),i.lineWidth=4,i.strokeStyle="#7a5428",i.stroke(),i.fillStyle="#3a2314",i.beginPath(),i.arc(0,-46,5,0,7),i.fill(),r==="kanai"&&(i.fillStyle="#1d1008",i.font=`30px ${br}`,i.textAlign="center",i.textBaseline="middle",i.fillText("\u5BB6\u5185",0,0),i.fillText("\u5B89\u5168",0,38)),i.restore(),r!=="kanai"&&wh(i,a,l+20,1.4,r,!1)}),e}var hl={};Du(hl,{DIALC:()=>Is,M:()=>D,bachiModel:()=>Vh,bear:()=>wp,bend:()=>ui,chili:()=>go,chozuya:()=>Jh,cork:()=>vo,corkGun:()=>Rp,dai:()=>Gh,emaRack:()=>$h,fish:()=>ll,foxMask:()=>xo,geta:()=>su,haiden:()=>Kh,hariModel:()=>ol,hishaku:()=>is,hishakuW:()=>sl,hojuGeo:()=>Ls,hojuMat:()=>Ds,hyottoko:()=>Tp,initMaterials:()=>Bh,kagiModel:()=>rl,kataBoard:()=>Oh,kataGoods:()=>Yh,kataPiece:()=>_o,kido:()=>Hh,kingyoBag:()=>il,kingyoGoods:()=>qh,kitsune:()=>cl,kogitsune:()=>nu,kujiModel:()=>Wh,lanternGeo:()=>Ep,lanternGroup:()=>ns,neko:()=>eu,omikujiStand:()=>jh,poi:()=>al,ramune:()=>iu,shatekiGoods:()=>Xh,stoneLantern:()=>Qh,tag:()=>Jt,taiko:()=>Zh,togarashiOki:()=>tu,torii:()=>zh,yatai:()=>yo,zeni:()=>Cr});function ap(n,t,e=120){let i=[];for(let s=0;s<=e;s++){let r=-Math.PI/2+s/e*Math.PI*2,o=Math.cos(r),a=Math.sin(r),l=[];for(let[h,u,d]of t){let f=n[0]-h,g=n[1]-u,x=f*o+g*a,m=f*f+g*g-d*d,p=x*x-m;if(p<0)continue;let E=Math.sqrt(p),v=-x-E,S=-x+E;S>0&&l.push([Math.max(0,v),S])}l.sort((h,u)=>h[0]-u[0]);let c=0;for(let[h,u]of l)h<=c+.01&&(c=Math.max(c,u));i.push([n[0]+o*c,n[1]+a*c])}return i}var i1=n=>n.reduce((t,e)=>t+e.reduce((i,s,r)=>r?i+Math.hypot(s[0]-e[r-1][0],s[1]-e[r-1][1]):0,0),0);function Za(n,t){return{name:n,lines:t,len:i1(t)}}var s1=ap([50,41.5],[[50,30,13],[50,62,22]]),lp=[[50,52,15]];for(let n=0;n<5;n++){let t=-Math.PI/2+n*Math.PI*2/5;lp.push([50+17*Math.cos(t),52+17*Math.sin(t),13])}var r1=ap([50,52],lp,160),cp=[];for(let n=0;n<=10;n++){let t=-Math.PI/2+n*Math.PI/5,e=n%2?16:36;cp.push([50+e*Math.cos(t),54+e*Math.sin(t)])}var Ja=[];for(let n=0;n<=40;n++){let t=Math.PI+n/40*Math.PI;Ja.push([50+34*Math.cos(t),50+34*Math.sin(t)])}for(let n=1;n<=4;n++){let t=84-(n-1)*17,e=84-n*17;Ja.push([(t+e)/2,46]),Ja.push([e,50])}var hp=[[50,50],[50,80]];for(let n=1;n<=10;n++){let t=n/10*Math.PI;hp.push([43+7*Math.cos(t),80+7*Math.sin(t)])}var Nn={hyotan:Za("\u3072\u3087\u3046\u305F\u3093",[s1]),ume:Za("\u6885",[r1]),kasa:Za("\u5098",[Ja,hp]),hoshi:Za("\u661F",[cp])};var Dh={};Du(Dh,{clamp:()=>li,cone:()=>c1,ellip:()=>l1,fbm:()=>d1,hash3:()=>up,hex:()=>f1,mesh:()=>ci,mix:()=>p1,poly2:()=>Lh,rbox:()=>h1,smax:()=>o1,smin:()=>Ih,sphere:()=>a1,union:()=>u1,vnoise:()=>Qa});var{abs:Ph,max:ja,min:tl,sqrt:lb,hypot:Cs}=Math,li=(n,t,e)=>n<t?t:n>e?e:n,Ih=(n,t,e)=>{let i=li(.5+.5*(t-n)/e,0,1);return t+(n-t)*i-e*i*(1-i)},o1=(n,t,e)=>-Ih(-n,-t,e),a1=(n,t,e,i)=>(s,r,o)=>Cs(s-n,r-t,o-e)-i,l1=(n,t,e,i,s,r)=>(o,a,l)=>{let c=(o-n)/i,h=(a-t)/s,u=(l-e)/r,d=Cs(c,h,u),f=Cs(c/i,h/s,u/r);return f<1e-9?-tl(i,s,r):d*(d-1)/f},c1=(n,t,e,i,s,r,o,a)=>{let l=i-n,c=s-t,h=r-e,u=l*l+c*c+h*h;return(d,f,g)=>{let x=d-n,m=f-t,p=g-e,E=li((x*l+m*c+p*h)/u,0,1);return Cs(x-l*E,m-c*E,p-h*E)-(o+(a-o)*E)}},h1=(n,t,e,i,s,r,o=0)=>(a,l,c)=>{let h=Ph(a-n)-i+o,u=Ph(l-t)-s+o,d=Ph(c-e)-r+o;return Cs(ja(h,0),ja(u,0),ja(d,0))+tl(ja(h,u,d),0)-o};function Lh(n){let t=n.length;return(e,i)=>{let s=1/0,r=1;for(let o=0,a=t-1;o<t;a=o++){let[l,c]=n[a],[h,u]=n[o],d=h-l,f=u-c,g=e-l,x=i-c,m=li((g*d+x*f)/(d*d+f*f),0,1);s=tl(s,Cs(g-d*m,x-f*m));let p=i>=c,E=i<u,v=d*x>f*g;(p&&E&&v||!p&&!E&&!v)&&(r=-r)}return r*s}}var u1=(n,t=0)=>(e,i,s)=>{let r=n[0](e,i,s);for(let o=1;o<n.length;o++)r=t?Ih(r,n[o](e,i,s),t):tl(r,n[o](e,i,s));return r};function ci(n,t,e,i){let[s,r,o,a,l,c]=t,h=Math.ceil((a-s)/e)+1,u=Math.ceil((l-r)/e)+1,d=Math.ceil((c-o)/e)+1,f=new Float32Array(h*u*d);for(let _=0,M=0;_<d;_++)for(let O=0;O<u;O++)for(let V=0;V<h;V++,M++)f[M]=n(s+V*e,r+O*e,o+_*e);let g=(_,M,O)=>_+h*(M+u*O),x=new Int32Array((h-1)*(u-1)*(d-1)).fill(-1),m=(_,M,O)=>_+(h-1)*(M+(u-1)*O),p=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],v=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],S=new Float32Array(8);for(let _=0;_<d-1;_++)for(let M=0;M<u-1;M++)for(let O=0;O<h-1;O++){let V=0;for(let Y=0;Y<8;Y++)S[Y]=f[g(O+v[Y][0],M+v[Y][1],_+v[Y][2])],S[Y]<0&&V++;if(V===0||V===8)continue;let L=0,Z=0,H=0,tt=0;for(let[Y,N]of E){if(S[Y]<0==S[N]<0)continue;let X=S[Y]/(S[Y]-S[N]);L+=v[Y][0]+(v[N][0]-v[Y][0])*X,Z+=v[Y][1]+(v[N][1]-v[Y][1])*X,H+=v[Y][2]+(v[N][2]-v[Y][2])*X,tt++}x[m(O,M,_)]=p.length/3,p.push(s+(O+L/tt)*e,r+(M+Z/tt)*e,o+(_+H/tt)*e)}let P=[],A=(_,M,O,V,L)=>{_<0||M<0||O<0||V<0||(L?P.push(_,M,O,_,O,V):P.push(_,O,M,_,V,O))};for(let _=1;_<d-1;_++)for(let M=1;M<u-1;M++)for(let O=0;O<h-1;O++){let V=f[g(O,M,_)],L=f[g(O+1,M,_)];V<0!=L<0&&A(x[m(O,M-1,_-1)],x[m(O,M,_-1)],x[m(O,M,_)],x[m(O,M-1,_)],V<0)}for(let _=1;_<d-1;_++)for(let M=0;M<u-1;M++)for(let O=1;O<h-1;O++){let V=f[g(O,M,_)],L=f[g(O,M+1,_)];V<0!=L<0&&A(x[m(O-1,M,_-1)],x[m(O-1,M,_)],x[m(O,M,_)],x[m(O,M,_-1)],V<0)}for(let _=0;_<d-1;_++)for(let M=1;M<u-1;M++)for(let O=1;O<h-1;O++){let V=f[g(O,M,_)],L=f[g(O,M,_+1)];V<0!=L<0&&A(x[m(O-1,M-1,_)],x[m(O,M-1,_)],x[m(O,M,_)],x[m(O-1,M,_)],V<0)}let R=new Float32Array(p.length),k=e*.5;for(let _=0;_<p.length;_+=3){let M=p[_],O=p[_+1],V=p[_+2],L=n(M+k,O,V)-n(M-k,O,V),Z=n(M,O+k,V)-n(M,O-k,V),H=n(M,O,V+k)-n(M,O,V-k),tt=Cs(L,Z,H)||1;R[_]=L/tt,R[_+1]=Z/tt,R[_+2]=H/tt}let Q=new we;if(Q.setAttribute("position",new te(p,3)),Q.setAttribute("normal",new Qe(R,3)),i){let _=new Float32Array(p.length);for(let M=0;M<p.length;M+=3){let O=i(p[M],p[M+1],p[M+2],R[M],R[M+1],R[M+2]);_[M]=O[0],_[M+1]=O[1],_[M+2]=O[2]}Q.setAttribute("color",new Qe(_,3))}return Q.setIndex(P),Q}function up(n,t,e){let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)}function Qa(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=n-i,a=t-s,l=e-r,c=o*o*(3-2*o),h=a*a*(3-2*a),u=l*l*(3-2*l),d=(g,x,m)=>g+(x-g)*m,f=up;return d(d(d(f(i,s,r),f(i+1,s,r),c),d(f(i,s+1,r),f(i+1,s+1,r),c),h),d(d(f(i,s,r+1),f(i+1,s,r+1),c),d(f(i,s+1,r+1),f(i+1,s+1,r+1),c),h),u)}var d1=(n,t,e)=>Qa(n,t,e)*.55+Qa(n*2.1,t*2.1,e*2.1)*.28+Qa(n*4.3,t*4.3,e*4.3)*.17,f1=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255].map(t=>t**2.2),p1=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];var{sphere:po,ellip:sn,cone:un,rbox:m1,union:Ar,smin:g1,smax:ts,hex:Fe,mix:Ci,fbm:el}=Dh,dp={},es=(n,t)=>dp[n]||(dp[n]=t()),kh=(n={})=>new Ft(Object.assign({vertexColors:!0,roughness:.6},n)),Zn=(n,t)=>{let e=new Lt(n,t);return e.castShadow=e.receiveShadow=!0,e},hi=(n,t,e,i)=>Ci(n,t,li((i-e)/(i*.5)+.5,0,1)),Ps=(n,t,e,i,s,r)=>{let o=s-e,a=r-i,l=li(((n-e)*o+(t-i)*a)/(o*o+a*a),0,1);return Math.hypot(n-e-o*l,t-i-a*l)};function fp(){return Ar([sn(0,0,0,.125,.14,.085),sn(0,-.035,.01,.135,.095,.08),un(0,-.015,.04,0,-.085,.175,.068,.02),un(.075,.09,-.005,.115,.245,-.02,.05,.007),un(-.075,.09,-.005,-.115,.245,-.02,.05,.007)],.028)}function x1(n=0){let t=fp();return(e,i,s)=>ts(t(e,i,s)-n,-(s+.02),.006)}function _1(){return es("foxmask",()=>{let n=fp(),t=(o,a,l)=>ts(ts(n(o,a,l),-(n(o,a,l)+.014),.004),-(l+.02),.004),e=Fe(16183782),i=Fe(14169116),s=Fe(1380622),r=Fe(14264380);return ci(t,[-.2,-.17,-.05,.2,.29,.21],.0055,(o,a,l,c,h,u)=>{if(u<-.2)return Fe(15326404);let d=Math.abs(o),f=Ci(e,Fe(15261647),li(-a*2,0,1)*.3);return a>.1&&u>.05&&(f=hi(f,i,Ps(d,a,.088,.115,.107,.205),.018)),f=hi(f,i,Ps(d,a,.022,.052,.098,.092),.006),f=hi(f,s,Ps(d,a,.03,.03,.082,.056),.0045),f=hi(f,i,Math.max(d-.006,Math.abs(a-.095)-.022),.0035),f=hi(f,i,Ps(d,a,0,-.118,.045,-.09),.004),f=hi(f,s,Math.hypot(o,a+.088,l-.176)-.016,.006),f})})}function pp(){let n=new Et;n.add(Zn(_1(),kh({roughness:.35})));let t=Zn(new nn(.13,.004,4,24,Math.PI),new Ft({color:12855831,roughness:.8}));return t.rotation.x=Math.PI/2,t.position.set(0,.02,-.02),n.add(t),n}function mp(){let n=es("hyotto",()=>{let i=Ar([sn(0,0,0,.125,.15,.08),sn(.065,-.045,.035,.05,.045,.045),sn(-.065,-.045,.035,.05,.045,.045),un(.02,-.065,.05,.045,-.085,.135,.04,.028)],.025),s=po(.047,-.087,.14,.016),r=(c,h,u)=>{let d=ts(ts(i(c,h,u),-(i(c,h,u)+.013),.004),-(u+.02),.004);return ts(d,-s(c,h,u),.004)},o=Fe(15781020),a=Fe(1709072),l=Fe(15764096);return ci(r,[-.17,-.18,-.05,.17,.18,.17],.0055,(c,h,u,d,f,g)=>{if(g<-.2)return Fe(14268298);let x=o;return x=hi(x,Ci(o,l,.65),Math.min(Math.hypot(c+.075,h+.04)-.02,Math.hypot(c-.08,h+.045)-.018),.012),x=hi(x,a,Math.hypot(c+.052,h-.035)-.016,.005),x=hi(x,a,Ps(c,h,.035,.05,.082,.046),.0045),x=hi(x,a,Math.min(Ps(c,h,-.085,.085,-.02,.075),Ps(c,h,.025,.08,.09,.085)),.0035),x})}),t=new Et;t.add(Zn(n,kh({roughness:.45})));let e=Zn(new nn(.128,.026,10,28,Math.PI*1.1),new Ft({color:2837130,roughness:.95}));return e.position.set(0,.03,-.01),e.rotation.z=-.05*Math.PI,t.add(e),t}function gp(){let n=es("bear",()=>{let r=Ar([sn(0,.15,0,.13,.15,.11),po(0,.36,0,.11),sn(0,.33,.085,.055,.042,.045),po(.085,.45,-.005,.04),po(-.085,.45,-.005,.04),un(.11,.25,.03,.15,.13,.085,.042,.036),un(-.11,.25,.03,-.15,.13,.085,.042,.036),sn(.07,.045,.07,.052,.046,.075),sn(-.07,.045,.07,.052,.046,.075)],.03),o=Fe(9067060),a=Fe(14464138);return ci(r,[-.21,-.02,-.14,.21,.51,.18],.007,(l,c,h,u,d,f)=>{if(Math.hypot(l,c-.33,h-.085)<.062&&f>.2||Math.hypot(Math.abs(l)-.085,c-.45,h-.02)<.028&&f>.2||Math.hypot(Math.abs(l)-.07,c-.045,h-.14)<.035)return a;let g=el(l*60,c*60,h*60);return Ci(o,Fe(6963750),g*.7)})}),t=new Et;t.add(Zn(n,kh({roughness:1})));let e=new Ft({color:920587,roughness:.3}),i=(r,o,a,l)=>{let c=Zn(new Mn(r,14,10),e);c.position.set(o,a,l),t.add(c)};i(.016,0,.352,.13),i(.013,.045,.395,.1),i(.013,-.045,.395,.1);let s=Zn(new nn(.065,.013,8,20),new Ft({color:13775388,roughness:.6}));return s.rotation.x=Math.PI/2-.2,s.position.set(0,.265,.01),s.scale.set(1,1,.8),t.add(s),t}function Uh(){return Ar([sn(0,-.02,0,.105,.115,.1),un(0,.05,0,0,.165,0,.055,.016),po(0,.185,0,.022)],.03)}function v1(n=0){let t=Uh();return(e,i,s)=>t(e,i,s)-n}function xp(n){let t=es("bag",()=>ci(Uh(),[-.13,-.15,-.13,.13,.22,.13],.006)),e=es("bagw",()=>{let a=Uh();return ci((l,c,h)=>ts(a(l,c,h)+.008,c-.03,.01),[-.13,-.15,-.13,.13,.08,.13],.006)}),i=new Et;if(n){let a=n("koaka");a.scale.setScalar(.75),a.position.set(0,-.04,0),a.rotation.y=.5,i.add(a),i.userData.fish=a}let s=Zn(e,new Ft({color:5940991,roughness:.1,transparent:!0,opacity:.32,depthWrite:!1}));s.castShadow=!1,i.add(s);let r=Zn(t,new ka({color:15267071,roughness:.05,transparent:!0,opacity:.26,depthWrite:!1,side:ke,clearcoat:1}));r.castShadow=!1,i.add(r);let o=Zn(new nn(.03,.005,6,16),new Ft({color:13775388,roughness:.6}));return o.position.y=.2,i.add(o),i}var y1=n=>Nn[n].lines[0].map(([t,e])=>[(t-50)/100*.26,-(e-50)/100*.26]);function _p(n,t=0){let e=Lh(y1(n));return(i,s,r)=>{let o=e(i,-r)-t,a=Math.abs(s)-.011-t;return Math.hypot(Math.max(o,0),Math.max(a,0))+Math.min(Math.max(o,a),0)}}function vp(n="hyotan",t=16046041){let e=es("kata_"+n,()=>{let s=_p(n,-.003);return ci((r,o,a)=>s(r,o,a)-.003,[-.15,-.02,-.15,.15,.02,.15],.004)}),i=new Et;return i.add(Zn(e,new Ft({color:t,roughness:.7}))),i}var Nh={omen:{x:-.52,y:.848,z:0,rx:-Math.PI/2,rz:0},kingyo:{x:0,y:.905,z:0,rx:0,rz:Math.PI/2},kata:{x:.52,y:.862,z:0,rx:0,rz:0}};function M1(n){let t=Math.cos(-n.rx),e=Math.sin(-n.rx),i=Math.cos(-n.rz),s=Math.sin(-n.rz);return(r,o,a)=>{r-=n.x,o-=n.y,a-=n.z;let l=r*i-o*s,c=r*s+o*i;return[l,c*t-a*e,c*e+a*t]}}function yp(){return es("daitop",()=>{let n=m1(0,.82,0,.85,.05,.31,.012),t=[["omen",x1(.007)],["kingyo",v1(.007)],["kata",_p("hyotan",.006)]].map(([o,a])=>{let l=M1(Nh[o]);return{P:Nh[o],f:(h,u,d)=>{let[f,g,x]=l(h,u,d);return a(f,g,x)}}}),e=(o,a,l)=>{let c=n(o,a,l);for(let h of t)Math.abs(o-h.P.x)<.27&&(c=ts(c,-h.f(o,a,l),.004));return c},i=Fe(13610626),s=Fe(10122312),r=Fe(2759184);return ci(e,[-.87,.8,-.33,.87,.885,.33],.008,(o,a,l,c,h,u)=>{if(a<.862&&Math.abs(l)<.3&&Math.abs(o)<.84){let f=li((.862-a)/.03,0,1);return Ci(Ci(i,s,.5),r,f)}let d=Math.sin(l*90+el(o*3,a*3,l*12)*4)*.5+.5;return Ci(i,s,d*.3+el(o*40,a*40,l*4)*.2)})})}function Mp(n,t){let e=Nh[t];return n.position.set(e.x,e.y,e.z),n.rotation.set(e.rx,0,e.rz,"ZYX"),n}function Fh(){return es("kitsune",()=>{let n=Ar([sn(0,.2,-.05,.165,.2,.2),sn(.12,.13,-.01,.085,.12,.17),sn(-.12,.13,-.01,.085,.12,.17),sn(0,.44,.06,.12,.19,.12),un(0,.52,.06,0,.66,.09,.09,.072),sn(0,.72,.1,.1,.092,.1),un(0,.705,.15,0,.665,.3,.058,.02),un(.06,.42,.14,.064,.05,.17,.036,.03),un(-.06,.42,.14,-.064,.05,.17,.036,.03),sn(.064,.03,.2,.04,.03,.06),sn(-.064,.03,.2,.04,.03,.06),un(0,.08,-.22,.06,.3,-.33,.065,.09),un(.06,.3,-.33,.05,.56,-.3,.09,.075),un(.05,.56,-.3,0,.78,-.19,.075,.03)],.045),t=Ar([un(.055,.77,.07,.078,.93,.045,.044,.006),un(-.055,.77,.07,-.078,.93,.045,.044,.006)],0),e=(o,a,l)=>g1(n(o,a,l),t(o,a,l),.018),i=Fe(14472904),s=Fe(10130826),r=Fe(6122058);return ci(e,[-.26,-.02,-.47,.26,.98,.38],.009,(o,a,l,c,h,u)=>{let d=Math.abs(o);if(Math.hypot(d-.045,a-.742,l-.182)<.014)return Fe(1709586);if(Math.hypot(o,a-.67,l-.305)<.018)return Fe(2761760);let f=el(o*18,a*18,l*18),g=Ci(i,s,li(f*1.3-.25,0,1));return h>.55&&f>.55?Ci(g,r,.45):g})})}var mo=new I;function kn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(t),mo[i]=0,mo.normalize();let c=.5*o/(o+a),h=1-mo.angleTo(n)/l;return Math.sign(mo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var nl=class extends _e{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,c=new I(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new I,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=kn(g,l,"z","y",r,i),d[p+1]=1-kn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-kn(g,l,"z","y",r,i),d[p+1]=1-kn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-kn(g,l,"x","z",r,t),d[p+1]=kn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[p+0]=1-kn(g,l,"x","z",r,t),d[p+1]=1-kn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[p+0]=1-kn(g,l,"x","y",r,t),d[p+1]=1-kn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=kn(g,l,"x","y",r,t),d[p+1]=1-kn(g,l,"y","x",r,e);break}}};var dn=(n,t,e)=>new I(n,t,e),D={};function Bh(){let n=t=>new Ft(t);D.shu=n({map:$f(),roughness:.55,metalness:0}),D.kuro=n({color:1511951,roughness:.6}),D.wood=n({map:Er("#7a4f2c","#3a2314",3),roughness:.8}),D.woodD=n({map:Er("#4d2f1a","#1e1109",4),roughness:.85}),D.woodL=n({map:Er("#c9a476","#8a6238",6),roughness:.75}),D.hinoki=n({map:Er("#a77a4c","#5a3a1e",8),roughness:.8}),D.roof=n({map:Rs("#5a5048",["#2a2420","#4a423b","#1e1a17"],9,256,4e3,[4,4]),roughness:.9}),D.copper=n({color:5208682,roughness:.7,metalness:.25}),D.stone=n({map:Rs("#8a877f",["#6d6a63","#aaa79e","#5a5853","#9c998f"],12,256,7e3,[1,1]),roughness:.95}),D.stoneD=n({map:Rs("#6a6760",["#55534d","#86837a","#45433f"],13,256,7e3,[1,1]),roughness:.95}),D.plaster=n({map:Rs("#e8e0cc",["#d8ceb6","#f2ecdc"],14,128,900,[2,2]),roughness:.95}),D.lattice=n({map:Jf(),roughness:.9,emissive:16747066,emissiveIntensity:.12}),D.gold=n({color:13936192,roughness:.35,metalness:.8}),D.bronze=n({color:11766332,roughness:.35,metalness:.85}),D.paperW=n({color:16315626,roughness:.9}),D.rope=n({color:14205834,roughness:1}),D.white=n({color:16052196,roughness:.55}),D.red=n({color:13775388,roughness:.5}),D.black=n({color:920587,roughness:.4}),D.stripe=n({map:Th(),roughness:.85,side:ke}),D.bellrope=n({map:Th(["#c42a17","#f6ecd6","#5a2a7a","#f6ecd6"],8,!1),roughness:.9}),D.blueTub=n({color:3108806,roughness:.35}),D.water=n({color:4163288,roughness:.08,metalness:.1,transparent:!0,opacity:.5,depthWrite:!1}),D.cloth=n({color:15852742,roughness:1,side:ke}),D.leaf=n({color:1846050,roughness:1}),D.leaf2=n({color:2373162,roughness:1}),D.ground=n({map:Rs("#5f584e",["#4a443c","#7a7268","#3a352f","#8a8276"],15,512,26e3,[18,18],[1,2.4]),roughness:1}),D.path=n({map:Rs("#77736b",["#66625b","#8a867d","#55524c"],16,128,1500,[1,1]),roughness:.95}),D.glow=new Kn({map:Sr(),color:16777215,blending:Xn,depthWrite:!1,transparent:!0}),D.foxfire=new Kn({map:Sr("rgba(230,250,255,1)","rgba(90,200,255,.45)"),blending:Xn,depthWrite:!1,transparent:!0}),D.lanR=n({map:Eh("red","\u796D"),emissiveMap:Sh("red"),emissive:16777215,emissiveIntensity:1.25,roughness:.9}),D.lanW=n({map:Eh("white","\u5949\u7D0D"),emissiveMap:Sh("white"),emissive:16777215,emissiveIntensity:1.1,roughness:.9}),D.flame=n({color:0,emissive:16756816,emissiveIntensity:2.4}),D.candy=n({color:16046041,roughness:.6}),D.fur=n({color:9067060,roughness:1}),D.fur2=n({color:14267530,roughness:1}),D.skin=n({color:15913640,roughness:.7}),D.cork=n({color:13213802,roughness:.9})}function ui(n,t){let e=n.attributes.position;for(let i=0;i<e.count;i++)e.setY(i,e.getY(i)+t(e.getX(i),e.getZ(i)));return n.computeVertexNormals(),n}var Kt=(n,t,e=0,i=0,s=0)=>{let r=new Lt(n,t);return r.position.set(e,i,s),r.castShadow=r.receiveShadow=!0,r},_t=(n,t,e,i,s,r,o,a=1)=>{let l=Math.min(.012,Math.min(n,t,e)*.22);return Kt(a>1||l<.004?new _e(n,t,e,a,1,1):new nl(n,t,e,2,l),i,s,r,o)},me=(n,t,e,i,s,r,o,a=16)=>Kt(new ze(n,t,e,a),i,s,r,o),rn=(n,t,e,i,s,r=1,o=1,a=1,l=20)=>{let c=Kt(new Mn(n,l,Math.max(8,l*.7|0)),t,e,i,s);return c.scale.set(r,o,a),c};function Rr(n,t,e,i=.03,s){let r=new wi,o=-n/2+i,a=-t/2+i,l=n-2*i,c=t-2*i;r.moveTo(o,-t/2),r.lineTo(o+l,-t/2),r.quadraticCurveTo(n/2,-t/2,n/2,a),r.lineTo(n/2,a+c),r.quadraticCurveTo(n/2,t/2,o+l,t/2),r.lineTo(o,t/2),r.quadraticCurveTo(-n/2,t/2,-n/2,a+c),r.lineTo(-n/2,a),r.quadraticCurveTo(-n/2,-t/2,o,-t/2);let h=new Da(r,{depth:e-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i*.8,bevelSegments:2,curveSegments:4});return h.translate(0,0,-(e-2*i)/2),h.computeVertexNormals(),Kt(h,s)}var Zt=(n,t)=>(n.add(t),t),Jt=(n,t)=>(n.userData.act=t,n);function Ep(){let n=[];for(let i=0;i<=18;i++){let s=-1+2*i/18;n.push(new it(Math.max(.02,.17*Math.sqrt(1-s*s*.78)),s*.22))}let e=new $i(n,24);return e.rotateY(-Math.PI/2),e}function ns(n=D.lanR,t=1){let e=new Et,i=new Lt(Ep(),n);return e.add(i),Zt(e,Kt(new ze(.09,.09,.05,16),D.kuro,0,.22,0)),Zt(e,Kt(new ze(.09,.09,.05,16),D.kuro,0,-.22,0)),Zt(e,Kt(new nn(.04,.008,6,12),D.kuro,0,.27,0)),e.scale.setScalar(t),e}function zh(){let n=new Et;for(let r of[-1,1])n.add(me(.19,.23,4.6,D.shu,r*1.75,2.3,0,24)),n.add(me(.27,.3,.42,D.kuro,r*1.75,.21,0,24)),Zt(n,Kt(new nn(.215,.03,8,24),D.kuro,r*1.75,.48,0)).rotation.x=Math.PI/2;let t=Kt(ui(new _e(6.6,.3,.52,40,1,1),r=>.028*r*r),D.kuro,0,4.86,0);n.add(t);let e=Kt(ui(new _e(6,.26,.44,40,1,1),r=>.022*r*r),D.shu,0,4.6,0);n.add(e),Zt(n,_t(4.6,.24,.26,D.shu,0,3.75,0));for(let r of[-1,1])Zt(n,_t(.18,.26,.3,D.shu,r*2.35,3.75,0));Zt(n,_t(.2,.58,.24,D.shu,0,4.18,0));let i=_t(.42,.66,.06,new Ft({map:Tr("\u7A32\u8377"),roughness:.6,emissive:3350544,emissiveIntensity:.4}),0,4.2,.16);n.add(i);let s=new Ki([dn(-1.6,3.5,.1),dn(0,3.28,.14),dn(1.6,3.5,.1)]);Zt(n,Kt(new Ai(s,30,.07,8),D.rope));for(let r of[-.9,0,.9])n.add(Sp(r,3.26+.012*r*r,.18));return Jt(t,"torii"),Jt(e,"torii"),Jt(i,"torii"),n}function Sp(n,t,e){let i=new wi;i.moveTo(0,0),i.lineTo(.07,0),i.lineTo(.07,-.1),i.lineTo(0,-.1),i.lineTo(0,-.2),i.lineTo(.07,-.2),i.lineTo(.07,-.32),i.lineTo(0,-.32),i.lineTo(0,-.4),i.lineTo(-.02,-.4),i.lineTo(-.02,-.3),i.lineTo(.05,-.3),i.lineTo(.05,-.22),i.lineTo(-.02,-.22),i.lineTo(-.02,-.12),i.lineTo(.05,-.12),i.lineTo(.05,-.02),i.lineTo(0,-.02);let s=new Lt(new mr(i),D.cloth);return s.position.set(n,t,e),s}function Hh(){let n=new Et,t=[];for(let i of[-1,1]){let s=new Et;s.position.set(i*1.55,0,0);let r=new Et;for(let o=0;o<6;o++)r.add(_t(.07,1.95,.07,D.woodD,-i*(.12+o*.25),1,0));for(let o of[.25,1,1.75])r.add(_t(1.5,.1,.09,D.woodD,-i*.76,o,0));r.add(_t(.11,2.05,.12,D.woodD,-i*1.5,1.02,0)),s.add(r),n.add(s),t.push(s)}let e=_t(.9,.1,.1,D.woodD,0,1.15,.1);return n.add(e),n.traverse(i=>Jt(i,"kido")),n.userData.doors=t,n.userData.bar=e,n}function Gh(){let n=new Et;n.add(Kt(yp(),new Ft({vertexColors:!0,roughness:.7}))),Zt(n,_t(1.7,.04,.62,D.woodL,0,.79,0));for(let t of[-.75,.75])for(let e of[-.24,.24])Zt(n,_t(.08,.77,.08,D.woodL,t,.385,e));return Zt(n,_t(1.6,.08,.55,D.woodL,0,.3,0)),n.traverse(t=>Jt(t,"dai")),n.userData.slots=["omen","kingyo","kata"],n}var xo=pp,Tp=mp,wp=gp,_o=vp,il=()=>xp(ll);function vo(){let n=new Et;return n.add(me(.035,.028,.06,D.cork,0,0,0,16)),n}function Cr(){let n=[new it(.018,-.006),new it(.06,-.006),new it(.062,0),new it(.06,.006),new it(.018,.006),new it(.018,-.006)],t=new Et,e=Kt(new $i(n,32),new Ft({color:14200906,roughness:.3,metalness:.9}));return t.add(e),t}function is(){let n=new Et,t=new Lt(new ze(.045,.04,.075,20,1,!0),D.woodL);t.material=D.woodL,n.add(t),n.add(me(.04,.04,.008,D.woodL,0,-.036,0,20));let e=me(.008,.007,.46,D.woodL,0,.01,.25,8);return e.rotation.x=Math.PI/2-.12,n.add(e),n.traverse(i=>{i.isMesh&&(i.material=D.woodL)}),n}function Ap(){let n=new Et;n.add(me(.016,.02,.38,D.woodL,0,0,0,10));let t=me(.022,.022,.07,D.red,0,-.15,0,10);return n.add(t),n}function Vh(){let n=new Et;for(let t of[-1,1]){let e=Ap();e.position.x=t*.03,e.rotation.z=t*.12,n.add(e)}return n}function sl(){let n=is(),t=me(.04,.04,.004,D.water2||(D.water2=new Ft({color:8372479,roughness:.05,metalness:.1,emissive:1391206,emissiveIntensity:.6})),0,.02,0,20);return n.add(t),n}function Ls(){let n=[];for(let t=0;t<=24;t++){let e=t/24,i=e*Math.PI,s=Math.sin(i)*.07;e>.6&&(s*=1-(e-.6)*1.1);let r=-Math.cos(i)*.065+(e>.75?(e-.75)*.1:0);n.push(new it(Math.max(s,5e-4),r))}return n.push(new it(0,.1)),new $i(n,28)}function Ds(){return D.hoju||(D.hoju=new Ft({color:9427199,emissive:2788607,emissiveIntensity:.9,roughness:.12,metalness:.1}))}function rl(){let n=new Et,t=Kt(new nn(.025,.007,8,20),D.gold);return n.add(t),n.add(me(.006,.006,.12,D.gold,0,-.085,0,8)),n.add(_t(.025,.008,.008,D.gold,.012,-.13,0)),n.add(_t(.018,.008,.008,D.gold,.009,-.112,0)),n}function ol(){let n=new Et,t=me(.003,.001,.14,D.bronze,0,0,0,6);return t.rotation.z=Math.PI/2,n.add(t),n.add(rn(.008,D.red,-.072,0,0)),n}function Wh(){let n=new Et,t=_t(.05,.16,.004,D.paperW,0,0,0);return n.add(t),n.add(_t(.052,.015,.006,D.red,0,.05,0)),n}function al(){let n=new Et,t=Kt(new nn(.11,.012,8,32),new Ft({color:16743080,roughness:.4}),0,0,0);t.rotation.x=Math.PI/2,n.add(t);let e=Kt(new Zi(.11,32),new Ft({color:16777215,roughness:.9,transparent:!0,opacity:.75,side:ke}),0,0,0);return e.rotation.x=-Math.PI/2,n.add(e),Zt(n,_t(.03,.012,.2,new Ft({color:16743080,roughness:.4}),0,0,.2)),n}var b1={koaka:[15220767,16751203,0],kuro:[1579038,3816008,0],kin:[14262570,16770186,.55]};function ll(n="koaka"){let[t,e,i]=b1[n],s=new Et,r=new Ft({color:t,roughness:.35,metalness:i}),o=new Ft({color:e,roughness:.5,transparent:!0,opacity:.85,side:ke,metalness:i*.6});s.add(rn(.05,r,0,0,0,1.25,.78,.66,18));let a=new Et;a.position.set(-.055,0,0),s.add(a);let l=new wi;l.moveTo(0,0),l.quadraticCurveTo(-.06,.07,-.1,.055),l.quadraticCurveTo(-.06,0,-.1,-.055),l.quadraticCurveTo(-.06,-.07,0,0);let c=new Lt(new mr(l,8),o);a.add(c);let h=c.clone();h.rotation.x=Math.PI/2,a.add(h);let u=new Lt(new mr((()=>{let f=new wi;return f.moveTo(-.02,0),f.quadraticCurveTo(0,.05,.03,0),f})(),6),o);u.position.set(0,.035,0),s.add(u);let d=n==="kuro"?.018:.011;for(let f of[-1,1])s.add(rn(d,D.white,.045,.012,f*.026)),s.add(rn(d*.6,D.black,.05,.013,f*(.026+d*.5)));return s.userData.tail=a,s}function Oh(n,t){let e=np();wr(e,Nn[n],0,!1,!1,t);let i=new Yi(e);i.colorSpace=hn;let s=new Ft({map:i,roughness:.9}),r=new Ft({color:new Vt(t).multiplyScalar(.85),roughness:.6}),o=Kt(new _e(.28,.022,.28),[r,r,s,r,r,r]);return o.userData={k:n,c:e,tex:i,tint:t},o}function Rp(){let n=new Et,t=Rr(.09,.07,.42,.02,D.woodD);t.position.set(0,0,.18),n.add(t);let e=me(.022,.026,.5,new Ft({color:3816e3,roughness:.4,metalness:.7}),0,.035,-.2);e.rotation.x=Math.PI/2,n.add(e);let i=vo();return i.rotation.x=Math.PI/2,i.position.set(0,.035,-.47),n.add(i),n.userData.tip=i,n}function yo(n,t="#1f3a7a",e=!1){let i=new Et,s=2.4,r=1.4;for(let u of[-s/2+.06,s/2-.06])for(let d of[-r/2+.06,r/2-.06])Zt(i,_t(.09,2.5,.09,D.wood,u,1.25,d));e||(Zt(i,Rr(s,.9,.18,.02,D.woodD)).position.set(0,.45,r/2-.1),i.add(_t(s+.1,.07,.55,D.hinoki,0,.93,r/2-.2))),Zt(i,_t(s-.1,1.9,.05,D.woodD,0,1.25,-r/2+.04));let o=Kt(ui(new _e(s+.3,.03,r+.5,1,1,12),(u,d)=>-.18*(d/(r/2+.25)+1)**2*.5),D.stripe,0,2.55,.1);o.rotation.x=.1,i.add(o);for(let u=0;u<12;u++){let d=Kt(new ze(.11,.11,.03,12,1,!1,0,Math.PI),u%2?D.red:D.cloth,-s/2-.05+(u+.5)*(s+.1)/12,2.26,r/2+.33);d.rotation.z=Math.PI/2,d.rotation.y=Math.PI/2,i.add(d)}let a=new Ft({map:Zf(n,t),roughness:1,side:ke}),l=Kt(new ve(s-.2,.42,12,2),a,0,2.08,r/2+.02);i.add(l),i.userData.noren=l;let c=rn(.05,D.flame,0,1.9,.2);i.add(c);let h=new Ae(D.glow);h.scale.set(.9,.9,1),h.position.copy(c.position),i.add(h);for(let u of[-s/2+.18,s/2-.18]){let d=ns(D.lanR,.9);d.position.set(u,2,r/2+.25),i.add(d);let f=new Ae(D.glow);f.scale.set(.8,.8,1),f.position.set(u,2,r/2+.25),i.add(f)}return i}function Xh(n){let t=_t(2.1,.05,.35,D.woodL,0,1.25,-.35),e=_t(2.1,.05,.35,D.woodL,0,1.75,-.35);n.add(t,e),Zt(n,_t(2.1,1.4,.02,new Ft({color:6951952,roughness:1}),0,1.55,-.6));let i={},s=Tp();s.position.set(-.6,1.44,-.36),i.hyotto=s;let r=xo();r.position.set(0,1.47,-.36),i.omen=r;let o=wp();o.position.set(.6,1.28,-.36),o.scale.setScalar(.95),i.kuma=o;for(let c in i)n.add(i[c]),i[c].userData.home=i[c].position.clone();let a=[15253568,3832528,14703242,4235360];[-.85,-.45,-.05,.35,.75].forEach((c,h)=>Zt(n,Rr(.16,.2+h%2*.06,.1,.015,new Ft({color:a[h%4],roughness:.5}))).position.set(c,1.88+h%2*.03,-.36));let l=Rp();return l.position.set(.55,.99,.35),l.rotation.y=.5,n.add(l),{P:i,gun:l}}var Is=["shiro","daidai","kuro","ao","momo","kin","murasaki","koaka","gin","sarasa"];function qh(n){let t=new Et;t.position.set(-.28,.42,.25),n.add(t);for(let P of[-.95,.4])for(let A of[-.12,.62])n.add(_t(.06,.42,.06,D.woodD,P-.28+.28,.21,A));let e=1.5,i=.9,s=.3;t.add(_t(e,.04,i,D.blueTub,0,0,0)),t.add(_t(e,s,.05,D.blueTub,0,s/2,i/2)),t.add(_t(e,s,.05,D.blueTub,0,s/2,-i/2)),t.add(_t(.05,s,i,D.blueTub,e/2,s/2,0)),t.add(_t(.05,s,i,D.blueTub,-e/2,s/2,0));let r=new ve(e-.06,i-.06,20,12);r.rotateX(-Math.PI/2);let o=new Lt(r,D.water);o.position.y=s-.05,t.add(o),o.renderOrder=2;let a=_t(e-.06,.01,i-.06,new Ft({color:9425151,roughness:.5}),0,.03,0);t.add(a),n.add(_t(.62,.8,.5,D.woodD,.86,.4,.3)),n.add(_t(.66,.05,.54,D.hinoki,.86,.82,.3));let l=new Et;l.position.set(.86,.845,.32),n.add(l),Zt(l,Rr(.5,.26,.3,.02,D.wood)).position.set(0,.13,0);let c=[],h=Is.map(P=>new Ft({map:tp(P),roughness:.6})),u=Is.length,d=.085,f=d*Math.cos(Math.PI/u)+.002,g=2*d*Math.sin(Math.PI/u);for(let P=0;P<3;P++){let A=new Et;A.position.set(-.13+P*.13,.13,.14),l.add(A);let R=new Lt(new ze(d*.97,d*.97,.1,u),D.woodL);R.rotation.z=Math.PI/2,R.rotation.x=Math.PI/u,A.add(R);for(let k=0;k<u;k++){let Q=new Lt(new ve(.096,g*.96),h[k]),_=k*Math.PI*2/u;Q.position.set(0,Math.sin(_)*f,Math.cos(_)*f),Q.rotation.x=-_,A.add(Q)}A.traverse(k=>Jt(k,"dial"+P)),c.push(A),A.userData.v=0}let x=g*.56,m=.13-x;for(let P of[1,-1])l.add(_t(.48,m,.1,D.wood,0,.13+P*(x+m/2),.19)),l.add(_t(.46,.012,.014,D.woodD,0,.13+P*(x+.004),.243));for(let P of[-.195,-.065,.065,.195])l.add(_t(.03,x*2,.1,D.wood,P,.13,.19));let p=_t(.52,.04,.32,D.woodD,0,.28,0);l.add(p);let E=is();E.position.set(.55,.887,.55),E.rotation.set(0,1.45,0),E.scale.setScalar(.9),n.add(E);let v=new Lt(new Mn(.2,8,6),new Be({colorWrite:!1,depthWrite:!1}));E.add(v);let S=new Lt(new ze(.035,.035,.46,6),v.material);return S.position.set(0,.01,.25),S.rotation.x=Math.PI/2-.12,E.add(S),E.traverse(P=>Jt(P,"hishaku")),{tub:t,water:o,hako:l,dials:c,lid:p,ladle:E,TW:e,TD:i,TH:s}}function Yh(n){let t=[16046041,16116946,14282720,16179654],e=["ume","hyotan","kasa","hoshi"],i=e.map((o,a)=>{let l=Oh(o,t[a]);return l.position.set(-.48+a*.32,.985,.3),l.rotation.y=(a-1.5)*.05,n.add(l),l.userData.home=l.position.clone(),l.traverse(c=>Jt(c,"board_"+o)),l});for(let o=0;o<3;o++){let a=Oh(e[(o+2)%4],t[o]);a.rotation.x=Math.PI/2,a.position.set(-.6+o*.6,1.55,-.62),n.add(a)}let s=new Lt(new ve(.5,.3),new Ft({map:Ah("\u304A\u6C17\u306B\u5165\u308A\u306E\u5F62\u3092\u629C\u3044\u305F\u3089\u8CDE\u91D1",{w:512,h:160,size:36,bg:"#f3e9d2"}),roughness:1}));s.scale.setScalar(.7),s.position.set(-.85,1,.5),s.rotation.x=-1.2,s.rotation.z=.1,n.add(s),n.userData.note=s;let r=me(.004,.002,.14,D.bronze,.55,.99,.45);return r.rotation.z=Math.PI/2,r.visible=!1,n.add(r),{boards:i,pin:r}}function Kh(){let n=new Et;Zt(n,_t(7.4,.6,5.4,D.stone,0,.3,-2.6)),Zt(n,_t(7,.12,5,D.hinoki,0,.66,-2.5));for(let _=0;_<4;_++)Zt(n,_t(2,.14,.34,D.stone,0,.07+_*0,.2+_*0)).position.set(0,.1+_*.15,.55-_*.3);for(let _ of[-3.2,-1.1,1.1,3.2])n.add(me(.14,.14,3,D.shu,_,2.2,-.4,16));for(let _ of[-3.2,3.2])for(let M of[-2.5,-4.6])n.add(me(.14,.14,3,D.shu,_,2.2,M,16));let t=_t(2,2.4,.08,D.lattice,-2.15,1.95,-.55),e=_t(2,2.4,.08,D.lattice,2.15,1.95,-.55),i=_t(2,2.4,.08,D.lattice,0,1.95,-.8);n.add(t,e,i),Jt(t,"tobira"),Jt(e,"tobira"),Jt(i,"tobira");let s=new Et;s.position.set(0,1.55,-.74),n.add(s),s.add(Rr(.16,.2,.05,.015,D.bronze));let r=Kt(new nn(.05,.01,8,16,Math.PI),D.bronze,0,.1,0);s.add(r);for(let _ of[-1,1]){let M=Kt(new ai(.025,.05,4),D.bronze,_*.045,.115,.02);M.rotation.z=-_*.35,s.add(M)}s.add(_t(.012,.03,.01,D.black,0,-.03,.03)),s.traverse(_=>Jt(_,"tobira"));let o=new Et;o.position.set(0,.72,-3.4),n.add(o),Zt(o,_t(1.8,.62,.7,D.hinoki,0,.31,0)),Zt(o,_t(1.9,.05,.8,D.woodD,0,.645,0)),Zt(o,_t(2.6,1.9,.06,new Ft({color:2759184,roughness:1}),0,1.4,-.9));let a=new Et;a.position.set(0,1.12,-.1),o.add(a);let l=Kt(new ze(.26,.26,.02,40),new Ft({color:15262415,roughness:.12,metalness:.75,emissive:4209194,emissiveIntensity:.5}));l.rotation.x=Math.PI/2,a.add(l);let c=Kt(new nn(.265,.02,10,40),D.bronze);a.add(c);for(let _ of[-1,1]){let M=_t(.04,.42,.04,D.woodD,_*.16,-.3,-.05);M.rotation.z=_*.25,a.add(M)}a.add(_t(.5,.05,.2,D.woodD,0,-.48,-.04)),a.traverse(_=>Jt(_,"kagami"));let h=new Et;h.position.set(.58,.67,.1),o.add(h),h.add(_t(.34,.03,.14,D.shu,0,0,0));for(let _ of[-1,1]){let M=Ap();M.position.set(0,.035,_*.032),M.rotation.z=Math.PI/2,h.add(M)}h.traverse(_=>Jt(_,"bachi"));let u=h;for(let _ of[-1,1]){o.add(me(.025,.025,.18,D.white,_*.78,.75,.1,10));let M=new Ae(D.glow);M.scale.set(.25,.25,1),M.position.set(_*.78,.88,.1),o.add(M)}let d=new Ri(16756848,0,4.5,1.5);d.position.set(0,1.3,.7),o.add(d),o.traverse(_=>{_.userData.act||Jt(_,"naijin")});for(let _ of[-3.25,3.25])Zt(n,_t(.08,2.4,4.2,D.plaster,_,1.95,-2.6));Zt(n,_t(6.4,2.4,.1,D.plaster,0,1.95,-4.7)),Zt(n,_t(7,.3,.3,D.shu,0,3.55,-.4)),Zt(n,_t(7,.22,.22,D.woodD,0,3.8,-.4));let f=new Et;f.position.set(0,3.9,-2.5),n.add(f);let g=Kt(ui(new _e(8.8,.22,4,30,1,10),(_,M)=>.012*_*_+.035*(M+2)**2),D.roof,0,0,0);g.geometry.translate(0,0,2),g.rotation.x=.5,g.position.set(0,2.1,0),f.add(g);let x=g.clone();x.rotation.set(.5,Math.PI,0,"YXZ"),f.add(x);let m=Kt(ui(new _e(8.9,.14,.16,30,1,1),_=>.012*_*_),D.copper,0,.3,3.6);f.add(m);let p=m.clone();p.position.z=-3.6,f.add(p),f.add(_t(8,.34,.5,D.roof,0,2.2,0));for(let _ of[-1,1]){let M=_t(.5,.5,.55,D.roof,_*4,2.4,0);M.rotation.z=_*.3,f.add(M)}let E=Kt(ui(new _e(3.4,.14,1.6,30,1,6),(_,M)=>-.09*_*_+.2*Math.cos(_*1.1)-.1*M),D.roof,0,3.75,.7);n.add(E);let v=Kt(ui(new _e(3.5,.1,.1,30,1,1),_=>-.09*_*_+.2*Math.cos(_*1.1)),D.copper,0,3.67,1.52);n.add(v),Jt(g,"haiden"),Jt(x,"haiden"),Jt(E,"haiden"),Zt(n,_t(.9,.5,.06,new Ft({map:Tr("\u7A32\u8377\u793E",{vertical:!1,w:256,h:128,size:66}),roughness:.6}),0,3.45,.02));let S=new Ki([dn(-1.8,3.25,.05),dn(-.9,3.05,.12),dn(0,2.98,.14),dn(.9,3.05,.12),dn(1.8,3.25,.05)]);Zt(n,Kt(new Ai(S,40,.12,10),D.rope));for(let _ of[-1.2,-.4,.4,1.2])n.add(Sp(_,2.95+.03*_*_,.25));let P=new Et;P.position.set(0,3.2,.6),n.add(P),P.add(me(.02,.02,.14,D.kuro,0,-.07,0));let A=rn(.2,D.bronze,0,-.32,0,1,.95,1,28);P.add(A),P.add(_t(.3,.02,.03,D.black,0,-.38,.17));let R=new Ki([dn(0,-.5,0),dn(.02,-1.2,.03),dn(-.01,-1.9,.02),dn(0,-2.25,0)]);P.add(Kt(new Ai(R,20,.05,10),D.bellrope)),P.add(rn(.07,D.bellrope,0,-2.3,0,1,1.3,1)),P.traverse(_=>Jt(_,"suzu"));let k=new Et;k.position.set(0,.66,1.5),n.add(k),Zt(k,Rr(1.7,.7,.7,.02,D.woodD)).position.set(0,.35,0);for(let _=0;_<9;_++){let M=_t(1.62,.04,.08,D.wood,0,.72,-.28+_*.07);M.rotation.x=.5,k.add(M)}Zt(k,_t(1,.2,.02,new Ft({map:Ah("\u5949\u7D0D",{bg:"#2a1a10",fg:"#e7c66a",size:64,w:256,h:96}),roughness:.6}),0,.42,.36)),k.traverse(_=>Jt(_,"saisen"));let Q=new Ae(D.foxfire.clone());return Q.scale.set(.5,.5,1),n.userData.glint=Q,n.userData.suzu=P,n.userData.sai=k,n.userData.doorC=i,n.userData.lock=s,n.userData.nai=o,n.userData.naiL=d,n.userData.pins=u,n.userData.bachi=h,n.userData.kagami=a,n}function $h(){let n=new Et;for(let s of[-.85,.85])Zt(n,_t(.08,1.7,.08,D.wood,s,.85,0));Zt(n,_t(1.9,.06,.1,D.wood,0,1.68,0));let t=Kt(ui(new _e(2.1,.05,.5,10,1,1),s=>.03*s*s),D.roof,0,1.75,0);n.add(t),Zt(n,_t(1.75,.03,.03,D.red,0,1.38,.02));let e=[],i=new Ft({map:Qf(),transparent:!0,alphaTest:.5,roughness:.8,side:oi});for(let s=0;s<4;s++){let r=new Et;r.position.set(-.6+s*.4,1.38,.03),n.add(r);let o=new Lt(new ve(.34,.3),new Ft({map:jf(s,!0),transparent:!0,alphaTest:.5,roughness:.8}));o.position.y=-.12,o.castShadow=!0;let a=new Lt(new ve(.34,.3),i);a.position.y=-.12,a.rotation.y=Math.PI;let l=new Et;l.add(o,a),l.rotation.y=Math.PI,r.add(l),e.push({piv:l,front:o,i:s})}for(let s=0;s<6;s++){let r=new Lt(new ve(.26,.23),i);r.position.set(-.75+s*.3,.8+s%2*.05,.02),r.rotation.z=(s%3-1)*.1,r.rotation.y=Math.PI,n.add(r)}return Zt(n,_t(1.75,.03,.03,D.red,0,.9,.02)),n.traverse(s=>Jt(s,"ema")),n.userData.emas=e,n}function Zh(){let n=new Et,t=[];for(let x=0;x<=16;x++){let m=-1+2*x/16;t.push(new it(.44+.08*(1-m*m),m*.32))}let e=Kt(new $i(t,40),new Ft({map:Er("#7a2a18","#3a0e06",17),roughness:.45}),0,0,0);e.rotation.x=Math.PI/2,n.add(e),Jt(e,"taikoRim");let i=new Ft({map:ep(),roughness:.8}),s=Kt(new Zi(.43,48),i,0,0,.325);n.add(s),Jt(s,"taikoHead");let r=Kt(new Zi(.43,48),i,0,0,-.325);r.rotation.y=Math.PI,n.add(r),Jt(r,"taikoHead");for(let x of[.32,-.32])for(let m=0;m<28;m++){let p=m/28*Math.PI*2;n.add(rn(.014,D.gold,Math.cos(p)*.455,Math.sin(p)*.455,x,1,1,1,6))}for(let x of[-1,1]){let m=Kt(new nn(.04,.01,6,12),D.gold,x*.52,0,0);m.rotation.y=Math.PI/2,n.add(m)}let o=new Et;o.position.y=-1.05,n.add(o);for(let x of[-1,1]){let m=_t(.08,1,.08,D.woodD,x*.5,.45,0);m.rotation.z=x*.15,o.add(m);let p=_t(.1,.06,.6,D.woodD,x*.55,.03,0);o.add(p)}o.add(_t(1.1,.06,.08,D.woodD,0,.25,0));for(let x of[-1,1]){let m=_t(.08,.1,.3,D.woodD,x*.5,.92,0);o.add(m)}let a=new Et;for(let x of[-1,1]){let m=me(.018,.022,.42,D.woodL,x*.1,0,0,10);m.rotation.z=x*.6,a.add(m)}a.position.set(.5,-.12,.34),a.rotation.z=.5,n.add(a),a.visible=!1,n.userData.bachi=a;let l=new Et;l.position.set(0,-.72,0),n.add(l);let c=_t(.5,.16,.34,D.woodD,0,0,0);l.add(c);let h=new Et;l.add(h),h.add(_t(.46,.12,.3,D.wood,0,0,.03));let u=new Lt(new ve(.44,.11),new Ft({map:Tr("\u8ED2\u306E\u706F\u306B\u306A\u3089\u3044\u3066\u6253\u3064\u3079\u3057",{vertical:!1,bg:"#2a1a10",fg:"#e7c66a",w:512,h:128,size:40,border:"#b38a3c"}),roughness:.6}));u.position.set(0,0,.182),h.add(u);let d=new Et,f=new Lt(new ve(.2,.14),new Ft({color:15985366,roughness:.9}));f.rotation.x=-Math.PI/2,f.position.y=.062,d.add(f);let g=ol();return g.scale.setScalar(1.7),g.rotation.set(-Math.PI/2,0,.5),g.position.set(0,.07,0),d.add(g),d.position.z=.02,d.visible=!1,h.add(d),n.userData.drawer=h,n.userData.needle=d,n.traverse(x=>{x.userData.act||Jt(x,"taiko")}),n}function Jh(){let n=new Et;for(let c of[-1.05,1.05])for(let h of[-.85,.85])n.add(me(.08,.08,2.6,D.shu,c,1.3,h,12));let t=new Et;t.position.y=2.6,n.add(t);for(let c of[-1,1]){let h=Kt(ui(new _e(3,.12,1.4,20,1,1),u=>.03*u*u),D.roof,0,.3,c*.62);h.rotation.x=c*.48,t.add(h)}t.add(_t(2.6,.16,.2,D.roof,0,.62,0)),t.add(_t(2.3,.14,.14,D.shu,0,-.02,.85)),t.add(_t(2.3,.14,.14,D.shu,0,-.02,-.85));let e=new Et;e.position.set(0,0,0),n.add(e),e.add(_t(1.7,.55,.9,D.stone,0,.28,0)),e.add(_t(1.7,.2,.1,D.stone,0,.65,.4)),e.add(_t(1.7,.2,.1,D.stone,0,.65,-.4)),e.add(_t(.1,.2,.9,D.stone,.8,.65,0)),e.add(_t(.1,.2,.9,D.stone,-.8,.65,0));let i=new ve(1.5,.7,12,6);i.rotateX(-Math.PI/2);let s=new Lt(i,new Ft({color:1849946,roughness:.05,metalness:.3,transparent:!0,opacity:.85}));s.position.y=.7,e.add(s);let r=Cr();r.position.set(.3,.6,.05),r.rotation.x=.2,e.add(r);let o=new Ae(D.glow);o.scale.set(.18,.18,1),o.position.set(.3,.69,.05),e.add(o);let a=me(.04,.04,1,new Ft({color:6982202,roughness:.5}),-.6,1,-.25);a.rotation.z=1.1,n.add(a),Zt(n,_t(1.5,.03,.05,new Ft({color:6982202,roughness:.6}),0,.74,.36));let l=is();return l.position.set(0,.79,.3),l.rotation.y=.15,l.visible=!1,n.add(l),e.traverse(c=>Jt(c,"chozu")),n.userData.water=s,n.userData.cork=r,n.userData.shine=o,n.userData.ladle=l,n}function cl(n=!1){let t=new Et;if(Zt(t,_t(.9,.5,.7,D.stoneD,0,.25,0)),Zt(t,_t(.78,.35,.58,D.stone,0,.675,0)),Zt(t,_t(.86,.08,.66,D.stoneD,0,.89,0)),n){let r=new Lt(new ve(.5,.32),new Ft({map:ip(Nn.hyotan),roughness:.95}));r.position.set(0,.675,-.293),r.rotation.y=Math.PI,t.add(r),t.userData.carve=r}let e=new Et;e.position.y=.93,t.add(e),e.add(Kt(Fh(),new Ft({vertexColors:!0,roughness:.92})));let i=[];for(let r of[-1,1]){let o=new Lt(new Mn(.013,10,8),new Be({color:16765024}));o.position.set(r*.045,.742,.19),o.visible=!1,e.add(o),i.push(o);let a=new Ae(D.eyeGlow||(D.eyeGlow=Object.assign(D.foxfire.clone(),{depthTest:!1})));a.scale.set(.2,.2,1),a.renderOrder=5,o.add(a)}t.userData.eyes=i;let s=Kt(new ai(.15,.2,24,1,!0,-Math.PI*.42,Math.PI*.84),new Ft({color:12855831,roughness:1,side:ke}),0,.5,.08);if(s.rotation.x=-.12,e.add(s),n){let r=me(.009,.009,.16,D.gold,0,.655,.24,8);r.rotation.z=Math.PI/2,e.add(r),t.userData.key=r}else{let r=new Lt(Ls(),Ds());r.scale.setScalar(.5),r.position.set(0,.632,.262),r.visible=!1,e.add(r),t.userData.hoju=r;let o=rn(.03,D.black,0,.642,.245,.9,.55,1.5,14);o.castShadow=!1,e.add(o),o.visible=!1;let a=new Et;a.position.set(0,.652,.17),e.add(a);let l=Kt(new ze(.016,.034,.13,14),new Ft({color:12433322,roughness:.95}));l.rotation.x=Math.PI/2,l.position.set(0,-.014,.065),l.scale.set(1,.55,1),a.add(l);let c=new Ft({map:Rh(),color:10137722,roughness:1,transparent:!0}),h=new Et;e.add(h),h.add(rn(.062,c,0,.668,.238,1.05,.8,1.25,16)),h.add(rn(.04,c,.035,.7,.2,1,.8,1,12)),h.add(rn(.038,c,-.03,.63,.22,1,.8,1.1,12)),t.userData.jaw=a,t.userData.cav=o,t.userData.mossM=h;let u=new Lt(new ve(.62,.31),new Ft({map:rp(["\u5C4B\u6839\u306B\u98DB\u3070\u3055\u308C\u3057","\u308F\u304C\u5B9D\u73E0\u3092\u8FD4\u3055\u3070","\u5F1F \u9375\u3092\u308F\u305F\u3055\u3080"]),roughness:.95}));u.position.set(0,.675,.2915),t.add(u);let d=new Lt(new ve(.74,.36),new Ft({map:Rh(),transparent:!0,roughness:1,depthWrite:!1}));d.position.set(0,.675,.2935),t.add(d);let f=new Lt(new ve(.86,.2),d.material);f.position.set(0,.82,.2945),t.add(f),t.userData.moss=[d,f],t.userData.insc=u}return t}function jh(){let n=new Et;Zt(n,_t(.6,.9,.45,D.shu,0,.45,0)),Zt(n,_t(.66,.05,.5,D.woodD,0,.92,0));let t=new Et;t.position.set(0,.95,0),t.scale.setScalar(1.35),n.add(t);let e=Kt(new ze(.11,.11,.4,6),D.wood,0,.2,0);t.add(e),t.add(Kt(new ze(.115,.115,.03,6),D.woodD,0,.41,0));let i=new Lt(new ve(.09,.3),new Ft({map:Tr("\u5FA1\u795E\u7C64",{bg:"#f1e4c6",fg:"#1d1510",w:64,h:256,size:52,border:"#c42a17"}),roughness:.7}));i.position.set(0,.2,.0955),t.add(i);let s=me(.008,.008,.12,D.woodL,0,.45,0,6);s.visible=!1,t.add(s);let r=new Lt(new ve(.3,.72),new Ft({map:Tr("\u304A\u307F\u304F\u3058",{bg:"#f6ecd6",fg:"#1d1510",w:128,h:320,size:70,border:"#c42a17"}),roughness:.85}));return r.position.set(0,.45,.228),n.add(r),n.traverse(o=>Jt(o,"omikuji")),n.userData.box=t,n.userData.stick=s,n}function Qh(){let n=new Et;n.add(me(.32,.36,.14,D.stoneD,0,.07,0,6)),n.add(me(.11,.14,.9,D.stone,0,.6,0,12)),n.add(me(.28,.2,.14,D.stone,0,1.1,0,6)),Zt(n,_t(.36,.34,.36,D.stone,0,1.34,0));let t=_t(.2,.16,.37,D.flame,0,1.34,0);n.add(t);let e=_t(.37,.16,.2,D.flame,0,1.34,0);n.add(e),Zt(n,Kt(new ai(.42,.3,6),D.stone,0,1.66,0)),n.add(rn(.07,D.stone,0,1.86,0));let i=new Ae(D.glow);return i.scale.set(1.1,1.1,1),i.position.y=1.34,n.add(i),n}function go(n=1){let t=new Et,e=new Ki([dn(0,0,0),dn(.02,-.06,0),dn(.01,-.13,.01),dn(-.03,-.18,.02)]),i=new Ai(e,16,.026,10),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=Math.min(1,Math.max(0,-s.getY(r)/.19)),a=1-o*.75,l=e.getPoint(o);s.setX(r,l.x+(s.getX(r)-l.x)*a),s.setZ(r,l.z+(s.getZ(r)-l.z)*a)}return i.computeVertexNormals(),t.add(Kt(i,D.chili||(D.chili=new Ft({color:14163472,roughness:.3,emissive:3802112,emissiveIntensity:.4})))),t.add(me(.024,.02,.02,D.stem||(D.stem=new Ft({color:4160042,roughness:.7})),0,.01,0,10)),t.add(me(.005,.006,.04,D.stem,0,.035,0,6)),t.scale.setScalar(n),t}function tu(){let n=new Et;n.add(me(.11,.12,.05,D.woodD,0,.025,0,18));let t=go(1.6);t.position.set(0,.36,0),t.rotation.z=.25,n.add(t);let e=go(1.1);return e.position.set(.05,.26,.04),e.rotation.set(.3,1.2,-.4),n.add(e),n}function eu(){let n=new Et,t=new Ft({color:15261908,roughness:1}),e=new Ft({color:8018490,roughness:1});n.add(rn(.15,t,0,.1,0,1.25,.7,1)),n.add(rn(.06,e,-.05,.17,-.02,1.4,.5,1.3));let i=rn(.085,t,.16,.11,.05,1,.85,1);n.add(i);for(let r of[-1,1]){let o=Kt(new ai(.032,.06,4),r>0?t:e,.16+r*.045,.19,.05);o.rotation.z=-r*.25,n.add(o)}for(let r of[-1,1])n.add(_t(.025,.004,.004,D.black,.225,.125,.05+r*.03));let s=new Lt(new nn(.13,.022,8,20,Math.PI*1.1),e);return s.rotation.set(Math.PI/2,0,.4),s.position.set(-.02,.04,0),n.add(s),n.userData.head=i,n}function nu(){let n=new Et,t=Kt(Fh(),new Ft({vertexColors:!0,roughness:.92}));t.scale.setScalar(.42),n.add(t);let e=Kt(new ai(.06,.08,16,1,!0,-Math.PI*.42,Math.PI*.84),new Ft({color:12855831,roughness:1,side:ke}),0,.21,.035);return n.add(e),n}function iu(){let n=new Et,t=new Ft({color:9429200,roughness:.05,metalness:.1,transparent:!0,opacity:.55}),e=[[0,0],[.032,0],[.034,.01],[.034,.1],[.024,.13],[.03,.15],[.02,.18],[.016,.2],[.016,.22],[0,.22]].map(([i,s])=>new it(i,s));return n.add(Kt(new $i(e,20),t)),n.add(rn(.012,D.water2||D.white,0,.145,0)),n.add(me(.017,.017,.01,D.blueTub,0,.222,0,12)),n}function su(){let n=new Et;n.add(_t(.1,.025,.23,D.woodL,0,.06,0));for(let e of[-.06,.06])n.add(_t(.09,.05,.025,D.woodL,0,.025,e));let t=new Lt(new nn(.03,.006,6,14,Math.PI),D.red);return t.position.set(0,.075,.03),t.rotation.y=Math.PI/2,n.add(t),n}var{M:Le}=hl,kt=(n,t,e)=>new I(n,t,e);function Cp(n){Bh();let t={anim:[],lights:[],lan:[]};n.background=new Vt(461080),n.fog=new Ea(724516,.028);let e=new Lt(new Mn(90,32,16),new Be({map:sp(),side:je,fog:!1,depthWrite:!1}));n.add(e);let i=[],s=bn(4);for(let U=0;U<700;U++){let ht=s()*Math.PI*2,lt=.08+s()*1.3,et=85;i.push(Math.cos(ht)*Math.cos(lt)*et,Math.sin(lt)*et,Math.sin(ht)*Math.cos(lt)*et)}let r=new we;r.setAttribute("position",new te(i,3)),n.add(new wa(r,new so({color:13621503,size:.22,sizeAttenuation:!0,fog:!1,transparent:!0,opacity:.85})));let o=new Lt(new Zi(3.2,40),new Be({color:16774096,fog:!1}));o.position.set(-30,38,-62),o.lookAt(0,0,0),n.add(o);let a=new Ae(new Kn({map:Sr("rgba(255,240,200,.9)","rgba(150,170,255,.18)"),blending:Xn,fog:!1,depthWrite:!1}));a.position.copy(o.position),a.scale.set(34,34,1),n.add(a),Jt(o,"h_tsuki");let l=new Ae(new Kn({map:Sr("rgba(255,255,255,1)","rgba(170,190,255,.25)"),blending:Xn,fog:!1,depthWrite:!1,transparent:!0}));l.position.set(24,33,-50),l.scale.setScalar(2.2),n.add(l),Jt(l,"h_hoshi");let c=new Lt(new Mn(2.4,8,6),new Be({colorWrite:!1,depthWrite:!1}));c.position.copy(l.position),n.add(c),Jt(c,"h_hoshi"),t.moon=o,t.hoshi=l,n.add(new xr(3820170,1708556,.55));let h=new _r(10465535,.75);h.position.set(-12,20,12),h.castShadow=!0,h.shadow.mapSize.set(1024,1024);let u=h.shadow.camera;u.left=-22,u.right=22,u.top=22,u.bottom=-22,u.near=1,u.far=70,h.shadow.bias=-8e-4,h.shadow.normalBias=.03,n.add(h),t.moonL=h;let d=(U,ht,lt,et=6,dt=9)=>{let At=new Ri(16751184,et,dt,1.6);return At.position.set(U,ht,lt),n.add(At),t.lights.push(At),At.userData.base=et,At},f=new Lt(new ve(120,120),Le.ground);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,n.add(f);let g=new _e(1.5,.08,.7),x=[];for(let U=12;U>=-12;U-=.78)x.push([0,U,0]);for(let U=1.2;U<=9;U+=.78)x.push([U,2.2,Math.PI/2]);for(let U=-1.2;U>=-9;U-=.78)x.push([U,2.2,Math.PI/2]);let m=new Ss(g,Le.path,x.length),p=new he,E=new gn,v=kt(1,1,1);x.forEach(([U,ht,lt],et)=>{E.setFromAxisAngle(kt(0,1,0),lt+(s()-.5)*.04),p.compose(kt(U+(s()-.5)*.05,.03,ht),E,kt(1+(s()-.5)*.1,1,1)),m.setMatrixAt(et,p)}),m.receiveShadow=!0,n.add(m);let S=[];for(let U=0;U<90;U++){let ht=s()*Math.PI*2,lt=21+s()*22;S.push([Math.cos(ht)*lt,Math.sin(ht)*lt*.9,.8+s()*.7])}[[-15,-14],[15,-15],[-17,9],[17,11],[-6,-21],[7,-21],[-20,-3],[20,-2],[-13,16],[13,17]].forEach(([U,ht])=>S.push([U,ht,1+s()*.4]));let P=new Ss(new ze(.25,.4,1,8),new Ft({color:3810840,roughness:1}),S.length),A=new ai(1,1,9),R=[0,1,2].map(U=>new Ss(A,U%2?Le.leaf2:Le.leaf,S.length));S.forEach(([U,ht,lt],et)=>{p.compose(kt(U,3*lt,ht),E.identity(),kt(lt,6*lt,lt)),P.setMatrixAt(et,p),R.forEach((dt,At)=>{p.compose(kt(U,(5+At*3.2)*lt,ht),E.setFromAxisAngle(kt(0,1,0),et+At),kt((3.4-At*.8)*lt,(5-At*.6)*lt,(3.4-At*.8)*lt)),dt.setMatrixAt(et,p)})}),P.castShadow=!0,n.add(P),R.forEach(U=>{U.castShadow=!0,n.add(U)});let k=new Lt(new ze(70,70,14,48,1,!0),new Be({color:658460,side:je,fog:!1}));k.position.y=4,n.add(k);let Q=[],_=[],M=(U,ht,lt,et,dt)=>{let At=Math.round(Math.hypot(lt-U,et-ht)/1.2);for(let ct=0;ct<=At;ct++){let ue=U+(lt-U)*ct/At,Xt=ht+(et-ht)*ct/At;dt&&dt(ue,Xt)||Q.push([ue,Xt])}_.push([U,ht,lt,et])};M(-15,14,-2.6,14),M(2.6,14,15,14),M(-15,14,-15,-17),M(15,14,15,-17),M(-15,-17,15,-17);let O=new Ss(new _e(.14,1.1,.14),Le.shu,Q.length);Q.forEach(([U,ht],lt)=>{p.compose(kt(U,.55,ht),E.identity(),v),O.setMatrixAt(lt,p)}),O.castShadow=!0,n.add(O);for(let[U,ht,lt,et]of _)for(let dt of[.95,.45]){let At=Math.hypot(lt-U,et-ht),ct=new Lt(new _e(At,.08,.08),Le.shu);ct.position.set((U+lt)/2,dt,(ht+et)/2),ct.rotation.y=-Math.atan2(et-ht,lt-U),n.add(ct)}[[-1.6,9.2],[1.6,9.2],[-3.5,-10.4],[3.5,-10.4],[-1.6,3],[1.6,3]].forEach(([U,ht])=>{let lt=Qh();lt.position.set(U,0,ht),n.add(lt)});let V=zh();V.position.set(0,0,13),V.rotation.y=Math.PI,n.add(V);let L=Hh();L.position.set(0,0,13.05),L.rotation.y=Math.PI,n.add(L);let Z=Gh();Z.position.set(0,0,11.3),Z.rotation.y=Math.PI,n.add(Z);let H=new Lt(new ve(3.2,2.2),new Be({color:16752720,transparent:!0,opacity:0,blending:Xn,depthWrite:!1}));H.position.set(0,1.1,14.2),H.rotation.y=Math.PI,n.add(H);let tt=new Et;tt.visible=!1,n.add(tt);for(let U=0;U<14;U++){let ht=ns(U%3?Le.lanR:Le.lanW,1.2);ht.position.set((U%2?-1:1)*(1.6+U%4*.6),2.4+U%3*.2,17+U*1.6),tt.add(ht);let lt=new Ae(Le.glow);lt.scale.set(1.6,1.6,1),lt.position.copy(ht.position),tt.add(lt)}let Y=new Ri(16752720,0,16,1.4);Y.position.set(0,2.5,17),n.add(Y),[-2.7,2.7].forEach(U=>{let ht=new Lt(new ze(.04,.05,3.2,8),Le.woodD);ht.position.set(U,1.6,12.2),n.add(ht);let lt=new Lt(new _e(.5,.04,.04),Le.woodD);lt.position.set(U-Math.sign(U)*.2,3.1,12.2),n.add(lt);let et=ns(Le.lanW,1.5);et.position.set(U-Math.sign(U)*.35,2.65,12.2),n.add(et),Jt(et,"chochin"),et.traverse(At=>Jt(At,"chochin"));let dt=new Ae(Le.glow);dt.scale.set(2,2,1),dt.position.copy(et.position),n.add(dt),t.lan.push({o:et,base:et.position.clone(),ph:U})}),d(0,2.6,11.4,9,10);let N=Kh();N.position.set(0,0,-13),n.add(N);let X=new Et;n.add(X);let J=new Lt(Ls(),Ds());J.scale.setScalar(1.4),X.add(J);let pt=new Lt(new Mn(.28,8,6),new Be({colorWrite:!1,depthWrite:!1}));X.add(pt),X.add(N.userData.glint),X.traverse(U=>Jt(U,"hoju")),t.hojuHome=kt(2.6,5.5,-13.75),X.position.copy(t.hojuHome);let Ot=new Ri(5943551,1.2,2.2,1.6);X.add(Ot);let z=$h();z.position.set(-3,0,-7.4),z.rotation.y=.45,n.add(z);let rt=Zh();rt.position.set(2,1.05,-7.6),rt.rotation.y=-.3,n.add(rt),d(0,3,-10.4,10,10),d(-1.6,2.4,-5.8,4,5),d(1.6,2.4,-5.8,4,5),d(0,3.4,-11.6,4,6),["don","don","ka","don","ka","don","ka"].forEach((U,ht)=>{let lt=-2.7+ht*.9,et=U==="don",dt=et?3.62:3.72,At=ns(Le.lanR,et?1.25:.72);At.position.set(lt,dt,-11.3),n.add(At);let ct=dt+.27*(et?1.25:.72),ue=new Lt(new ze(.008,.008,4.15-ct,5),Le.kuro);ue.position.set(lt,(4.15+ct)/2,-11.3),n.add(ue);let Xt=new Ae(Le.glow);Xt.scale.setScalar(et?1.3:.8),Xt.position.copy(At.position),n.add(Xt),t.lan.push({o:At,base:At.position.clone(),ph:ht})});let ut=new Et;n.add(ut);let Mt=yo("\u5C04\u7684","#8a1a12");Mt.position.set(8.5,0,-.3),Mt.rotation.y=Math.PI/2-.5,n.add(Mt);let yt=Xh(Mt);Mt.traverse(U=>{U.userData.act||Jt(U,"shateki")});let xt=yo("\u91D1\u9B5A","#1f3a7a",!0);xt.position.set(12.5,0,-.3),xt.rotation.y=-Math.PI/2+.5,n.add(xt);let Wt=qh(xt);xt.traverse(U=>{U.userData.act||Jt(U,"kingyo")});let wt=yo("\u578B\u629C\u304D","#2a5a3a");wt.position.set(10.5,0,-4.4),n.add(wt);let C=Yh(wt);wt.traverse(U=>{U.userData.act||Jt(U,"katanuki")});let gt=[];for(let U=0;U<4;U++){let ht=2.8-U*2.3;gt.push([kt(8.8,3.1,ht),kt(12.2,3.1,ht-1.3)])}gt.push([kt(-1.6,3.4,8),kt(-1.6,3.4,-6)],[kt(1.6,3.4,8),kt(1.6,3.4,-6)]);for(let[U,ht]of gt){let lt=U.clone().lerp(ht,.5);lt.y-=.45;let et=new pr(U,lt,ht),dt=new Lt(new Ai(et,20,.01,4),Le.kuro);n.add(dt);let At=Math.round(U.distanceTo(ht)/.9);for(let ct=1;ct<At;ct++){let ue=et.getPoint(ct/At),Xt=ns(ct%2?Le.lanR:Le.lanW,.9);if(Xt.position.copy(ue).add(kt(0,-.26,0)),n.add(Xt),t.lan.push({o:Xt,base:Xt.position.clone(),ph:ct*1.7+ue.z}),ct%2){let Bt=new Ae(Le.glow);Bt.scale.set(1,1,1),Bt.position.copy(Xt.position),n.add(Bt),t.lan.push({o:Bt,base:Bt.position.clone(),ph:ct*1.7+ue.z,spr:1})}}}d(10.5,2.6,1.5,9,9),d(10.5,2.8,-2.6,3.2,6),d(0,3,2,5,9);let st=Jh();st.position.set(-10.2,0,-2.4),n.add(st);let mt=cl(!0);mt.position.set(-11.9,0,.4),mt.rotation.y=.45,n.add(mt),mt.traverse(U=>Jt(U,"kitsuneL"));let ot=cl(!1);ot.position.set(-8.5,0,.4),ot.rotation.y=-.45,n.add(ot),ot.traverse(U=>Jt(U,"kitsuneR"));let Pt=jh();Pt.position.set(-8.9,0,-1.4),Pt.rotation.y=-.3,n.add(Pt),d(-10.2,2.3,-1.4,7,7),d(-10.2,2,1.8,3,6),[-11.25,-9.15].forEach((U,ht)=>{let lt=ns(Le.lanW,1);lt.position.set(U,2.2,-1.5),n.add(lt);let et=new Ae(Le.glow);et.scale.set(1.2,1.2,1),et.position.copy(lt.position),n.add(et),t.lan.push({o:lt,base:lt.position.clone(),ph:ht*2})});let Ct=[o,c],Nt=(U,ht,lt,et,dt,At=0)=>(U.position.set(lt,et,dt),U.rotation.y=At,n.add(U),U.traverse(ct=>Jt(ct,ht)),Ct.push(U),U);t.oki=Nt(tu(),"h_togarashi",1.6,1.72,3,.6);let ie=new Lt(new _e(.6,.36,.45),D.woodD);ie.position.set(-12.5,.18,6.9),n.add(ie),t.neko=Nt(eu(),"h_neko",-12.55,.36,6.9,-.6);let w=new Lt(new _e(.35,.3,.35),D.stoneD);w.position.set(13.2,.15,10.2),n.add(w),t.kogi=Nt(nu(),"h_kogitsune",13.2,.3,10.2,Math.PI+.5);let y=new Lt(new _e(.9,.42,.35),D.wood);y.position.set(7.4,.21,5.6),y.rotation.y=.4,n.add(y),Nt(iu(),"h_ramune",7.45,.42,5.6),Nt(su(),"h_geta",-.9,0,5.4,.7),t.hidden=Ct;let j=new Ri(16756848,2.4,7,1.4);n.add(j),t.hand=j;let nt=new Et;nt.visible=!1,n.add(nt);for(let U=0;U<26;U++){let ht=new Ae(Le.foxfire);ht.scale.set(.45,.45,1);let lt=s()*Math.PI*2,et=3+s()*11;ht.position.set(Math.cos(lt)*et,1.4+s()*2.6,Math.sin(lt)*et),ht.userData.base=ht.position.clone(),ht.userData.ph=s()*6,nt.add(ht)}Object.assign(t,{hoju:X,torii:V,kido:L,dai:Z,beyond:H,outside:tt,outL:Y,hai:N,ema:z,tk:rt,shateki:Mt,sg:yt,kingyo:xt,kg:Wt,kata:wt,kt:C,cho:st,foxL:mt,foxR:ot,kuji:Pt,fires:nt});let at=(U,ht,lt)=>(U.updateMatrixWorld(!0),{pos:U.localToWorld(ht.clone()),look:U.localToWorld(lt.clone())});return t.stations=[{name:"\u9CE5\u5C45",pos:kt(0,1.6,7.4),look:kt(0,2.3,13)},{name:"\u62DD\u6BBF",pos:kt(0,1.6,-1.4),look:kt(0,2.4,-12)},{name:"\u5C4B\u53F0\u901A\u308A",pos:kt(10.5,1.6,5.2),look:kt(10.5,1.5,-4)},{name:"\u624B\u6C34\u820E",pos:kt(-10.2,1.6,4.6),look:kt(-10.2,1.2,-2.6)}],t.focus={shateki:at(Mt,kt(0,1.4,1.75),kt(0,1.42,-.4)),kingyoBox:Object.assign(at(xt,kt(.86,1.14,.95),kt(.86,.93,.42)),{fitW:.8,liftL:.1}),kingyoTub:at(xt,kt(-.28,1.8,1.1),kt(-.28,.62,.15)),kata:at(wt,kt(0,1.5,1.3),kt(0,.92,.22)),kataBoard:at(wt,kt(0,1.42,.98),kt(0,1,.52)),kuji:at(Pt,kt(0,1.38,1.6),kt(0,.9,0)),fox:at(mt,kt(-.05,1.3,2),kt(0,.95,0)),sanpai:at(N,kt(0,1.55,4.4),kt(0,1.8,.8)),chozuF:at(st,kt(0,2,1.9),kt(0,.5,-.1)),foxBack:at(mt,kt(.25,1.1,-1.6),kt(0,.66,0)),foxR:at(ot,kt(.05,1.2,1.85),kt(0,.86,0)),foxRFace:Object.assign(at(ot,kt(0,1.78,.74),kt(0,1.63,.22)),{zoom:1.2}),foxRDai:at(ot,kt(0,.75,1.25),kt(0,.67,.29)),naijin:at(N,kt(.3,1.9,-1.3),kt(0,1.5,-3.4)),naijinOut:{pos:kt(.3,2,-14.3),look:kt(-3,1.35,-7.4),zoom:2.7},ema:at(z,kt(0,1.35,1.75),kt(0,1.22,0)),taiko:at(rt,kt(0,.05,1.8),kt(0,-.3,0)),taikoDr:at(rt,kt(.35,-.1,.95),kt(0,-.68,.3)),dai:at(Z,kt(0,1.8,1.4),kt(0,.85,0)),exit:{pos:kt(0,1.6,16.5),look:kt(0,1.8,26)}},t}function Pp(n,t,e){let i=(e?1.8:1)*(n.sway||1),s=n.lightMul==null?1:n.lightMul;for(let l of n.lan){let c=Math.sin(t*1.3*Math.min(i,2.4)+l.ph)*.05*i;l.o.position.x=l.base.x+c*.4,l.spr||(l.o.rotation.z=c)}for(let l of n.lights)l.intensity=l.userData.base*s*(e?1.35:1)*(1+Math.sin(t*9+l.position.x)*.03+Math.sin(t*23+l.position.z)*.02);let r=n.kg.water.geometry.attributes.position;for(let l=0;l<r.count;l++)r.setY(l,Math.sin(r.getX(l)*9+t*2)*.004+Math.cos(r.getZ(l)*11+t*1.6)*.004);r.needsUpdate=!0;let o=n.hai.userData.glint;o.material.opacity=.7+.3*Math.sin(t*2.3),o.scale.setScalar((n.hoju.position.y>3?.8:.35)+.15*Math.sin(t*3.1));let a=n.cho.userData.shine;a.visible=n.cho.userData.cork.visible,a.scale.setScalar(.26+.08*Math.sin(t*4));{let l=t%3.6/.4|0,c=t%.4/.4,u=[2,2,1,2,1,2,1,0,0][l]||0;n.hoshi.material.opacity=u?Math.max(.15,1-c*1.6):.15,n.hoshi.scale.setScalar(u===2?3:u===1?2:1.4)}if(n.neko&&(n.neko.scale.y=1+Math.sin(t*1.6)*.025),n.fires.visible)for(let l of n.fires.children)l.position.y=l.userData.base.y+Math.sin(t*1.2+l.userData.ph)*.35,l.position.x=l.userData.base.x+Math.sin(t*.6+l.userData.ph)*.4,l.material.opacity=.7}function Ip(n){let t=0,e=null,i=null,s=null,r=null,o=null,a=null,l=null,c=null,h=!0,u=0,d=0;try{h=localStorage.getItem("jinja-snd")!=="0"}catch{}function f(){if(!e)try{e=new(window.AudioContext||window.webkitAudioContext),s=e.createDynamicsCompressor(),s.threshold.value=-14,s.ratio.value=3,s.connect(e.destination),i=e.createGain(),i.gain.value=h?.85:0,i.connect(s),r=e.createConvolver();let N=e.sampleRate*2.6,X=e.createBuffer(2,N,e.sampleRate);for(let z=0;z<2;z++){let rt=X.getChannelData(z);for(let ut=0;ut<N;ut++)rt[ut]=(Math.random()*2-1)*Math.pow(1-ut/N,3.2)}r.buffer=X;let J=e.createGain();J.gain.value=.55,r.connect(J),J.connect(i),o=e.createGain(),o.gain.value=1,o.connect(r),a=e.createGain(),l=e.createBiquadFilter(),l.type="lowpass",l.frequency.value=1100,l.Q.value=.4,a.connect(l),l.connect(i);let pt=e.createGain();pt.gain.value=.9,l.connect(pt),pt.connect(o),a.gain.value=0,c=e.createGain(),c.gain.value=0,c.connect(i);let Ot=e.createGain();Ot.gain.value=.35,c.connect(Ot),Ot.connect(o)}catch{e=null}return e&&e.state==="suspended"&&e.resume(),e}let g=()=>e.currentTime;function x(N,X,J,pt="sine",Ot=.2,z,rt){let ut=f();if(!ut)return;let Mt=ut.createOscillator(),yt=ut.createGain(),xt=g()+X;Mt.type=pt,Mt.frequency.setValueAtTime(N,xt),z&&Mt.frequency.exponentialRampToValueAtTime(z,xt+J),yt.gain.setValueAtTime(0,xt),yt.gain.linearRampToValueAtTime(Ot,xt+.006),yt.gain.exponentialRampToValueAtTime(4e-4,xt+J),Mt.connect(yt),yt.connect(rt||i),Mt.start(xt),Mt.stop(xt+J+.05)}let m=null;function p(N,X,J=.2,pt=1200,Ot=1,z="bandpass",rt){let ut=f();if(!ut)return;if(!m){m=ut.createBuffer(1,ut.sampleRate*2,ut.sampleRate);let wt=m.getChannelData(0);for(let C=0;C<wt.length;C++)wt[C]=Math.random()*2-1}let Mt=ut.createBufferSource();Mt.buffer=m;let yt=ut.createBiquadFilter();yt.type=z,yt.frequency.value=pt,yt.Q.value=Ot;let xt=ut.createGain(),Wt=g()+N;xt.gain.setValueAtTime(J,Wt),xt.gain.exponentialRampToValueAtTime(4e-4,Wt+X),Mt.connect(yt),yt.connect(xt),xt.connect(rt||i),Mt.start(Wt,Math.random()),Mt.stop(Wt+X+.05)}let E=(N,X=1,J)=>{x(92,N,.7,"sine",.55*X,46,J),x(140,N,.18,"triangle",.12*X,70,J),p(N,.09,.3*X,260,1,"lowpass",J)},v=(N,X=1,J)=>{x(420,N,.09,"sine",.22*X,300,J),p(N,.05,.32*X,1800,2.5,"bandpass",J)},S=(N,X=1,J)=>{for(let[pt,Ot]of[[1180,.05],[1873,.035],[2654,.03],[3412,.02],[4730,.012]])x(pt,N,.22*X+.05,"square",Ot*X*.6,null,J);p(N,.06,.12*X,6e3,1,"highpass",J)},P=(N,X,J,pt=.08,Ot,z)=>{let rt=f();if(!rt)return;let ut=rt.createOscillator(),Mt=rt.createOscillator(),yt=rt.createGain(),xt=rt.createOscillator(),Wt=rt.createGain(),wt=g()+X;ut.type="sine",Mt.type="triangle",ut.frequency.setValueAtTime(z||N,wt),ut.frequency.exponentialRampToValueAtTime(N,wt+.06),Mt.frequency.setValueAtTime((z||N)*2,wt),Mt.frequency.exponentialRampToValueAtTime(N*2,wt+.06),xt.frequency.value=5.6,Wt.gain.value=N*.014,xt.connect(Wt),Wt.connect(ut.frequency);let C=rt.createGain();C.gain.value=.12,Mt.connect(C),C.connect(yt),yt.gain.setValueAtTime(0,wt),yt.gain.linearRampToValueAtTime(pt,wt+.04),yt.gain.setValueAtTime(pt*.9,wt+J*.75),yt.gain.linearRampToValueAtTime(0,wt+J),ut.connect(yt),yt.connect(Ot||i),[ut,Mt,xt].forEach(gt=>{gt.start(wt),gt.stop(wt+J+.05)}),p(X,Math.min(.12,J),pt*.35,N*2.2,3,"bandpass",Ot)},A="x.x.xx.xx.x.xxx.",R="X.....X.X.......",k="C.cc..cCC.cc..c.",Q={D:587.3,E:659.3,G:784,A:880,B:987.8,d:1174.7,e:1318.5,g:1568},_=[["A",4],["B",2],["A",2],["G",4],["E",4],["G",2],["A",2],["d",4],["B",4],["A",4],["B",2],["d",2],["e",6],["d",2],["B",4],["A",4],["G",2],["E",2],["G",4],["A",8],[0,4],["d",2],["e",2],["g",4],["e",2],["d",2],["B",4],["A",2],["B",2],["d",4],["B",2],["A",2],["G",4],["E",4],["D",8],[0,8]],M=[];{let N=0,X=0;for(let[J,pt]of _)M.push([N,J?Q[J]:0,pt,X]),X=J?Q[J]:X,N+=pt;M.total=N}let O=0,V=0,L="off",Z=112;function H(N){if(!f())return;L=N;let J=g();a.gain.cancelScheduledValues(J),c.gain.cancelScheduledValues(J),a.gain.setTargetAtTime(N==="far"?.55:0,J,.8),c.gain.setTargetAtTime(N==="near"?.75:0,J,.6),N!=="off"&&!d&&(O=0,V=g()+.1,d=setInterval(tt,25))}function tt(){if(!e)return;if(n()==="pause"||!h){V=g()+.1;return}let X=60/Z/4;for(;V<g()+.15;){let J=V-g(),pt=O%16,Ot=L==="near"?c:a;if(L!=="off"){A[pt]==="x"&&v(J,(pt%4===0?1:.75)*(.9+Math.random()*.2),Ot),R[pt]==="X"&&E(J,1,Ot),k[pt]!=="."&&S(J,k[pt]==="C"?1:.6,Ot);let z=O%M.total;for(let[rt,ut,Mt,yt]of M)rt===z&&ut&&P(ut,J,Mt*X*.96,.085,Ot,yt&&Math.random()<.5?yt:0)}V+=X,O++}}function Y(){clearInterval(u),u=setInterval(()=>{if(!h||!e||n()!=="play"||L==="near")return;let N=4200+Math.random()*300;for(let X=0;X<4;X++)x(N,X*.06,.045,"sine",.012)},1100+Math.random()*600)}return{get on(){return h},set(N){h=N;try{localStorage.setItem("jinja-snd",N?"1":"0")}catch{}i&&(i.gain.value=N?.85:0),N&&f()},wake(){f(),Y()},far(){H("far")},near(){H("near")},off(){H("off")},tap(){x(900,0,.04,"triangle",.04)},get(){x(1046,0,.18,"triangle",.13),x(1568,.09,.34,"triangle",.11),x(2093,.18,.3,"sine",.05)},no(){x(196,0,.18,"square",.045),x(155,.08,.22,"square",.045)},coin(){x(2637,0,.12,"square",.035),x(3136,.07,.3,"triangle",.07),p(.24,.12,.12,2600,2),x(2350,.26,.28,"triangle",.05)},bell(){for(let N=0;N<3;N++)[523,1046*1.01,1568*.99,2093,2794].forEach((X,J)=>x(X*(1+Math.random()*.01),N*.3,1.4-J*.15,"sine",.08/(J+1),null,o));for(let N=0;N<3;N++)[523,1046].forEach(X=>x(X,N*.3,1.2,"sine",.05))},wind(){p(0,1.6,.14,600,.5),p(.3,1.2,.06,1600,.7)},gust(){p(0,3.4,.24,380,.4),p(.4,2.8,.11,1200,.6),p(1,2.2,.06,2600,.8)},slam(){p(0,.3,.55,300,.8),x(72,0,.55,"sine",.32,40),p(.05,.5,.12,900,2)},crowd(N){clearInterval(t),N&&(t=setInterval(()=>{if(!(!h||!e))for(let X=0;X<2;X++)p(Math.random()*.1,.16+Math.random()*.25,.016+Math.random()*.018,450+Math.random()*900,3+Math.random()*4,"bandpass",c)},120))},fox(){x(1250,0,.16,"sine",.07,1700),x(1500,.2,.25,"sine",.06,1e3)},shot(){p(0,.08,.4,1900,1.2),x(330,0,.07,"square",.05,140)},plink(){x(1400,0,.06,"triangle",.08),x(1100,.05,.06,"triangle",.06)},splash(){p(0,.32,.16,900,.8),p(.05,.2,.09,2400,1)},crack(){p(0,.12,.38,2400,2),x(700,0,.1,"square",.06,200)},creak(){p(0,1.2,.14,420,7),x(88,0,1.1,"sawtooth",.028,66)},click(){x(2200,0,.03,"square",.045)},don(){E(0,1)},ka(){S(0,.5),x(1750,0,.05,"square",.05)},shake(){for(let N=0;N<5;N++)p(N*.07,.05,.18,2600+N*200,3)},clear(){let N=i;[784,880,1047,1175,1319,1568].forEach((X,J)=>P(X,J*.14,.5,.09,N)),E(0),E(.42),S(.7),E(.84)}}}var St=n=>document.getElementById(n),jn=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qn=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches),Xe=n=>n<.5?2*n*n:1-(-2*n+2)**2/2,jt=(n,t,e)=>new I(n,t,e),Ir=n=>(n=Math.max(0,Math.round(n)),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),Wp=n=>{n=Math.max(0,Math.round(n));let t=Math.floor(n/60);return(t?t+"\u5206":"")+n%60+"\u79D2"},Sn=window.TG&&TG.game?TG.game("jinja",{title:"\u795E\u793E\u304B\u3089\u306E\u8131\u51FA",order:"low",rank:n=>Math.max(1,Math.round(n)),unrank:n=>n,format:n=>Wp(n),tags:["\u795E\u793E\u304B\u3089\u306E\u8131\u51FA","\u3068\u3046\u304C\u3089\u3057GAMES"]}):null,ss=St("gl"),Pi=window.__glCtx||null,De=new no(Pi?{canvas:Pi.canvas,context:Pi.gl}:{canvas:ss,antialias:!0,powerPreference:"high-performance"});De.toneMapping=uo;De.toneMappingExposure=1.08;De.shadowMap.enabled=!0;De.shadowMap.type=hh;var du=Math.min(window.devicePixelRatio||1,1.75);De.setPixelRatio(du);var Ue=new io,G=Cp(Ue),fe=new Je(60,1,.05,200);Ue.add(fe);var di=null,gl=null,E1=De.capabilities.isWebGL2||De.extensions.has("OES_texture_half_float")&&De.extensions.has("EXT_color_buffer_half_float");if(E1)try{di=new Ya(De),di.addPass(new Ka(Ue,fe)),gl=new Mr(new it(256,256),.55,.5,.9),di.addPass(gl),di.addPass(new $a)}catch{di=null}function fu(){let n=Pi?Pi.w:innerWidth,t=Pi?Pi.h:innerHeight;De.setSize(n,t,!1),di&&(di.setPixelRatio(du),di.setSize(n,t)),fe.aspect=n/t,pu=Math.min(85,Math.max(55,(i=>2*Math.atan(Math.tan(i/2*Math.PI/180)/fe.aspect)*180/Math.PI)(62))),Xp()}var cu=1,pu=62;function Xp(){fe.fov=pu/cu,fe.updateProjectionMatrix()}function xl(n,t){let e=cu;Math.abs(n-e)<.01||qt(t,i=>{cu=e+(n-e)*Xe(i),Xp()})}addEventListener("resize",fu);fu();var b,vt=Ip(()=>b?b.st:"menu"),pi={kuji:{name:"\u304A\u307F\u304F\u3058",mk:Wh,s:1,rx:.2,desc:""},hishaku:{name:"\u67C4\u6753",mk:is,s:1,rx:.5,desc:"\u91D1\u9B5A\u5C4B\u53F0\u306E\u6C34\u69FD\u306B\u639B\u304B\u3063\u3066\u3044\u305F\u67C4\u6753\u3002\u624B\u6C34\u820E\u306E\u67C4\u6753\u304B\u3051\u306E\u7269\u3089\u3057\u3044\u3002\u624B\u306E\u5C4A\u304B\u306A\u3044\u3082\u306E\u3092\u3059\u304F\u3063\u305F\u308A\u3001\u6C34\u3092\u304F\u3093\u3060\u308A\u3067\u304D\u308B\u3002"},hishakuW:{name:"\u6C34\u306E\u5165\u3063\u305F\u67C4\u6753",mk:sl,s:1,rx:.5,desc:"\u624B\u6C34\u9262\u306E\u6C34\u3092\u306A\u307F\u306A\u307F\u3068\u304F\u3093\u3060\u67C4\u6753\u3002\u3053\u307C\u3055\u306A\u3044\u3088\u3046\u306B\u3002"},bachi:{name:"\u64A5",mk:Vh,s:1,rx:.3,desc:"\u62DD\u6BBF\u306E\u4E2D\u306B\u4F9B\u3048\u3066\u3042\u3063\u305F\u3001\u592A\u9F13\u306E\u64A5\u3002"},zeni:{name:"\u4E94\u5186\u7389",mk:Cr,s:2.2,rx:1.2,desc:"\u624B\u6C34\u9262\u306E\u5E95\u306B\u6C88\u3093\u3067\u3044\u305F\u4E94\u5186\u7389\u3002\u3054\u7E01\u304C\u3042\u308A\u307E\u3059\u3088\u3046\u306B\u3002"},hoju:{name:"\u5B9D\u73E0",mk:()=>{let n=new Et;return n.add(new Lt(Ls(),Ds())),n},s:1.1,rx:.1,desc:"\u5C4B\u6839\u304B\u3089\u8EE2\u304C\u308A\u843D\u3061\u3066\u304D\u305F\u3001\u9752\u304F\u5149\u308B\u7389\u3002\u72D0\u306E\u50CF\u304C\u3088\u304F\u6301\u3063\u3066\u3044\u308B\u7389\u306B\u4F3C\u3066\u3044\u308B\u3002"},kagi:{name:"\u91D1\u306E\u9375",mk:rl,s:1.1,rx:.2,desc:"\u5DE6\u306E\u72D0\u304C\u304F\u308F\u3048\u3066\u3044\u305F\u91D1\u306E\u9375\u3002\u6301\u3061\u624B\u304C\u72D0\u306E\u9854\u306E\u5F62\u3092\u3057\u3066\u3044\u308B\u3002"},hari:{name:"\u91DD",mk:ol,s:1,rx:.4,desc:"\u592A\u9F13\u53F0\u306E\u5F15\u304D\u51FA\u3057\u306B\u5165\u3063\u3066\u3044\u305F\u3001\u578B\u629C\u304D\u7528\u306E\u91DD\u3002"},cork:{name:"\u30B3\u30EB\u30AF\u5F3E",mk:vo,s:2.6,desc:"\u578B\u629C\u304D\u306E\u8CDE\u91D1\u3002\u5C04\u7684\u306E\u30B3\u30EB\u30AF\u306E\u5F3E\u3002"},omen:{name:"\u72D0\u306E\u304A\u9762",mk:xo,s:1,desc:"\u5C04\u7684\u3067\u843D\u3068\u3057\u305F\u72D0\u306E\u304A\u9762\u3002\u9CE5\u5C45\u306E\u53F0\u306E\u304F\u307C\u307F\u3068\u540C\u3058\u5F62\u3060\u3002"},kata:{name:"\u578B\u629C\u304D\uFF08\u3072\u3087\u3046\u305F\u3093\uFF09",mk:()=>_o("hyotan"),s:1.1,rx:.9,desc:"\u304D\u308C\u3044\u306B\u629C\u3051\u305F\u3001\u3072\u3087\u3046\u305F\u3093\u306E\u578B\u629C\u304D\u3002\u9CE5\u5C45\u306E\u53F0\u306E\u304F\u307C\u307F\u3068\u540C\u3058\u5F62\u3060\u3002"},poi:{name:"\u30DD\u30A4",mk:al,s:1,rx:.9,desc:"\u9053\u5177\u7BB1\u306B\u5165\u3063\u3066\u3044\u305F\u3001\u65B0\u3057\u3044\u30DD\u30A4\u3002"},kingyo:{name:"\u91D1\u9B5A",mk:il,s:1,desc:"\u3059\u304F\u3063\u305F\u8D64\u3044\u91D1\u9B5A\u3002\u888B\u306E\u4E2D\u3067\u5143\u6C17\u306B\u6CF3\u3044\u3067\u3044\u308B\u3002"}},bo={};function S1(){let t=new tn(160,160);t.texture.colorSpace=hn;let e=new io;e.add(new xr(16773341,4206624,1.6));let i=new _r(16777215,2.2);i.position.set(1,2,3),e.add(i);let s=new Je(30,1,.01,10);s.position.set(0,0,1.25);let r=new Uint8Array(160*160*4),o=Re(160,160),a=o.getContext("2d"),l=De.toneMapping;for(let c in pi){let h=pi[c],u=h.mk(),d=new Yn().setFromObject(u),f=d.getCenter(new I),g=d.getSize(new I).length();u.position.sub(f);let x=new Et;x.add(u),x.scale.setScalar(.62/g*h.s*(c==="cork"||c==="zeni"||c==="hoju"?.45:1)),x.rotation.x=h.rx||.25,x.rotation.y=-.35,e.add(x),De.setRenderTarget(t),De.setClearColor(0,0),De.clear(),De.render(e,s),De.readRenderTargetPixels(t,0,0,160,160,r);let m=a.createImageData(160,160);for(let p=0;p<160;p++)m.data.set(r.subarray((159-p)*160*4,(160-p)*160*4),p*160*4);a.clearRect(0,0,160,160),a.putImageData(m,0,0);try{bo[c]=o.toDataURL("image/png")}catch{bo[c]=""}e.remove(x)}De.setRenderTarget(null),De.setClearColor(0,1),De.toneMapping=l,t.dispose()}var bl=n=>bo[n]?`<img src="${bo[n]}" alt="">`:`<span class="ph">${jn(pi[n].name[0])}</span>`;function mu(){b={st:"menu",view:0,focus:null,t:0,pen:0,hints:0,inv:[],sel:null,f:{},n:{},placed:{omen:0,kingyo:0,kata:0},beats:[],secret:!1,lock:[0,0,0],busy:0}}mu();var rs=n=>b.inv.includes(n);function On(n){rs(n)||(b.inv.push(n),os(n),vt.get(),A1(pi[n].name+" \u3092\u624B\u306B\u5165\u308C\u305F"))}function ls(n){b.inv=b.inv.filter(t=>t!==n),b.sel===n&&(b.sel=null),os()}function qp(n,t){let e=b.inv.indexOf(n);e<0||(b.inv[e]=t,b.sel===n&&(b.sel=t),os(t))}function os(n){let t=St("bag"),e=St("bHint2");t.querySelectorAll(".slot").forEach(i=>i.remove());for(let i=0;i<8;i++){let s=document.createElement("button");s.className="slot";let r=b.inv[i];r?(s.innerHTML=bl(r),r===n&&s.classList.add("nw"),r===b.sel&&s.classList.add("sel"),s.setAttribute("aria-label",pi[r].name+(r===b.sel?"\uFF08\u624B\u306B\u6301\u3063\u3066\u3044\u308B\u3002\u3082\u3046\u4E00\u5EA6\u62BC\u3059\u3068\u3057\u307E\u3046\uFF09":"\u3092\u624B\u306B\u6301\u3064")),s.setAttribute("aria-pressed",r===b.sel),s.onclick=()=>{vt.tap(),gu(b.sel===r?null:r)}):(s.setAttribute("aria-label","\u7A7A\u304D"),s.tabIndex=-1),t.insertBefore(s,e)}T1()}function gu(n){n&&!rs(n)&&(n=null),b.sel=n,os(),n&&ft(pi[n].name+"\u3092\u624B\u306B\u6301\u3063\u305F\u3002\u4F7F\u3044\u305F\u3044\u5834\u6240\u3092\u30BF\u30C3\u30D7\u3057\u3088\u3046\u3002","\u6301\u3061\u7269")}function T1(){let n=St("sel");if(!n)return;let t=b.sel;if(!t){n.innerHTML="",n.classList.remove("on");return}n.innerHTML=`<span class="si">${bl(t)}</span><span class="st"><b>${jn(pi[t].name)}</b>\u3092\u624B\u306B\u6301\u3063\u3066\u3044\u308B</span><button id="selLook">\u3088\u304F\u898B\u308B</button><button id="selOff">\u3057\u307E\u3046</button>`,n.classList.add("on"),St("selLook").onclick=()=>{vt.tap(),w1(t)},St("selOff").onclick=()=>{vt.tap(),gu(null)}}function w1(n){if(n==="kuji")return dm();let t=pi[n];Sl(t.name,`<div class="ic">${bl(n)}</div><p>${jn(t.desc)}</p>`)}var Lp=0;function ft(n,t){St("mt").textContent=n,St("mo").textContent=t||(b.focus?_l[b.focus]:Fn[b.view].name);let e=St("msg");e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash","on"),St("say").textContent=n,clearTimeout(Lp),Lp=setTimeout(()=>e.classList.remove("on"),Math.min(9e3,2600+n.length*90))}var Lr=[["escape","\u8131\u51FA","\u795E\u793E\u304B\u3089\u629C\u3051\u51FA\u3057\u305F"],["matsuri","\u796D\u308A\u3070\u3084\u3057","\u592A\u9F13\u3067\u796D\u308A\u3070\u3084\u3057\u3092\u547C\u3073\u623B\u3057\u305F"],["nohint","\u81EA\u529B\u3067","\u30D2\u30F3\u30C8\u3092\u898B\u305A\u306B\u629C\u3051\u51FA\u3057\u305F"],["fast","\u72D0\u3082\u3073\u3063\u304F\u308A","15\u5206\u4EE5\u5185\u306B\u629C\u3051\u51FA\u3057\u305F"],["tsuki","\u6708\u898B","\u6708\u306B\u3055\u308F\u308D\u3046\u3068\u3057\u305F"],["hoshi","\u62CD\u5B50\u661F","\u796D\u308A\u3070\u3084\u3057\u306E\u62CD\u5B50\u3067\u77AC\u304F\u661F\u3092\u898B\u3064\u3051\u305F"],["togarashi","\u3068\u3046\u304C\u3089\u3057\u796D\u308A","\u3068\u3046\u304C\u3089\u3057\u306E\u7F6E\u7269\u3092\u898B\u3064\u3051\u305F"],["neko","\u732B\u306E\u624B","\u6728\u7BB1\u306E\u4E0A\u306E\u732B\u3092\u306A\u3067\u305F"],["kogitsune","\u304B\u304F\u308C\u3093\u307C","\u67F5\u306E\u9670\u306E\u5B50\u72D0\u3092\u898B\u3064\u3051\u305F"],["ramune","\u30D3\u30FC\u7389","\u30E9\u30E0\u30CD\u306E\u74F6\u3092\u898B\u3064\u3051\u305F"],["geta","\u843D\u3068\u3057\u7269","\u7247\u65B9\u3060\u3051\u306E\u4E0B\u99C4\u3092\u898B\u3064\u3051\u305F"],["tatari","\u795F\u308A","\u72D0\u3092100\u56DE\u7D9A\u3051\u3066\u3055\u308F\u3063\u305F"],["suzu","\u9CF4\u3089\u3057\u3059\u304E","\u9234\u309210\u56DE\u9CF4\u3089\u3057\u305F"],["kuji","\u304A\u307F\u304F\u3058\u597D\u304D","\u304A\u307F\u304F\u3058\u30925\u56DE\u5F15\u3044\u305F"],["kuma","\u3073\u304F\u3068\u3082\u3057\u306A\u3044","\u5C04\u7684\u3067\u304F\u307E\u306B\u5F53\u3066\u305F"],["wari","\u4E0D\u5668\u7528","\u578B\u629C\u304D\u30923\u56DE\u5272\u3063\u305F"],["temizu","\u8EAB\u3082\u5FC3\u3082","\u624B\u6C34\u30673\u56DE\u6E05\u3081\u305F"],["nige","\u9003\u3052\u8DB3","\u9ED2\u3068\u91D1\u306E\u91D1\u9B5A\u306B\u9003\u3052\u3089\u308C\u305F"]],Dp=Object.fromEntries(Lr.map(n=>[n[0],n])),Ii={};try{Ii=JSON.parse(localStorage.getItem("jinja_ach")||"{}")||{}}catch{Ii={}}var hu=[],ru=!1;function Pn(n){if(!Dp[n]||b.ach&&b.ach[n])return;(b.ach||(b.ach={}))[n]=1;let t=!Ii[n];Ii[n]=1;try{localStorage.setItem("jinja_ach",JSON.stringify(Ii))}catch{}hu.push([Dp[n][1],t]),Yp()}function Yp(){if(ru||!hu.length)return;ru=!0;let[n,t]=hu.shift(),e=St("ach");e.innerHTML=`<small>\u5B9F\u7E3E\u89E3\u9664${t?"":"\uFF08\u3075\u305F\u305F\u3073\uFF09"}</small><b>${jn(n)}</b>`,e.classList.add("on"),vt.plink&&vt.plink(),setTimeout(()=>{e.classList.remove("on"),setTimeout(()=>{ru=!1,Yp()},400)},2600)}var El=n=>b.n[n]=(b.n[n]||0)+1;function Kp(){return`<p style="margin:4px 0 8px">${Lr.filter(t=>Ii[t[0]]).length} / ${Lr.length}</p><ul class="achl">${Lr.map(t=>Ii[t[0]]?`<li class="on"><b>${jn(t[1])}</b><small>${jn(t[2])}</small></li>`:`<li><b>${jn(t[1])}</b><small>\u307E\u3060</small></li>`).join("")}</ul>`}var Up=0;function A1(n){let t=St("toast");t.textContent=n,t.classList.add("on"),clearTimeout(Up),Up=setTimeout(()=>t.classList.remove("on"),1800)}function Sl(n,t){Ns();let e=document.createElement("div");e.className="paper",e.id="paper",e.setAttribute("role","dialog"),e.setAttribute("aria-label",n),e.innerHTML=`<div class="ph2"><b>${jn(n)}</b><button class="x" aria-label="\u9589\u3058\u308B"></button></div><div class="pb">${t}</div>`,e.querySelector(".x").onclick=()=>{vt.tap(),Ns()},document.body.appendChild(e),setTimeout(()=>e.querySelector(".x").focus({preventScroll:!0}),30)}function Ns(){let n=St("paper");n&&n.remove()}var Fn=G.stations,_l={foxRFace:"\u53F3\u306E\u72D0\u306E\u9854",foxRDai:"\u53F3\u306E\u72D0\u306E\u53F0\u5EA7",naijinOut:"\u93E1\u306E\u9593\uFF08\u3075\u308A\u8FD4\u308A\uFF09",sanpai:"\u62DD\u6BBF\u306E\u524D",chozuF:"\u624B\u6C34\u820E",foxBack:"\u5DE6\u306E\u72D0",foxR:"\u53F3\u306E\u72D0",naijin:"\u93E1\u306E\u9593",shateki:"\u5C04\u7684",kingyoBox:"\u91D1\u9B5A\u3059\u304F\u3044",kingyoTub:"\u91D1\u9B5A\u3059\u304F\u3044",kata:"\u578B\u629C\u304D",kataBoard:"\u578B\u629C\u304D",kuji:"\u304A\u307F\u304F\u3058",fox:"\u5DE6\u306E\u72D0",ema:"\u7D75\u99AC",taiko:"\u592A\u9F13",dai:"\u5949\u7D0D\u53F0",exit:"\u9CE5\u5C45\u306E\u5916"},Dt={from:null,to:null,t:1,dur:1,pos:new I,q:new gn,yaw:0,pitch:0,tyaw:0,tpitch:0},xu=n=>{let t=new he().lookAt(n.pos,n.look,jt(0,1,0));return new gn().setFromRotationMatrix(t)};function xn(n,t=1.1,e=0){let i=Dt.q.clone().premultiply(new gn().setFromAxisAngle(jt(0,1,0),Dt.yaw)).multiply(new gn().setFromAxisAngle(jt(1,0,0),Dt.pitch));Dt.yaw=Dt.pitch=0;let s=n.pos.clone();if(n.fitW){let r=Math.atan(Math.tan(pu/(n.zoom||1)/2*Math.PI/180)*fe.aspect),o=n.fitW/2/Math.tan(r),a=s.clone().sub(n.look),l=a.length();l<o&&(s=n.look.clone().add(a.multiplyScalar(o/l)))}if(n.liftL&&fe.aspect>1&&(s.y-=n.liftL,n={pos:s,look:n.look.clone().setY(n.look.y-n.liftL)}),Dt.from={pos:Dt.pos.clone(),q:i},Dt.to={pos:s,q:xu(n)},Dt.t=0,Dt.dur=Qn?.01:t,Dt.tyaw=0,Dt.tpitch=0,Dt.turn=null,e){let r=new yn().setFromQuaternion(Dt.from.q,"YXZ"),o=new yn().setFromQuaternion(Dt.to.q,"YXZ"),a=o.y-r.y;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;e>0&&a>.02&&(a-=2*Math.PI),e<0&&a<-.02&&(a+=2*Math.PI),Dt.turn={y0:r.y,dy:a,x0:r.x,x1:o.x}}}function Bn(n,t=150){let e=()=>{Dt.from?setTimeout(e,60):setTimeout(n,t)};e()}function _u(n){Dt.pos.copy(n.pos),Dt.q.copy(xu(n)),Dt.t=1,Dt.from=null,Dt.yaw=Dt.pitch=Dt.tyaw=Dt.tpitch=0}function R1(n,t){if(Dt.from){Dt.t=Math.min(1,Dt.t+n/Dt.dur);let i=Xe(Dt.t);if(Dt.pos.lerpVectors(Dt.from.pos,Dt.to.pos,i),Dt.turn){let s=Dt.turn;Dt.q.setFromEuler(new yn(s.x0+(s.x1-s.x0)*i,s.y0+s.dy*i,0,"YXZ"))}else Dt.q.slerpQuaternions(Dt.from.q,Dt.to.q,i);Dt.dur>.5&&Dt.dur<3&&(Dt.pos.y+=Math.sin(i*Math.PI*6)*.025*Math.sin(i*Math.PI)),Dt.t>=1&&(Dt.from=null)}Dt.yaw+=(Dt.tyaw-Dt.yaw)*Math.min(1,n*8),Dt.pitch+=(Dt.tpitch-Dt.pitch)*Math.min(1,n*8),fe.position.copy(Dt.pos),!Qn&&b.st!=="menu"&&(fe.position.y+=Math.sin(t*.9)*.012),fe.quaternion.copy(Dt.q),fe.rotateOnWorldAxis(jt(0,1,0),Dt.yaw),fe.rotateX(Dt.pitch);let e=b.focus?.5:b.st==="movie"?.6:1.4;G.hand.intensity+=(e-G.hand.intensity)*Math.min(1,n*4),G.hand.position.copy(fe.position).add(jt(0,.45,0))}function C1(n){let t=n*.06+.6,e=9;Dt.pos.set(Math.sin(t)*e,2.6+Math.sin(n*.2)*.3,Math.cos(t)*e+1),Dt.q.copy(xu({pos:Dt.pos,look:jt(0,1.8,0)})),Dt.from=null}var Np=new Ba,kp=new it,$p=[G.hoju,G.torii,G.kido,G.dai,G.beyond,G.hai,G.ema,G.tk,G.shateki,G.kingyo,G.kata,G.cho,G.foxL,G.foxR,G.kuji,...G.hidden];Ue.traverse(n=>{n.userData.act==="chochin"&&n.isGroup&&$p.push(n)});Jt(G.beyond,"exit");Jt(G.kg.water,"water");var Zp=[["torii","kido","dai","chochin","exit"],["haiden","suzu","saisen","tobira","ema","taiko","taikoHead","taikoRim","hoju","naijin","kagami","bachi"],["shateki","kingyo","katanuki","board","dial","water"],["chozu","kitsuneL","kitsuneR","omikuji"]],P1={shateki:[],kingyoBox:["dial","hishaku"],kingyoTub:["water","hishaku"],kata:["board"],kataBoard:[],kuji:["omikuji"],fox:["kitsuneL"],foxBack:["kitsuneL"],sanpai:["saisen","suzu","tobira","hoju","haiden"],chozuF:["chozu"],foxR:["kitsuneR"],foxRFace:["kitsuneR"],foxRDai:["kitsuneR"],naijin:["kagami","bachi","naijin","tobira","ema"],naijinOut:["ema","kagami","bachi","naijin","tobira"],ema:["ema"],taiko:["taikoHead","taikoRim","taiko"],dai:["dai"],exit:[]},Jp=n=>n.replace(/^board_.*/,"board").replace(/^dial\d/,"dial");function jp(n,t){for(let[e,i]of[[0,0],[14,0],[-14,0],[0,14],[0,-14],[20,20],[-20,20],[20,-20],[-20,-20],[28,0],[-28,0],[0,28],[0,-28]]){let s=I1(n+e,t+i);if(s)return s}return null}function I1(n,t){let e=ss.getBoundingClientRect();kp.set((n-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),Np.setFromCamera(kp,fe);let i=Np.intersectObjects($p,!0),s=b.focus?P1[b.focus]:Zp[b.view];for(let r of i){let o=r.object;for(;o&&!o.userData.act;)o=o.parent;if(!o){let c=r.object;if(c.isSprite||c.material&&c.material.transparent||c.isPoints)continue;return null}let a=!0;for(let c=r.object;c;c=c.parent)if(!c.visible){a=!1;break}if(!a)continue;let l=o.userData.act;if(!(l==="exit"&&!b.f.open)){if(s.includes(Jp(l))||l.startsWith("h_"))return{a:l,h:r};if(!b.focus)return null}}return null}var En=null;ss.addEventListener("pointerdown",n=>{if(!(b.st==="menu"||b.st==="end"||b.st==="movie")){En={x:n.clientX,y:n.clientY,t:performance.now(),yaw:Dt.tyaw,pitch:Dt.tpitch,id:n.pointerId,moved:!1};try{ss.setPointerCapture(n.pointerId)}catch{}}});ss.addEventListener("pointermove",n=>{if(!En||n.pointerId!==En.id)return;let t=n.clientX-En.x,e=n.clientY-En.y;Math.hypot(t,e)>9&&(En.moved=!0),En.moved&&!Dt.from&&(Dt.tyaw=En.yaw+t*.0055,Dt.tpitch=Math.max(-.55,Math.min(.6,En.pitch+e*.0035)))});ss.addEventListener("pointerup",n=>{if(!En||n.pointerId!==En.id)return;let t=En;if(En=null,t.moved||b.st!=="play")return;L1(n.clientX,n.clientY);let e=jp(n.clientX,n.clientY);e&&So(e.a,e.h)});ss.addEventListener("pointercancel",()=>{En=null});function L1(n,t){let e=document.createElement("i");e.className="rip",e.style.left=n+"px",e.style.top=t+"px",document.body.appendChild(e),setTimeout(()=>e.remove(),600)}var Fp=[0,3,1,2];function Eo(n){if(b.st!=="play"||Dt.from&&Dt.t<.6)return;Ns(),Nr(!0);let t=Fp.indexOf(b.view);b.view=Fp[(t+n+4)%4],vt.tap(),xn(Fn[b.view],1.25,n),Qp()}var D1={0:"\u9CE5\u5C45\u306E\u6728\u6238\u306F\u9589\u307E\u3063\u3066\u3044\u308B\u3002\u8DB3\u3082\u3068\u306E\u53F0\u306B\u3001\u4E09\u3064\u306E\u304F\u307C\u307F\u3002",1:"\u62DD\u6BBF\u3002\u5C4B\u6839\u306E\u4E0A\u3067\u3001\u9752\u3044\u5149\u304C\u3061\u3089\u3061\u3089\u3057\u3066\u3044\u308B\u3002",2:"\u5C4B\u53F0\u901A\u308A\u3002\u706F\u308A\u306F\u3064\u3044\u3066\u3044\u308B\u306E\u306B\u3001\u8AB0\u3082\u3044\u306A\u3044\u3002",3:"\u624B\u6C34\u820E\u3002\u4E8C\u5339\u306E\u72D0\u306E\u50CF\u3002\u5DE6\u306E\u72D0\u306F\u3001\u91D1\u306E\u9375\u3092\u304F\u308F\u3048\u3066\u3044\u308B\u3002"};function Qp(){document.body.dataset.view=b.view,St("vname").innerHTML=jn(Fn[b.view].name)+'<span class="dots">'+[0,1,2,3].map(n=>`<i class="${n===b.view?"on":""}"></i>`).join("")+"</span>",St("mo").textContent=Fn[b.view].name,b.f["seen"+b.view]||(b.f["seen"+b.view]=1,ft(D1[b.view])),Ur()}function ge(n,t=.9){b.focus=n,xl(G.focus[n].zoom||1,t),document.body.classList.add("focus"),xn(G.focus[n],t),St("mo").textContent=_l[n],Ur()}function Nr(n){if(!b.focus)return;let t=b.focus;b.focus=null,xl(1,.8),document.body.classList.remove("focus"),on(""),Di=null,G.sg.gun.visible=!0,Cn.visible=!1,Jn.visible=!1,t==="kataBoard"&&Tu(),n||(xn(Fn[b.view],.8),ft(Fn[b.view].name+"\u306B\u3082\u3069\u3063\u305F\u3002",Fn[b.view].name)),Ur()}St("bBack").onclick=()=>{if(vt.tap(),b.focus==="kataBoard"){Tu(),b.focus="kata",ge("kata",.6),on(""),ft("\u677F\u3092\u3048\u3089\u3073\u306A\u304A\u305D\u3046\u3002");return}Nr()};var Di=null;function on(n){St("acts").innerHTML=n}function So(n,t){if(!(b.st!=="play"||b.busy)){if(vt.tap(),n!=="kitsuneL"&&n!=="kitsuneR"&&(b.foxRun=0),n.startsWith("h_"))return tm(n.slice(2),t);if(b.sel){let e=b.sel,i=U1(e,n,t);i===!1?(vt.no(),b.sel=null,os(),ft(pi[e].name+"\u306F\u3001\u3053\u3053\u3067\u306F\u4F7F\u3048\u306A\u3044\u3088\u3046\u3060\u3002")):i!=="keep"&&b.sel===e&&(b.sel=null,os());return}if(n.startsWith("board_"))return hm(n.slice(6));if(n.startsWith("dial"))return am(+n.slice(4));switch(n){case"torii":ft("\u9CE5\u5C45\u306E\u5916\u306F\u771F\u3063\u6697\u3002\u796D\u308A\u3070\u3084\u3057\u3060\u3051\u304C\u3001\u9060\u304F\u304B\u3089\u805E\u3053\u3048\u3066\u304F\u308B\u3002");break;case"chochin":ft(b.secret?"\u63D0\u706F\u304C\u3001\u796D\u308A\u3070\u3084\u3057\u306B\u5408\u308F\u305B\u3066\u3086\u308C\u3066\u3044\u308B\u3002":"\u63D0\u706F\u306E\u706F\u308A\u3060\u3051\u304C\u3001\u307D\u3064\u3093\u3068\u3068\u3082\u3063\u3066\u3044\u308B\u3002");break;case"kido":if(b.f.open){Vp();break}ft("\u6728\u6238\u306F\u56FA\u304F\u9589\u307E\u3063\u3066\u3044\u308B\u3002\u8DB3\u3082\u3068\u306E\u53F0\u306B\u3001\u4E09\u3064\u306E\u304F\u307C\u307F\u304C\u3042\u308B\u3002");break;case"exit":b.f.open&&Vp();break;case"dai":_M();break;case"haiden":ft(b.f.hojuDrop?"\u53E4\u3044\u62DD\u6BBF\u3002\u5C4B\u6839\u306E\u4E0A\u306E\u9752\u3044\u5149\u306F\u3001\u3082\u3046\u6D88\u3048\u305F\u3002":"\u53E4\u3044\u62DD\u6BBF\u3002\u5C4B\u6839\u306E\u4E0A\u3067\u3001\u9752\u3044\u5149\u304C\u3061\u3089\u3061\u3089\u3057\u3066\u3044\u308B\u3002");break;case"tobira":case"naijin":K1();break;case"kagami":Z1();break;case"bachi":J1();break;case"hoju":Y1();break;case"hishaku":O1();break;case"saisen":case"suzu":if(b.focus!=="sanpai"){Mu();break}n==="saisen"?ft(b.f.saisen?"\u8CFD\u92AD\u7BB1\u3002\u4E94\u5186\u7389\u306F\u3082\u3046\u5165\u308C\u305F\u3002":"\u8CFD\u92AD\u7BB1\u3002\u304A\u8CFD\u92AD\u3092\u5165\u308C\u305F\u3089\u3001\u9234\u3092\u9CF4\u3089\u305D\u3046\u3002"):Q1();break;case"ema":if(b.focus==="naijin"||b.focus==="naijinOut"){b.f.ema?nm():yu();break}b.focus==="ema"?ft(b.f.ema?"\u8868\u306F\u62DD\u6BBF\u306E\u5965\u3001\u93E1\u306E\u9593\u304B\u3089\u3057\u304B\u898B\u3048\u306A\u3044\u3002":"\u88CF\u8FD4\u305D\u3046\u3068\u3057\u305F\u304C\u3001\u7D75\u99AC\u306F\u3057\u3063\u304B\u308A\u7D50\u3070\u308C\u3066\u3044\u308B\u3002\u8868\u306F\u3001\u62DD\u6BBF\u306E\u307B\u3046\u3092\u5411\u3044\u3066\u3044\u308B\u3002"):tM();break;case"taiko":case"taikoHead":case"taikoRim":if(b.focus!=="taiko"){eM();break}b.f.bachi?nM(n,t):ft("\u307A\u3061\u3063\u3002\u624B\u3067\u305F\u305F\u3044\u3066\u3082\u3001\u3044\u3044\u97F3\u306F\u51FA\u306A\u3044\u3002\u64A5\u304C\u3042\u308C\u3070\u2026\u2026");break;case"shateki":rM();break;case"kingyo":case"water":b.focus==="kingyoTub"&&n==="water"?ft(b.f.kingyo?"\u6C34\u69FD\u306E\u91D1\u9B5A\u306F\u3001\u3082\u3046\u3059\u304F\u308F\u306A\u304F\u3066\u3044\u3044\u3002":"\u30DD\u30A4\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u6C34\u9762\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u91D1\u9B5A\u3092\u3059\u304F\u3048\u308B\u3002"):Su();break;case"katanuki":uM();break;case"kitsuneL":if(Bp(),b.focus==="foxR"){zp(t);break}if(b.focus==="fox"){mM();break}pM();break;case"kitsuneR":Bp(),zp(t);break;case"kitsuneRDai":b.focus==="foxRDai"?vu():em();break;case"omikuji":b.focus==="kuji"?um():fM();break;case"chozu":if(b.focus!=="chozuF"){ge("chozuF"),ft(b.f.coin?"\u624B\u6C34\u9262\u3002\u51B7\u305F\u3044\u6C34\u304C\u305F\u307E\u3063\u3066\u3044\u308B\u3002":"\u624B\u6C34\u9262\u3002\u5E95\u3067\u3001\u4F55\u304B\u4E38\u3044\u3082\u306E\u304C\u5149\u3063\u3066\u3044\u308B\u3002");break}if(!b.f.coin){ft("\u624B\u6C34\u9262\u306E\u5E95\u3067\u3001\u4F55\u304B\u4E38\u3044\u3082\u306E\u304C\u5149\u3063\u3066\u3044\u308B\u3002\u624B\u3092\u5165\u308C\u3066\u3082\u5E95\u307E\u3067\u5C4A\u304B\u306A\u3044\u3002\u2026\u2026\u67C4\u6753\u304B\u3051\u306F\u7A7A\u3063\u307D\u3060\u3002");break}vt.splash(),El("temizu")>=3&&Pn("temizu"),ft("\u51B7\u305F\u3044\u6C34\u3002\u624B\u3068\u53E3\u3092\u6E05\u3081\u305F\u3002");break}}}function U1(n,t,e){let i=Jp(t);switch(n){case"hishaku":return i==="chozu"?B1():i==="kitsuneR"?(ft("\u4E7E\u3044\u305F\u67C4\u6753\u3067\u3053\u3059\u3063\u3066\u3082\u3001\u82D4\u306F\u843D\u3061\u306A\u3044\u3002\u6C34\u304C\u3042\u308C\u3070\u2026\u2026"),!0):!1;case"hishakuW":return i==="kitsuneR"?z1():i==="chozu"?(ft("\u67C4\u6753\u306B\u306F\u3001\u3082\u3046\u6C34\u304C\u5165\u3063\u3066\u3044\u308B\u3002"),"keep"):!1;case"zeni":return i==="saisen"?j1():!1;case"hoju":return i==="kitsuneR"?G1():i==="kitsuneL"?(ft("\u5DE6\u306E\u72D0\u306F\u3001\u9375\u3092\u304F\u308F\u3048\u3066\u3044\u3066\u53E3\u304C\u3075\u3055\u304C\u3063\u3066\u3044\u308B\u3002"),!0):!1;case"kagi":return i==="tobira"||i==="naijin"?$1():!1;case"bachi":return i.startsWith("taiko")?sm():!1;case"hari":return i==="katanuki"||i==="board"?dM():!1;case"cork":return i==="shateki"?oM():!1;case"poi":return i==="water"||i==="kingyo"?hM(e,i):!1;case"omen":case"kingyo":case"kata":return i==="dai"||i==="kido"?vM(n):!1}return!1}var Op={tsuki:"\u307E\u3093\u307E\u308B\u306E\u6708\u3002\u624B\u3092\u306E\u3070\u3057\u3066\u3082\u3001\u3082\u3061\u308D\u3093\u5C4A\u304B\u306A\u3044\u3002\u3088\u304F\u898B\u308B\u3068\u3001\u3046\u3055\u304E\u304C\u9905\u3092\u3064\u3044\u3066\u3044\u308B\u2026\u2026\u6C17\u304C\u3059\u308B\u3002",hoshi:"\u3072\u3068\u3064\u3060\u3051\u3001\u3069\u3093\u3001\u3069\u3093\u3001\u304B\u3063\u2026\u2026\u3068\u62CD\u5B50\u3092\u3068\u3063\u3066\u77AC\u304F\u661F\u304C\u3042\u308B\u3002\u3069\u3053\u304B\u3067\u805E\u3044\u305F\u796D\u308A\u3070\u3084\u3057\u306E\u62CD\u5B50\u3060\u3002",togarashi:"\u706F\u7C60\u306E\u3066\u3063\u307A\u3093\u306B\u3001\u3068\u3046\u304C\u3089\u3057\u306E\u7F6E\u7269\u3002\u3055\u308F\u3063\u305F\u3068\u305F\u3093\u3001\u3068\u3046\u304C\u3089\u3057\u304C\u3069\u3055\u3069\u3055\u964D\u3063\u3066\u304D\u305F\uFF01",neko:"\u6728\u7BB1\u306E\u4E0A\u3067\u3001\u732B\u304C\u4E38\u304F\u306A\u3063\u3066\u5BDD\u3066\u3044\u308B\u3002\u306A\u3067\u308B\u3068\u3001\u3057\u3063\u307D\u3060\u3051\u3067\u8FD4\u4E8B\u3092\u3057\u305F\u3002",kogitsune:"\u77F3\u306E\u53F0\u306E\u4E0A\u304B\u3089\u3001\u5C0F\u3055\u306A\u77F3\u306E\u72D0\u304C\u3053\u3063\u3061\u3092\u898B\u3066\u3044\u308B\u3002\u76EE\u304C\u5408\u3046\u3068\u3001\u3059\u307E\u3057\u3066\u524D\u3092\u5411\u3044\u305F\u3002",ramune:"\u7E01\u53F0\u306B\u3001\u98F2\u307F\u304B\u3051\u306E\u30E9\u30E0\u30CD\u306E\u74F6\u3002\u4E2D\u306E\u30D3\u30FC\u7389\u306F\u3001\u3069\u3046\u3084\u3063\u3066\u3082\u53D6\u308C\u306A\u3044\u3002",geta:"\u53C2\u9053\u306B\u3001\u7247\u65B9\u3060\u3051\u306E\u4E0B\u99C4\u3002\u6301\u3061\u4E3B\u306F\u3001\u3061\u3083\u3093\u3068\u5E30\u308C\u305F\u306E\u3060\u308D\u3046\u304B\u3002"};function tm(n,t){if(Op[n]){if(ft(Op[n]+"\u2026\u2026\u8131\u51FA\u3068\u306F\u95A2\u4FC2\u306A\u3044\u3088\u3046\u3060\u3002","\u3072\u3068\u3084\u3059\u307F"),n==="togarashi"&&N1(),n==="neko"){let e=G.neko.userData.head,i=e.position.y;qt(.9,s=>e.position.y=i+Math.sin(s*Math.PI)*.04)}if(n==="kogitsune"){let e=G.kogi,i=e.rotation.y;qt(1.4,s=>e.rotation.y=i+Math.sin(s*Math.PI)*.6)}Pn(n)}}var vl=new Et;Ue.add(vl);function N1(){vt.shake&&vt.shake();let n=fe.getWorldDirection(jt());n.y=0,n.normalize();let t=jt(-n.z,0,n.x),e=fe.position.clone().add(n.clone().multiplyScalar(1.6)),i=[];for(let s=0;s<46;s++){let r=go(1+Math.random()*.5),o=e.clone().add(t.clone().multiplyScalar((Math.random()-.5)*3)).add(n.clone().multiplyScalar((Math.random()-.3)*1.6));o.y=3+Math.random()*2.5,r.position.copy(o),r.userData.v=-Math.random()*1.5,r.userData.w=jt(Math.random()*6,Math.random()*6,Math.random()*6),r.userData.d=Math.random()*.8,vl.add(r),i.push(r)}qt(3.6,s=>{for(let r of i){let o=r.userData;s*3.6<o.d||(o.v-=9.8*.016,r.position.y+=o.v*.016,r.position.y<.03&&(r.position.y=.03,o.v=-o.v*.35,o.w.multiplyScalar(.6)),r.rotation.x+=o.w.x*.016,r.rotation.y+=o.w.y*.016,r.rotation.z+=o.w.z*.016)}},()=>setTimeout(()=>{i.forEach(s=>vl.remove(s))},2500))}function Bp(){b.foxRun=(b.foxRun||0)+1,b.foxRun===100&&!b.f.tatari&&k1()}function k1(){b.f.tatari=1,vt.fox&&vt.fox(),document.body.classList.add("tatari"),setTimeout(()=>document.body.classList.remove("tatari"),1400);let n=[G.foxL,G.foxR].flatMap(i=>i.userData.eyes),t=n.map(i=>i.material.color.getHex()),e=n.map(i=>i.visible);n.forEach(i=>{i.visible=!0,i.material.color.setHex(16722448)}),setTimeout(()=>n.forEach((i,s)=>{i.visible=e[s],i.material.color.setHex(t[s])}),1600),setTimeout(()=>{ft("\u72D0\u306E\u76EE\u304C\u3001\u8D64\u304F\u5149\u3063\u305F\u2026\u2026\u3002\u3055\u308F\u308A\u3059\u304E\u305F\u3089\u3057\u3044\u3002\u80CC\u3059\u3058\u304C\u305E\u304F\u3063\u3068\u3057\u305F\u3002","\u795F\u308A"),Pn("tatari")},200)}var pl=[];function qt(n,t,e){pl.push({t:0,dur:Qn?Math.min(n,.05):n,f:t,done:e})}function F1(n){for(let t=pl.length-1;t>=0;t--){let e=pl[t];e.t=Math.min(1,e.t+n/e.dur),e.f(e.t),e.t>=1&&(pl.splice(t,1),e.done&&e.done())}}function O1(){b.f.ladle||(b.f.ladle=1,G.kg.ladle.visible=!1,On("hishaku"),ft("\u9053\u5177\u7BB1\u306E\u308F\u304D\u306B\u3001\u67C4\u6753\u304C\u4E00\u672C\u7F6E\u3044\u3066\u3042\u3063\u305F\u3002\u6301\u3061\u624B\u306B\u300C\u624B\u6C34\u820E\u300D\u3068\u713C\u304D\u5370\u304C\u3042\u308B\u3002"))}function B1(){let n=!b.f.coin;return b.focus!=="chozuF"&&ge("chozuF"),b.busy=1,Bn(()=>{let t=G.cho.userData;t.cork.updateMatrixWorld(!0);let e=t.cork.getWorldPosition(jt()),i=is();i.scale.setScalar(1.6),Ue.add(i);let s=e.clone().add(jt(0,.55,.1)),r=e.clone().add(jt(0,.05,0)),o=null;vt.tap(),qt(.6,a=>{i.position.lerpVectors(s,r,Xe(a)),i.rotation.set(-.4+a*.3,.3,0)},()=>{if(vt.splash(),n)t.cork.visible=!1,o=Cr(),o.scale.setScalar(1.2),o.position.set(0,.04,0),i.add(o);else{let a=sl().children.at(-1).clone();i.add(a)}qt(.8,a=>{i.position.lerpVectors(r,s,Xe(a)),i.rotation.set(-.1-a*.2,.3,0)},()=>{setTimeout(()=>{Ue.remove(i),b.busy=0,n?(b.f.coin=1,On("zeni"),ft("\u67C4\u6753\u3092\u3057\u305A\u3081\u3066\u3001\u5E95\u306E\u5149\u308B\u3082\u306E\u3092\u3059\u304F\u3044\u4E0A\u3052\u305F\u3002\u4E94\u5186\u7389\u3060\u3002")):(qp("hishaku","hishakuW"),ft("\u67C4\u6753\u306B\u3001\u624B\u6C34\u9262\u306E\u6C34\u3092\u306A\u307F\u306A\u307F\u3068\u304F\u3093\u3060\u3002\u3053\u307C\u3055\u306A\u3044\u3088\u3046\u306B\u6301\u3063\u3066\u3044\u3053\u3046\u3002"))},250)})})}),n?!0:"keep"}function z1(){return b.f.wash?(ft("\u82D4\u306F\u3082\u3046\u843D\u3061\u3066\u3044\u308B\u3002"),"keep"):(b.focus!=="foxR"&&ge("foxR",1),b.busy=1,Bn(()=>{let n=G.foxR.userData,t=G.foxR;t.updateMatrixWorld(!0);let e=t.localToWorld(jt(0,1.95,.35)),i=is();i.scale.setScalar(1.6),Ue.add(i),i.position.copy(e).add(jt(.3,.25,0)),vt.tap(),qt(.5,s=>{i.position.lerpVectors(e.clone().add(jt(.3,.25,0)),e,Xe(s)),i.rotation.z=s*1.4},()=>{vt.splash();let s=[],r=D.water2||new Be({color:8372479});for(let o=0;o<26;o++){let a=new Lt(new Mn(.018,6,5),r);a.userData.t0=o*.045,a.userData.x=(Math.random()-.5)*.25,Ue.add(a),s.push(a)}qt(1.8,o=>{let a=o*1.8;for(let c of s){let h=c.userData,u=Math.max(0,a-h.t0);c.visible=u>0&&u<1;let d=t.localToWorld(jt(h.x*Math.min(1,u*2),1.85-u*u*3.2,.3+u*.05));c.position.copy(d)}let l=Math.min(1,Math.max(0,(a-.4)/1.2));n.moss.forEach(c=>c.material.opacity=1-l),n.mossM.children.forEach((c,h)=>{c.material.opacity=1-l,c.position.y-=.0025*l}),a>1&&(n.cav.visible=!0,n.jaw.rotation.x=Math.min(1,(a-1)/.6)*.42)},()=>{s.forEach(o=>Ue.remove(o)),Ue.remove(i),n.moss.forEach(o=>o.visible=!1),n.mossM.visible=!1,b.f.wash=1,b.busy=0,qp("hishakuW","hishaku"),ft("\u67C4\u6753\u306E\u6C34\u3092\u304B\u3051\u308B\u3068\u3001\u82D4\u304C\u6D41\u308C\u843D\u3061\u305F\u3002\u53F0\u5EA7\u306B\u6587\u5B57\u304C\u3042\u3089\u308F\u308C\u3066\u2026\u2026\u72D0\u306E\u53E3\u304C\u3001\u3071\u304B\u308A\u3068\u958B\u3044\u305F\u3002")})})}),!0)}function zp(n){if(b.focus==="foxR"||b.focus==="foxRFace"||b.focus==="foxRDai"){let t=b.focus==="foxRFace";if(b.focus==="foxR"&&(t=!0,n&&n.point&&(t=G.foxR.worldToLocal(n.point.clone()).y>1.25)),b.focus==="foxRDai"){vu();return}if(t){b.focus!=="foxRFace"&&ge("foxRFace",.8),H1();return}em();return}ge("foxR",1),ft(b.f.wash?b.f.hojuBack?"\u53F3\u306E\u72D0\u3002\u5B9D\u73E0\u3092\u304F\u308F\u3048\u3066\u6E80\u8DB3\u305D\u3046\u3060\u3002":"\u53F3\u306E\u72D0\u3002\u82D4\u304C\u843D\u3061\u3066\u3001\u3059\u3063\u304D\u308A\u3057\u305F\u3002\u9854\u3068\u53F0\u5EA7\u3092\u898B\u3066\u307F\u3088\u3046\u3002":"\u53F3\u306E\u72D0\u3002\u9854\u3082\u53F0\u5EA7\u3082\u82D4\u306B\u304A\u304A\u308F\u308C\u3066\u3044\u308B\u3002\u9854\u3068\u53F0\u5EA7\u3092\u3001\u8FD1\u304F\u3067\u898B\u3066\u307F\u3088\u3046\u3002")}function H1(){ft(b.f.wash?b.f.hojuBack?"\u5B9D\u73E0\u3092\u304F\u308F\u3048\u3066\u3001\u6E80\u8DB3\u305D\u3046\u306A\u9854\u3092\u3057\u3066\u3044\u308B\u3002":"\u82D4\u304C\u843D\u3061\u3066\u3001\u72D0\u306E\u53E3\u304C\u958B\u3044\u3066\u3044\u308B\u3053\u3068\u304C\u308F\u304B\u3063\u305F\u3002\u5FC3\u306A\u3057\u304B\u3001\u5BC2\u3057\u305D\u3046\u306A\u9854\u3092\u3057\u3066\u3044\u308B\u3002":"\u53F3\u306E\u72D0\u306E\u9854\u3002\u53E3\u306E\u307E\u308F\u308A\u307E\u3067\u82D4\u304C\u3073\u3063\u3057\u308A\u751F\u3048\u3066\u3001\u53E3\u304C\u3075\u3055\u304C\u3063\u3066\u3044\u308B\u3002")}function em(){if(!b.f.wash){ft("\u53F0\u5EA7\u306E\u6B63\u9762\u306F\u82D4\u306B\u304A\u304A\u308F\u308C\u3066\u3001\u4F55\u304C\u5F6B\u3063\u3066\u3042\u308B\u304B\u8AAD\u3081\u306A\u3044\u3002");return}ge("foxRDai",.8),ft("\u53F0\u5EA7\u306E\u6B63\u9762\u306B\u3001\u6587\u5B57\u304C\u5F6B\u3063\u3066\u3042\u308B\u3002\u30BF\u30C3\u30D7\u3059\u308B\u3068\u8AAD\u3081\u308B\u3002")}function vu(){ft("\u53F0\u5EA7\u306E\u6587\u5B57\uFF1A\u300C\u5C4B\u6839\u306B\u98DB\u3070\u3055\u308C\u3057\u3000\u308F\u304C\u5B9D\u73E0\u3092\u8FD4\u3055\u3070\u3000\u5F1F\u3000\u9375\u3092\u308F\u305F\u3055\u3080\u300D")}function G1(){return b.f.wash?(b.focus!=="foxRFace"&&ge("foxRFace",1),b.busy=1,Bn(V1),!0):(ft("\u72D0\u306E\u53E3\u306F\u82D4\u3067\u3075\u3055\u304C\u3063\u3066\u3044\u3066\u3001\u304F\u308F\u3048\u3055\u305B\u3089\u308C\u306A\u3044\u3002"),!0)}function V1(){b.f.hojuBack=1,ls("hoju");let n=G.foxR.userData,t=new Et;t.add(new Lt(Ls(),Ds()));let e=new Ae(D.foxfire.clone());e.scale.setScalar(.35),t.add(e),Ue.add(t);let i=fe.position.clone().add(fe.getWorldDirection(jt()).multiplyScalar(.3)).add(jt(0,-.12,0));G.foxR.updateMatrixWorld(!0);let s=n.hoju.getWorldPosition(jt());ft("\u5B9D\u73E0\u3092\u3001\u53F3\u306E\u72D0\u306E\u53E3\u3082\u3068\u3078\u5DEE\u3057\u51FA\u3057\u305F\u2026\u2026"),qt(1.2,r=>{let o=Xe(r);t.position.lerpVectors(i,s,o),t.position.y+=Math.sin(o*Math.PI)*.12,t.rotation.y=r*9,t.scale.setScalar(.7-.3*o),e.material.opacity=.6+.4*Math.sin(r*20)},()=>{Ue.remove(t),n.hoju.visible=!0,vt.plink();let r=n.hoju.parent,o=r.scale.clone(),a=r.rotation.x;qt(.35,c=>{n.jaw.rotation.x=.42*(1-c)+.18*c}),qt(.7,c=>{let h=Math.sin(c*Math.PI);r.scale.set(o.x*(1+h*.06),o.y*(1-h*.05),o.z*(1+h*.06)),r.rotation.x=a+Math.sin(c*Math.PI*2)*.05},()=>{r.scale.copy(o),r.rotation.x=a});let l=new Ae(D.foxfire.clone());l.position.copy(s),Ue.add(l),qt(.9,c=>{l.scale.setScalar(.15+c*.9),l.material.opacity=1-c},()=>Ue.remove(l)),ft("\u53F3\u306E\u72D0\u304C\u3001\u5B9D\u73E0\u3092\u3071\u304F\u308A\u3068\u304F\u308F\u3048\u305F\u3002\u76EE\u306B\u9752\u3044\u706B\u304C\u3068\u3082\u308B\u3002"),setTimeout(()=>{n.eyes.forEach(c=>c.visible=!0),vt.fox()},500),setTimeout(()=>{G.foxL.userData.eyes.forEach(c=>c.visible=!0),Nr(!0),xn({pos:jt(-10.4,1.5,2.6),look:jt(-11.6,.9,.3)},.9),Bn(()=>{let c=G.foxL.userData.key,h=c.position.y,u=c.position.z;vt.click(),qt(.8,d=>{c.position.y=h-(h+.9)*d*d,c.position.z=u+d*.32,c.rotation.x=d*3},()=>{c.visible=!1,vt.coin(),On("kagi"),ft("\u3059\u308B\u3068\u5DE6\u306E\u72D0\u304C\u3001\u304F\u308F\u3048\u3066\u3044\u305F\u91D1\u306E\u9375\u3092\u307D\u3068\u308A\u3068\u843D\u3068\u3057\u305F\u3002"),b.busy=0,setTimeout(()=>{[G.foxL,G.foxR].forEach(d=>d.userData.eyes.forEach(f=>f.visible=!1)),b.focus||xn(Fn[b.view],.9)},1800)})},400)},2200)})}var Dr=new Et;Dr.visible=!1;Ue.add(Dr);{let n=[13214282,9071146,11883306,15260864,7305774];for(let t=0;t<70;t++){let e=new Lt(new ve(t%5===3?.2:.15,.1),new Be({color:n[t%5],side:ke,transparent:!0}));e.userData.r=[Math.random(),Math.random(),Math.random(),Math.random()],Dr.add(e)}}function W1(){Dr.visible=!0;let n=G.sway||1;qt(3.2,t=>{G.sway=n+3.5*Math.sin(Math.min(1,t*1.6)*Math.PI/2)*(1-t);for(let e of Dr.children){let[i,s,r,o]=e.userData.r,a=Math.max(0,Math.min(1,t*1.6-i*.55));e.position.set(-4.5+a*10+Math.sin(a*9+o*6)*.4,.3+s*1.8+a*a*(2.5+r*2.8)+Math.sin(a*7+i*5)*.3,-5.6-r*3.2-a*(3+o*2.5)),e.rotation.set(a*14*(i+.5),a*11*(s+.5),a*8),e.material.opacity=a<=0?0:Math.min(1,(1-a)*4)}},()=>{Dr.visible=!1,G.sway=n})}var X1={pos:jt(.4,1.5,-3.8),look:jt(1.8,2.4,-11)};function q1(){if(b.f.hojuDrop)return;b.f.hojuDrop=1;let n=G.hoju,t=G.hojuHome.clone(),e=jt(2.6,4.25,-11.9),i=jt(1.6,.07,-10.6),s=jt(1.1,.07,-8.9);qt(1.3,r=>{n.rotation.z=Math.sin(r*Math.PI*7)*.35*r,n.position.x=t.x+Math.sin(r*Math.PI*5)*.03*r}),setTimeout(()=>{vt.click(),n.rotation.z=0,qt(.9,r=>{n.position.lerpVectors(t,e,r*r),n.rotation.x-=.25},()=>{qt(.55,r=>{n.position.lerpVectors(e,i,r),n.position.y=e.y+(i.y-e.y)*r*r+Math.sin(r*Math.PI)*.15},()=>{vt.plink(),qt(.9,r=>{n.position.lerpVectors(i,s,Xe(r)),n.position.y=.07+Math.abs(Math.sin(r*Math.PI*2))*.08*(1-r),n.rotation.x-=.2},()=>{ft("\u98A8\u306B\u3042\u304A\u3089\u308C\u3066\u3001\u5C4B\u6839\u306E\u4E0A\u306E\u9752\u3044\u7389\u304C\u8EE2\u304C\u308A\u843D\u3061\u3066\u304D\u305F\u3002\u62DD\u6BBF\u306E\u524D\u306B\u843D\u3061\u3066\u3044\u308B\u3002"),setTimeout(()=>{b.focus||xn(Fn[b.view],1)},900)})})})},1400)}function Y1(){if(!b.f.hojuDrop||b.f.hojuGot){ft("\u5C4B\u6839\u306E\u4E0A\u3067\u3001\u9752\u3044\u5149\u304C\u3061\u3089\u3061\u3089\u3057\u3066\u3044\u308B\u3002\u624B\u306F\u5C4A\u304B\u306A\u3044\u3002");return}b.f.hojuGot=1,G.hoju.visible=!1,On("hoju"),ft("\u9752\u304F\u5149\u308B\u7389\u3092\u62FE\u3063\u305F\u3002\u5B9D\u73E0\u2026\u2026\u72D0\u306E\u50CF\u304C\u6301\u3063\u3066\u3044\u308B\u7389\u3060\u3002")}function K1(){if(b.f.door){To();return}ft(b.f.suzu?"\u683C\u5B50\u6238\u306B\u306F\u3001\u72D0\u306E\u9854\u306E\u5F62\u306E\u9320\u524D\u3002\u3059\u304D\u9593\u304B\u3089\u3001\u3042\u305F\u305F\u304B\u3044\u98A8\u304C\u5439\u3044\u3066\u304F\u308B\u3002":"\u683C\u5B50\u6238\u306B\u306F\u3001\u72D0\u306E\u9854\u306E\u5F62\u306E\u9320\u524D\u304C\u304B\u304B\u3063\u3066\u3044\u308B\u3002\u4E2D\u306F\u6697\u304F\u3066\u898B\u3048\u306A\u3044\u3002")}function $1(){return b.f.door?(To(),!0):(b.focus!=="sanpai"&&Mu(!0),b.busy=1,Bn(()=>{let n=G.hai.userData;ls("kagi"),vt.click();let t=rl();t.scale.setScalar(1.4),Ue.add(t),n.lock.updateMatrixWorld(!0);let e=n.lock.getWorldPosition(jt()).add(jt(0,0,.06)),i=fe.position.clone().add(fe.getWorldDirection(jt()).multiplyScalar(.5)).add(jt(.1,-.15,0));ft("\u91D1\u306E\u9375\u3092\u3001\u72D0\u306E\u9854\u306E\u9320\u524D\u306B\u5DEE\u3057\u3053\u3093\u3060\u2026\u2026"),qt(.8,s=>{t.position.lerpVectors(i,e,Xe(s)),t.rotation.set(0,-Math.PI/2,0)},()=>{qt(.4,s=>t.rotation.x=s*Math.PI/2,()=>{vt.click(),ft("\u30AB\u30C1\u30EA\u3002\u9320\u524D\u304C\u5916\u308C\u305F\u3002"),setTimeout(()=>{Ue.remove(t),vt.creak(),n.lock.visible=!1,b.f.door=1;let s=n.doorC,r=s.position.x;qt(1.4,o=>s.position.x=r+Xe(o)*2),qt(1.6,o=>n.naiL.intensity=o*3.2),setTimeout(()=>{b.busy=0,To()},1300)},500)})})}),!0)}function To(){ge("naijin",1.2),ft(b.f.bachiGot?"\u93E1\u306E\u9593\u3002\u796D\u58C7\u306E\u795E\u93E1\u304C\u3001\u3053\u3061\u3089\u3092\u6620\u3057\u3066\u3044\u308B\u3002":"\u93E1\u306E\u9593\u3002\u796D\u58C7\u306B\u795E\u93E1\u3068\u3001\u592A\u9F13\u306E\u64A5\u304C\u4F9B\u3048\u3066\u3042\u308B\u3002")}function yu(){b.f.ema||(b.f.ema=1,vt.plink(),b.busy=1,ge("naijinOut",1),ft("\u3075\u308A\u8FD4\u308B\u3068\u2026\u2026\u683C\u5B50\u6238\u306E\u5411\u3053\u3046\u306E\u7D75\u99AC\u304C\u3001\u3053\u3061\u3089\u306B\u8868\u3092\u5411\u3051\u3066\u3044\u305F\u3002\u5916\u304B\u3089\u306F\u88CF\u3057\u304B\u898B\u3048\u306A\u304B\u3063\u305F\u7D75\u99AC\u3060\u3002"),setTimeout(()=>{b.busy=0,nm()},1700))}function nm(){let n="";try{n=op().toDataURL("image/png")}catch{}Sl("\u93E1\u306E\u9593\u304B\u3089\u898B\u305F\u7D75\u99AC",`${n?`<img src="${n}" alt="\u5DE6\u304B\u3089\u3001\u5BB6\u5185\u5B89\u5168\u306E\u7D75\u99AC\u3001\u8D64\u3044\u91D1\u9B5A\u3001\u9ED2\u3044\u91D1\u9B5A\u3001\u91D1\u306E\u91D1\u9B5A\u306E\u7D75\u99AC" style="width:100%;border:3px solid #b38a3c;border-radius:6px">`:"<p>\u5DE6\u304B\u3089\u3001\u5BB6\u5185\u5B89\u5168\u30FB\u8D64\u3044\u91D1\u9B5A\u30FB\u9ED2\u3044\u91D1\u9B5A\u30FB\u91D1\u306E\u91D1\u9B5A\u3002</p>"}<p style="margin:8px 0 0">\u5916\u304B\u3089\u306F\u88CF\u3057\u304B\u898B\u3048\u306A\u304B\u3063\u305F\u7D75\u99AC\u3002\u795E\u3055\u307E\u306B\u306F\u3001\u6BCE\u65E5\u3053\u306E\u9806\u306B\u898B\u3048\u3066\u3044\u308B\u3002</p>`)}function Z1(){if(b.focus!=="naijin"){To();return}ft(b.f.ema?"\u795E\u93E1\u306B\u3001\u81EA\u5206\u306E\u9854\u3068\u3001\u80CC\u4E2D\u3054\u3057\u306E\u7D75\u99AC\u639B\u3051\u304C\u6620\u3063\u3066\u3044\u308B\u3002":"\u795E\u93E1\u306B\u3001\u81EA\u5206\u306E\u9854\u3068\u2026\u2026\u80CC\u4E2D\u3054\u3057\u306E\u683C\u5B50\u6238\u3068\u5883\u5185\u304C\u6620\u3063\u3066\u3044\u308B\u3002\u5F8C\u308D\u306B\u3001\u4F55\u304B\u3042\u308B\u306E\u3060\u308D\u3046\u304B\u3002")}function J1(){if(b.focus!=="naijin"){To();return}if(b.f.bachiGot){ft("\u64A5\u306F\u3082\u3046\u304A\u501F\u308A\u3057\u305F\u3002");return}b.f.bachiGot=1,G.hai.userData.bachi.visible=!1,On("bachi"),ft("\u795E\u697D\u306E\u64A5\u3092\u3001\u4E00\u7D44\u304A\u501F\u308A\u3057\u305F\u3002")}function Mu(n){ge("sanpai"),n||ft("\u62DD\u6BBF\u306E\u524D\u3002\u8CFD\u92AD\u7BB1\u3068\u3001\u9234\u306E\u7DD2\u304C\u4E0B\u304C\u3063\u3066\u3044\u308B\u3002")}function j1(){return b.f.saisen?(ft("\u4E94\u5186\u7389\u306F\u3082\u3046\u5165\u308C\u305F\u3002"),!0):(b.focus!=="sanpai"&&Mu(!0),b.busy=1,Bn(()=>{ls("zeni"),b.f.saisen=1;let n=Cr();Ue.add(n);let t=fe.position.clone().add(fe.getWorldDirection(jt()).multiplyScalar(.6)).add(jt(0,-.2,0)),e=G.hai.userData.sai;e.updateMatrixWorld();let i=e.localToWorld(jt(0,.8,0));qt(.8,s=>{n.position.lerpVectors(t,i,s),n.position.y+=Math.sin(s*Math.PI)*.6,n.rotation.x=s*12,n.rotation.z=s*5},()=>{Ue.remove(n),vt.coin(),b.busy=0,ft("\u4E94\u5186\u7389\u3092\u8CFD\u92AD\u7BB1\u306B\u5165\u308C\u305F\u3002\u30C1\u30E3\u30EA\u30F3\u3002\u9234\u3092\u9CF4\u3089\u305D\u3046\u3002")})}),!0)}function Q1(){let n=G.hai.userData.suzu;if(qt(1.6,t=>{n.rotation.z=Math.sin(t*Math.PI*5)*.18*(1-t),n.rotation.x=Math.sin(t*Math.PI*4)*.06*(1-t)}),El("suzu")===10){vt.bell(),Pn("suzu"),ft("\u30AC\u30E9\u30F3\u30AC\u30E9\u30F3\u3002\u2026\u2026\u795E\u3055\u307E\u304C\u3001\u5C11\u3057\u3046\u308B\u3055\u305D\u3046\u306B\u3057\u3066\u3044\u308B\u6C17\u304C\u3059\u308B\u3002");return}if(!b.f.saisen){vt.bell(),ft("\u30AC\u30E9\u30F3\u30AC\u30E9\u30F3\u3002\u2026\u2026\u304A\u8CFD\u92AD\u3092\u5165\u308C\u3066\u304B\u3089\u9CF4\u3089\u305D\u3046\u3002");return}if(b.f.suzu){vt.bell(),ft("\u30AC\u30E9\u30F3\u30AC\u30E9\u30F3\u3002\u3082\u3046\u98A8\u306F\u5439\u304B\u306A\u3044\u3002");return}b.f.suzu=1,vt.bell(),ft("\u30AC\u30E9\u30F3\u30AC\u30E9\u30F3\u2026\u2026"),b.busy=1,setTimeout(()=>{b.focus&&Nr(!0),xn(X1,1),Bn(()=>{vt.wind(),W1(),ft("\u3054\u3046\u3063\u3068\u3001\u5883\u5185\u3092\u98A8\u304C\u5439\u304D\u629C\u3051\u305F\u3002\u5C4B\u6839\u306E\u4E0A\u3067\u3001\u9752\u3044\u5149\u304C\u3050\u3089\u308A\u3068\u3086\u308C\u308B\u2026\u2026"),q1(),setTimeout(()=>b.busy=0,4200)},100)},900)}function tM(){ge("ema"),ft(b.f.ema?"\u7D75\u99AC\u306F\u3069\u308C\u3082\u3001\u62DD\u6BBF\u306E\u307B\u3046\u3078\u8868\u3092\u5411\u3051\u3066\u639B\u3051\u3066\u3042\u308B\u3002\u8868\u306F\u3001\u93E1\u306E\u9593\u304B\u3089\u898B\u305F\u3002":"\u7D75\u99AC\u306F\u3069\u308C\u3082\u3001\u62DD\u6BBF\u306E\u307B\u3046\u3078\u8868\u3092\u5411\u3051\u3066\u639B\u3051\u3066\u3042\u308B\u3002\u3053\u3061\u3089\u304B\u3089\u306F\u88CF\u3057\u304B\u898B\u3048\u306A\u3044\u3002")}var Hp=["don","don","ka","don","ka","don","ka"];function im(){on(`<div class="beats" id="bt">${b.f.drawer?"\u796D\u308A\u3070\u3084\u3057\u304C\u9CF4\u3063\u3066\u3044\u308B":"&nbsp;"}</div><div class="row"><button class="btn sm2" id="bDon">\u3069\u3093</button><button class="btn sm2 ka" id="bKa">\u304B\u3063</button></div>`),St("bDon").onclick=()=>So("taikoHead"),St("bKa").onclick=()=>So("taikoRim")}function eM(){if(ge("taiko"),b.beats=[],!b.f.bachi){on(""),ft("\u796D\u308A\u306E\u592A\u9F13\u3002\u53F0\u306E\u5F15\u304D\u51FA\u3057\u306B\u672D\u300C\u8ED2\u306E\u706F\u306B\u306A\u3089\u3044\u3066\u6253\u3064\u3079\u3057\u300D\u3002\u5F15\u304D\u51FA\u3057\u306F\u958B\u304B\u306A\u3044\u3002\u2026\u2026\u64A5\u304C\u306A\u3044\u3002");return}im(),ft(b.f.drawer?"\u592A\u9F13\u3002\u3082\u3046\u4E00\u5EA6\u305F\u305F\u3044\u3066\u3082\u697D\u3057\u3044\u3002":"\u672D\u300C\u8ED2\u306E\u706F\u306B\u306A\u3089\u3044\u3066\u6253\u3064\u3079\u3057\u300D\u3002\u307E\u3093\u4E2D\u3067\u300C\u3069\u3093\u300D\u3001\u3075\u3061\u3067\u300C\u304B\u3063\u300D\u3002")}function sm(){return b.f.bachi?!1:(b.focus!=="taiko"&&ge("taiko"),b.busy=1,Bn(()=>{ls("bachi"),b.f.bachi=1;let n=G.tk.userData.bachi;n.visible=!0;let t=n.position.y;vt.tap(),qt(.5,e=>{n.position.y=t+(1-Xe(e))*.3},()=>{b.busy=0,b.beats=[],im(),ft("\u64A5\u3092\u69CB\u3048\u305F\u3002\u672D\u300C\u8ED2\u306E\u706F\u306B\u306A\u3089\u3044\u3066\u6253\u3064\u3079\u3057\u300D\u3002\u307E\u3093\u4E2D\u3067\u300C\u3069\u3093\u300D\u3001\u3075\u3061\u3067\u300C\u304B\u3063\u300D\u3002")})}),!0)}function nM(n,t){let e=n==="taikoRim"?"ka":"don";t&&t.uv&&n==="taikoHead"&&(e=Math.hypot(t.uv.x-.5,t.uv.y-.5)*2<.66?"don":"ka"),t&&n==="taiko"&&(e="ka"),e==="don"?vt.don():vt.ka();let i=G.tk;qt(.18,a=>{i.scale.z=1-Math.sin(a*Math.PI)*(e==="don"?.05:.02)});let s=G.tk.userData.bachi;qt(.16,a=>{s.rotation.x=-Math.sin(a*Math.PI)*.5,s.position.z=.34+Math.sin(a*Math.PI)*.06});let r=t?t.point.clone():G.tk.localToWorld(jt(e==="don"?0:.38,e==="don"?0:.2,.35));if(sM(e==="don"?"\u3069\u3093":"\u304B\u3063",r),b.f.drawer)return;b.beats.push(e),b.beats=b.beats.slice(-Hp.length);let o=St("bt");o&&(o.textContent=b.beats.map(a=>a==="don"?"\u3069\u3093":"\u304B\u3063").join(" ")),b.beats.join()===Hp.join()&&(b.busy=1,setTimeout(iM,350))}function iM(){rm();let n=G.tk.userData,t=n.drawer,e=t.position.z;setTimeout(()=>{xn(G.focus.taikoDr,.9),Bn(()=>{vt.creak&&vt.creak(),n.needle.visible=!0,qt(.9,i=>t.position.z=e+Xe(i)*.26,()=>{setTimeout(()=>{n.needle.visible=!1,On("hari"),b.busy=0,ft("\u592A\u9F13\u53F0\u306E\u5F15\u304D\u51FA\u3057\u304C\u3001\u3059\u3046\u3063\u3068\u958B\u3044\u305F\u3002\u4E2D\u306B\u3001\u578B\u629C\u304D\u7528\u306E\u91DD\u304C\u4E00\u672C\u3002\u66F8\u304D\u7F6E\u304D\u300C\u3088\u3044\u62CD\u5B50\u3067\u3057\u305F\u3000\u578B\u629C\u304D\u5C4B\u300D\u3002"),setTimeout(()=>{b.focus==="taiko"&&xn(G.focus.taiko,.8)},1400)},1700)})},200)},1300)}function sM(n,t){let e=t.clone().project(fe),i=ss.getBoundingClientRect(),s=document.createElement("span");s.className="hitfx",s.textContent=n,s.style.left=i.left+(e.x+1)/2*i.width+"px",s.style.top=i.top+(1-e.y)/2*i.height+"px",document.body.appendChild(s),setTimeout(()=>s.remove(),700)}function rm(){if(b.secret)return;b.secret=!0,b.f.drawer=1,document.body.classList.add("fest"),vt.near(),G.fires.visible=!0;let n=St("bt");n&&(n.textContent="\u796D\u308A\u3070\u3084\u3057\u304C\u623B\u3063\u3066\u304D\u305F\uFF01"),Pn("matsuri"),ft("\u3069\u3093 \u3069\u3093 \u304B\u3063 \u3069\u3093 \u304B\u3063 \u3069\u3093 \u304B\u3063\u3002\u2026\u2026\u7B1B\u306E\u97F3\u304C\u304B\u3055\u306A\u3063\u3066\u3001\u796D\u308A\u3070\u3084\u3057\u304C\u3059\u3050\u305D\u3070\u3067\u9CF4\u308A\u306F\u3058\u3081\u305F\u3002\u72D0\u706B\u304C\u3068\u3082\u308B\u3002")}var Cn=new Lt(new Ua(.075,.095,32),new Be({color:16769162,transparent:!0,opacity:.95,depthTest:!1}));Cn.renderOrder=10;Cn.visible=!1;G.shateki.add(Cn);var bu=new Lt(new ve(.26,.012),Cn.material);Cn.add(bu);var Eu=bu.clone();Eu.rotation.z=Math.PI/2;Cn.add(Eu);bu.renderOrder=Eu.renderOrder=10;var Li=vo();Li.visible=!1;G.shateki.add(Li);function rM(){if(ge("shateki"),b.f.omen){on(""),ft("\u68DA\u306B\u306F\u3001\u3082\u3046\u6B32\u3057\u3044\u666F\u54C1\u306F\u306A\u3044\u3002");return}if(b.f.loaded){om();return}on(""),ft(rs("cork")?"\u5C04\u7684\u306E\u9283\u3002\u30B3\u30EB\u30AF\u306E\u5F3E\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u9283\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u8FBC\u3081\u3089\u308C\u308B\u3002":"\u5C04\u7684\u306E\u9283\u306F\u3042\u308B\u306E\u306B\u3001\u30B3\u30EB\u30AF\u306E\u5F3E\u304C\u4E00\u767A\u3082\u306A\u3044\u3002\u7ACB\u3066\u672D\u300C\u5F3E\u306F\u578B\u629C\u304D\u306E\u8CDE\u91D1\u3067\u300D\u3002")}function oM(){return b.f.omen?!1:(b.focus!=="shateki"&&ge("shateki"),b.busy=1,Bn(()=>{ls("cork"),b.f.loaded=1;let n=G.sg.gun;n.position.set(.14,1.14,1.02),n.rotation.set(0,0,0);let t=n.localToWorld(jt(0,.035,-.47)),e=G.shateki.worldToLocal(t),i=e.clone().add(jt(.05,.25,.2));Li.visible=!0,vt.click(),qt(.55,s=>Li.position.lerpVectors(i,e,Xe(s)),()=>{Li.visible=!1,vt.click(),b.busy=0,om()})}),!0)}function om(){let n=G.sg.P,t=G.sg.gun;on('<button class="btn" id="fire">\u6483\u3064</button>');let e=St("fire");ft("\u30B3\u30EB\u30AF\u3092\u8FBC\u3081\u305F\u3002\u3086\u308C\u308B\u7167\u6E96\u304C\u72D0\u306E\u304A\u9762\u306B\u91CD\u306A\u3063\u305F\u3089\u6483\u3068\u3046\u3002"),t.position.set(.14,1.14,1.02),t.rotation.set(0,0,0),Cn.visible=!0;let i=50,s=!1,r=performance.now(),o=a=>(a-50)/31*.6;Di=a=>{if(s)return;let l=(a-r)/1e3;i=50+38*Math.sin(l*1.9)+6*Math.sin(l*4.3),Cn.position.set(o(i),1.47,-.2),t.lookAt(G.shateki.localToWorld(Cn.position.clone())),t.rotateY(Math.PI)},e.onclick=()=>{if(s||!b.f.loaded||b.st!=="play")return;s=!0,vt.shot();let a=t.localToWorld(jt(0,.035,-.47)),l=G.shateki.worldToLocal(a),c=Cn.position.clone();Li.visible=!0,qt(.24,u=>Li.position.lerpVectors(l,c,u));let h=[["hyotto",19],["omen",50],["kuma",81]].find(([u,d])=>Math.abs(i-d)<8.5);setTimeout(()=>{if(Li.visible=!1,!h){vt.no(),ft("\u306F\u305A\u308C\u3002\u30B3\u30EB\u30AF\u306F\u8DB3\u3082\u3068\u306B\u8EE2\u304C\u3063\u3066\u304D\u305F\u3002\u3082\u3046\u4E00\u5EA6\u3002"),s=!1;return}let u=n[h[0]];if(vt.plink(),h[0]==="omen"){b.f.omen=1,b.f.loaded=0,Cn.visible=!1,e.disabled=!0,e.textContent="\u304A\u3057\u307E\u3044",Di=null,qt(.55,d=>{u.rotation.x=-d*1.6,u.position.y=u.userData.home.y-d*d*.5,u.position.z=u.userData.home.z-d*.12},()=>{u.visible=!1,On("omen"),ft("\u72D0\u306E\u304A\u9762\u304C\u843D\u3061\u305F\uFF01")});return}qt(.5,d=>{u.rotation.z=Math.sin(d*Math.PI*3)*.14*(1-d)}),h[0]==="kuma"&&Pn("kuma"),ft(h[0]==="kuma"?"\u304F\u307E\u306F\u3073\u304F\u3068\u3082\u3057\u306A\u3044\u3002\u30B3\u30EB\u30AF\u306F\u8DF3\u306D\u8FD4\u3063\u3066\u304D\u305F\u3002":"\u3072\u3087\u3063\u3068\u3053\u304C\u7B11\u3063\u305F\u3060\u3051\u3060\u3063\u305F\u3002\u30B3\u30EB\u30AF\u306F\u8DF3\u306D\u8FD4\u3063\u3066\u304D\u305F\u3002"),s=!1},260)}}var aM={shiro:"\u767D",daidai:"\u6A59",kuro:"\u9ED2",ao:"\u9752",momo:"\u6843\u8272",kin:"\u91D1",murasaki:"\u7D2B",koaka:"\u8D64",gin:"\u9280",sarasa:"\u7D05\u767D"},ou=Is.length,lM=["koaka","kuro","kin"].map(n=>Is.indexOf(n)).join(),wo=[];{let n=G.kg.tub;["koaka","kuro","kin","koaka","kuro","koaka"].forEach((e,i)=>{let s=ll(e);s.position.set(-.5+i*.2,.16,i%2?.15:-.15),s.userData=Object.assign(s.userData,{k:e,ok:e==="koaka",a:Math.random()*6.28,v:e==="kin"?.3:e==="kuro"?.12:.18}),n.add(s),wo.push(s)})}var Jn=al();Jn.visible=!1;G.kg.tub.add(Jn);function cM(n,t){let e=G.kg.TW/2-.1,i=G.kg.TD/2-.08;for(let s of wo){let r=s.userData;if(r.gone)continue;r.a+=(Math.random()-.5)*2.2*n;let o=r.v*(r.boost||1);s.position.x+=Math.cos(r.a)*o*n,s.position.z+=Math.sin(r.a)*o*n,Math.abs(s.position.x)>e&&(r.a=Math.PI-r.a,s.position.x=Math.sign(s.position.x)*e),Math.abs(s.position.z)>i&&(r.a=-r.a,s.position.z=Math.sign(s.position.z)*i),s.rotation.y=-r.a,r.tail.rotation.y=Math.sin(t*9*(r.boost||1)+r.a*3)*.5}}function Su(){if(b.f.kingyo){ge("kingyoTub"),ft("\u6C34\u69FD\u306E\u91D1\u9B5A\u306F\u3001\u3082\u3046\u3059\u304F\u308F\u306A\u304F\u3066\u3044\u3044\u3002");return}if(!b.f.box){ge("kingyoBox"),on('<button class="btn" id="open">\u958B\u3051\u308B</button>'),ft("\u91D1\u9B5A\u5C4B\u53F0\u306E\u9053\u5177\u7BB1\u3002\u3075\u305F\u306B\u3001\u91D1\u9B5A\u306E\u7D75\u306E\u99D2\u304C\u4E09\u3064\u3002\u91D1\u9B5A\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u8272\u304C\u5909\u308F\u308B\u3002"),St("open").onclick=lm;return}ge("kingyoTub",.8),on(""),ft(rs("poi")?"\u30DD\u30A4\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u6C34\u9762\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u91D1\u9B5A\u3092\u3059\u304F\u3048\u308B\u3002":"\u30DD\u30A4\u304C\u306A\u3044\u3002")}function am(n,t=1){if(b.focus!=="kingyoBox"||b.f.box)return;vt.click();let e=G.kg.dials[n];b.lock[n]=(b.lock[n]+t+ou)%ou,e.userData.v=(e.userData.v||0)+t;let i=e.rotation.x,s=e.userData.v*Math.PI*2/ou,r={};e.userData.tok=r,qt(.18,o=>{e.userData.tok===r&&(e.rotation.x=i+(s-i)*Xe(o))}),St("say").textContent=`\u5DE6\u304B\u3089${n+1}\u3064\u3081\uFF1A${aM[Is[b.lock[n]]]}\u306E\u91D1\u9B5A`}function lm(){if(b.lock.join()===lM){b.f.box=1,vt.get();let n=G.kg.lid;qt(.6,t=>{n.rotation.x=-t*1.4,n.position.z=-t*.12,n.position.y=.28+t*.1}),On("poi"),ft("\u30AB\u30C1\u30EA\u3002\u7BB1\u304C\u958B\u3044\u3066\u3001\u65B0\u3057\u3044\u30DD\u30A4\u304C\u51FA\u3066\u304D\u305F\u3002"),on(""),setTimeout(()=>{b.focus==="kingyoBox"&&Su()},1100)}else{vt.no(),b.f.lockTry=(b.f.lockTry||0)+1;let n=G.kg.hako;qt(.35,t=>n.position.x=.86+Math.sin(t*Math.PI*4)*.015*(1-t)),ft(b.f.lockTry>=2&&b.f.ema?"\u958B\u304B\u306A\u3044\u3002\u2026\u2026\u4E09\u5339\u306E\u91D1\u9B5A\u306E\u4E26\u3073\u3092\u3001\u3069\u3053\u304B\u3067\u898B\u305F\u6C17\u304C\u3059\u308B\u3002":"\u30AC\u30C1\u30E3\u3002\u958B\u304B\u306A\u3044\u3002\u91D1\u9B5A\u306E\u4E26\u3073\u304C\u9055\u3046\u3089\u3057\u3044\u3002")}}function hM(n,t){return b.f.kingyo?!1:b.focus!=="kingyoTub"?(b.f.box?(ge("kingyoTub",.8),on(""),ft("\u6C34\u9762\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3001\u91D1\u9B5A\u3092\u3059\u304F\u304A\u3046\u3002")):Su(),"keep"):(cm(n),"keep")}var ml=!1;function cm(n){if((!n||!n.point)&&(G.kg.tub.updateMatrixWorld(!0),n={point:G.kg.tub.localToWorld(jt(0,.16,0))}),ml||!rs("poi")||b.f.kingyo){!rs("poi")&&!b.f.kingyo&&ft("\u30DD\u30A4\u304C\u306A\u3044\u3002");return}let t=G.kg.tub,e=t.worldToLocal(n.point.clone());ml=!0,vt.splash(),Jn.visible=!0,Jn.position.set(e.x,.34,e.z),Jn.rotation.set(0,.6,0),qt(.5,r=>{Jn.position.y=.34-Math.sin(r*Math.PI)*.16});let i=null,s=1e9;for(let r of wo){if(r.userData.gone)continue;let o=Math.hypot(r.position.x-e.x,r.position.z-e.z);o<s&&(s=o,i=r)}setTimeout(()=>{if(ml=!1,!i||s>.14){Jn.visible=!1,ft("\u6C34\u3092\u3059\u304F\u3063\u305F\u3060\u3051\u3060\u3063\u305F\u3002");return}let r=i.userData;if(!r.ok){r.a+=Math.PI,r.boost=2.6,setTimeout(()=>r.boost=1,800),Jn.visible=!1,vt.no(),b.f["nige_"+r.k]=1,b.f.nige_kin&&b.f.nige_kuro&&Pn("nige"),ft(r.k==="kin"?"\u91D1\u8272\u306E\u91D1\u9B5A\u306F\u3059\u3070\u3057\u3053\u304F\u3066\u3001\u3059\u308B\u308A\u3068\u9003\u3052\u305F\u3002":"\u9ED2\u3044\u51FA\u76EE\u91D1\u306F\u91CD\u304F\u3066\u3001\u30DD\u30A4\u304B\u3089\u3053\u307C\u308C\u305F\u3002");return}r.gone=1;let o=i.position.clone();qt(.6,a=>{i.position.set(o.x,o.y+a*.45,o.z),Jn.position.y=.2+a*.45,i.rotation.z=Math.sin(a*20)*.3},()=>{i.visible=!1,Jn.visible=!1}),b.f.kingyo=1,ls("poi"),setTimeout(()=>{On("kingyo"),ft("\u8D64\u3044\u91D1\u9B5A\u3092\u3059\u304F\u3063\u305F\uFF01\u888B\u306B\u5165\u308C\u3066\u3082\u3089\u3063\u305F\u3002")},500)},450)}var fi=null,Us=0,Pr=!1,Mo=!1;function uM(){if(b.f.kata){ge("kata"),ft("\u66F8\u304D\u7F6E\u304D\u300C\u304A\u6C17\u306B\u5165\u308A\u306E\u5F62\u3092\u629C\u3044\u305F\u3089\u8CDE\u91D1\u300D\u3002\u3082\u3046\u8CDE\u91D1\u306F\u3082\u3089\u3063\u305F\u3002");return}if(ge("kata"),on(""),b.f.pin){ft("\u91DD\u306F\u7F6E\u3044\u3066\u3042\u308B\u3002\u66F8\u304D\u7F6E\u304D\u300C\u72D0\u3055\u307E\u306E\u304A\u6C17\u306B\u5165\u308A\u306E\u5F62\u3092\u629C\u3044\u305F\u3089\u8CDE\u91D1\u300D\u3002\u677F\u3092\u3048\u3089\u307C\u3046\u3002");return}ft("\u578B\u629C\u304D\u306E\u5C4B\u53F0\u3002\u677F\u304C\u56DB\u679A\u3068\u66F8\u304D\u7F6E\u304D\u300C\u72D0\u3055\u307E\u306E\u304A\u6C17\u306B\u5165\u308A\u306E\u5F62\u3092\u629C\u3044\u305F\u3089\u8CDE\u91D1\u300D\u3002\u2026\u2026\u306A\u305E\u308B\u91DD\u304C\u4E00\u672C\u3082\u306A\u3044\u3002")}function dM(){return b.f.pin||b.f.kata?!1:(b.focus!=="kata"&&ge("kata"),b.busy=1,Bn(()=>{ls("hari"),b.f.pin=1;let n=G.kt.pin;n.visible=!0;let t=n.position.y;vt.click(),qt(.5,e=>n.position.y=t+(1-Xe(e))*.25,()=>{b.busy=0,ft("\u91DD\u3092\u7F6E\u3044\u305F\u3002\u66F8\u304D\u7F6E\u304D\u300C\u72D0\u3055\u307E\u306E\u304A\u6C17\u306B\u5165\u308A\u306E\u5F62\u3092\u629C\u3044\u305F\u3089\u8CDE\u91D1\u300D\u3002\u677F\u3092\u3048\u3089\u307C\u3046\u3002")})}),!0)}function hm(n){if(b.focus!=="kata"||b.f.kata)return;if(!b.f.pin){vt.no(),ft("\u91DD\u304C\u306A\u3044\u3068\u3001\u578B\u306F\u306A\u305E\u308C\u306A\u3044\u3002");return}fi=G.kt.boards.find(a=>a.userData.k===n);let t=fi.position.clone(),e=jt(0,1,.55);qt(.45,a=>fi.position.lerpVectors(t,e,Xe(a))),b.focus="kataBoard",xn(G.focus.kataBoard,.7),Ur(),Us=0,Pr=!1,Mo=!1,on('<button class="btn" id="hold">\u9577\u62BC\u3057\u3067\u306A\u305E\u308B</button>'),ft(Nn[n].name+"\u306E\u578B\u3002\u91DD\u3067\u3001\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u3044\u308B\u3042\u3044\u3060\u306A\u305E\u308B\u3002\u624B\u3092\u306F\u306A\u3059\u3068\u5931\u6557\u3002");let i=St("hold"),s=a=>{a.preventDefault(),!Mo&&(Pr=!0)},r=()=>{!Pr||Mo||(Pr=!1,Us<1&&(Us=0,ul(),vt.no(),ft("\u624B\u3092\u306F\u306A\u3057\u305F\u3089\u3001\u91DD\u304C\u3059\u3079\u3063\u305F\u3002\u3082\u3046\u4E00\u5EA6\u3001\u6700\u5F8C\u307E\u3067\u62BC\u3057\u305F\u307E\u307E\u3002")))};i.addEventListener("pointerdown",s),i.addEventListener("pointerup",r),i.addEventListener("pointerleave",r),i.addEventListener("pointercancel",r),i.addEventListener("keydown",a=>{(a.key===" "||a.key==="Enter")&&!a.repeat&&s(a)}),i.addEventListener("keyup",a=>{(a.key===" "||a.key==="Enter")&&r()}),i.addEventListener("contextmenu",a=>a.preventDefault());let o=performance.now();Di=a=>{let l=(a-o)/1e3;if(o=a,!(!Pr||Mo)&&(Us=Math.min(1,Us+l/1.6),ul(),Math.random()<l*14&&vt.click(),Us>=1))if(Mo=!0,Pr=!1,i.disabled=!0,n==="hyotan"){b.f.kata=1,ul(!1,!0),vt.get();let c=fi,h=_o("hyotan",c.userData.tint),u=c.position.y+.012;h.position.copy(c.position),h.position.y=u,G.kata.add(h),qt(.8,d=>{h.position.y=u+Xe(d)*.12,h.rotation.y=d*1.2},()=>{G.kata.remove(h)}),On("kata"),G.kt.pin.visible=!1,setTimeout(()=>On("cork"),600),i.textContent="\u629C\u3051\u305F",ft("\u304D\u308C\u3044\u306B\u629C\u3051\u305F\uFF01\u66F8\u304D\u7F6E\u304D\u306E\u88CF\u306B\u300C\u8CDE\u91D1\uFF1A\u5C04\u7684\u306E\u5F3E\u300D\u3002\u30B3\u30EB\u30AF\u306E\u5F3E\u304C\u8CBC\u308A\u3064\u3051\u3066\u3042\u3063\u305F\u3002")}else vt.crack(),ul(!0),i.textContent="\u5272\u308C\u305F",El("wari")===3&&Pn("wari"),qt(.35,c=>fi.rotation.z=Math.sin(c*Math.PI*4)*.08*(1-c)),ft("\u30D1\u30AD\u30C3\uFF01\u5272\u308C\u305F\u3002"+Nn[n].name+"\u306F\u72D0\u3055\u307E\u306E\u304A\u6C17\u306B\u5165\u308A\u3067\u306F\u306A\u3044\u3089\u3057\u3044\u3002\u72D0\u3055\u307E\u304C\u6B32\u3057\u304C\u3063\u3066\u3044\u308B\u5F62\u306F\u2026\u2026"),setTimeout(()=>{b.focus==="kataBoard"&&(Tu(),b.focus="kata",xn(G.focus.kata,.6),Ur(),on(""),ft("\u677F\u306F\u65B0\u3057\u3044\u306E\u304C\u307E\u3060\u3042\u308B\u3002"))},1600)}}function ul(n,t){if(!fi)return;let e=fi.userData;wr(e.c,Nn[e.k],Us,!!n,!!t,e.tint),e.tex.needsUpdate=!0}function Tu(){if(!fi)return;let n=fi;fi=null,Di=null,n.userData.done||(wr(n.userData.c,Nn[n.userData.k],0,!1,b.f.kata&&n.userData.k==="hyotan",n.userData.tint),n.userData.tex.needsUpdate=!0);let t=n.position.clone();qt(.4,e=>n.position.lerpVectors(t,n.userData.home,Xe(e))),n.rotation.z=0}function fM(){ge("kuji"),on('<button class="btn" id="shk">\u632F\u308B</button>'),St("shk").onclick=um,ft("\u304A\u307F\u304F\u3058\u306E\u7BB1\u3002\u4EE3\u91D1\u306F\u2026\u2026\u3044\u3044\u3089\u3057\u3044\u3002")}var au=!1;function um(){if(au)return;au=!0,vt.shake();let n=G.kuji.userData.box,t=G.kuji.userData.stick;qt(.7,e=>{n.rotation.z=Math.sin(e*Math.PI*6)*.35*(1-e*.6),n.rotation.x=Math.PI*Math.sin(e*Math.PI)*.9},()=>{n.rotation.set(0,0,0),t.visible=!0,t.position.y=.45,qt(.3,e=>t.position.y=.45+e*.06),setTimeout(()=>{au=!1,b.f.kuji||(b.f.kuji=1,On("kuji")),El("kuji")===5&&Pn("kuji"),dm(),ft("\u304A\u307F\u304F\u3058\u3092\u5F15\u3044\u305F\u3002\u6301\u3061\u7269\u304B\u3089\u3001\u3044\u3064\u3067\u3082\u8AAD\u307F\u8FD4\u305B\u308B\u3002")},350)})}function dm(){Sl("\u304A\u307F\u304F\u3058",`<div class="slip"><div class="no">\u7B2C\u5341\u4E03\u756A</div><div class="kk">\u672B\u5409</div>
    <dl><div><dt>\u5931\u305B\u7269</dt><dd>\u6C34\u306E\u5E95\u3002\u67C4\u306E\u9577\u3044\u3082\u306E\u3067</dd></div><div><dt>\u5F85\u3061\u4EBA</dt><dd>\u5C4B\u6839\u306E\u4E0A\u3088\u308A\u3001\u98A8\u3068\u3068\u3082\u306B</dd></div><div><dt>\u65C5\u7ACB\u3061</dt><dd>\u72D0\u306E\u597D\u3080\u5F62\u3092\u3001\u4E09\u3064\u305D\u308D\u3048\u3088</dd></div><div><dt>\u9858\u3044\u4E8B</dt><dd>\u7D75\u99AC\u306E\u8868\u306F\u3001\u795E\u306E\u5EA7\u3088\u308A</dd></div></dl></div>`)}function pM(){b.f.fox=1,ge("fox",1.1),ft(b.f.hojuBack?"\u5DE6\u306E\u72D0\u3002\u53E3\u306B\u306F\u3082\u3046\u4F55\u3082\u304F\u308F\u3048\u3066\u3044\u306A\u3044\u3002":"\u5DE6\u306E\u72D0\u306F\u3001\u91D1\u306E\u9375\u3092\u304F\u308F\u3048\u3066\u3044\u308B\u3002\u5F15\u3063\u3071\u3063\u3066\u3082\u77F3\u306E\u3088\u3046\u306B\u52D5\u304B\u306A\u3044\u3002")}function mM(){ge("foxBack",1),ft("\u5DE6\u306E\u72D0\u306E\u53F0\u5EA7\u306E\u88CF\u3002\u3072\u3087\u3046\u305F\u3093\u306E\u5F62\u304C\u5F6B\u3063\u3066\u3042\u308B\u3002")}var gM={omen:xo,kingyo:il,kata:()=>_o("hyotan")},fm=[];function xM(n,t){let e=Mp(gM[n](),n);if(G.dai.add(e),fm.push(e),t){vt.plink();let i=e.position.y;qt(.45,s=>{e.position.y=i+(1-Xe(s))*.35})}}function _M(){let n=["omen","kingyo","kata"].filter(t=>!b.placed[t]).length;b.focus!=="dai"&&ge("dai",.8),ft(n===3?"\u53F0\u306B\u4E09\u3064\u306E\u304F\u307C\u307F\u3002\u304A\u9762\u3068\u3001\u888B\u3068\u3001\u56DB\u89D2\u3044\u677F\u306E\u5F62\u3092\u3057\u3066\u3044\u308B\u3002":"\u304F\u307C\u307F\u306F\u3042\u3068"+n+"\u3064\u3002\u5C4B\u53F0\u306E\u666F\u54C1\u306E\u5F62\u3060\u3002\u4F9B\u3048\u305F\u3044\u666F\u54C1\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u53F0\u3092\u30BF\u30C3\u30D7\u3002")}function vM(n){return b.placed[n]?!1:(b.focus!=="dai"&&ge("dai",.8),b.busy=1,Bn(()=>{b.placed[n]=1,ls(n),xM(n,!0),vt.get(),setTimeout(()=>{if(b.placed.omen&&b.placed.kingyo&&b.placed.kata)ft("\u4E09\u3064\u306E\u666F\u54C1\u304C\u305D\u308D\u3063\u305F\u3002\u2026\u2026\u3069\u3053\u304B\u3067\u3001\u30B3\u30F3\u3068\u72D0\u304C\u9CF4\u3044\u305F\u3002"),setTimeout(()=>{Nr(!0),xn(Fn[0],.8),setTimeout(()=>{b.busy=0,pm()},700)},1e3);else{b.busy=0;let t=["omen","kingyo","kata"].filter(e=>!b.placed[e]).length;ft(pi[n].name+"\u3092\u53F0\u306B\u4F9B\u3048\u305F\u3002\u304F\u307C\u307F\u306F\u3001\u3042\u3068"+t+"\u3064\u3002")}},550)}),!0)}function pm(n){b.f.open=1;let t=G.kido.userData.doors,e=G.kido.userData.bar;n||(vt.creak(),ft("\u6728\u6238\u304C\u3072\u3068\u308A\u3067\u306B\u958B\u3044\u305F\u3002\u5411\u3053\u3046\u304B\u3089\u3001\u796D\u308A\u306E\u706F\u308A\u3068\u796D\u308A\u3070\u3084\u3057\u304C\u8FD1\u3065\u3044\u3066\u304F\u308B\u3002"),vt.near()),G.outside.visible=!0,qt(n?.01:2.2,i=>{let s=Xe(i);e.position.y=1.15+s*1.5,e.visible=i<.6,t[0].rotation.y=s*1.45,t[1].rotation.y=-s*1.45,G.beyond.material.opacity=s*.55,G.outL.intensity=s*10}),Ur()}function mm(){let n=b.f;return n.open?"\u9CE5\u5C45\u306E\u958B\u3044\u305F\u6728\u6238\u3092\u304F\u3050\u308D\u3046\u3002":["omen","kingyo","kata"].every(t=>rs(t)||b.placed[t])?"\u4E09\u3064\u306E\u666F\u54C1\u3092\u4E00\u3064\u305A\u3064\u624B\u306B\u6301\u3063\u3066\u3001\u9CE5\u5C45\u306E\u53F0\u306E\u304F\u307C\u307F\u3092\u30BF\u30C3\u30D7\u3057\u3066\u4F9B\u3048\u3088\u3046\u3002":n.ladle?n.coin?n.wash?n.saisen?n.suzu?n.hojuGot?n.hojuBack?n.door?n.ema?n.bachiGot?n.bachi?n.drawer?!n.pin&&!n.kata?"\u592A\u9F13\u53F0\u304B\u3089\u51FA\u3066\u304D\u305F\u91DD\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u578B\u629C\u304D\u306E\u5C4B\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3088\u3046\u3002":n.kata?n.omen?n.box?n.kingyo?"\u666F\u54C1\u3092\u4E00\u3064\u305A\u3064\u624B\u306B\u6301\u3063\u3066\u3001\u9CE5\u5C45\u306E\u53F0\u306E\u304F\u307C\u307F\u3092\u30BF\u30C3\u30D7\u3057\u3066\u4F9B\u3048\u3088\u3046\u3002":"\u30DD\u30A4\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u91D1\u9B5A\u5C4B\u53F0\u306E\u6C34\u9762\u3092\u30BF\u30C3\u30D7\u3002\u8D64\u3044\u91D1\u9B5A\u3092\u3059\u304F\u304A\u3046\u3002\u9ED2\u3068\u91D1\u306F\u9003\u3052\u308B\u3002":n.lockTry?"\u93E1\u306E\u9593\u304B\u3089\u898B\u305F\u9806\uFF1A\u5DE6\u304B\u3089\u8D64\u30FB\u9ED2\u30FB\u91D1\u3002":"\u93E1\u306E\u9593\u304B\u3089\u898B\u305F\u7D75\u99AC\u306E\u9806\u306B\u3001\u91D1\u9B5A\u5C4B\u53F0\u306E\u9053\u5177\u7BB1\u306E\u99D2\u3092\u305D\u308D\u3048\u3088\u3046\u3002\u91D1\u9B5A\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u8272\u304C\u5909\u308F\u308B\u3002":n.loaded?"\u7167\u6E96\u304C\u304A\u9762\u306B\u91CD\u306A\u3063\u305F\u77AC\u9593\u306B\u6483\u3068\u3046\u3002":"\u30B3\u30EB\u30AF\u306E\u5F3E\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u5C04\u7684\u306E\u5C4B\u53F0\u3092\u30BF\u30C3\u30D7\u3002\u7167\u6E96\u304C\u304A\u9762\u306B\u91CD\u306A\u3063\u305F\u77AC\u9593\u306B\u6483\u3068\u3046\u3002":"\u578B\u629C\u304D\u306F\u300C\u72D0\u3055\u307E\u306E\u304A\u6C17\u306B\u5165\u308A\u306E\u5F62\u300D\u3002\u9CE5\u5C45\u306E\u53F0\u306E\u304F\u307C\u307F\u3084\u3001\u5DE6\u306E\u72D0\u306E\u53F0\u5EA7\u306E\u88CF\u3068\u540C\u3058\u5F62\u3002\u3072\u3087\u3046\u305F\u3093\u3092\u3001\u6700\u5F8C\u307E\u3067\u62BC\u3057\u305F\u307E\u307E\u306A\u305E\u308D\u3046\u3002":"\u592A\u9F13\u53F0\u306E\u672D\u300C\u8ED2\u306E\u706F\u306B\u306A\u3089\u3044\u3066\u6253\u3064\u3079\u3057\u300D\u3002\u5C4B\u53F0\u306E\u8ED2\u306E\u63D0\u706F\u306E\u4E26\u3073\u304C\u62CD\u5B50\u3002\u4E38\u3044\u63D0\u706F\u304C\u300C\u3069\u3093\u300D\u3001\u7D30\u9577\u3044\u63D0\u706F\u304C\u300C\u304B\u3063\u300D\u3002\u5DE6\u304B\u3089\u9806\u306B\u6253\u3068\u3046\u3002":"\u64A5\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u62DD\u6BBF\u306E\u308F\u304D\u306E\u592A\u9F13\u3092\u30BF\u30C3\u30D7\u3057\u3088\u3046\u3002":"\u93E1\u306E\u9593\u306E\u796D\u58C7\u306B\u3001\u795E\u697D\u306E\u64A5\u304C\u3042\u308B\u3002\u30BF\u30C3\u30D7\u3057\u3066\u304A\u501F\u308A\u3057\u3088\u3046\u3002":"\u93E1\u306E\u9593\u306E\u795E\u93E1\u306B\u3001\u80CC\u4E2D\u3054\u3057\u306E\u666F\u8272\u304C\u6620\u3063\u3066\u3044\u308B\u3002\u753B\u9762\u3092\u6307\u3067\u306A\u305E\u3063\u3066\u3001\u5F8C\u308D\u3092\u3075\u308A\u8FD4\u3063\u3066\u307F\u3088\u3046\u3002":"\u5DE6\u306E\u72D0\u304C\u843D\u3068\u3057\u305F\u91D1\u306E\u9375\u3002\u624B\u306B\u6301\u3063\u3066\u3001\u62DD\u6BBF\u306E\u683C\u5B50\u6238\u306E\u9320\u524D\u3092\u30BF\u30C3\u30D7\u3057\u3088\u3046\u3002":"\u53F3\u306E\u72D0\u306E\u53F0\u5EA7\u300C\u308F\u304C\u5B9D\u73E0\u3092\u8FD4\u3055\u3070\u300D\u3002\u5B9D\u73E0\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u53E3\u306E\u958B\u3044\u305F\u53F3\u306E\u72D0\u3092\u30BF\u30C3\u30D7\u3057\u3088\u3046\u3002":"\u9234\u306E\u98A8\u3067\u3001\u5C4B\u6839\u306E\u4E0A\u306E\u9752\u3044\u7389\u304C\u843D\u3061\u3066\u304D\u305F\u3002\u62DD\u6BBF\u306E\u524D\u306E\u5730\u9762\u3092\u63A2\u305D\u3046\u3002":"\u304A\u8CFD\u92AD\u3092\u5165\u308C\u305F\u3089\u3001\u62DD\u6BBF\u306E\u9234\u3092\u9CF4\u3089\u305D\u3046\u3002":"\u4E94\u5186\u7389\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u62DD\u6BBF\u306E\u8CFD\u92AD\u7BB1\u3092\u30BF\u30C3\u30D7\u3057\u3088\u3046\u3002\u53F3\u306E\u72D0\u306E\u53F0\u5EA7\u306E\u6587\u5B57\u3082\u8AAD\u3093\u3067\u304A\u3053\u3046\u3002":rs("hishakuW")?"\u6C34\u306E\u5165\u3063\u305F\u67C4\u6753\u3092\u624B\u306B\u6301\u3063\u3066\u3001\u53F3\u306E\u72D0\u3092\u30BF\u30C3\u30D7\u3002\u82D4\u3092\u6D41\u305D\u3046\u3002":"\u53F3\u306E\u72D0\u306F\u82D4\u3060\u3089\u3051\u3002\u67C4\u6753\u3092\u624B\u306B\u6301\u3063\u3066\u624B\u6C34\u9262\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u6C34\u3092\u304F\u3081\u308B\u3002":"\u6301\u3061\u7269\u306E\u67C4\u6753\u3092\u30BF\u30C3\u30D7\u3057\u3066\u624B\u306B\u6301\u3061\u3001\u624B\u6C34\u820E\u306E\u624B\u6C34\u9262\u3092\u30BF\u30C3\u30D7\u3057\u3088\u3046\u3002":n.seen3?"\u624B\u6C34\u9262\u306E\u5E95\u306E\u5149\u308B\u3082\u306E\u306B\u306F\u3001\u67C4\u306E\u9577\u3044\u3082\u306E\u304C\u8981\u308B\u3002\u5C4B\u53F0\u901A\u308A\u306E\u91D1\u9B5A\u5C4B\u53F0\u306E\u9053\u5177\u7BB1\u306B\u8FD1\u3065\u304F\u3068\u3001\u308F\u304D\u306B\u4F55\u304B\u7F6E\u3044\u3066\u3042\u308B\u3002":"\u5883\u5185\u3092\u3072\u3068\u56DE\u308A\u3057\u3066\u307F\u3088\u3046\u3002\u624B\u6C34\u820E\u306E\u624B\u6C34\u9262\u306E\u5E95\u306B\u3001\u5149\u308B\u3082\u306E\u304C\u3042\u308B\u3002"}St("bHint").onclick=St("bHint2").onclick=()=>{b.st==="play"&&(vt.tap(),b.hints++,b.pen+=30,St("pen").textContent="+"+Ir(b.pen),Sl("\u30D2\u30F3\u30C8",`<p style="font-size:15px">${jn(mm())}</p><p style="opacity:.7;font-size:13px">\uFF08\u6642\u9593\u306B30\u79D2\u305F\u3055\u308C\u305F\u3002\u30D2\u30F3\u30C8${b.hints}\u56DE\u76EE\uFF09</p>`))};var Gp={hishaku:"\u67C4\u6753",hoju:"\u9752\u3044\u7389",naijin:"\u62DD\u6BBF\u306E\u4E2D",kagami:"\u795E\u93E1",bachi:"\u64A5",kitsuneRDai:"\u53F3\u306E\u72D0\u306E\u53F0\u5EA7",torii:"\u9CE5\u5C45",kido:"\u6728\u6238",dai:"\u5949\u7D0D\u53F0",chochin:"\u63D0\u706F",exit:"\u958B\u3044\u305F\u6728\u6238\u3092\u304F\u3050\u308B",haiden:"\u62DD\u6BBF\u306E\u5C4B\u6839",suzu:"\u9234",saisen:"\u8CFD\u92AD\u7BB1",tobira:"\u683C\u5B50\u6238",ema:"\u7D75\u99AC\u639B\u3051",taiko:"\u592A\u9F13",shateki:"\u5C04\u7684\u306E\u5C4B\u53F0",kingyo:"\u91D1\u9B5A\u306E\u5C4B\u53F0",katanuki:"\u578B\u629C\u304D\u306E\u5C4B\u53F0",chozu:"\u624B\u6C34\u9262",kitsuneL:"\u5DE6\u306E\u72D0",kitsuneR:"\u53F3\u306E\u72D0",omikuji:"\u304A\u307F\u304F\u3058"};function Ur(){let n=St("keys");if(!n)return;let t=[];b.focus?b.focus==="kingyoBox"||b.focus==="kingyoTub"?t=[...b.focus==="kingyoBox"&&!b.f.box?["dial0","dial1","dial2"]:[],...b.f.ladle?[]:["hishaku"]]:b.focus==="kata"?t=["board_ume","board_hyotan","board_kasa","board_hoshi"]:b.focus==="taiko"?t=["taikoHead","taikoRim"]:b.focus==="naijin"?t=["kagami","bachi","ema"]:(b.focus==="foxR"||b.focus==="foxRFace"||b.focus==="foxRDai")&&(t=["kitsuneR","kitsuneRDai"]):t=Zp[b.view].filter(i=>Gp[i]&&(i!=="exit"||b.f.open)&&(i!=="hishaku"||!b.f.ladle)&&(i!=="hoju"||b.f.hojuDrop&&!b.f.hojuGot)&&!["naijin","kagami","bachi"].includes(i));let e=i=>Gp[i]||{dial0:"\u5DE6\u306E\u99D2\u3092\u56DE\u3059",dial1:"\u307E\u3093\u4E2D\u306E\u99D2\u3092\u56DE\u3059",dial2:"\u53F3\u306E\u99D2\u3092\u56DE\u3059",taikoHead:"\u3069\u3093",taikoRim:"\u304B\u3063"}[i]||(i.startsWith("board_")?Nn[i.slice(6)].name+"\u306E\u677F":i);n.innerHTML=t.map(i=>`<button data-a="${i}">${jn(e(i))}</button>`).join(""),n.querySelectorAll("button").forEach(i=>i.onclick=()=>So(i.dataset.a))}function yM(n){let t=Re(128,256),e=t.getContext("2d"),i=bn(n),s=n%4===3,r=s?.72:1,o=64,a=252;e.fillStyle="#fff";let l=232*r,c=15*r,h=a-l;e.beginPath(),e.ellipse(o+(i()-.5)*4,h+c,c*.92,c,0,0,7),e.fill(),i()<.4&&!s&&(e.beginPath(),e.ellipse(o+3,h+c*.4,c*1.05,c*.6,-.3,0,7),e.fill());let u=30*r+i()*6,d=26*r+i()*5,f=30*r+i()*6,g=h+c*2-2;e.beginPath(),e.moveTo(o-6*r,g),e.lineTo(o+6*r,g),e.quadraticCurveTo(o+u,g+6,o+u,g+26*r),e.lineTo(o+u+6*r,g+92*r),e.lineTo(o+d,g+96*r),e.lineTo(o+f,a-12*r),e.lineTo(o+8,a-12*r),e.lineTo(o+8,a),e.lineTo(o-8,a),e.lineTo(o-8,a-12*r),e.lineTo(o-f,a-12*r),e.lineTo(o-d,g+96*r),e.lineTo(o-u-6*r,g+92*r),e.lineTo(o-u,g+26*r),e.quadraticCurveTo(o-u,g+6,o-6*r,g),e.fill();let x=i();return x<.3?(e.fillRect(o+u+2,g+40*r,3,60*r),e.beginPath(),e.ellipse(o+u+3,g+34*r,13*r,15*r,0,0,7),e.fill()):x<.5?(e.fillRect(o-u-4,g+20*r,2,50*r),e.beginPath(),e.ellipse(o-u-3,g+12*r,9*r,12*r,0,0,7),e.fill()):x<.65&&(e.beginPath(),e.ellipse(o+u+8,g+104*r,11*r,13*r,0,0,7),e.fill(),e.fillRect(o+u+6,g+86*r,2,12*r)),new Yi(t)}var ti=new Et;ti.visible=!1;Ue.add(ti);{let n=bn(77),t=[];for(let e=0;e<9;e++)t.push([(n()-.5)*5.2,8.4+n()*2.2]);for(let e=0;e<12;e++)t.push([7.6+n()*5.6,-1.5+n()*6.5]);for(let e=0;e<6;e++)t.push([-8+n()*6,1+n()*5]);t.forEach(([e,i],s)=>{let r=new Kn({map:yM(s+1),color:722693,transparent:!0,opacity:.92,depthWrite:!1}),o=new Ae(r),a=(s%4===3?1.15:1.55)+n()*.12;o.scale.set(a*.5,a,1),o.position.set(e,a/2,i),o.userData.ph=n()*6,ti.add(o)})}var as=new Et;as.visible=!1;Ue.add(as);[[-.62,1.3,11.25],[.64,1.4,11.2],[0,1.62,11.75],[-.3,1.15,10.9],[.32,1.12,10.95]].forEach(([n,t,e],i)=>{let s=new Ae(G.fires.children[0].material);s.scale.set(.42,.42,1),s.position.set(n,t,e),s.userData.base=s.position.clone(),s.userData.ph=i*1.3,as.add(s)});function MM(n){if(ti.visible)for(let t of ti.children)t.position.x+=Math.sin(n*.7+t.userData.ph)*8e-4;if(as.visible)for(let t of as.children)t.position.y=t.userData.base.y+Math.sin(n*1.4+t.userData.ph)*.12}var yl=null,Ce=(n,t,e)=>jt(n,t,e);function gm(){if(yl)return;mu(),xm(),b.st="movie",Ns(),St("ov").hidden=!0,document.body.classList.remove("menu","playing","focus","fest"),document.body.classList.add("movie"),vt.wake(),vt.near(),vt.crowd(!0);let n=yl={dead:!1,timers:[]},t=l=>new Promise(c=>{n.timers.push(setTimeout(c,Qn?Math.min(l,2600):l))}),e=St("cineSub"),i=l=>{if(n.dead)return;e.textContent="",e.classList.remove("on"),e.offsetWidth,e.classList.add("on");let c=0,h=[...l],u=()=>{n.dead||(c++,e.textContent=h.slice(0,c).join(""),c<h.length&&n.timers.push(setTimeout(u,Qn?0:55)))};u()},s=(l,c,h)=>{_u(l),xn(c,Qn?.01:h)},r=async()=>{St("cineBlk").classList.add("on"),await t(380),St("cineBlk").classList.remove("on")},o=G.kido.userData.doors;o[0].rotation.y=1.45,o[1].rotation.y=-1.45,G.kido.userData.bar.visible=!1,G.outside.visible=!0,G.outL.intensity=10,G.beyond.material.opacity=.55,G.lightMul=1.3,ti.visible=!0;let a=(l,c)=>(G.foxL.updateMatrixWorld(!0),{pos:G.foxL.localToWorld(l),look:G.foxL.localToWorld(c)});(async()=>(St("cineBlk").classList.add("on"),document.body.classList.add("cine"),s({pos:Ce(0,1.55,19.3),look:Ce(0,1.7,6)},{pos:Ce(0,1.65,15.6),look:Ce(0,1.6,5)},5.2),await t(300),St("cineBlk").classList.remove("on"),i("\u5E74\u306B\u4E00\u5EA6\u306E\u3001\u72D0\u306E\u591C\u796D\u308A\u3002\u5883\u5185\u306F\u3001\u5C4B\u53F0\u306E\u706F\u308A\u3068\u4EBA\u3067\u306B\u304E\u308F\u3063\u3066\u3044\u305F\u3002"),await t(5e3),!n.dead&&(await r(),s({pos:Ce(6.6,1.75,7.4),look:Ce(11,1.4,-3)},{pos:Ce(9.6,1.65,5.6),look:Ce(10.8,1.35,-3.6)},5.2),i("\u5C04\u7684\u306B\u91D1\u9B5A\u3059\u304F\u3044\u3001\u578B\u629C\u304D\u3002\u2026\u2026\u3067\u3082\u666F\u54C1\u306F\u3001\u3044\u3064\u3082\u4EBA\u9593\u304C\u3082\u3089\u3063\u3066\u3044\u304F\u3002"),await t(5e3),!n.dead&&(await r(),s(a(Ce(.3,1.45,1.7),Ce(0,1.45,0)),a(Ce(.08,1.6,.95),Ce(0,1.58,0)),4.4),await t(1200),[G.foxL,G.foxR].forEach(l=>l.userData.eyes.forEach(c=>c.visible=!0)),vt.fox(),i("\u305D\u308C\u3092\u3058\u3063\u3068\u898B\u3066\u3044\u305F\u72D0\u305F\u3061\u306F\u3001\u3059\u3063\u304B\u308A\u3059\u306D\u3066\u3057\u307E\u3063\u305F\u3002"),await t(3600),!n.dead&&(await r(),s({pos:Ce(7.4,1.25,6.2),look:Ce(10.6,2.7,-1.5)},{pos:Ce(7.9,1.2,5.4),look:Ce(10.8,2.8,-2)},5),vt.gust(),vt.crowd(!1),vt.far(),G.sway=3.2,i("\u3064\u3080\u3058\u98A8\u304C\u5439\u3044\u3066\u3001\u63D0\u706F\u304C\u3044\u3063\u305B\u3044\u306B\u3086\u308C\u305F\u3002\u796D\u308A\u3070\u3084\u3057\u304C\u3001\u6025\u306B\u9060\u304F\u306A\u308B\u3002"),qt(2.6,l=>{G.lightMul=1.3-l*.75+Math.sin(l*40)*.12*(1-l),ti.children.forEach(c=>c.material.opacity=.92*(1-l))},()=>{ti.visible=!1}),await t(4700),!n.dead&&(await r(),G.sway=1.4,G.lightMul=.85,s({pos:Ce(0,1.6,8.2),look:Ce(0,1.7,13)},{pos:Ce(0,1.6,8.8),look:Ce(0,1.7,13)},4.5),await t(700),qt(.45,l=>{let c=l*l;o[0].rotation.y=1.45*(1-c),o[1].rotation.y=-1.45*(1-c),G.beyond.material.opacity=.55*(1-c),G.outL.intensity=10*(1-c)},()=>{vt.slam(),G.outside.visible=!1;let l=G.kido.userData.bar;l.visible=!0,qt(.25,c=>{l.position.y=1.6-c*.45})}),i("\u6C17\u3065\u3051\u3070\u3001\u4EBA\u306E\u59FF\u306F\u3072\u3068\u308A\u3082\u306A\u3044\u3002\u9CE5\u5C45\u306E\u6728\u6238\u306F\u3001\u3074\u3057\u3083\u308A\u3068\u9589\u307E\u3063\u3066\u3044\u305F\u3002"),await t(4600),!n.dead&&(await r(),G.sway=1,G.lightMul=1,as.visible=!0,s({pos:Ce(0,1.9,9.4),look:Ce(0,.9,11.3)},{pos:Ce(0,1.65,9.9),look:Ce(0,.88,11.3)},5.5),await t(500),vt.fox(),i("\u300C\u796D\u308A\u306E\u666F\u54C1\u3092\u4E09\u3064\u3001\u3053\u306E\u53F0\u306B\u4F9B\u3048\u3088\u3002\u305D\u3046\u3059\u308C\u3070\u3001\u5E30\u3057\u3066\u3084\u308D\u3046\u300D"),await t(5200),!n.dead&&Tl())))))))()}St("cineSkip").onclick=()=>{vt.tap(),Tl()};function Tl(){let n=yl;n&&(n.dead=!0,n.timers.forEach(clearTimeout),yl=null,vt.crowd(!1),St("cineBlk").classList.add("on"),St("cineSub").textContent="",setTimeout(()=>{document.body.classList.remove("movie","cine"),_u({pos:jt(0,1.6,9.2),look:jt(0,1.4,13)}),Ml(),St("cineBlk").classList.remove("on")},Qn?50:500))}function xm(){let n=G.sg.P;for(let o in n)n[o].visible=!0,n[o].position.copy(n[o].userData.home),n[o].rotation.set(0,0,0);G.cho.userData.cork.visible=!0,G.ema.userData.emas.forEach(o=>{o.piv.rotation.set(0,Math.PI,0)}),G.kg.dials.forEach(o=>{o.rotation.x=0,o.userData.v=0}),ml=!1,G.kg.lid.rotation.x=0,G.kg.lid.position.set(0,.28,0),wo.forEach((o,a)=>{o.visible=!0,o.userData.gone=0,o.position.set(-.5+a*.2,.16,a%2?.15:-.15)}),G.kt.boards.forEach(o=>{wr(o.userData.c,Nn[o.userData.k],0,!1,!1,o.userData.tint),o.userData.tex.needsUpdate=!0,o.position.copy(o.userData.home)}),fm.splice(0).forEach(o=>G.dai.remove(o));let t=G.kido.userData.doors;t[0].rotation.y=t[1].rotation.y=0,G.kido.userData.bar.position.y=1.15,G.kido.userData.bar.visible=!0,G.beyond.material.opacity=0,G.outL.intensity=0,G.outside.visible=!1,G.fires.visible=!1,G.kg.ladle.visible=!0,G.cho.userData.ladle.visible=!1;let e=G.foxR.userData;e.moss.forEach(o=>{o.visible=!0,o.material.opacity=1}),e.hoju.visible=!1,e.mossM.visible=!0,e.mossM.children.forEach(o=>{o.userData.h0=o.userData.h0||o.position.clone(),o.position.copy(o.userData.h0),o.material.opacity=1}),e.cav.visible=!1,e.jaw.rotation.x=0;let i=G.tk.userData;i.drawer.position.z=0,i.needle.visible=!1,i.bachi.visible=!1,i.bachi.rotation.x=0,i.bachi.position.z=.34,G.tk.scale.z=1,vl.clear(),Li.visible=!1,Cn.visible=!1,document.body.classList.remove("tatari");let s=G.foxL.userData.key;s.visible=!0,s.position.set(0,.655,.24),s.rotation.set(0,0,Math.PI/2),G.hoju.visible=!0,G.hoju.position.copy(G.hojuHome),G.hoju.rotation.set(0,0,0);let r=G.hai.userData;r.lock.visible=!0,r.doorC.position.x=0,r.naiL.intensity=0,r.bachi.visible=!0,G.kt.pin.visible=!1,G.lightMul=1,G.sway=1,[G.foxL,G.foxR].forEach(o=>o.userData.eyes.forEach(a=>a.visible=!1)),ti.visible=!1,ti.children.forEach(o=>o.material.opacity=.92),as.visible=!1,G.kuji.userData.stick.visible=!1,G.sg.gun.position.set(.55,.99,.35),G.sg.gun.rotation.set(0,.5,0)}function Ml(){mu(),xm(),b.st="play",Ns(),St("ov").hidden=!0,document.body.classList.remove("fest","focus","menu"),document.body.classList.add("playing"),on(""),Di=null,St("fade").classList.remove("on"),b.view=0,xn(Fn[0],Qn?.01:2),Qp(),os(),St("tm").textContent="0:00",St("pen").textContent="",ft("\u796D\u308A\u3070\u3084\u3057\u304C\u9060\u304F\u306B\u805E\u3053\u3048\u308B\u3002\u5883\u5185\u3092\u3072\u3068\u56DE\u308A\u3057\u3066\u3001\u6C17\u306B\u306A\u308B\u3082\u306E\u3092\u8ABF\u3079\u3088\u3046\u3002","\u5883\u5185"),vt.wake(),vt.far(),Sn&&Sn.start()}var bM=[[600,"\u72D0\u3082\u3073\u3063\u304F\u308A"],[900,"\u304A\u796D\u308A\u540D\u4EBA"],[1200,"\u3061\u3087\u3046\u3061\u3093\u6301\u3061"],[1800,"\u8FF7\u3044\u5B50"],[1e9,"\u5316\u304B\u3055\u308C\u4E0A\u624B"]],_m="";function Vp(){if(b.st!=="play")return;b.st="end",Ns(),on(""),vt.clear(),vt.near(),document.body.classList.remove("playing"),xn(G.focus.exit,Qn?.01:2.4),setTimeout(()=>St("fade").classList.add("on"),Qn?0:1500);let n=Math.round(b.t+b.pen),t=Sn?Sn.finish(n):{best:n,isNew:!0,plays:1},e=bM.find(s=>n<=s[0])[1];Pn("escape"),b.hints||Pn("nohint"),n<=900&&Pn("fast");let i=Object.keys(b.ach||{}).length;_m=`\u795E\u793E\u304B\u3089\u306E\u8131\u51FA\uFF1A${Wp(n)}\u3067\u629C\u3051\u51FA\u3057\u305F\uFF01\uFF08\u30D2\u30F3\u30C8${b.hints}\u56DE\u30FB\u5B9F\u7E3E${Object.keys(Ii).length}/${Lr.length}\uFF09`,setTimeout(()=>{St("card").innerHTML=`<p class="sub">\u8131\u51FA\u6210\u529F</p>
  <div class="hero">${["omen","kingyo","kata"].map(s=>bl(s)).join("")}</div>
  <p class="story">${b.secret?"\u6728\u6238\u3092\u304F\u3050\u308B\u3068\u3001\u72D0\u706B\u304C\u3075\u308F\u308A\u3068\u706F\u308A\u3001\u796D\u308A\u3070\u3084\u3057\u306B\u5408\u308F\u305B\u3066\u72D0\u305F\u3061\u304C\u8E0A\u308A\u306A\u304C\u3089\u898B\u9001\u3063\u3066\u304F\u308C\u305F\u3002\u6C17\u3065\u3051\u3070\u3001\u3044\u3064\u3082\u306E\u591C\u5E97\u306E\u306B\u304E\u308F\u3044\u306E\u4E2D\u306B\u3044\u305F\u3002":"\u6728\u6238\u3092\u304F\u3050\u308B\u3068\u3001\u796D\u308A\u3070\u3084\u3057\u304C\u4E00\u6C17\u306B\u8FD1\u304F\u306A\u3063\u305F\u3002\u632F\u308A\u8FD4\u308B\u3068\u3001\u9CE5\u5C45\u306E\u53F0\u306E\u666F\u54C1\u306F\u3082\u3046\u6D88\u3048\u3066\u3044\u305F\u3002\u72D0\u306F\u6E80\u8DB3\u3057\u305F\u3089\u3057\u3044\u3002"}</p>
  <div class="bigt">${Ir(n)}</div><div class="rank">${e}</div>
  <div class="stats"><div><small>\u304B\u304B\u3063\u305F\u6642\u9593</small><b>${Ir(b.t)}</b></div><div><small>\u30D2\u30F3\u30C8</small><b>${b.hints}\u56DE\uFF08+${b.hints*30}\u79D2\uFF09</b></div><div><small>\u5B9F\u7E3E</small><b>${Object.keys(Ii).length} / ${Lr.length}</b></div><div><small>\u81EA\u5DF1\u30D9\u30B9\u30C8</small><b class="${t.isNew?"new":""}">${Ir(t.best)}${t.isNew&&t.plays>1?" \u66F4\u65B0\uFF01":""}</b></div></div>
  <p style="font-size:13px;opacity:.8">\u4ECA\u56DE\u898B\u3064\u3051\u305F\u5B9F\u7E3E\uFF1A${i}\u3053\u3002\u5883\u5185\u306B\u306F\u3001\u307E\u3060\u96A0\u308C\u3066\u3044\u308B\u3082\u306E\u304C\u3042\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u3002</p>
  <button class="go" id="again">\u3082\u3046\u4E00\u5EA6\u3042\u305D\u3076</button>
  <div class="nav"><button class="sm" id="share">\u7D50\u679C\u3092\u30B7\u30A7\u30A2</button><button class="sm" id="rk">\u30E9\u30F3\u30AD\u30F3\u30B0</button></div>
  <div class="nav"><button class="sm" id="achB">\u5B9F\u7E3E</button><button class="sm" id="top">\u30C8\u30C3\u30D7\u3078\u3082\u3069\u308B</button></div>`,St("ov").hidden=!1,kr(),St("again").focus({preventScroll:!0})},Qn?100:2600)}function kr(){let n=(t,e)=>{let i=St(t);i&&(i.onclick=()=>{vt.tap(),e(i)})};n("again",()=>Ml()),n("start",gm),n("share",async t=>{if(!Sn){t.textContent="\u3067\u304D\u306A\u304B\u3063\u305F";return}let e=await Sn.share(_m);t.textContent={shared:"\u30B7\u30A7\u30A2\u3057\u305F\uFF01",copied:"\u30B3\u30D4\u30FC\u3057\u305F\uFF01",cancel:"\u7D50\u679C\u3092\u30B7\u30A7\u30A2",fail:"\u3067\u304D\u306A\u304B\u3063\u305F"}[e]||"\u7D50\u679C\u3092\u30B7\u30A7\u30A2"}),n("rk",()=>{Sn&&TG.ui&&TG.ui.ranking(Sn)}),n("top",()=>{location.href="../"}),n("how",()=>SM()),n("resume",()=>{St("ov").hidden=!0,b.st="play"}),n("restart",()=>Ml()),n("achB",()=>EM())}function EM(){let n=St("card").innerHTML,t=b.st;St("card").innerHTML=`<h1 style="font-size:28px">\u5B9F\u7E3E</h1>${Kp()}<button class="go" id="achBack">\u3082\u3069\u308B</button>`,St("achBack").onclick=()=>{vt.tap(),t==="menu"?wl():(St("card").innerHTML=n,kr())}}function SM(){St("card").innerHTML=`<h1 style="font-size:28px">\u904A\u3073\u65B9</h1>
 <ol class="how">
  <li>\u6C17\u306B\u306A\u308B\u3082\u306E\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u8FD1\u3065\u3044\u3066\u8ABF\u3079\u305F\u308A\u4F7F\u3063\u305F\u308A\u3067\u304D\u308B\u3002</li>
  <li>\u5DE6\u53F3\u306E\u77E2\u5370\u3067\u3001\u9CE5\u5C45\u30FB\u62DD\u6BBF\u30FB\u5C4B\u53F0\u901A\u308A\u30FB\u624B\u6C34\u820E\u3092\u6B69\u3044\u3066\u56DE\u308B\u3002\u753B\u9762\u3092\u306A\u305E\u308B\u3068\u3001\u3050\u308B\u308A\u3068\u5F8C\u308D\u307E\u3067\u898B\u56DE\u305B\u308B\u3002</li>
  <li>\u8FD1\u3065\u3044\u3066\u898B\u3066\u3044\u308B\u3068\u304D\u306F\u300C\u3082\u3069\u308B\u300D\u3067\u5143\u306E\u5834\u6240\u3078\u3002</li>
  <li>\u624B\u306B\u5165\u308C\u305F\u3082\u306E\u306F\u4E0B\u306E\u300C\u6301\u3061\u7269\u300D\u306B\u5165\u308B\u3002\u6301\u3061\u7269\u3092\u30BF\u30C3\u30D7\u3057\u3066\u624B\u306B\u6301\u3061\u3001\u4F7F\u3044\u305F\u3044\u5834\u6240\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u4F7F\u3046\u3002\u300C\u3088\u304F\u898B\u308B\u300D\u3067\u8AAC\u660E\u304C\u8AAD\u3081\u308B\u3002</li>
  <li>\u6700\u521D\u306F\u4F7F\u3044\u9053\u306E\u308F\u304B\u3089\u306A\u3044\u3082\u306E\u3082\u3001\u3042\u3068\u3067\u5F79\u306B\u7ACB\u3064\u3002\u6C17\u306B\u306A\u3063\u305F\u3082\u306E\u306F\u899A\u3048\u3066\u304A\u3053\u3046\u3002</li>
  <li>\u3059\u306D\u305F\u72D0\u305F\u3061\u306E\u305F\u3081\u306B\u3001\u9CE5\u5C45\u306E\u53F0\u306B\u5C4B\u53F0\u306E\u666F\u54C1\u3092\u4E09\u3064\u4F9B\u3048\u308B\u3068\u3001\u6728\u6238\u304C\u958B\u3044\u3066\u8131\u51FA\u3002</li>
  <li>\u306F\u3058\u3081\u306E\u30E0\u30FC\u30D3\u30FC\u306F\u300C\u3068\u3070\u3059\u300D\u3067\u98DB\u3070\u305B\u308B\u3002</li>
  <li>\u304B\u304B\u3063\u305F\u6642\u9593\u304C\u8A18\u9332\u306B\u306A\u308B\u3002\u56F0\u3063\u305F\u3089\u300C\u30D2\u30F3\u30C8\u300D\uFF0830\u79D2\u305F\u3055\u308C\u308B\uFF09\u3002</li>
 </ol>
 <p style="font-size:13px;opacity:.8">\u97F3\u304C\u51FA\u307E\u3059\u3002\u8131\u51FA\u3068\u306F\u95A2\u4FC2\u306A\u3044\u96A0\u3057\u8981\u7D20\u3084\u5B9F\u7E3E\u3082\u3001\u5883\u5185\u306E\u3042\u3061\u3053\u3061\u306B\u3042\u308B\u3002</p>
 <button class="go" id="${b.st==="pause"?"resume":"menuB"}">${b.st==="pause"?"\u3064\u3065\u3051\u308B":"\u3082\u3069\u308B"}</button>`,kr();let n=St("menuB");n&&(n.onclick=()=>{vt.tap(),wl()})}var vm=!!document.querySelector('meta[name="tg-preview"]'),ym=!1;function TM(){if(vm)return ym;try{let n=JSON.parse(localStorage.getItem("hoshi-save")||"null");if(n&&n.jinja)return!0}catch{}return!!(Sn&&(Sn.best!=null||(Sn.plays||0)>0))}function wM(){St("card").innerHTML=`<p class="sub">\u72D0\u306E\u591C\u796D\u308A</p><h1>\u795E\u793E\u304B\u3089\u306E\u8131\u51FA</h1>
  <p class="story">\u3053\u306E\u795E\u793E\u3078\u306E\u9053\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002<br>\u796D\u308A\u3070\u3084\u3057\u306E\u591C\u7A7A\u3067\u661F\u5EA7\u3092\u3080\u3059\u3093\u3060\u4EBA\u306B\u3060\u3051\u3001\u9CE5\u5C45\u304C\u898B\u3048\u308B\u3068\u3044\u3046\u3002</p>
  <p style="font-size:13.5px;opacity:.85">\u796D\u308A\u3070\u3084\u3057\u306E\u3069\u3053\u304B\u306B\u3001\u3072\u307F\u3064\u306E\u5C4B\u53F0\u304C\u3042\u308B\u3002\u305D\u3053\u3067\u300C\u661F\u3080\u3059\u3073\u300D\u3092\u591C\u660E\u3051\u307E\u3067\u904A\u3093\u3067\u304B\u3089\u3001\u307E\u305F\u304A\u3044\u3067\u3002</p>
  <a class="go" id="toMatsuri" href="../matsuri/" style="display:block;text-decoration:none;text-align:center">\u796D\u308A\u3070\u3084\u3057\u3078</a>
  ${vm?'<button class="sm" id="pvOpen" style="margin-top:10px">\uFF08\u8A66\u3057\u7248\u3060\u3051\uFF09\u661F\u3080\u3059\u3073\u3092\u904A\u3093\u3060\u3053\u3068\u306B\u3059\u308B</button>':""}
  <div class="nav"><button class="sm" id="how">\u904A\u3073\u65B9</button><button class="sm" id="top">\u30C8\u30C3\u30D7\u3078\u3082\u3069\u308B</button></div>`,kr();let n=St("pvOpen");n&&(n.onclick=()=>{vt.tap(),ym=!0,wl()})}function wl(){if(b.st="menu",St("ov").hidden=!1,document.body.classList.add("menu"),document.body.classList.remove("playing","focus"),St("card").innerHTML=`<p class="sub">\u72D0\u306E\u591C\u796D\u308A</p><h1>\u795E\u793E\u304B\u3089\u306E\u8131\u51FA</h1>
  <p class="story">\u5E74\u306B\u4E00\u5EA6\u306E\u72D0\u306E\u591C\u796D\u308A\u3002\u666F\u54C1\u3092\u3082\u3089\u3048\u305A\u306B\u3059\u306D\u305F\u72D0\u305F\u3061\u304C\u3001\u5883\u5185\u306E\u6728\u6238\u3092\u9589\u3081\u3066\u3057\u307E\u3063\u305F\u3002\u5C4B\u53F0\u306E\u666F\u54C1\u3092\u4E09\u3064\u4F9B\u3048\u3066\u3001\u5916\u3078\u5E30\u308D\u3046\u3002</p>
  ${Sn&&Sn.best!=null?`<p>\u81EA\u5DF1\u30D9\u30B9\u30C8 <b style="font-family:var(--kazu);font-size:20px">${Ir(Sn.best)}</b></p>`:""}
  <button class="go" id="start">\u306F\u3058\u3081\u308B<small style="display:block;font:500 13px var(--maru)">20\u5206\u304F\u3089\u3044\u306E\u8B0E\u89E3\u304D</small></button>
  <div class="nav"><button class="sm" id="how">\u904A\u3073\u65B9</button><button class="sm" id="rk">\u30E9\u30F3\u30AD\u30F3\u30B0</button></div>
  <div class="nav"><button class="sm" id="achB">\u5B9F\u7E3E</button><button class="sm" id="top">\u30C8\u30C3\u30D7\u3078\u3082\u3069\u308B</button></div>`,!TM())return wM();kr()}St("bMenu").onclick=()=>{b.st==="play"&&(vt.tap(),b.st="pause",St("ov").hidden=!1,St("card").innerHTML=`<h1 style="font-size:28px">\u3072\u3068\u4F11\u307F</h1><p>\u6642\u9593\u306F\u6B62\u307E\u3063\u3066\u3044\u307E\u3059\u3002</p>
  <button class="go" id="resume">\u3064\u3065\u3051\u308B</button>
  <div class="nav"><button class="sm" id="how">\u904A\u3073\u65B9</button><button class="sm" id="restart">\u306F\u3058\u3081\u304B\u3089</button></div>
  <div class="nav"><button class="sm" id="achB">\u5B9F\u7E3E</button><button class="sm" id="top">\u30C8\u30C3\u30D7\u3078\u3082\u3069\u308B</button></div>`,kr(),St("resume").focus({preventScroll:!0}))};St("bSnd").onclick=()=>{vt.set(!vt.on),Mm()};function Mm(){St("sndL").textContent=vt.on?"\u3042\u308A":"\u306A\u3057",St("bSnd").setAttribute("aria-pressed",vt.on)}Mm();St("aL").onclick=()=>Eo(-1);St("aR").onclick=()=>Eo(1);document.addEventListener("keydown",n=>{if(n.key==="Escape"){if(St("paper")){Ns();return}if(b.focus&&b.st==="play"){St("bBack").click();return}if(b.st==="movie"){Tl();return}b.st==="play"?St("bMenu").click():b.st==="pause"&&(St("ov").hidden=!0,b.st="play")}b.st==="play"&&!b.focus&&!St("paper")&&(n.key==="ArrowLeft"&&Eo(-1),n.key==="ArrowRight"&&Eo(1))});document.addEventListener("visibilitychange",()=>{document.hidden&&b.st==="play"&&St("bMenu").click()});var uu=performance.now(),AM=uu,dl=0,lu=0,fl=0;function wu(n){let t=Math.min(.1,(n-uu)/1e3);uu=n;let e=(n-AM)/1e3;if(b.st==="play"&&!document.hidden&&(b.t+=t,St("tm").textContent=Ir(b.t+b.pen)),b.st==="menu"?C1(e):R1(t,e),b.st==="menu"&&(fe.position.copy(Dt.pos),fe.quaternion.copy(Dt.q)),Di&&b.st==="play"&&Di(n),b.st==="play"&&(b.focus==="naijin"||b.focus==="naijinOut")&&!Dt.from&&!b.busy){let i=fe.getWorldDirection(jt());b.focus==="naijin"&&i.z>.55?b.f.ema?(b.focus="naijinOut",xl(2.4,.6),St("mo").textContent=_l.naijinOut):yu():b.focus==="naijinOut"&&i.z<-.2&&(b.focus="naijin",xl(1,.6),St("mo").textContent=_l.naijin)}F1(t),cM(t,e),Pp(G,e,b.secret),MM(e),RM(),b.st==="play"&&fl<2&&(dl++,lu+=t,dl===90&&(lu/dl>.03?(fl++,fl===1?(du=1,De.setPixelRatio(1),fu()):(De.shadowMap.enabled=!1,gl&&(gl.enabled=!1))):fl=2,dl=0,lu=0)),Pi||requestAnimationFrame(wu)}function RM(){di?di.render():De.render(Ue,fe)}async function CM(){try{document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load('40px "Dela Gothic One"'),document.fonts.load('20px "Kiwi Maru"')]),new Promise(n=>setTimeout(n,2500))])}catch{}S1(),os(),_u(Fn[0]),wl(),St("ld")&&St("ld").remove(),Pi||requestAnimationFrame(wu)}CM();window.__jinja={selectItem:gu,unlock:Pn,achList:Kp,hiddenAct:tm,setBachi:sm,lookedBack:yu,readInsc:vu,get camS(){return Dt},playIntro:gm,endIntro:Tl,crowd:ti,daiFire:as,get S(){return b},W:G,act:So,start:Ml,go:Eo,openGate:pm,festival:rm,hintText:mm,pick:jp,frame:wu,cam:fe,thumbs:bo,scoop:cm,fishes:wo,leaveFocus:Nr,tryLock:lm,turnDial:am,pickBoard:hm,get tick(){return Di},renderer:De};})();
