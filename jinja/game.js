/*! 神社からの脱出 3D — three.js (MIT License, Copyright 2010-2024 three.js authors) */(()=>{var Pf=Object.defineProperty,Uh=(e,t)=>{for(var i in t)Pf(e,i,{get:t[i],enumerable:!0})},Eo="162",Lf=0,Oh=1,Df=2,kh=1,zh=2,tr=3,ir=0,Jt=1,Ht=2,rr=0,ca=1,br=2,Fh=3,Bh=4,If=5,Hr=100,Nf=101,Uf=102,Hh=103,Gh=104,Of=200,kf=201,zf=202,Ff=203,wo=204,To=205,Bf=206,Hf=207,Gf=208,Vf=209,Wf=210,Xf=211,jf=212,qf=213,Yf=214,Jf=0,Zf=1,Qf=2,qs=3,Kf=4,$f=5,em=6,tm=7,Vh=0,im=1,rm=2,Sr=0,Wh=1,Xh=2,jh=3,Ao=4,am=5,qh=6,Yh=7,Jh=300,da=301,pa=302,Ro=303,Co=304,Ys=306,Js=1e3,Di=1001,Po=1002,jt=1003,Zh=1004,hs=1005,li=1006,Lo=1007,Gr=1008,Er=1009,sm=1010,nm=1011,Do=1012,Qh=1013,wr=1014,Vi=1015,ar=1016,Kh=1017,$h=1018,Vr=1020,om=1021,Ii=1023,lm=1024,hm=1025,Wr=1026,fa=1027,eu=1028,tu=1029,um=1030,iu=1031,ru=1033,Io=33776,No=33777,Uo=33778,Oo=33779,au=35840,su=35841,nu=35842,ou=35843,lu=36196,hu=37492,uu=37496,cu=37808,du=37809,pu=37810,fu=37811,mu=37812,gu=37813,vu=37814,_u=37815,xu=37816,yu=37817,Mu=37818,bu=37819,Su=37820,Eu=37821,ko=36492,wu=36494,Tu=36495,cm=36283,Au=36284,Ru=36285,Cu=36286,Zs=2300,Qs=2301,zo=2302,Pu=2400,Lu=2401,Du=2402,dm=3200,pm=3201,Iu=0,fm=1,Tr="",mi="srgb",Ar="srgb-linear",Fo="display-p3",Ks="display-p3-linear",$s="linear",_t="srgb",en="rec709",tn="p3",ma=7680,Nu=519,mm=512,gm=513,vm=514,Uu=515,_m=516,xm=517,ym=518,Mm=519,Bo=35044,Ou="300 es",Ho=1035,sr=2e3,rn=2001,ga=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Go=Math.PI/180,Vo=180/Math.PI;function nr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Zt[e&255]+Zt[e>>8&255]+Zt[e>>16&255]+Zt[e>>24&255]+"-"+Zt[t&255]+Zt[t>>8&255]+"-"+Zt[t>>16&15|64]+Zt[t>>24&255]+"-"+Zt[i&63|128]+Zt[i>>8&255]+"-"+Zt[i>>16&255]+Zt[i>>24&255]+Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]).toLowerCase()}function Gt(e,t,i){return Math.max(t,Math.min(i,e))}function bm(e,t){return(e%t+t)%t}function Wo(e,t,i){return(1-i)*e+i*t}function ku(e){return(e&e-1)===0&&e!==0}function Xo(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Wi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ft(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var se=class hf{constructor(t=0,i=0){hf.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Gt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),s=this.x-t.x,n=this.y-t.y;return this.x=s*r-n*a+t.x,this.y=s*a+n*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class uf{constructor(t,i,r,a,s,n,o,l,h){uf.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h)}set(t,i,r,a,s,n,o,l,h){let u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=i,u[4]=s,u[5]=l,u[6]=r,u[7]=n,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[3],l=r[6],h=r[1],u=r[4],c=r[7],d=r[2],p=r[5],v=r[8],g=a[0],m=a[3],f=a[6],M=a[1],x=a[4],w=a[7],I=a[2],A=a[5],D=a[8];return s[0]=n*g+o*M+l*I,s[3]=n*m+o*x+l*A,s[6]=n*f+o*w+l*D,s[1]=h*g+u*M+c*I,s[4]=h*m+u*x+c*A,s[7]=h*f+u*w+c*D,s[2]=d*g+p*M+v*I,s[5]=d*m+p*x+v*A,s[8]=d*f+p*w+v*D,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return i*n*u-i*o*h-r*s*u+r*o*l+a*s*h-a*n*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=u*n-o*h,d=o*l-u*s,p=h*s-n*l,v=i*c+r*d+a*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=c*g,t[1]=(a*h-u*r)*g,t[2]=(o*r-a*n)*g,t[3]=d*g,t[4]=(u*i-a*l)*g,t[5]=(a*s-o*i)*g,t[6]=p*g,t[7]=(r*l-h*i)*g,t[8]=(n*i-r*s)*g,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,s,n,o){let l=Math.cos(s),h=Math.sin(s);return this.set(r*l,r*h,-r*(l*n+h*o)+n+t,-a*h,a*l,-a*(-h*n+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(jo.makeScale(t,i)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,i){return this.premultiply(jo.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new nt;function zu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function an(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Sm(){let e=an("canvas");return e.style.display="block",e}var Fu={};function Bu(e){e in Fu||(Fu[e]=!0,console.warn(e))}var Hu=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gu=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),sn={[Ar]:{transfer:$s,primaries:en,toReference:e=>e,fromReference:e=>e},[mi]:{transfer:_t,primaries:en,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[Ks]:{transfer:$s,primaries:tn,toReference:e=>e.applyMatrix3(Gu),fromReference:e=>e.applyMatrix3(Hu)},[Fo]:{transfer:_t,primaries:tn,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Gu),fromReference:e=>e.applyMatrix3(Hu).convertLinearToSRGB()}},Em=new Set([Ar,Ks]),pt={enabled:!0,_workingColorSpace:Ar,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!Em.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,i){if(this.enabled===!1||t===i||!t||!i)return e;let r=sn[t].toReference,a=sn[i].fromReference;return a(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return sn[e].primaries},getTransfer:function(e){return e===Tr?$s:sn[e].transfer}};function va(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function qo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var _a,Vu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_a===void 0&&(_a=an("canvas")),_a.width=e.width,_a.height=e.height;let i=_a.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_a}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=an("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=va(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(va(t[i]/255)*255):t[i]=va(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,Wu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,n=r.length;s<n;s++)r[s].isDataTexture?a.push(Yo(r[s].image)):a.push(Yo(r[s]))}else a=Yo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Yo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Vu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,yi=class bo extends ga{constructor(t=bo.DEFAULT_IMAGE,i=bo.DEFAULT_MAPPING,r=Di,a=Di,s=li,n=Gr,o=Ii,l=Er,h=bo.DEFAULT_ANISOTROPY,u=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=nr(),this.name="",this.source=new Wu(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=n,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Js:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Js:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};yi.DEFAULT_IMAGE=null,yi.DEFAULT_MAPPING=Jh,yi.DEFAULT_ANISOTROPY=1;var Rt=class cf{constructor(t=0,i=0,r=0,a=1){cf.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=this.w,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a+n[12]*s,this.y=n[1]*i+n[5]*r+n[9]*a+n[13]*s,this.z=n[2]*i+n[6]*r+n[10]*a+n[14]*s,this.w=n[3]*i+n[7]*r+n[11]*a+n[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,s,n=t.elements,o=n[0],l=n[4],h=n[8],u=n[1],c=n[5],d=n[9],p=n[2],v=n[6],g=n[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(d-v)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(o+c+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,M=(c+1)/2,x=(g+1)/2,w=(l+u)/4,I=(h+p)/4,A=(d+v)/4;return f>M&&f>x?f<.01?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(f),a=w/r,s=I/r):M>x?M<.01?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(M),r=w/a,s=A/a):x<.01?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(x),r=I/s,a=A/s),this.set(r,a,s,i),this}let m=Math.sqrt((v-d)*(v-d)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(m)<.001&&(m=1),this.x=(v-d)/m,this.y=(h-p)/m,this.z=(u-l)/m,this.w=Math.acos((o+c+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Am=class extends ga{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let a=new yi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let n=0;n<s;n++)this.textures[n]=a.clone(),this.textures[n].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Am{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xu=class extends yi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rm=class extends yi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,n){let o=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],c=a[s+0],d=a[s+1],p=a[s+2],v=a[s+3];if(n===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(n===1){e[t+0]=c,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(u!==v||o!==c||l!==d||h!==p){let g=1-n,m=o*c+l*d+h*p+u*v,f=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let w=Math.sqrt(M),I=Math.atan2(w,m*f);g=Math.sin(g*I)/w,n=Math.sin(n*I)/w}let x=n*f;if(o=o*g+c*x,l=l*g+d*x,h=h*g+p*x,u=u*g+v*x,g===1-n){let w=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=w,l*=w,h*=w,u*=w}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let n=i[r],o=i[r+1],l=i[r+2],h=i[r+3],u=a[s],c=a[s+1],d=a[s+2],p=a[s+3];return e[t]=n*p+h*u+o*d-l*c,e[t+1]=o*p+h*c+l*u-n*d,e[t+2]=l*p+h*d+n*c-o*u,e[t+3]=h*p-n*u-o*c-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(i/2),h=n(r/2),u=n(a/2),c=o(i/2),d=o(r/2),p=o(a/2);switch(s){case"XYZ":this._x=c*h*u+l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u-c*d*p;break;case"YXZ":this._x=c*h*u+l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u+c*d*p;break;case"ZXY":this._x=c*h*u-l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u-c*d*p;break;case"ZYX":this._x=c*h*u-l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u+c*d*p;break;case"YZX":this._x=c*h*u+l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u-c*d*p;break;case"XZY":this._x=c*h*u-l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u+c*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],u=t[10],c=i+n+u;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(s-r)*d}else if(i>n&&i>u){let d=2*Math.sqrt(1+i-n-u);this._w=(h-o)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+l)/d}else if(n>u){let d=2*Math.sqrt(1+n-i-u);this._w=(a-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-i-n);this._w=(s-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+s*n+r*l-a*o,this._y=r*h+s*o+a*n-i*l,this._z=a*h+s*l+i*o-r*n,this._w=s*h-i*n-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,n=s*e._w+i*e._x+r*e._y+a*e._z;if(n<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,n=-n):this.copy(e),n>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let o=1-n*n;if(o<=Number.EPSILON){let d=1-t;return this._w=d*s+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,n),u=Math.sin((1-t)*h)/l,c=Math.sin(t*h)/l;return this._w=s*u+this._w*c,this._x=i*u+this._x*c,this._y=r*u+this._y*c,this._z=a*u+this._z*c,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class df{constructor(t=0,i=0,r=0){df.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(ju.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[3]*r+s[6]*a,this.y=s[1]*i+s[4]*r+s[7]*a,this.z=s[2]*i+s[5]*r+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,s=t.elements,n=1/(s[3]*i+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*i+s[4]*r+s[8]*a+s[12])*n,this.y=(s[1]*i+s[5]*r+s[9]*a+s[13])*n,this.z=(s[2]*i+s[6]*r+s[10]*a+s[14])*n,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,s=t.x,n=t.y,o=t.z,l=t.w,h=2*(n*a-o*r),u=2*(o*i-s*a),c=2*(s*r-n*i);return this.x=i+l*h+n*c-o*u,this.y=r+l*u+o*h-s*c,this.z=a+l*c+s*u-n*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a,this.y=s[1]*i+s[5]*r+s[9]*a,this.z=s[2]*i+s[6]*r+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,s=t.z,n=i.x,o=i.y,l=i.z;return this.x=a*l-s*o,this.y=s*n-r*l,this.z=r*o-a*n,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Gt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new P,ju=new bi,Rr=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,n=a.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,Ni):Ni.fromBufferAttribute(a,s),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nn.copy(i.boundingBox)),nn.applyMatrix4(e.matrixWorld),this.union(nn)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),on.subVectors(this.max,us),xa.subVectors(e.a,us),ya.subVectors(e.b,us),Ma.subVectors(e.c,us),Cr.subVectors(ya,xa),Pr.subVectors(Ma,ya),Xr.subVectors(xa,Ma);let t=[0,-Cr.z,Cr.y,0,-Pr.z,Pr.y,0,-Xr.z,Xr.y,Cr.z,0,-Cr.x,Pr.z,0,-Pr.x,Xr.z,0,-Xr.x,-Cr.y,Cr.x,0,-Pr.y,Pr.x,0,-Xr.y,Xr.x,0];return!Zo(t,xa,ya,Ma,on)||(t=[1,0,0,0,1,0,0,0,1],!Zo(t,xa,ya,Ma,on))?!1:(ln.crossVectors(Cr,Pr),t=[ln.x,ln.y,ln.z],Zo(t,xa,ya,Ma,on))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},or=[new P,new P,new P,new P,new P,new P,new P,new P],Ni=new P,nn=new Rr,xa=new P,ya=new P,Ma=new P,Cr=new P,Pr=new P,Xr=new P,us=new P,on=new P,ln=new P,jr=new P;function Zo(e,t,i,r,a){for(let s=0,n=e.length-3;s<=n;s+=3){jr.fromArray(e,s);let o=a.x*Math.abs(jr.x)+a.y*Math.abs(jr.y)+a.z*Math.abs(jr.z),l=t.dot(jr),h=i.dot(jr),u=r.dot(jr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Cm=new Rr,cs=new P,Qo=new P,ba=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cm.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(cs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(Qo)),this.expandByPoint(cs.copy(e.center).sub(Qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},lr=new P,Ko=new P,hn=new P,Lr=new P,$o=new P,un=new P,el=new P,tl=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,t),lr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ko.copy(e).add(t).multiplyScalar(.5),hn.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(Ko);let a=e.distanceTo(t)*.5,s=-this.direction.dot(hn),n=Lr.dot(this.direction),o=-Lr.dot(hn),l=Lr.lengthSq(),h=Math.abs(1-s*s),u,c,d,p;if(h>0)if(u=s*o-n,c=s*n-o,p=a*h,u>=0)if(c>=-p)if(c<=p){let v=1/h;u*=v,c*=v,d=u*(u+s*c+2*n)+c*(s*u+c+2*o)+l}else c=a,u=Math.max(0,-(s*c+n)),d=-u*u+c*(c+2*o)+l;else c=-a,u=Math.max(0,-(s*c+n)),d=-u*u+c*(c+2*o)+l;else c<=-p?(u=Math.max(0,-(-s*a+n)),c=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+l):c<=p?(u=0,c=Math.min(Math.max(-a,-o),a),d=c*(c+2*o)+l):(u=Math.max(0,-(s*a+n)),c=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+l);else c=s>0?-a:a,u=Math.max(0,-(s*c+n)),d=-u*u+c*(c+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ko).addScaledVector(hn,c),d}intersectSphere(e,t){lr.subVectors(e.center,this.origin);let i=lr.dot(this.direction),r=lr.dot(lr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),n=i-s,o=i+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,n,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,c=this.origin;return l>=0?(i=(e.min.x-c.x)*l,r=(e.max.x-c.x)*l):(i=(e.max.x-c.x)*l,r=(e.min.x-c.x)*l),h>=0?(a=(e.min.y-c.y)*h,s=(e.max.y-c.y)*h):(a=(e.max.y-c.y)*h,s=(e.min.y-c.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(n=(e.min.z-c.z)*u,o=(e.max.z-c.z)*u):(n=(e.max.z-c.z)*u,o=(e.min.z-c.z)*u),i>o||n>r)||((n>i||i!==i)&&(i=n),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,t,i,r,a){$o.subVectors(t,e),un.subVectors(i,e),el.crossVectors($o,un);let s=this.direction.dot(el),n;if(s>0){if(r)return null;n=1}else if(s<0)n=-1,s=-s;else return null;Lr.subVectors(this.origin,e);let o=n*this.direction.dot(un.crossVectors(Lr,un));if(o<0)return null;let l=n*this.direction.dot($o.cross(Lr));if(l<0||o+l>s)return null;let h=-n*Lr.dot(el);return h<0?null:this.at(h/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class Ih{constructor(t,i,r,a,s,n,o,l,h,u,c,d,p,v,g,m){Ih.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h,u,c,d,p,v,g,m)}set(t,i,r,a,s,n,o,l,h,u,c,d,p,v,g,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=s,f[5]=n,f[9]=o,f[13]=l,f[2]=h,f[6]=u,f[10]=c,f[14]=d,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ih().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/Sa.setFromMatrixColumn(t,0).length(),s=1/Sa.setFromMatrixColumn(t,1).length(),n=1/Sa.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*n,i[9]=r[9]*n,i[10]=r[10]*n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,n=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),u=Math.cos(s),c=Math.sin(s);if(t.order==="XYZ"){let d=n*u,p=n*c,v=o*u,g=o*c;i[0]=l*u,i[4]=-l*c,i[8]=h,i[1]=p+v*h,i[5]=d-g*h,i[9]=-o*l,i[2]=g-d*h,i[6]=v+p*h,i[10]=n*l}else if(t.order==="YXZ"){let d=l*u,p=l*c,v=h*u,g=h*c;i[0]=d+g*o,i[4]=v*o-p,i[8]=n*h,i[1]=n*c,i[5]=n*u,i[9]=-o,i[2]=p*o-v,i[6]=g+d*o,i[10]=n*l}else if(t.order==="ZXY"){let d=l*u,p=l*c,v=h*u,g=h*c;i[0]=d-g*o,i[4]=-n*c,i[8]=v+p*o,i[1]=p+v*o,i[5]=n*u,i[9]=g-d*o,i[2]=-n*h,i[6]=o,i[10]=n*l}else if(t.order==="ZYX"){let d=n*u,p=n*c,v=o*u,g=o*c;i[0]=l*u,i[4]=v*h-p,i[8]=d*h+g,i[1]=l*c,i[5]=g*h+d,i[9]=p*h-v,i[2]=-h,i[6]=o*l,i[10]=n*l}else if(t.order==="YZX"){let d=n*l,p=n*h,v=o*l,g=o*h;i[0]=l*u,i[4]=g-d*c,i[8]=v*c+p,i[1]=c,i[5]=n*u,i[9]=-o*u,i[2]=-h*u,i[6]=p*c+v,i[10]=d-g*c}else if(t.order==="XZY"){let d=n*l,p=n*h,v=o*l,g=o*h;i[0]=l*u,i[4]=-c,i[8]=h*u,i[1]=d*c+g,i[5]=n*u,i[9]=p*c-v,i[2]=v*c-p,i[6]=o*u,i[10]=g*c+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pm,t,Lm)}lookAt(t,i,r){let a=this.elements;return gi.subVectors(t,i),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Dr.crossVectors(r,gi),Dr.lengthSq()===0&&(Math.abs(r.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Dr.crossVectors(r,gi)),Dr.normalize(),cn.crossVectors(gi,Dr),a[0]=Dr.x,a[4]=cn.x,a[8]=gi.x,a[1]=Dr.y,a[5]=cn.y,a[9]=gi.y,a[2]=Dr.z,a[6]=cn.z,a[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[4],l=r[8],h=r[12],u=r[1],c=r[5],d=r[9],p=r[13],v=r[2],g=r[6],m=r[10],f=r[14],M=r[3],x=r[7],w=r[11],I=r[15],A=a[0],D=a[4],z=a[8],j=a[12],_=a[1],S=a[5],N=a[9],J=a[13],L=a[2],Q=a[6],X=a[10],re=a[14],Y=a[3],U=a[7],V=a[11],te=a[15];return s[0]=n*A+o*_+l*L+h*Y,s[4]=n*D+o*S+l*Q+h*U,s[8]=n*z+o*N+l*X+h*V,s[12]=n*j+o*J+l*re+h*te,s[1]=u*A+c*_+d*L+p*Y,s[5]=u*D+c*S+d*Q+p*U,s[9]=u*z+c*N+d*X+p*V,s[13]=u*j+c*J+d*re+p*te,s[2]=v*A+g*_+m*L+f*Y,s[6]=v*D+g*S+m*Q+f*U,s[10]=v*z+g*N+m*X+f*V,s[14]=v*j+g*J+m*re+f*te,s[3]=M*A+x*_+w*L+I*Y,s[7]=M*D+x*S+w*Q+I*U,s[11]=M*z+x*N+w*X+I*V,s[15]=M*j+x*J+w*re+I*te,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],n=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],d=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+s*l*c-a*h*c-s*o*d+r*h*d+a*o*p-r*l*p)+g*(+i*l*p-i*h*d+s*n*d-a*n*p+a*h*u-s*l*u)+m*(+i*h*c-i*o*p-s*n*c+r*n*p+s*o*u-r*h*u)+f*(-a*o*u-i*l*c+i*o*d+a*n*c-r*n*d+r*l*u)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],d=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],M=c*m*h-g*d*h+g*l*p-o*m*p-c*l*f+o*d*f,x=v*d*h-u*m*h-v*l*p+n*m*p+u*l*f-n*d*f,w=u*g*h-v*c*h+v*o*p-n*g*p-u*o*f+n*c*f,I=v*c*l-u*g*l-v*o*d+n*g*d+u*o*m-n*c*m,A=i*M+r*x+a*w+s*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/A;return t[0]=M*D,t[1]=(g*d*s-c*m*s-g*a*p+r*m*p+c*a*f-r*d*f)*D,t[2]=(o*m*s-g*l*s+g*a*h-r*m*h-o*a*f+r*l*f)*D,t[3]=(c*l*s-o*d*s-c*a*h+r*d*h+o*a*p-r*l*p)*D,t[4]=x*D,t[5]=(u*m*s-v*d*s+v*a*p-i*m*p-u*a*f+i*d*f)*D,t[6]=(v*l*s-n*m*s-v*a*h+i*m*h+n*a*f-i*l*f)*D,t[7]=(n*d*s-u*l*s+u*a*h-i*d*h-n*a*p+i*l*p)*D,t[8]=w*D,t[9]=(v*c*s-u*g*s-v*r*p+i*g*p+u*r*f-i*c*f)*D,t[10]=(n*g*s-v*o*s+v*r*h-i*g*h-n*r*f+i*o*f)*D,t[11]=(u*o*s-n*c*s-u*r*h+i*c*h+n*r*p-i*o*p)*D,t[12]=I*D,t[13]=(u*g*a-v*c*a+v*r*d-i*g*d-u*r*m+i*c*m)*D,t[14]=(v*o*a-n*g*a-v*r*l+i*g*l+n*r*m-i*o*m)*D,t[15]=(n*c*a-u*o*a+u*r*l-i*c*l-n*r*d+i*o*d)*D,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,n=t.x,o=t.y,l=t.z,h=s*n,u=s*o;return this.set(h*n+r,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+r,u*l-a*n,0,h*l-a*o,u*l+a*n,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,n){return this.set(1,r,s,0,t,1,n,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,n=i._y,o=i._z,l=i._w,h=s+s,u=n+n,c=o+o,d=s*h,p=s*u,v=s*c,g=n*u,m=n*c,f=o*c,M=l*h,x=l*u,w=l*c,I=r.x,A=r.y,D=r.z;return a[0]=(1-(g+f))*I,a[1]=(p+w)*I,a[2]=(v-x)*I,a[3]=0,a[4]=(p-w)*A,a[5]=(1-(d+f))*A,a[6]=(m+M)*A,a[7]=0,a[8]=(v+x)*D,a[9]=(m-M)*D,a[10]=(1-(d+g))*D,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,s=Sa.set(a[0],a[1],a[2]).length(),n=Sa.set(a[4],a[5],a[6]).length(),o=Sa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],Ui.copy(this);let l=1/s,h=1/n,u=1/o;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,i.setFromRotationMatrix(Ui),r.x=s,r.y=n,r.z=o,this}makePerspective(t,i,r,a,s,n,o=sr){let l=this.elements,h=2*s/(i-t),u=2*s/(r-a),c=(i+t)/(i-t),d=(r+a)/(r-a),p,v;if(o===sr)p=-(n+s)/(n-s),v=-2*n*s/(n-s);else if(o===rn)p=-n/(n-s),v=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,s,n,o=sr){let l=this.elements,h=1/(i-t),u=1/(r-a),c=1/(n-s),d=(i+t)*h,p=(r+a)*u,v,g;if(o===sr)v=(n+s)*c,g=-2*c;else if(o===rn)v=s*c,g=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Sa=new P,Ui=new mt,Pm=new P(0,0,0),Lm=new P(1,1,1),Dr=new P,cn=new P,gi=new P,qu=new mt,Yu=new bi,Oi=class pf{constructor(t=0,i=0,r=0,a=pf.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],n=a[4],o=a[8],l=a[1],h=a[5],u=a[9],c=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-n,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,h));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var il=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dm=0,Ju=new P,Ea=new bi,hr=new mt,dn=new P,ds=new P,Im=new P,Nm=new bi,Zu=new P(1,0,0),Qu=new P(0,1,0),Ku=new P(0,0,1),Um={type:"added"},Om={type:"removed"},rl={type:"childadded",child:null},al={type:"childremoved",child:null},ri=class So extends ga{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=So.DEFAULT_UP.clone();let t=new P,i=new Oi,r=new bi,a=new P(1,1,1);function s(){r.setFromEuler(i,!1)}function n(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new mt},normalMatrix:{value:new nt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=So.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=So.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ea.setFromAxisAngle(t,i),this.quaternion.multiply(Ea),this}rotateOnWorldAxis(t,i){return Ea.setFromAxisAngle(t,i),this.quaternion.premultiply(Ea),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,i){return Ju.copy(t).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?dn.copy(t):dn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(ds,dn,this.up):hr.lookAt(dn,ds,this.up),this.quaternion.setFromRotationMatrix(hr),a&&(hr.extractRotation(a.matrixWorld),Ea.setFromRotationMatrix(hr),this.quaternion.premultiply(Ea.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Um),rl.child=t,this.dispatchEvent(rl),rl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Om),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hr.multiply(t.parent.matrixWorld)),t.applyMatrix4(hr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++){let s=i[r];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){let a=this.children;for(let s=0,n=a.length;s<n;s++){let o=a[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxGeometryCount=this._maxGeometryCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];s(t.shapes,c)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(t.animations,l))}}if(i){let o=n(t.geometries),l=n(t.materials),h=n(t.textures),u=n(t.images),c=n(t.shapes),d=n(t.skeletons),p=n(t.animations),v=n(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),u.length>0&&(r.images=u),c.length>0&&(r.shapes=c),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=a,r;function n(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};ri.DEFAULT_UP=new P(0,1,0),ri.DEFAULT_MATRIX_AUTO_UPDATE=!0,ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new P,ur=new P,sl=new P,cr=new P,wa=new P,Ta=new P,$u=new P,nl=new P,ol=new P,ll=new P,ps=class os{constructor(t=new P,i=new P,r=new P){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),ki.subVectors(t,i),a.cross(ki);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){ki.subVectors(a,i),ur.subVectors(r,i),sl.subVectors(t,i);let n=ki.dot(ki),o=ki.dot(ur),l=ki.dot(sl),h=ur.dot(ur),u=ur.dot(sl),c=n*h-o*o;if(c===0)return s.set(0,0,0),null;let d=1/c,p=(h*l-o*u)*d,v=(n*u-o*l)*d;return s.set(1-p-v,v,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(t,i,r,a,s,n,o,l){return this.getBarycoord(t,i,r,a,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(n,cr.y),l.addScaledVector(o,cr.z),l)}static isFrontFacing(t,i,r,a){return ki.subVectors(r,i),ur.subVectors(t,i),ki.cross(ur).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),ki.cross(ur).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return os.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return os.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return os.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return os.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return os.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,n,o;wa.subVectors(a,r),Ta.subVectors(s,r),nl.subVectors(t,r);let l=wa.dot(nl),h=Ta.dot(nl);if(l<=0&&h<=0)return i.copy(r);ol.subVectors(t,a);let u=wa.dot(ol),c=Ta.dot(ol);if(u>=0&&c<=u)return i.copy(a);let d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return n=l/(l-u),i.copy(r).addScaledVector(wa,n);ll.subVectors(t,s);let p=wa.dot(ll),v=Ta.dot(ll);if(v>=0&&p<=v)return i.copy(s);let g=p*h-l*v;if(g<=0&&h>=0&&v<=0)return o=h/(h-v),i.copy(r).addScaledVector(Ta,o);let m=u*v-p*c;if(m<=0&&c-u>=0&&p-v>=0)return $u.subVectors(s,a),o=(c-u)/(c-u+(p-v)),i.copy(a).addScaledVector($u,o);let f=1/(m+g+d);return n=g*f,o=d*f,i.copy(r).addScaledVector(wa,n).addScaledVector(Ta,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},pn={h:0,s:0,l:0};function hl(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=pt.workingColorSpace){if(e=bm(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=hl(s,a,e+1/3),this.g=hl(s,a,e),this.b=hl(s,a,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,t=mi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],n=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mi){let i=ec[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return pt.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Gt(Qt.r*255,0,255))*65536+Math.round(Gt(Qt.g*255,0,255))*256+Math.round(Gt(Qt.b*255,0,255))}getHexString(e=mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(Qt.copy(this),t);let i=Qt.r,r=Qt.g,a=Qt.b,s=Math.max(i,r,a),n=Math.min(i,r,a),o,l,h=(n+s)/2;if(n===s)o=0,l=0;else{let u=s-n;switch(l=h<=.5?u/(s+n):u/(2-s-n),s){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=mi){pt.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,r=Qt.b;return e!==mi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL(pn);let i=Wo(Ir.h,pn.h,t),r=Wo(Ir.s,pn.s,t),a=Wo(Ir.l,pn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ye;Ye.NAMES=ec;var km=0,qr=class extends ga{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=ca,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=To,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ca&&(i.blending=this.blending),this.side!==ir&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wo&&(i.blendSrc=this.blendSrc),this.blendDst!==To&&(i.blendDst=this.blendDst),this.blendEquation!==Hr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ma&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ma&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ma&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let n in a){let o=a[n];delete o.metadata,s.push(o)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},It=new P,fn=new se,ui=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Bu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXY(t,fn.x,fn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),r=ft(r,this.array),a=ft(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bo&&(e.usage=this.usage),e}},tc=class extends ui{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ic=class extends ui{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ot=class extends ui{constructor(e,t,i){super(new Float32Array(e),t,i)}},zm=0,Si=new mt,ul=new ri,Aa=new P,vi=new Rr,fs=new Rr,Vt=new P,Ut=class ff extends ga{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?ic:tc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new nt().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,i,r){return Si.makeTranslation(t,i,r),this.applyMatrix4(Si),this}scale(t,i,r){return Si.makeScale(t,i,r),this.applyMatrix4(Si),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(t){let i=[];for(let r=0,a=t.length;r<a;r++){let s=t[r];i.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ot(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ba);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let r=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let s=0,n=i.length;s<n;s++){let o=i[s];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(vi.min,fs.min),vi.expandByPoint(Vt),Vt.addVectors(vi.max,fs.max),vi.expandByPoint(Vt)):(vi.expandByPoint(fs.min),vi.expandByPoint(fs.max))}vi.getCenter(r);let a=0;for(let s=0,n=t.count;s<n;s++)Vt.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(Vt));if(i)for(let s=0,n=i.length;s<n;s++){let o=i[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Vt.fromBufferAttribute(o,h),l&&(Aa.fromBufferAttribute(t,h),Vt.add(Aa)),a=Math.max(a,r.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*r.count),4));let n=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<r.count;z++)o[z]=new P,l[z]=new P;let h=new P,u=new P,c=new P,d=new se,p=new se,v=new se,g=new P,m=new P;function f(z,j,_){h.fromBufferAttribute(r,z),u.fromBufferAttribute(r,j),c.fromBufferAttribute(r,_),d.fromBufferAttribute(s,z),p.fromBufferAttribute(s,j),v.fromBufferAttribute(s,_),u.sub(h),c.sub(h),p.sub(d),v.sub(d);let S=1/(p.x*v.y-v.x*p.y);isFinite(S)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(c,-p.y).multiplyScalar(S),m.copy(c).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(S),o[z].add(g),o[j].add(g),o[_].add(g),l[z].add(m),l[j].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,j=M.length;z<j;++z){let _=M[z],S=_.start,N=_.count;for(let J=S,L=S+N;J<L;J+=3)f(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let x=new P,w=new P,I=new P,A=new P;function D(z){I.fromBufferAttribute(a,z),A.copy(I);let j=o[z];x.copy(j),x.sub(I.multiplyScalar(I.dot(j))).normalize(),w.crossVectors(A,j);let _=w.dot(l[z])<0?-1:1;n.setXYZW(z,x.x,x.y,x.z,_)}for(let z=0,j=M.length;z<j;++z){let _=M[z],S=_.start,N=_.count;for(let J=S,L=S+N;J<L;J+=3)D(t.getX(J+0)),D(t.getX(J+1)),D(t.getX(J+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ui(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new P,s=new P,n=new P,o=new P,l=new P,h=new P,u=new P,c=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,v),s.fromBufferAttribute(i,g),n.fromBufferAttribute(i,m),u.subVectors(n,s),c.subVectors(a,s),u.cross(c),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,g),h.fromBufferAttribute(r,m),o.add(u),l.add(u),h.add(u),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(g,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),s.fromBufferAttribute(i,d+1),n.fromBufferAttribute(i,d+2),u.subVectors(n,s),c.subVectors(a,s),u.cross(c),r.setXYZ(d+0,u.x,u.y,u.z),r.setXYZ(d+1,u.x,u.y,u.z),r.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Vt.fromBufferAttribute(t,i),Vt.normalize(),t.setXYZ(i,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u),p=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*u;for(let f=0;f<u;f++)d[v++]=h[p++]}return new ui(d,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new ff,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let u=0,c=h.length;u<c;u++){let d=h[u],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let h=n[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){let p=h[c];u.push(p.toJSON(t.data))}u.length>0&&(a[l]=u,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(i))}let s=t.morphAttributes;for(let h in s){let u=[],c=s[h];for(let d=0,p=c.length;d<p;d++)u.push(c[d].clone(i));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let h=0,u=n.length;h<u;h++){let c=n[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=new mt,Yr=new tl,mn=new ba,ac=new P,Ra=new P,Ca=new P,Pa=new P,cl=new P,gn=new P,vn=new se,_n=new se,xn=new se,sc=new P,nc=new P,oc=new P,yn=new P,Mn=new P,ke=class extends ri{constructor(e=new Ut,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let n=this.morphTargetInfluences;if(a&&n){gn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=n[o],u=a[o];h!==0&&(cl.fromBufferAttribute(u,e),s?gn.addScaledVector(cl,h):gn.addScaledVector(cl.sub(t),h))}t.add(gn)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mn.copy(i.boundingSphere),mn.applyMatrix4(a),Yr.copy(e.ray).recast(e.near),!(mn.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(mn,ac)===null||Yr.origin.distanceToSquared(ac)>(e.far-e.near)**2))&&(rc.copy(a).invert(),Yr.copy(e.ray).applyMatrix4(rc),!(i.boundingBox!==null&&Yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,n=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,c=a.groups,d=a.drawRange;if(n!==null)if(Array.isArray(s))for(let p=0,v=c.length;p<v;p++){let g=c[p],m=s[g.materialIndex],f=Math.max(g.start,d.start),M=Math.min(n.count,Math.min(g.start+g.count,d.start+d.count));for(let x=f,w=M;x<w;x+=3){let I=n.getX(x),A=n.getX(x+1),D=n.getX(x+2);r=bn(this,m,e,i,l,h,u,I,A,D),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(n.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=n.getX(g),M=n.getX(g+1),x=n.getX(g+2);r=bn(this,s,e,i,l,h,u,f,M,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(s))for(let p=0,v=c.length;p<v;p++){let g=c[p],m=s[g.materialIndex],f=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=f,w=M;x<w;x+=3){let I=x,A=x+1,D=x+2;r=bn(this,m,e,i,l,h,u,I,A,D),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=g,M=g+1,x=g+2;r=bn(this,s,e,i,l,h,u,f,M,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Fm(e,t,i,r,a,s,n,o){let l;if(t.side===Jt?l=r.intersectTriangle(n,s,a,!0,o):l=r.intersectTriangle(a,s,n,t.side===ir,o),l===null)return null;Mn.copy(o),Mn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Mn);return h<i.near||h>i.far?null:{distance:h,point:Mn.clone(),object:e}}function bn(e,t,i,r,a,s,n,o,l,h){e.getVertexPosition(o,Ra),e.getVertexPosition(l,Ca),e.getVertexPosition(h,Pa);let u=Fm(e,t,i,r,Ra,Ca,Pa,yn);if(u){a&&(vn.fromBufferAttribute(a,o),_n.fromBufferAttribute(a,l),xn.fromBufferAttribute(a,h),u.uv=ps.getInterpolation(yn,Ra,Ca,Pa,vn,_n,xn,new se)),s&&(vn.fromBufferAttribute(s,o),_n.fromBufferAttribute(s,l),xn.fromBufferAttribute(s,h),u.uv1=ps.getInterpolation(yn,Ra,Ca,Pa,vn,_n,xn,new se)),n&&(sc.fromBufferAttribute(n,o),nc.fromBufferAttribute(n,l),oc.fromBufferAttribute(n,h),u.normal=ps.getInterpolation(yn,Ra,Ca,Pa,sc,nc,oc,new P),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new P,materialIndex:0};ps.getNormal(Ra,Ca,Pa,c.normal),u.face=c}return u}var Ct=class mf extends Ut{constructor(t=1,i=1,r=1,a=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:n};let o=this;a=Math.floor(a),s=Math.floor(s),n=Math.floor(n);let l=[],h=[],u=[],c=[],d=0,p=0;v("z","y","x",-1,-1,r,i,t,n,s,0),v("z","y","x",1,-1,r,i,-t,n,s,1),v("x","z","y",1,1,t,r,i,a,n,2),v("x","z","y",1,-1,t,r,-i,a,n,3),v("x","y","z",1,-1,t,i,r,a,s,4),v("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(c,2));function v(g,m,f,M,x,w,I,A,D,z,j){let _=w/D,S=I/z,N=w/2,J=I/2,L=A/2,Q=D+1,X=z+1,re=0,Y=0,U=new P;for(let V=0;V<X;V++){let te=V*S-J;for(let me=0;me<Q;me++){let H=me*_-N;U[g]=H*M,U[m]=te*x,U[f]=L,h.push(U.x,U.y,U.z),U[g]=0,U[m]=0,U[f]=A>0?1:-1,u.push(U.x,U.y,U.z),c.push(me/D),c.push(1-V/z),re+=1}}for(let V=0;V<z;V++)for(let te=0;te<D;te++){let me=d+te+Q*V,H=d+te+Q*(V+1),ae=d+(te+1)+Q*(V+1),de=d+(te+1)+Q*V;l.push(me,H,de),l.push(H,ae,de),Y+=6}o.addGroup(p,Y,j),p+=Y,d+=re}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mf(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function La(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function ai(e){let t={};for(let i=0;i<e.length;i++){let r=La(e[i]);for(let a in r)t[a]=r[a]}return t}function Bm(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function lc(e){return e.getRenderTarget()===null?e.outputColorSpace:pt.workingColorSpace}var ms={clone:La,merge:ai},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=La(e.uniforms),this.uniformsGroups=Bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hc=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nr=new P,uc=new se,cc=new se,ci=class extends hc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,uc,cc),t.subVectors(cc,uc)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Go*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*i/l,r*=s.width/o,i*=s.height/l}let n=this.filmOffset;n!==0&&(a+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Da=-90,Ia=1,Vm=class extends ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ci(Da,Ia,e,t);r.layers=this.layers,this.add(r);let a=new ci(Da,Ia,e,t);a.layers=this.layers,this.add(a);let s=new ci(Da,Ia,e,t);s.layers=this.layers,this.add(s);let n=new ci(Da,Ia,e,t);n.layers=this.layers,this.add(n);let o=new ci(Da,Ia,e,t);o.layers=this.layers,this.add(o);let l=new ci(Da,Ia,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,n,o]=t;for(let l of t)this.remove(l);if(e===sr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===rn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,n,o,l,h]=this.children,u=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,n),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,c,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dc=class extends yi{constructor(e,t,i,r,a,s,n,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:da,super(e,t,i,r,a,s,n,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wm=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ct(5,5,5),a=new si({name:"CubemapFromEquirect",uniforms:La(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:rr});a.uniforms.tEquirect.value=t;let s=new ke(r,a),n=t.minFilter;return t.minFilter===Gr&&(t.minFilter=li),new Vm(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},dl=new P,Xm=new P,jm=new nt,Jr=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=dl.subVectors(i,t).cross(Xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(dl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jm.getNormalMatrix(e),r=this.coplanarPoint(dl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new ba,Sn=new P,pl=class{constructor(e=new Jr,t=new Jr,i=new Jr,r=new Jr,a=new Jr,s=new Jr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(i),n[3].copy(r),n[4].copy(a),n[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=sr){let i=this.planes,r=e.elements,a=r[0],s=r[1],n=r[2],o=r[3],l=r[4],h=r[5],u=r[6],c=r[7],d=r[8],p=r[9],v=r[10],g=r[11],m=r[12],f=r[13],M=r[14],x=r[15];if(i[0].setComponents(o-a,c-l,g-d,x-m).normalize(),i[1].setComponents(o+a,c+l,g+d,x+m).normalize(),i[2].setComponents(o+s,c+h,g+p,x+f).normalize(),i[3].setComponents(o-s,c-h,g-p,x-f).normalize(),i[4].setComponents(o-n,c-u,g-v,x-M).normalize(),t===sr)i[5].setComponents(o+n,c+u,g+v,x+M).normalize();else if(t===rn)i[5].setComponents(n,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Sn.x=r.normal.x>0?e.max.x:e.min.x,Sn.y=r.normal.y>0?e.max.y:e.min.y,Sn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pc(){let e=null,t=!1,i=null,r=null;function a(s,n){i(s,n),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function qm(e,t){let i=t.isWebGL2,r=new WeakMap;function a(h,u){let c=h.array,d=h.usage,p=c.byteLength,v=e.createBuffer();e.bindBuffer(u,v),e.bufferData(u,c,d),h.onUploadCallback();let g;if(c instanceof Float32Array)g=e.FLOAT;else if(c instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(i)g=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=e.SHORT;else if(c instanceof Uint32Array)g=e.UNSIGNED_INT;else if(c instanceof Int32Array)g=e.INT;else if(c instanceof Int8Array)g=e.BYTE;else if(c instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:v,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,u,c){let d=u.array,p=u._updateRange,v=u.updateRanges;if(e.bindBuffer(c,h),p.count===-1&&v.length===0&&e.bufferSubData(c,0,d),v.length!==0){for(let g=0,m=v.length;g<m;g++){let f=v[g];i?e.bufferSubData(c,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):e.bufferSubData(c,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}u.clearUpdateRanges()}p.count!==-1&&(i?e.bufferSubData(c,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):e.bufferSubData(c,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function n(h){return h.isInterleavedBufferAttribute&&(h=h.data),r.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=r.get(h);u&&(e.deleteBuffer(u.buffer),r.delete(h))}function l(h,u){if(h.isGLBufferAttribute){let d=r.get(h);(!d||d.version<h.version)&&r.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let c=r.get(h);if(c===void 0)r.set(h,a(h,u));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,h,u),c.version=h.version}}return{get:n,remove:o,update:l}}var xt=class gf extends Ut{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,n=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,u=l+1,c=t/o,d=i/l,p=[],v=[],g=[],m=[];for(let f=0;f<u;f++){let M=f*d-n;for(let x=0;x<h;x++){let w=x*c-s;v.push(w,-M,0),g.push(0,0,1),m.push(x/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let x=M+h*f,w=M+h*(f+1),I=M+1+h*(f+1),A=M+1+h*f;p.push(x,w,A),p.push(w,I,A)}this.setIndex(p),this.setAttribute("position",new ot(v,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gf(t.width,t.height,t.widthSegments,t.heightSegments)}},Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`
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
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,q0=`struct PhysicalMaterial {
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
}`,Y0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,eg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,rv=`#define DISTANCE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,mv=`#define NORMAL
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
}`,gv=`#define PHONG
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
}`,vv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,Mv=`#define TOON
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
}`,bv=`uniform float size;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Ym,alphahash_pars_fragment:Jm,alphamap_fragment:Zm,alphamap_pars_fragment:Qm,alphatest_fragment:Km,alphatest_pars_fragment:$m,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:i0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:s0,bsdfs:n0,iridescence_fragment:o0,bumpmap_pars_fragment:l0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:d0,color_fragment:p0,color_pars_fragment:f0,color_pars_vertex:m0,color_vertex:g0,common:v0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:x0,displacementmap_pars_vertex:y0,displacementmap_vertex:M0,emissivemap_fragment:b0,emissivemap_pars_fragment:S0,colorspace_fragment:E0,colorspace_pars_fragment:w0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:H0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:I0,fog_pars_fragment:N0,gradientmap_pars_fragment:U0,lightmap_fragment:O0,lightmap_pars_fragment:k0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:F0,lights_pars_begin:B0,lights_toon_fragment:G0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:j0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:J0,lights_fragment_end:Z0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:eg,map_fragment:tg,map_pars_fragment:ig,map_particle_fragment:rg,map_particle_pars_fragment:ag,metalnessmap_fragment:sg,metalnessmap_pars_fragment:ng,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:cg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:fg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:Mg,opaque_fragment:bg,packing:Sg,premultiplied_alpha_fragment:Eg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ig,skinbase_vertex:Ng,skinning_pars_vertex:Ug,skinning_vertex:Og,skinnormal_vertex:kg,specularmap_fragment:zg,specularmap_pars_fragment:Fg,tonemapping_fragment:Bg,tonemapping_pars_fragment:Hg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:jg,worldpos_vertex:qg,background_vert:Yg,background_frag:Jg,backgroundCube_vert:Zg,backgroundCube_frag:Qg,cube_vert:Kg,cube_frag:$g,depth_vert:ev,depth_frag:tv,distanceRGBA_vert:iv,distanceRGBA_frag:rv,equirect_vert:av,equirect_frag:sv,linedashed_vert:nv,linedashed_frag:ov,meshbasic_vert:lv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:cv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:fv,meshnormal_frag:mv,meshphong_vert:gv,meshphong_frag:vv,meshphysical_vert:_v,meshphysical_frag:xv,meshtoon_vert:yv,meshtoon_frag:Mv,points_vert:bv,points_frag:Sv,shadow_vert:Ev,shadow_frag:wv,sprite_vert:Tv,sprite_frag:Av},be={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Xi={basic:{uniforms:ai([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:ai([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:ai([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:ai([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:ai([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:ai([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:ai([be.points,be.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:ai([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:ai([be.common,be.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:ai([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:ai([be.sprite,be.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:ai([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:ai([be.lights,be.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Xi.physical={uniforms:ai([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var En={r:0,b:0,g:0},Qr=new Oi,Rv=new mt;function Cv(e,t,i,r,a,s,n){let o=new Ye(0),l=s===!0?0:1,h,u,c=null,d=0,p=null;function v(m,f){let M=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?i:t).get(x)),x===null?g(o,l):x&&x.isColor&&(g(x,1),M=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?r.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||M)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ys)?(u===void 0&&(u=new ke(new Ct(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:La(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),Qr.copy(f.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(Qr)),u.material.toneMapped=pt.getTransfer(x.colorSpace)!==_t,(c!==x||d!==x.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,c=x,d=x.version,p=e.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new ke(new xt(2,2),new si({name:"BackgroundMaterial",uniforms:La(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=pt.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||d!==x.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,c=x,d=x.version,p=e.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function g(m,f){m.getRGB(En,lc(e)),r.buffers.color.setClear(En.r,En.g,En.b,f,n)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),l=f,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(o,l)},render:v}}function Pv(e,t,i,r){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),s=r.isWebGL2?null:t.get("OES_vertex_array_object"),n=r.isWebGL2||s!==null,o={},l=m(null),h=l,u=!1;function c(L,Q,X,re,Y){let U=!1;if(n){let V=g(re,X,Q);h!==V&&(h=V,p(h.object)),U=f(L,re,X,Y),U&&M(L,re,X,Y)}else{let V=Q.wireframe===!0;(h.geometry!==re.id||h.program!==X.id||h.wireframe!==V)&&(h.geometry=re.id,h.program=X.id,h.wireframe=V,U=!0)}Y!==null&&i.update(Y,e.ELEMENT_ARRAY_BUFFER),(U||u)&&(u=!1,z(L,Q,X,re),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i.get(Y).buffer))}function d(){return r.isWebGL2?e.createVertexArray():s.createVertexArrayOES()}function p(L){return r.isWebGL2?e.bindVertexArray(L):s.bindVertexArrayOES(L)}function v(L){return r.isWebGL2?e.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function g(L,Q,X){let re=X.wireframe===!0,Y=o[L.id];Y===void 0&&(Y={},o[L.id]=Y);let U=Y[Q.id];U===void 0&&(U={},Y[Q.id]=U);let V=U[re];return V===void 0&&(V=m(d()),U[re]=V),V}function m(L){let Q=[],X=[],re=[];for(let Y=0;Y<a;Y++)Q[Y]=0,X[Y]=0,re[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:X,attributeDivisors:re,object:L,attributes:{},index:null}}function f(L,Q,X,re){let Y=h.attributes,U=Q.attributes,V=0,te=X.getAttributes();for(let me in te)if(te[me].location>=0){let H=Y[me],ae=U[me];if(ae===void 0&&(me==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),me==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),H===void 0||H.attribute!==ae||ae&&H.data!==ae.data)return!0;V++}return h.attributesNum!==V||h.index!==re}function M(L,Q,X,re){let Y={},U=Q.attributes,V=0,te=X.getAttributes();for(let me in te)if(te[me].location>=0){let H=U[me];H===void 0&&(me==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),me==="instanceColor"&&L.instanceColor&&(H=L.instanceColor));let ae={};ae.attribute=H,H&&H.data&&(ae.data=H.data),Y[me]=ae,V++}h.attributes=Y,h.attributesNum=V,h.index=re}function x(){let L=h.newAttributes;for(let Q=0,X=L.length;Q<X;Q++)L[Q]=0}function w(L){I(L,0)}function I(L,Q){let X=h.newAttributes,re=h.enabledAttributes,Y=h.attributeDivisors;X[L]=1,re[L]===0&&(e.enableVertexAttribArray(L),re[L]=1),Y[L]!==Q&&((r.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,Q),Y[L]=Q)}function A(){let L=h.newAttributes,Q=h.enabledAttributes;for(let X=0,re=Q.length;X<re;X++)Q[X]!==L[X]&&(e.disableVertexAttribArray(X),Q[X]=0)}function D(L,Q,X,re,Y,U,V){V===!0?e.vertexAttribIPointer(L,Q,X,Y,U):e.vertexAttribPointer(L,Q,X,re,Y,U)}function z(L,Q,X,re){if(r.isWebGL2===!1&&(L.isInstancedMesh||re.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let Y=re.attributes,U=X.getAttributes(),V=Q.defaultAttributeValues;for(let te in U){let me=U[te];if(me.location>=0){let H=Y[te];if(H===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let ae=H.normalized,de=H.itemSize,xe=i.get(H);if(xe===void 0)continue;let Ce=xe.buffer,ye=xe.type,Pe=xe.bytesPerElement,Ve=r.isWebGL2===!0&&(ye===e.INT||ye===e.UNSIGNED_INT||H.gpuType===Qh);if(H.isInterleavedBufferAttribute){let T=H.data,ge=T.stride,le=H.offset;if(T.isInstancedInterleavedBuffer){for(let he=0;he<me.locationSize;he++)I(me.location+he,T.meshPerAttribute);L.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let he=0;he<me.locationSize;he++)w(me.location+he);e.bindBuffer(e.ARRAY_BUFFER,Ce);for(let he=0;he<me.locationSize;he++)D(me.location+he,de/me.locationSize,ye,ae,ge*Pe,(le+de/me.locationSize*he)*Pe,Ve)}else{if(H.isInstancedBufferAttribute){for(let T=0;T<me.locationSize;T++)I(me.location+T,H.meshPerAttribute);L.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let T=0;T<me.locationSize;T++)w(me.location+T);e.bindBuffer(e.ARRAY_BUFFER,Ce);for(let T=0;T<me.locationSize;T++)D(me.location+T,de/me.locationSize,ye,ae,de*Pe,de/me.locationSize*T*Pe,Ve)}}else if(V!==void 0){let ae=V[te];if(ae!==void 0)switch(ae.length){case 2:e.vertexAttrib2fv(me.location,ae);break;case 3:e.vertexAttrib3fv(me.location,ae);break;case 4:e.vertexAttrib4fv(me.location,ae);break;default:e.vertexAttrib1fv(me.location,ae)}}}}A()}function j(){N();for(let L in o){let Q=o[L];for(let X in Q){let re=Q[X];for(let Y in re)v(re[Y].object),delete re[Y];delete Q[X]}delete o[L]}}function _(L){if(o[L.id]===void 0)return;let Q=o[L.id];for(let X in Q){let re=Q[X];for(let Y in re)v(re[Y].object),delete re[Y];delete Q[X]}delete o[L.id]}function S(L){for(let Q in o){let X=o[Q];if(X[L.id]===void 0)continue;let re=X[L.id];for(let Y in re)v(re[Y].object),delete re[Y];delete X[L.id]}}function N(){J(),u=!0,h!==l&&(h=l,p(h.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:c,reset:N,resetDefaultState:J,dispose:j,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:w,disableUnusedAttributes:A}}function Lv(e,t,i,r){let a=r.isWebGL2,s;function n(u){s=u}function o(u,c){e.drawArrays(s,u,c),i.update(c,s,1)}function l(u,c,d){if(d===0)return;let p,v;if(a)p=e,v="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[v](s,u,c,d),i.update(c,s,d)}function h(u,c,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<d;v++)this.render(u[v],c[v]);else{p.multiDrawArraysWEBGL(s,u,0,c,0,d);let v=0;for(let g=0;g<d;g++)v+=c[g];i.update(v,s,1)}}this.setMode=n,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Dv(e,t,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(D){if(D==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let n=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",o=i.precision!==void 0?i.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=n||t.has("WEBGL_draw_buffers"),u=i.logarithmicDepthBuffer===!0,c=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),f=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,w=n||t.has("OES_texture_float"),I=x&&w,A=n?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:n,drawBuffers:h,getMaxAnisotropy:a,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:u,maxTextures:c,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:M,vertexTextures:x,floatFragmentTextures:w,floatVertexTextures:I,maxSamples:A}}function Iv(e){let t=this,i=null,r=0,a=!1,s=!1,n=new Jr,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let p=c.length!==0||d||r!==0||a;return a=d,r=c.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,d){i=u(c,d,0)},this.setState=function(c,d,p){let v=c.clippingPlanes,g=c.clipIntersection,m=c.clipShadows,f=e.get(c);if(!a||v===null||v.length===0||s&&!m)s?u(null):h();else{let M=s?0:r,x=M*4,w=f.clippingState||null;l.value=w,w=u(v,d,x,p);for(let I=0;I!==x;++I)w[I]=i[I];f.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(c,d,p,v){let g=c!==null?c.length:0,m=null;if(g!==0){if(m=l.value,v!==!0||m===null){let f=p+g*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,w=p;x!==g;++x,w+=4)n.copy(c[x]).applyMatrix4(M,o),n.normal.toArray(m,w),m[w+3]=n.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Nv(e){let t=new WeakMap;function i(n,o){return o===Ro?n.mapping=da:o===Co&&(n.mapping=pa),n}function r(n){if(n&&n.isTexture){let o=n.mapping;if(o===Ro||o===Co)if(t.has(n)){let l=t.get(n).texture;return i(l,n.mapping)}else{let l=n.image;if(l&&l.height>0){let h=new Wm(l.height);return h.fromEquirectangularTexture(e,n),t.set(n,h),n.addEventListener("dispose",a),i(h.texture,n.mapping)}else return null}}return n}function a(n){let o=n.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:r,dispose:s}}var fl=class extends hc{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,n=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,n-=h*this.view.offsetY,o=n-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,n,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Na=4,fc=[.125,.215,.35,.446,.526,.582],Kr=20,ml=new fl,mc=new Ye,gl=null,vl=0,_l=0,$r=(1+Math.sqrt(5))/2,Ua=1/$r,gc=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,$r,Ua),new P(0,$r,-Ua),new P(Ua,0,$r),new P(-Ua,0,$r),new P($r,Ua,0),new P(-$r,Ua,0)],vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,vl,_l),e.scissorTest=!1,wn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===da||e.mapping===pa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:ar,format:Ii,colorSpace:Ar,depthBuffer:!1},r=_c(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_c(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uv(a)),this._blurMaterial=Ov(a,e,t)}return r}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,i,r){let a=new ci(90,1,t,i),s=[1,-1,1,1,1,1],n=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(mc),o.toneMapping=Sr,o.autoClear=!1;let u=new hi({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),c=new ke(new Ct,u),d=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,d=!0):(u.color.copy(mc),d=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(a.up.set(0,s[v],0),a.lookAt(n[v],0,0)):g===1?(a.up.set(0,0,s[v]),a.lookAt(0,n[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,n[v]));let m=this._cubeSize;wn(r,g*m,v>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(c,a),o.render(e,a)}c.geometry.dispose(),c.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===da||e.mapping===pa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xc());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new ke(this._lodPlanes[0],a),n=a.uniforms;n.envMap.value=e;let o=this._cubeSize;wn(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,ml)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=gc[(r-1)%gc.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,n){let o=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[r],l),c=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Kr-1),v=a/p,g=isFinite(a)?1+Math.floor(h*v):Kr;g>Kr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Kr}`);let m=[],f=0;for(let A=0;A<Kr;++A){let D=A/v,z=Math.exp(-D*D/2);m.push(z),A===0?f+=z:A<g&&(f+=2*z)}for(let A=0;A<m.length;A++)m[A]=m[A]/f;c.envMap.value=e.texture,c.samples.value=g,c.weights.value=m,c.latitudinal.value=s==="latitudinal",n&&(c.poleAxis.value=n);let{_lodMax:M}=this;c.dTheta.value=p,c.mipInt.value=M-i;let x=this._sizeLods[r],w=3*x*(r>M-Na?r-M+Na:0),I=4*(this._cubeSize-x);wn(t,w,I,3*x,2*x),o.setRenderTarget(t),o.render(u,ml)}};function Uv(e){let t=[],i=[],r=[],a=e,s=e-Na+1+fc.length;for(let n=0;n<s;n++){let o=Math.pow(2,a);i.push(o);let l=1/o;n>e-Na?l=fc[n-e+Na-1]:n===0&&(l=0),r.push(l);let h=1/(o-2),u=-h,c=1+h,d=[u,u,c,u,c,c,u,u,c,c,u,c],p=6,v=6,g=3,m=2,f=1,M=new Float32Array(g*v*p),x=new Float32Array(m*v*p),w=new Float32Array(f*v*p);for(let A=0;A<p;A++){let D=A%3*2/3-1,z=A>2?0:-1,j=[D,z,0,D+2/3,z,0,D+2/3,z+1,0,D,z,0,D+2/3,z+1,0,D,z+1,0];M.set(j,g*v*A),x.set(d,m*v*A);let _=[A,A,A,A,A,A];w.set(_,f*v*A)}let I=new Ut;I.setAttribute("position",new ui(M,g)),I.setAttribute("uv",new ui(x,m)),I.setAttribute("faceIndex",new ui(w,f)),t.push(I),a>Na&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function _c(e,t,i){let r=new Mi(e,t,i);return r.texture.mapping=Ys,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function wn(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Ov(e,t,i){let r=new Float32Array(Kr),a=new P(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:xl(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function xc(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function yc(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function xl(){return`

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
	`}function kv(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===Ro||l===Co,u=l===da||l===pa;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let c=t.get(o);return i===null&&(i=new vc(e)),c=h?i.fromEquirectangular(o,c):i.fromCubemap(o,c),t.set(o,c),c.texture}else{if(t.has(o))return t.get(o).texture;{let c=o.image;if(h&&c&&c.height>0||u&&c&&a(c)){i===null&&(i=new vc(e));let d=h?i.fromEquirectangular(o):i.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",s),d.texture}else return null}}}return o}function a(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function n(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:n}}function zv(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){let a=i(r);return a===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Fv(e,t,i,r){let a={},s=new WeakMap;function n(c){let d=c.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let g=d.morphAttributes[v];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",n),delete a[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(c,d){return a[d.id]===!0||(d.addEventListener("dispose",n),a[d.id]=!0,i.memory.geometries++),d}function l(c){let d=c.attributes;for(let v in d)t.update(d[v],e.ARRAY_BUFFER);let p=c.morphAttributes;for(let v in p){let g=p[v];for(let m=0,f=g.length;m<f;m++)t.update(g[m],e.ARRAY_BUFFER)}}function h(c){let d=[],p=c.index,v=c.attributes.position,g=0;if(p!==null){let M=p.array;g=p.version;for(let x=0,w=M.length;x<w;x+=3){let I=M[x+0],A=M[x+1],D=M[x+2];d.push(I,A,A,D,D,I)}}else if(v!==void 0){let M=v.array;g=v.version;for(let x=0,w=M.length/3-1;x<w;x+=3){let I=x+0,A=x+1,D=x+2;d.push(I,A,A,D,D,I)}}else return;let m=new(zu(d)?ic:tc)(d,1);m.version=g;let f=s.get(c);f&&t.remove(f),s.set(c,m)}function u(c){let d=s.get(c);if(d){let p=c.index;p!==null&&d.version<p.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function Bv(e,t,i,r){let a=r.isWebGL2,s;function n(p){s=p}let o,l;function h(p){o=p.type,l=p.bytesPerElement}function u(p,v){e.drawElements(s,v,o,p*l),i.update(v,s,1)}function c(p,v,g){if(g===0)return;let m,f;if(a)m=e,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](s,v,o,p*l,g),i.update(v,s,g)}function d(p,v,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g;f++)this.render(p[f]/l,v[f]);else{m.multiDrawElementsWEBGL(s,v,0,o,p,0,g);let f=0;for(let M=0;M<g;M++)f+=v[M];i.update(f,s,1)}}this.setMode=n,this.setIndex=h,this.render=u,this.renderInstances=c,this.renderMultiDraw=d}function Hv(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,n,o){switch(i.calls++,n){case e.TRIANGLES:i.triangles+=o*(s/3);break;case e.LINES:i.lines+=o*(s/2);break;case e.LINE_STRIP:i.lines+=o*(s-1);break;case e.LINE_LOOP:i.lines+=o*s;break;case e.POINTS:i.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Gv(e,t){return e[0]-t[0]}function Vv(e,t){return Math.abs(t[1])-Math.abs(e[1])}function Wv(e,t,i){let r={},a=new Float32Array(8),s=new WeakMap,n=new Rt,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,u,c){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=p!==void 0?p.length:0,g=s.get(u);if(g===void 0||g.count!==v){let m=function(){S.dispose(),s.delete(u),u.removeEventListener("dispose",m)};g!==void 0&&g.texture.dispose();let f=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,x=u.morphAttributes.color!==void 0,w=u.morphAttributes.position||[],I=u.morphAttributes.normal||[],A=u.morphAttributes.color||[],D=0;f===!0&&(D=1),M===!0&&(D=2),x===!0&&(D=3);let z=u.attributes.position.count*D,j=1;z>t.maxTextureSize&&(j=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);let _=new Float32Array(z*j*4*v),S=new Xu(_,z,j,v);S.type=Vi,S.needsUpdate=!0;let N=D*4;for(let J=0;J<v;J++){let L=w[J],Q=I[J],X=A[J],re=z*j*4*J;for(let Y=0;Y<L.count;Y++){let U=Y*N;f===!0&&(n.fromBufferAttribute(L,Y),_[re+U+0]=n.x,_[re+U+1]=n.y,_[re+U+2]=n.z,_[re+U+3]=0),M===!0&&(n.fromBufferAttribute(Q,Y),_[re+U+4]=n.x,_[re+U+5]=n.y,_[re+U+6]=n.z,_[re+U+7]=0),x===!0&&(n.fromBufferAttribute(X,Y),_[re+U+8]=n.x,_[re+U+9]=n.y,_[re+U+10]=n.z,_[re+U+11]=X.itemSize===4?n.w:1)}}g={count:v,texture:S,size:new se(z,j)},s.set(u,g),u.addEventListener("dispose",m)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",h.morphTexture,i);else{let m=0;for(let M=0;M<d.length;M++)m+=d[M];let f=u.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",f),c.getUniforms().setValue(e,"morphTargetInfluences",d)}c.getUniforms().setValue(e,"morphTargetsTexture",g.texture,i),c.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}else{let p=d===void 0?0:d.length,v=r[u.id];if(v===void 0||v.length!==p){v=[];for(let x=0;x<p;x++)v[x]=[x,0];r[u.id]=v}for(let x=0;x<p;x++){let w=v[x];w[0]=x,w[1]=d[x]}v.sort(Vv);for(let x=0;x<8;x++)x<p&&v[x][1]?(o[x][0]=v[x][0],o[x][1]=v[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Gv);let g=u.morphAttributes.position,m=u.morphAttributes.normal,f=0;for(let x=0;x<8;x++){let w=o[x],I=w[0],A=w[1];I!==Number.MAX_SAFE_INTEGER&&A?(g&&u.getAttribute("morphTarget"+x)!==g[I]&&u.setAttribute("morphTarget"+x,g[I]),m&&u.getAttribute("morphNormal"+x)!==m[I]&&u.setAttribute("morphNormal"+x,m[I]),a[x]=A,f+=A):(g&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),m&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),a[x]=0)}let M=u.morphTargetsRelative?1:1-f;c.getUniforms().setValue(e,"morphTargetBaseInfluence",M),c.getUniforms().setValue(e,"morphTargetInfluences",a)}}return{update:l}}function Xv(e,t,i,r){let a=new WeakMap;function s(l){let h=r.render.frame,u=l.geometry,c=t.get(l,u);if(a.get(c)!==h&&(t.update(c),a.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return c}function n(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:n}}var Mc=class extends yi{constructor(e,t,i,r,a,s,n,o,l,h){if(h=h!==void 0?h:Wr,h!==Wr&&h!==fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Wr&&(i=wr),i===void 0&&h===fa&&(i=Vr),super(null,r,a,s,n,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=n!==void 0?n:jt,this.minFilter=o!==void 0?o:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bc=new yi,Sc=new Mc(1,1);Sc.compareFunction=Uu;var Ec=new Xu,wc=new Rm,Tc=new dc,Ac=[],Rc=[],Cc=new Float32Array(16),Pc=new Float32Array(9),Lc=new Float32Array(4);function Oa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=Ac[a];if(s===void 0&&(s=new Float32Array(a),Ac[a]=s),t!==0){r.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=i,e[n].toArray(s,o)}return s}function Ot(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function kt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Tn(e,t){let i=Rc[t];i===void 0&&(i=new Int32Array(t),Rc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function jv(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function qv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2fv(this.addr,t),kt(i,t)}}function Yv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ot(i,t))return;e.uniform3fv(this.addr,t),kt(i,t)}}function Jv(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4fv(this.addr,t),kt(i,t)}}function Zv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),kt(i,t)}else{if(Ot(i,r))return;Lc.set(r),e.uniformMatrix2fv(this.addr,!1,Lc),kt(i,r)}}function Qv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),kt(i,t)}else{if(Ot(i,r))return;Pc.set(r),e.uniformMatrix3fv(this.addr,!1,Pc),kt(i,r)}}function Kv(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ot(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),kt(i,t)}else{if(Ot(i,r))return;Cc.set(r),e.uniformMatrix4fv(this.addr,!1,Cc),kt(i,r)}}function $v(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function e1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2iv(this.addr,t),kt(i,t)}}function t1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ot(i,t))return;e.uniform3iv(this.addr,t),kt(i,t)}}function i1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4iv(this.addr,t),kt(i,t)}}function r1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function a1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ot(i,t))return;e.uniform2uiv(this.addr,t),kt(i,t)}}function s1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ot(i,t))return;e.uniform3uiv(this.addr,t),kt(i,t)}}function n1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ot(i,t))return;e.uniform4uiv(this.addr,t),kt(i,t)}}function o1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s=this.type===e.SAMPLER_2D_SHADOW?Sc:bc;i.setTexture2D(t||s,a)}function l1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||wc,a)}function h1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Tc,a)}function u1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Ec,a)}function c1(e){switch(e){case 5126:return jv;case 35664:return qv;case 35665:return Yv;case 35666:return Jv;case 35674:return Zv;case 35675:return Qv;case 35676:return Kv;case 5124:case 35670:return $v;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return i1;case 5125:return r1;case 36294:return a1;case 36295:return s1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function d1(e,t){e.uniform1fv(this.addr,t)}function p1(e,t){let i=Oa(t,this.size,2);e.uniform2fv(this.addr,i)}function f1(e,t){let i=Oa(t,this.size,3);e.uniform3fv(this.addr,i)}function m1(e,t){let i=Oa(t,this.size,4);e.uniform4fv(this.addr,i)}function g1(e,t){let i=Oa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function v1(e,t){let i=Oa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function _1(e,t){let i=Oa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function x1(e,t){e.uniform1iv(this.addr,t)}function y1(e,t){e.uniform2iv(this.addr,t)}function M1(e,t){e.uniform3iv(this.addr,t)}function b1(e,t){e.uniform4iv(this.addr,t)}function S1(e,t){e.uniform1uiv(this.addr,t)}function E1(e,t){e.uniform2uiv(this.addr,t)}function w1(e,t){e.uniform3uiv(this.addr,t)}function T1(e,t){e.uniform4uiv(this.addr,t)}function A1(e,t,i){let r=this.cache,a=t.length,s=Tn(i,a);Ot(r,s)||(e.uniform1iv(this.addr,s),kt(r,s));for(let n=0;n!==a;++n)i.setTexture2D(t[n]||bc,s[n])}function R1(e,t,i){let r=this.cache,a=t.length,s=Tn(i,a);Ot(r,s)||(e.uniform1iv(this.addr,s),kt(r,s));for(let n=0;n!==a;++n)i.setTexture3D(t[n]||wc,s[n])}function C1(e,t,i){let r=this.cache,a=t.length,s=Tn(i,a);Ot(r,s)||(e.uniform1iv(this.addr,s),kt(r,s));for(let n=0;n!==a;++n)i.setTextureCube(t[n]||Tc,s[n])}function P1(e,t,i){let r=this.cache,a=t.length,s=Tn(i,a);Ot(r,s)||(e.uniform1iv(this.addr,s),kt(r,s));for(let n=0;n!==a;++n)i.setTexture2DArray(t[n]||Ec,s[n])}function L1(e){switch(e){case 5126:return d1;case 35664:return p1;case 35665:return f1;case 35666:return m1;case 35674:return g1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return E1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}var D1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c1(t.type)}},I1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L1(t.type)}},N1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let n=r[a];n.setValue(e,t[n.id],i)}}},yl=/(\w+)(\])?(\[|\.)?/g;function Dc(e,t){e.seq.push(t),e.map[t.id]=t}function U1(e,t,i){let r=e.name,a=r.length;for(yl.lastIndex=0;;){let s=yl.exec(r),n=yl.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&n+2===a){Dc(i,h===void 0?new D1(o,e,t):new I1(o,e,t));break}else{let u=i.map[o];u===void 0&&(u=new N1(o),Dc(i,u)),i=u}}}var An=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);U1(a,s,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let n=t[a],o=i[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Ic(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var O1=37297,k1=0;function z1(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let n=a;n<s;n++){let o=n+1;r.push(`${o===t?">":" "} ${o}: ${i[n]}`)}return r.join(`
`)}function F1(e){let t=pt.getPrimaries(pt.workingColorSpace),i=pt.getPrimaries(e),r;switch(t===i?r="":t===tn&&i===en?r="LinearDisplayP3ToLinearSRGB":t===en&&i===tn&&(r="LinearSRGBToLinearDisplayP3"),e){case Ar:case Ks:return[r,"LinearTransferOETF"];case mi:case Fo:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[r,"LinearTransferOETF"]}}function Nc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let n=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+z1(e.getShaderSource(t),n)}else return a}function B1(e,t){let i=F1(t);return`vec4 ${e}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function H1(e,t){let i;switch(t){case Wh:i="Linear";break;case Xh:i="Reinhard";break;case jh:i="OptimizedCineon";break;case Ao:i="ACESFilmic";break;case qh:i="AgX";break;case Yh:i="Neutral";break;case am:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function G1(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.alphaToCoverage||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ka).join(`
`)}function V1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function W1(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function X1(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),i[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return i}function ka(e){return e!==""}function Uc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(e){return e.replace(j1,Y1)}var q1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Y1(e,t){let i=tt[t];if(i===void 0){let r=q1.get(t);if(r!==void 0)i=tt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Ml(i)}var J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kc(e){return e.replace(J1,Z1)}function Z1(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function zc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	`;return e.isWebGL2&&(t+=`precision ${e.precision} sampler3D;
		precision ${e.precision} sampler2DArray;
		precision ${e.precision} sampler2DShadow;
		precision ${e.precision} samplerCubeShadow;
		precision ${e.precision} sampler2DArrayShadow;
		precision ${e.precision} isampler2D;
		precision ${e.precision} isampler3D;
		precision ${e.precision} isamplerCube;
		precision ${e.precision} isampler2DArray;
		precision ${e.precision} usampler2D;
		precision ${e.precision} usampler3D;
		precision ${e.precision} usamplerCube;
		precision ${e.precision} usampler2DArray;
		`),e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Q1(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===zh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===tr&&(t="SHADOWMAP_TYPE_VSM"),t}function K1(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case da:case pa:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $1(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case pa:t="ENVMAP_MODE_REFRACTION";break}return t}function e_(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case im:t="ENVMAP_BLENDING_MIX";break;case rm:t="ENVMAP_BLENDING_ADD";break}return t}function t_(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:r,maxMip:i}}function i_(e,t,i,r){let a=e.getContext(),s=i.defines,n=i.vertexShader,o=i.fragmentShader,l=Q1(i),h=K1(i),u=$1(i),c=e_(i),d=t_(i),p=i.isWebGL2?"":G1(i),v=V1(i),g=W1(s),m=a.createProgram(),f,M,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ka).join(`
`),f.length>0&&(f+=`
`),M=[p,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ka).join(`
`),M.length>0&&(M+=`
`)):(f=[zc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),M=[p,zc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Sr?"#define TONE_MAPPING":"",i.toneMapping!==Sr?tt.tonemapping_pars_fragment:"",i.toneMapping!==Sr?H1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,B1("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ka).join(`
`)),n=Ml(n),n=Uc(n,i),n=Oc(n,i),o=Ml(o),o=Uc(o,i),o=Oc(o,i),n=kc(n),o=kc(o),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,M=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let w=x+f+n,I=x+M+o,A=Ic(a,a.VERTEX_SHADER,w),D=Ic(a,a.FRAGMENT_SHADER,I);a.attachShader(m,A),a.attachShader(m,D),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function z(N){if(e.debug.checkShaderErrors){let J=a.getProgramInfoLog(m).trim(),L=a.getShaderInfoLog(A).trim(),Q=a.getShaderInfoLog(D).trim(),X=!0,re=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,A,D);else{let Y=Nc(a,A,"vertex"),U=Nc(a,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+J+`
`+Y+`
`+U)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(L===""||Q==="")&&(re=!1);re&&(N.diagnostics={runnable:X,programLog:J,vertexShader:{log:L,prefix:f},fragmentShader:{log:Q,prefix:M}})}a.deleteShader(A),a.deleteShader(D),j=new An(a,m),_=X1(a,m)}let j;this.getUniforms=function(){return j===void 0&&z(this),j};let _;this.getAttributes=function(){return _===void 0&&z(this),_};let S=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(m,O1)),S},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=k1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=D,this}var r_=0,a_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new s_(e),t.set(e,i)),i}},s_=class{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}};function n_(e,t,i,r,a,s,n){let o=new il,l=new a_,h=new Set,u=[],c=a.isWebGL2,d=a.logarithmicDepthBuffer,p=a.vertexTextures,v=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return h.add(_),_===0?"uv":`uv${_}`}function f(_,S,N,J,L){let Q=J.fog,X=L.geometry,re=_.isMeshStandardMaterial?J.environment:null,Y=(_.isMeshStandardMaterial?i:t).get(_.envMap||re),U=Y&&Y.mapping===Ys?Y.image.height:null,V=g[_.type];_.precision!==null&&(v=a.getMaxPrecision(_.precision),v!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",v,"instead."));let te=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,me=te!==void 0?te.length:0,H=0;X.morphAttributes.position!==void 0&&(H=1),X.morphAttributes.normal!==void 0&&(H=2),X.morphAttributes.color!==void 0&&(H=3);let ae,de,xe,Ce;if(V){let St=Xi[V];ae=St.vertexShader,de=St.fragmentShader}else ae=_.vertexShader,de=_.fragmentShader,l.update(_),xe=l.getVertexShaderID(_),Ce=l.getFragmentShaderID(_);let ye=e.getRenderTarget(),Pe=L.isInstancedMesh===!0,Ve=L.isBatchedMesh===!0,T=!!_.map,ge=!!_.matcap,le=!!Y,he=!!_.aoMap,oe=!!_.lightMap,Ue=!!_.bumpMap,ve=!!_.normalMap,ze=!!_.displacementMap,$e=!!_.emissiveMap,et=!!_.metalnessMap,R=!!_.roughnessMap,b=_.anisotropy>0,G=_.clearcoat>0,ie=_.iridescence>0,_e=_.sheen>0,ue=_.transmission>0,qe=b&&!!_.anisotropyMap,Re=G&&!!_.clearcoatMap,O=G&&!!_.clearcoatNormalMap,$=G&&!!_.clearcoatRoughnessMap,fe=ie&&!!_.iridescenceMap,ee=ie&&!!_.iridescenceThicknessMap,it=_e&&!!_.sheenColorMap,Te=_e&&!!_.sheenRoughnessMap,Ne=!!_.specularMap,Fe=!!_.specularColorMap,Oe=!!_.specularIntensityMap,He=ue&&!!_.transmissionMap,vt=ue&&!!_.thicknessMap,bt=!!_.gradientMap,k=!!_.alphaMap,Le=_.alphaTest>0,q=!!_.alphaHash,we=!!_.extensions,Se=Sr;_.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Se=e.toneMapping);let dt={isWebGL2:c,shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:de,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:v,batching:Ve,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ye===null?e.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ar,alphaToCoverage:!!_.alphaToCoverage,map:T,matcap:ge,envMap:le,envMapMode:le&&Y.mapping,envMapCubeUVHeight:U,aoMap:he,lightMap:oe,bumpMap:Ue,normalMap:ve,displacementMap:p&&ze,emissiveMap:$e,normalMapObjectSpace:ve&&_.normalMapType===fm,normalMapTangentSpace:ve&&_.normalMapType===Iu,metalnessMap:et,roughnessMap:R,anisotropy:b,anisotropyMap:qe,clearcoat:G,clearcoatMap:Re,clearcoatNormalMap:O,clearcoatRoughnessMap:$,iridescence:ie,iridescenceMap:fe,iridescenceThicknessMap:ee,sheen:_e,sheenColorMap:it,sheenRoughnessMap:Te,specularMap:Ne,specularColorMap:Fe,specularIntensityMap:Oe,transmission:ue,transmissionMap:He,thicknessMap:vt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===ca&&_.alphaToCoverage===!1,alphaMap:k,alphaTest:Le,alphaHash:q,combine:_.combine,mapUv:T&&m(_.map.channel),aoMapUv:he&&m(_.aoMap.channel),lightMapUv:oe&&m(_.lightMap.channel),bumpMapUv:Ue&&m(_.bumpMap.channel),normalMapUv:ve&&m(_.normalMap.channel),displacementMapUv:ze&&m(_.displacementMap.channel),emissiveMapUv:$e&&m(_.emissiveMap.channel),metalnessMapUv:et&&m(_.metalnessMap.channel),roughnessMapUv:R&&m(_.roughnessMap.channel),anisotropyMapUv:qe&&m(_.anisotropyMap.channel),clearcoatMapUv:Re&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:O&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:it&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Te&&m(_.sheenRoughnessMap.channel),specularMapUv:Ne&&m(_.specularMap.channel),specularColorMapUv:Fe&&m(_.specularColorMap.channel),specularIntensityMapUv:Oe&&m(_.specularIntensityMap.channel),transmissionMapUv:He&&m(_.transmissionMap.channel),thicknessMapUv:vt&&m(_.thicknessMap.channel),alphaMapUv:k&&m(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ve||b),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(T||k),fog:!!Q,useFog:_.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:H,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:Se,useLegacyLights:e._useLegacyLights,decodeVideoTexture:T&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ht,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:we&&_.extensions.derivatives===!0,extensionFragDepth:we&&_.extensions.fragDepth===!0,extensionDrawBuffers:we&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:we&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:we&&_.extensions.multiDraw===!0&&r.has("WEBGL_multi_draw"),rendererExtensionFragDepth:c||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return dt.vertexUv1s=h.has(1),dt.vertexUv2s=h.has(2),dt.vertexUv3s=h.has(3),h.clear(),dt}function M(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)S.push(N),S.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(x(S,_),w(S,_),S.push(e.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function w(_,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.instancingMorph&&o.enable(4),S.matcap&&o.enable(5),S.envMap&&o.enable(6),S.normalMapObjectSpace&&o.enable(7),S.normalMapTangentSpace&&o.enable(8),S.clearcoat&&o.enable(9),S.iridescence&&o.enable(10),S.alphaTest&&o.enable(11),S.vertexColors&&o.enable(12),S.vertexAlphas&&o.enable(13),S.vertexUv1s&&o.enable(14),S.vertexUv2s&&o.enable(15),S.vertexUv3s&&o.enable(16),S.vertexTangents&&o.enable(17),S.anisotropy&&o.enable(18),S.alphaHash&&o.enable(19),S.batching&&o.enable(20),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),_.push(o.mask)}function I(_){let S=g[_.type],N;if(S){let J=Xi[S];N=ms.clone(J.uniforms)}else N=_.uniforms;return N}function A(_,S){let N;for(let J=0,L=u.length;J<L;J++){let Q=u[J];if(Q.cacheKey===S){N=Q,++N.usedTimes;break}}return N===void 0&&(N=new i_(e,S,_,s),u.push(N)),N}function D(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function z(_){l.remove(_)}function j(){l.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:I,acquireProgram:A,releaseProgram:D,releaseShaderCache:z,programs:u,dispose:j}}function o_(){let e=new WeakMap;function t(s){let n=e.get(s);return n===void 0&&(n={},e.set(s,n)),n}function i(s){e.delete(s)}function r(s,n,o){e.get(s)[n]=o}function a(){e=new WeakMap}return{get:t,remove:i,update:r,dispose:a}}function l_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Fc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Bc(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function n(c,d,p,v,g,m){let f=e[t];return f===void 0?(f={id:c.id,object:c,geometry:d,material:p,groupOrder:v,renderOrder:c.renderOrder,z:g,group:m},e[t]=f):(f.id=c.id,f.object=c,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=c.renderOrder,f.z=g,f.group=m),t++,f}function o(c,d,p,v,g,m){let f=n(c,d,p,v,g,m);p.transmission>0?r.push(f):p.transparent===!0?a.push(f):i.push(f)}function l(c,d,p,v,g,m){let f=n(c,d,p,v,g,m);p.transmission>0?r.unshift(f):p.transparent===!0?a.unshift(f):i.unshift(f)}function h(c,d){i.length>1&&i.sort(c||l_),r.length>1&&r.sort(d||Fc),a.length>1&&a.sort(d||Fc)}function u(){for(let c=t,d=e.length;c<d;c++){let p=e[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:o,unshift:l,finish:u,sort:h}}function h_(){let e=new WeakMap;function t(r,a){let s=e.get(r),n;return s===void 0?(n=new Bc,e.set(r,[n])):a>=s.length?(n=new Bc,s.push(n)):n=s[a],n}function i(){e=new WeakMap}return{get:t,dispose:i}}function u_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new P,color:new Ye};break;case"SpotLight":i={position:new P,direction:new P,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new P,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new P,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=i,i}}}function c_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var d_=0;function p_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function f_(e,t){let i=new u_,r=c_(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)a.probe.push(new P);let s=new P,n=new mt,o=new mt;function l(u,c){let d=0,p=0,v=0;for(let N=0;N<9;N++)a.probe[N].set(0,0,0);let g=0,m=0,f=0,M=0,x=0,w=0,I=0,A=0,D=0,z=0,j=0;u.sort(p_);let _=c===!0?Math.PI:1;for(let N=0,J=u.length;N<J;N++){let L=u[N],Q=L.color,X=L.intensity,re=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=Q.r*X*_,p+=Q.g*X*_,v+=Q.b*X*_;else if(L.isLightProbe){for(let U=0;U<9;U++)a.probe[U].addScaledVector(L.sh.coefficients[U],X);j++}else if(L.isDirectionalLight){let U=i.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity*_),L.castShadow){let V=L.shadow,te=r.get(L);te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,a.directionalShadow[g]=te,a.directionalShadowMap[g]=Y,a.directionalShadowMatrix[g]=L.shadow.matrix,w++}a.directional[g]=U,g++}else if(L.isSpotLight){let U=i.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(Q).multiplyScalar(X*_),U.distance=re,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,a.spot[f]=U;let V=L.shadow;if(L.map&&(a.spotLightMap[D]=L.map,D++,V.updateMatrices(L),L.castShadow&&z++),a.spotLightMatrix[f]=V.matrix,L.castShadow){let te=r.get(L);te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,a.spotShadow[f]=te,a.spotShadowMap[f]=Y,A++}f++}else if(L.isRectAreaLight){let U=i.get(L);U.color.copy(Q).multiplyScalar(X),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),a.rectArea[M]=U,M++}else if(L.isPointLight){let U=i.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity*_),U.distance=L.distance,U.decay=L.decay,L.castShadow){let V=L.shadow,te=r.get(L);te.shadowBias=V.bias,te.shadowNormalBias=V.normalBias,te.shadowRadius=V.radius,te.shadowMapSize=V.mapSize,te.shadowCameraNear=V.camera.near,te.shadowCameraFar=V.camera.far,a.pointShadow[m]=te,a.pointShadowMap[m]=Y,a.pointShadowMatrix[m]=L.shadow.matrix,I++}a.point[m]=U,m++}else if(L.isHemisphereLight){let U=i.get(L);U.skyColor.copy(L.color).multiplyScalar(X*_),U.groundColor.copy(L.groundColor).multiplyScalar(X*_),a.hemi[x]=U,x++}}M>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=be.LTC_FLOAT_1,a.rectAreaLTC2=be.LTC_FLOAT_2):(a.rectAreaLTC1=be.LTC_HALF_1,a.rectAreaLTC2=be.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=be.LTC_FLOAT_1,a.rectAreaLTC2=be.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(a.rectAreaLTC1=be.LTC_HALF_1,a.rectAreaLTC2=be.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=d,a.ambient[1]=p,a.ambient[2]=v;let S=a.hash;(S.directionalLength!==g||S.pointLength!==m||S.spotLength!==f||S.rectAreaLength!==M||S.hemiLength!==x||S.numDirectionalShadows!==w||S.numPointShadows!==I||S.numSpotShadows!==A||S.numSpotMaps!==D||S.numLightProbes!==j)&&(a.directional.length=g,a.spot.length=f,a.rectArea.length=M,a.point.length=m,a.hemi.length=x,a.directionalShadow.length=w,a.directionalShadowMap.length=w,a.pointShadow.length=I,a.pointShadowMap.length=I,a.spotShadow.length=A,a.spotShadowMap.length=A,a.directionalShadowMatrix.length=w,a.pointShadowMatrix.length=I,a.spotLightMatrix.length=A+D-z,a.spotLightMap.length=D,a.numSpotLightShadowsWithMaps=z,a.numLightProbes=j,S.directionalLength=g,S.pointLength=m,S.spotLength=f,S.rectAreaLength=M,S.hemiLength=x,S.numDirectionalShadows=w,S.numPointShadows=I,S.numSpotShadows=A,S.numSpotMaps=D,S.numLightProbes=j,a.version=d_++)}function h(u,c){let d=0,p=0,v=0,g=0,m=0,f=c.matrixWorldInverse;for(let M=0,x=u.length;M<x;M++){let w=u[M];if(w.isDirectionalLight){let I=a.directional[d];I.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(f),d++}else if(w.isSpotLight){let I=a.spot[v];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(f),I.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(f),v++}else if(w.isRectAreaLight){let I=a.rectArea[g];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(f),o.identity(),n.copy(w.matrixWorld),n.premultiply(f),o.extractRotation(n),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let I=a.point[p];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){let I=a.hemi[m];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(f),m++}}}return{setup:l,setupView:h,state:a}}function Hc(e,t){let i=new f_(e,t),r=[],a=[];function s(){r.length=0,a.length=0}function n(u){r.push(u)}function o(u){a.push(u)}function l(u){i.setup(r,u)}function h(u){i.setupView(r,u)}return{init:s,state:{lightsArray:r,shadowsArray:a,lights:i},setupLights:l,setupLightsView:h,pushLight:n,pushShadow:o}}function m_(e,t){let i=new WeakMap;function r(s,n=0){let o=i.get(s),l;return o===void 0?(l=new Hc(e,t),i.set(s,[l])):n>=o.length?(l=new Hc(e,t),o.push(l)):l=o[n],l}function a(){i=new WeakMap}return{get:r,dispose:a}}var g_=class extends qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},v_=class extends qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},__=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function y_(e,t,i){let r=new pl,a=new se,s=new se,n=new Rt,o=new g_({depthPacking:pm}),l=new v_,h={},u=i.maxTextureSize,c={[ir]:Jt,[Jt]:ir,[Ht]:Ht},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:__,fragmentShader:x_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ut;v.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ke(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let f=this.type;this.render=function(A,D,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let j=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),N=e.state;N.setBlending(rr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let J=f!==tr&&this.type===tr,L=f===tr&&this.type!==tr;for(let Q=0,X=A.length;Q<X;Q++){let re=A[Q],Y=re.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;a.copy(Y.mapSize);let U=Y.getFrameExtents();if(a.multiply(U),s.copy(Y.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/U.x),a.x=s.x*U.x,Y.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/U.y),a.y=s.y*U.y,Y.mapSize.y=s.y)),Y.map===null||J===!0||L===!0){let te=this.type!==tr?{minFilter:jt,magFilter:jt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Mi(a.x,a.y,te),Y.map.texture.name=re.name+".shadowMap",Y.camera.updateProjectionMatrix()}e.setRenderTarget(Y.map),e.clear();let V=Y.getViewportCount();for(let te=0;te<V;te++){let me=Y.getViewport(te);n.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),N.viewport(n),Y.updateMatrices(re,te),r=Y.getFrustum(),w(D,z,Y.camera,re,this.type)}Y.isPointLightShadow!==!0&&this.type===tr&&M(Y,z),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(j,_,S)};function M(A,D){let z=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Mi(a.x,a.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(D,null,z,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(D,null,z,p,g,null)}function x(A,D,z,j){let _=null,S=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)_=S;else if(_=z.isPointLight===!0?l:o,e.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let N=_.uuid,J=D.uuid,L=h[N];L===void 0&&(L={},h[N]=L);let Q=L[J];Q===void 0&&(Q=_.clone(),L[J]=Q,D.addEventListener("dispose",I)),_=Q}if(_.visible=D.visible,_.wireframe=D.wireframe,j===tr?_.side=D.shadowSide!==null?D.shadowSide:D.side:_.side=D.shadowSide!==null?D.shadowSide:c[D.side],_.alphaMap=D.alphaMap,_.alphaTest=D.alphaTest,_.map=D.map,_.clipShadows=D.clipShadows,_.clippingPlanes=D.clippingPlanes,_.clipIntersection=D.clipIntersection,_.displacementMap=D.displacementMap,_.displacementScale=D.displacementScale,_.displacementBias=D.displacementBias,_.wireframeLinewidth=D.wireframeLinewidth,_.linewidth=D.linewidth,z.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=e.properties.get(_);N.light=z}return _}function w(A,D,z,j,_){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===tr)&&(!A.frustumCulled||r.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);let N=t.update(A),J=A.material;if(Array.isArray(J)){let L=N.groups;for(let Q=0,X=L.length;Q<X;Q++){let re=L[Q],Y=J[re.materialIndex];if(Y&&Y.visible){let U=x(A,Y,j,_);A.onBeforeShadow(e,A,D,z,N,U,re),e.renderBufferDirect(z,null,N,U,A,re),A.onAfterShadow(e,A,D,z,N,U,re)}}}else if(J.visible){let L=x(A,J,j,_);A.onBeforeShadow(e,A,D,z,N,L,null),e.renderBufferDirect(z,null,N,L,A,null),A.onAfterShadow(e,A,D,z,N,L,null)}}let S=A.children;for(let N=0,J=S.length;N<J;N++)w(S[N],D,z,j,_)}function I(A){A.target.removeEventListener("dispose",I);for(let D in h){let z=h[D],j=A.target.uuid;j in z&&(z[j].dispose(),delete z[j])}}}function M_(e,t,i){let r=i.isWebGL2;function a(){let k=!1,Le=new Rt,q=null,we=new Rt(0,0,0,0);return{setMask:function(Se){q!==Se&&!k&&(e.colorMask(Se,Se,Se,Se),q=Se)},setLocked:function(Se){k=Se},setClear:function(Se,dt,St,Xt,Ci){Ci===!0&&(Se*=Xt,dt*=Xt,St*=Xt),Le.set(Se,dt,St,Xt),we.equals(Le)===!1&&(e.clearColor(Se,dt,St,Xt),we.copy(Le))},reset:function(){k=!1,q=null,we.set(-1,0,0,0)}}}function s(){let k=!1,Le=null,q=null,we=null;return{setTest:function(Se){Se?Pe(e.DEPTH_TEST):Ve(e.DEPTH_TEST)},setMask:function(Se){Le!==Se&&!k&&(e.depthMask(Se),Le=Se)},setFunc:function(Se){if(q!==Se){switch(Se){case Jf:e.depthFunc(e.NEVER);break;case Zf:e.depthFunc(e.ALWAYS);break;case Qf:e.depthFunc(e.LESS);break;case qs:e.depthFunc(e.LEQUAL);break;case Kf:e.depthFunc(e.EQUAL);break;case $f:e.depthFunc(e.GEQUAL);break;case em:e.depthFunc(e.GREATER);break;case tm:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}q=Se}},setLocked:function(Se){k=Se},setClear:function(Se){we!==Se&&(e.clearDepth(Se),we=Se)},reset:function(){k=!1,Le=null,q=null,we=null}}}function n(){let k=!1,Le=null,q=null,we=null,Se=null,dt=null,St=null,Xt=null,Ci=null;return{setTest:function(ct){k||(ct?Pe(e.STENCIL_TEST):Ve(e.STENCIL_TEST))},setMask:function(ct){Le!==ct&&!k&&(e.stencilMask(ct),Le=ct)},setFunc:function(ct,$i,er){(q!==ct||we!==$i||Se!==er)&&(e.stencilFunc(ct,$i,er),q=ct,we=$i,Se=er)},setOp:function(ct,$i,er){(dt!==ct||St!==$i||Xt!==er)&&(e.stencilOp(ct,$i,er),dt=ct,St=$i,Xt=er)},setLocked:function(ct){k=ct},setClear:function(ct){Ci!==ct&&(e.clearStencil(ct),Ci=ct)},reset:function(){k=!1,Le=null,q=null,we=null,Se=null,dt=null,St=null,Xt=null,Ci=null}}}let o=new a,l=new s,h=new n,u=new WeakMap,c=new WeakMap,d={},p={},v=new WeakMap,g=[],m=null,f=!1,M=null,x=null,w=null,I=null,A=null,D=null,z=null,j=new Ye(0,0,0),_=0,S=!1,N=null,J=null,L=null,Q=null,X=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,U=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=U>=1):V.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=U>=2);let te=null,me={},H=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),de=new Rt().fromArray(H),xe=new Rt().fromArray(ae);function Ce(k,Le,q,we){let Se=new Uint8Array(4),dt=e.createTexture();e.bindTexture(k,dt),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let St=0;St<q;St++)r&&(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)?e.texImage3D(Le,0,e.RGBA,1,1,we,0,e.RGBA,e.UNSIGNED_BYTE,Se):e.texImage2D(Le+St,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return dt}let ye={};ye[e.TEXTURE_2D]=Ce(e.TEXTURE_2D,e.TEXTURE_2D,1),ye[e.TEXTURE_CUBE_MAP]=Ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(ye[e.TEXTURE_2D_ARRAY]=Ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ye[e.TEXTURE_3D]=Ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Pe(e.DEPTH_TEST),l.setFunc(qs),ze(!1),$e(Oh),Pe(e.CULL_FACE),Ue(rr);function Pe(k){d[k]!==!0&&(e.enable(k),d[k]=!0)}function Ve(k){d[k]!==!1&&(e.disable(k),d[k]=!1)}function T(k,Le){return p[k]!==Le?(e.bindFramebuffer(k,Le),p[k]=Le,r&&(k===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=Le),k===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=Le)),!0):!1}function ge(k,Le){let q=g,we=!1;if(k){q=v.get(Le),q===void 0&&(q=[],v.set(Le,q));let Se=k.textures;if(q.length!==Se.length||q[0]!==e.COLOR_ATTACHMENT0){for(let dt=0,St=Se.length;dt<St;dt++)q[dt]=e.COLOR_ATTACHMENT0+dt;q.length=Se.length,we=!0}}else q[0]!==e.BACK&&(q[0]=e.BACK,we=!0);if(we)if(i.isWebGL2)e.drawBuffers(q);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(q);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function le(k){return m!==k?(e.useProgram(k),m=k,!0):!1}let he={[Hr]:e.FUNC_ADD,[Nf]:e.FUNC_SUBTRACT,[Uf]:e.FUNC_REVERSE_SUBTRACT};if(r)he[Hh]=e.MIN,he[Gh]=e.MAX;else{let k=t.get("EXT_blend_minmax");k!==null&&(he[Hh]=k.MIN_EXT,he[Gh]=k.MAX_EXT)}let oe={[Of]:e.ZERO,[kf]:e.ONE,[zf]:e.SRC_COLOR,[wo]:e.SRC_ALPHA,[Wf]:e.SRC_ALPHA_SATURATE,[Gf]:e.DST_COLOR,[Bf]:e.DST_ALPHA,[Ff]:e.ONE_MINUS_SRC_COLOR,[To]:e.ONE_MINUS_SRC_ALPHA,[Vf]:e.ONE_MINUS_DST_COLOR,[Hf]:e.ONE_MINUS_DST_ALPHA,[Xf]:e.CONSTANT_COLOR,[jf]:e.ONE_MINUS_CONSTANT_COLOR,[qf]:e.CONSTANT_ALPHA,[Yf]:e.ONE_MINUS_CONSTANT_ALPHA};function Ue(k,Le,q,we,Se,dt,St,Xt,Ci,ct){if(k===rr){f===!0&&(Ve(e.BLEND),f=!1);return}if(f===!1&&(Pe(e.BLEND),f=!0),k!==If){if(k!==M||ct!==S){if((x!==Hr||A!==Hr)&&(e.blendEquation(e.FUNC_ADD),x=Hr,A=Hr),ct)switch(k){case ca:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case br:e.blendFunc(e.ONE,e.ONE);break;case Fh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Bh:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ca:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case br:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Fh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Bh:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,I=null,D=null,z=null,j.set(0,0,0),_=0,M=k,S=ct}return}Se=Se||Le,dt=dt||q,St=St||we,(Le!==x||Se!==A)&&(e.blendEquationSeparate(he[Le],he[Se]),x=Le,A=Se),(q!==w||we!==I||dt!==D||St!==z)&&(e.blendFuncSeparate(oe[q],oe[we],oe[dt],oe[St]),w=q,I=we,D=dt,z=St),(Xt.equals(j)===!1||Ci!==_)&&(e.blendColor(Xt.r,Xt.g,Xt.b,Ci),j.copy(Xt),_=Ci),M=k,S=!1}function ve(k,Le){k.side===Ht?Ve(e.CULL_FACE):Pe(e.CULL_FACE);let q=k.side===Jt;Le&&(q=!q),ze(q),k.blending===ca&&k.transparent===!1?Ue(rr):Ue(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),o.setMask(k.colorWrite);let we=k.stencilWrite;h.setTest(we),we&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),R(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Pe(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function ze(k){N!==k&&(k?e.frontFace(e.CW):e.frontFace(e.CCW),N=k)}function $e(k){k!==Lf?(Pe(e.CULL_FACE),k!==J&&(k===Oh?e.cullFace(e.BACK):k===Df?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ve(e.CULL_FACE),J=k}function et(k){k!==L&&(Y&&e.lineWidth(k),L=k)}function R(k,Le,q){k?(Pe(e.POLYGON_OFFSET_FILL),(Q!==Le||X!==q)&&(e.polygonOffset(Le,q),Q=Le,X=q)):Ve(e.POLYGON_OFFSET_FILL)}function b(k){k?Pe(e.SCISSOR_TEST):Ve(e.SCISSOR_TEST)}function G(k){k===void 0&&(k=e.TEXTURE0+re-1),te!==k&&(e.activeTexture(k),te=k)}function ie(k,Le,q){q===void 0&&(te===null?q=e.TEXTURE0+re-1:q=te);let we=me[q];we===void 0&&(we={type:void 0,texture:void 0},me[q]=we),(we.type!==k||we.texture!==Le)&&(te!==q&&(e.activeTexture(q),te=q),e.bindTexture(k,Le||ye[k]),we.type=k,we.texture=Le)}function _e(){let k=me[te];k!==void 0&&k.type!==void 0&&(e.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ue(){try{e.compressedTexImage2D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qe(){try{e.compressedTexImage3D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{e.texSubImage2D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function O(){try{e.texSubImage3D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{e.texStorage2D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{e.texStorage3D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{e.texImage2D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{e.texImage3D.apply(e,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(k){de.equals(k)===!1&&(e.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function Oe(k){xe.equals(k)===!1&&(e.viewport(k.x,k.y,k.z,k.w),xe.copy(k))}function He(k,Le){let q=c.get(Le);q===void 0&&(q=new WeakMap,c.set(Le,q));let we=q.get(k);we===void 0&&(we=e.getUniformBlockIndex(Le,k.name),q.set(k,we))}function vt(k,Le){let q=c.get(Le).get(k);u.get(Le)!==q&&(e.uniformBlockBinding(Le,q,k.__bindingPointIndex),u.set(Le,q))}function bt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},te=null,me={},p={},v=new WeakMap,g=[],m=null,f=!1,M=null,x=null,w=null,I=null,A=null,D=null,z=null,j=new Ye(0,0,0),_=0,S=!1,N=null,J=null,L=null,Q=null,X=null,de.set(0,0,e.canvas.width,e.canvas.height),xe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Pe,disable:Ve,bindFramebuffer:T,drawBuffers:ge,useProgram:le,setBlending:Ue,setMaterial:ve,setFlipSided:ze,setCullFace:$e,setLineWidth:et,setPolygonOffset:R,setScissorTest:b,activeTexture:G,bindTexture:ie,unbindTexture:_e,compressedTexImage2D:ue,compressedTexImage3D:qe,texImage2D:Te,texImage3D:Ne,updateUBOMapping:He,uniformBlockBinding:vt,texStorage2D:ee,texStorage3D:it,texSubImage2D:Re,texSubImage3D:O,compressedTexSubImage2D:$,compressedTexSubImage3D:fe,scissor:Fe,viewport:Oe,reset:bt}}function b_(e,t,i,r,a,s,n){let o=a.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new se,c=new WeakMap,d,p=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return v?new OffscreenCanvas(R,b):an("canvas")}function m(R,b,G,ie){let _e=1,ue=et(R);if((ue.width>ie||ue.height>ie)&&(_e=ie/Math.max(ue.width,ue.height)),_e<1||b===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let qe=b?Xo:Math.floor,Re=qe(_e*ue.width),O=qe(_e*ue.height);d===void 0&&(d=g(Re,O));let $=G?g(Re,O):d;return $.width=Re,$.height=O,$.getContext("2d").drawImage(R,0,0,Re,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Re+"x"+O+")."),$}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function f(R){let b=et(R);return ku(b.width)&&ku(b.height)}function M(R){return o?!1:R.wrapS!==Di||R.wrapT!==Di||R.minFilter!==jt&&R.minFilter!==li}function x(R,b){return R.generateMipmaps&&b&&R.minFilter!==jt&&R.minFilter!==li}function w(R){e.generateMipmap(R)}function I(R,b,G,ie,_e=!1){if(o===!1)return b;if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ue=b;if(b===e.RED&&(G===e.FLOAT&&(ue=e.R32F),G===e.HALF_FLOAT&&(ue=e.R16F),G===e.UNSIGNED_BYTE&&(ue=e.R8)),b===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(ue=e.R8UI),G===e.UNSIGNED_SHORT&&(ue=e.R16UI),G===e.UNSIGNED_INT&&(ue=e.R32UI),G===e.BYTE&&(ue=e.R8I),G===e.SHORT&&(ue=e.R16I),G===e.INT&&(ue=e.R32I)),b===e.RG&&(G===e.FLOAT&&(ue=e.RG32F),G===e.HALF_FLOAT&&(ue=e.RG16F),G===e.UNSIGNED_BYTE&&(ue=e.RG8)),b===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(ue=e.RG8UI),G===e.UNSIGNED_SHORT&&(ue=e.RG16UI),G===e.UNSIGNED_INT&&(ue=e.RG32UI),G===e.BYTE&&(ue=e.RG8I),G===e.SHORT&&(ue=e.RG16I),G===e.INT&&(ue=e.RG32I)),b===e.RGBA){let qe=_e?$s:pt.getTransfer(ie);G===e.FLOAT&&(ue=e.RGBA32F),G===e.HALF_FLOAT&&(ue=e.RGBA16F),G===e.UNSIGNED_BYTE&&(ue=qe===_t?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(ue=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(ue=e.RGB5_A1)}return(ue===e.R16F||ue===e.R32F||ue===e.RG16F||ue===e.RG32F||ue===e.RGBA16F||ue===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ue}function A(R,b,G){return x(R,G)===!0||R.isFramebufferTexture&&R.minFilter!==jt&&R.minFilter!==li?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function D(R){return R===jt||R===Zh||R===hs?e.NEAREST:e.LINEAR}function z(R){let b=R.target;b.removeEventListener("dispose",z),_(b),b.isVideoTexture&&c.delete(b)}function j(R){let b=R.target;b.removeEventListener("dispose",j),N(b)}function _(R){let b=r.get(R);if(b.__webglInit===void 0)return;let G=R.source,ie=p.get(G);if(ie){let _e=ie[b.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&S(R),Object.keys(ie).length===0&&p.delete(G)}r.remove(R)}function S(R){let b=r.get(R);e.deleteTexture(b.__webglTexture);let G=R.source,ie=p.get(G);delete ie[b.__cacheKey],n.memory.textures--}function N(R){let b=r.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let _e=0;_e<b.__webglFramebuffer[ie].length;_e++)e.deleteFramebuffer(b.__webglFramebuffer[ie][_e]);else e.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)e.deleteFramebuffer(b.__webglFramebuffer[ie]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=R.textures;for(let ie=0,_e=G.length;ie<_e;ie++){let ue=r.get(G[ie]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),n.memory.textures--),r.remove(G[ie])}r.remove(R)}let J=0;function L(){J=0}function Q(){let R=J;return R>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),J+=1,R}function X(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function re(R,b){let G=r.get(R);if(R.isVideoTexture&&ze(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){let ie=R.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(G,R,b);return}}i.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+b)}function Y(R,b){let G=r.get(R);if(R.version>0&&G.__version!==R.version){xe(G,R,b);return}i.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+b)}function U(R,b){let G=r.get(R);if(R.version>0&&G.__version!==R.version){xe(G,R,b);return}i.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+b)}function V(R,b){let G=r.get(R);if(R.version>0&&G.__version!==R.version){Ce(G,R,b);return}i.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+b)}let te={[Js]:e.REPEAT,[Di]:e.CLAMP_TO_EDGE,[Po]:e.MIRRORED_REPEAT},me={[jt]:e.NEAREST,[Zh]:e.NEAREST_MIPMAP_NEAREST,[hs]:e.NEAREST_MIPMAP_LINEAR,[li]:e.LINEAR,[Lo]:e.LINEAR_MIPMAP_NEAREST,[Gr]:e.LINEAR_MIPMAP_LINEAR},H={[mm]:e.NEVER,[Mm]:e.ALWAYS,[gm]:e.LESS,[Uu]:e.LEQUAL,[vm]:e.EQUAL,[ym]:e.GEQUAL,[_m]:e.GREATER,[xm]:e.NOTEQUAL};function ae(R,b,G){if(b.type===Vi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===li||b.magFilter===Lo||b.magFilter===hs||b.magFilter===Gr||b.minFilter===li||b.minFilter===Lo||b.minFilter===hs||b.minFilter===Gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),G?(e.texParameteri(R,e.TEXTURE_WRAP_S,te[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,te[b.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,te[b.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,me[b.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,me[b.minFilter])):(e.texParameteri(R,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(R,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(b.wrapS!==Di||b.wrapT!==Di)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(R,e.TEXTURE_MAG_FILTER,D(b.magFilter)),e.texParameteri(R,e.TEXTURE_MIN_FILTER,D(b.minFilter)),b.minFilter!==jt&&b.minFilter!==li&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,H[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jt||b.minFilter!==hs&&b.minFilter!==Gr||b.type===Vi&&t.has("OES_texture_float_linear")===!1||o===!1&&b.type===ar&&t.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){let ie=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function de(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",z));let ie=b.source,_e=p.get(ie);_e===void 0&&(_e={},p.set(ie,_e));let ue=X(b);if(ue!==R.__cacheKey){_e[ue]===void 0&&(_e[ue]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,G=!0),_e[ue].usedTimes++;let qe=_e[R.__cacheKey];qe!==void 0&&(_e[R.__cacheKey].usedTimes--,qe.usedTimes===0&&S(b)),R.__cacheKey=ue,R.__webglTexture=_e[ue].texture}return G}function xe(R,b,G){let ie=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=e.TEXTURE_3D);let _e=de(R,b),ue=b.source;i.bindTexture(ie,R.__webglTexture,e.TEXTURE0+G);let qe=r.get(ue);if(ue.version!==qe.__version||_e===!0){i.activeTexture(e.TEXTURE0+G);let Re=pt.getPrimaries(pt.workingColorSpace),O=b.colorSpace===Tr?null:pt.getPrimaries(b.colorSpace),$=b.colorSpace===Tr||Re===O?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=M(b)&&f(b.image)===!1,ee=m(b.image,fe,!1,a.maxTextureSize);ee=$e(b,ee);let it=f(ee)||o,Te=s.convert(b.format,b.colorSpace),Ne=s.convert(b.type),Fe=I(b.internalFormat,Te,Ne,b.colorSpace,b.isVideoTexture);ae(ie,b,it);let Oe,He=b.mipmaps,vt=o&&b.isVideoTexture!==!0&&Fe!==lu,bt=qe.__version===void 0||_e===!0,k=ue.dataReady,Le=A(b,ee,it);if(b.isDepthTexture)Fe=e.DEPTH_COMPONENT,o?b.type===Vi?Fe=e.DEPTH_COMPONENT32F:b.type===wr?Fe=e.DEPTH_COMPONENT24:b.type===Vr?Fe=e.DEPTH24_STENCIL8:Fe=e.DEPTH_COMPONENT16:b.type===Vi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Wr&&Fe===e.DEPTH_COMPONENT&&b.type!==Do&&b.type!==wr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=wr,Ne=s.convert(b.type)),b.format===fa&&Fe===e.DEPTH_COMPONENT&&(Fe=e.DEPTH_STENCIL,b.type!==Vr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Vr,Ne=s.convert(b.type))),bt&&(vt?i.texStorage2D(e.TEXTURE_2D,1,Fe,ee.width,ee.height):i.texImage2D(e.TEXTURE_2D,0,Fe,ee.width,ee.height,0,Te,Ne,null));else if(b.isDataTexture)if(He.length>0&&it){vt&&bt&&i.texStorage2D(e.TEXTURE_2D,Le,Fe,He[0].width,He[0].height);for(let q=0,we=He.length;q<we;q++)Oe=He[q],vt?k&&i.texSubImage2D(e.TEXTURE_2D,q,0,0,Oe.width,Oe.height,Te,Ne,Oe.data):i.texImage2D(e.TEXTURE_2D,q,Fe,Oe.width,Oe.height,0,Te,Ne,Oe.data);b.generateMipmaps=!1}else vt?(bt&&i.texStorage2D(e.TEXTURE_2D,Le,Fe,ee.width,ee.height),k&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ee.width,ee.height,Te,Ne,ee.data)):i.texImage2D(e.TEXTURE_2D,0,Fe,ee.width,ee.height,0,Te,Ne,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){vt&&bt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Le,Fe,He[0].width,He[0].height,ee.depth);for(let q=0,we=He.length;q<we;q++)Oe=He[q],b.format!==Ii?Te!==null?vt?k&&i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,Oe.width,Oe.height,ee.depth,Te,Oe.data,0,0):i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,q,Fe,Oe.width,Oe.height,ee.depth,0,Oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?k&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,Oe.width,Oe.height,ee.depth,Te,Ne,Oe.data):i.texImage3D(e.TEXTURE_2D_ARRAY,q,Fe,Oe.width,Oe.height,ee.depth,0,Te,Ne,Oe.data)}else{vt&&bt&&i.texStorage2D(e.TEXTURE_2D,Le,Fe,He[0].width,He[0].height);for(let q=0,we=He.length;q<we;q++)Oe=He[q],b.format!==Ii?Te!==null?vt?k&&i.compressedTexSubImage2D(e.TEXTURE_2D,q,0,0,Oe.width,Oe.height,Te,Oe.data):i.compressedTexImage2D(e.TEXTURE_2D,q,Fe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?k&&i.texSubImage2D(e.TEXTURE_2D,q,0,0,Oe.width,Oe.height,Te,Ne,Oe.data):i.texImage2D(e.TEXTURE_2D,q,Fe,Oe.width,Oe.height,0,Te,Ne,Oe.data)}else if(b.isDataArrayTexture)vt?(bt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Le,Fe,ee.width,ee.height,ee.depth),k&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Te,Ne,ee.data)):i.texImage3D(e.TEXTURE_2D_ARRAY,0,Fe,ee.width,ee.height,ee.depth,0,Te,Ne,ee.data);else if(b.isData3DTexture)vt?(bt&&i.texStorage3D(e.TEXTURE_3D,Le,Fe,ee.width,ee.height,ee.depth),k&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Te,Ne,ee.data)):i.texImage3D(e.TEXTURE_3D,0,Fe,ee.width,ee.height,ee.depth,0,Te,Ne,ee.data);else if(b.isFramebufferTexture){if(bt)if(vt)i.texStorage2D(e.TEXTURE_2D,Le,Fe,ee.width,ee.height);else{let q=ee.width,we=ee.height;for(let Se=0;Se<Le;Se++)i.texImage2D(e.TEXTURE_2D,Se,Fe,q,we,0,Te,Ne,null),q>>=1,we>>=1}}else if(He.length>0&&it){if(vt&&bt){let q=et(He[0]);i.texStorage2D(e.TEXTURE_2D,Le,Fe,q.width,q.height)}for(let q=0,we=He.length;q<we;q++)Oe=He[q],vt?k&&i.texSubImage2D(e.TEXTURE_2D,q,0,0,Te,Ne,Oe):i.texImage2D(e.TEXTURE_2D,q,Fe,Te,Ne,Oe);b.generateMipmaps=!1}else if(vt){if(bt){let q=et(ee);i.texStorage2D(e.TEXTURE_2D,Le,Fe,q.width,q.height)}k&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Te,Ne,ee)}else i.texImage2D(e.TEXTURE_2D,0,Fe,Te,Ne,ee);x(b,it)&&w(ie),qe.__version=ue.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ce(R,b,G){if(b.image.length!==6)return;let ie=de(R,b),_e=b.source;i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+G);let ue=r.get(_e);if(_e.version!==ue.__version||ie===!0){i.activeTexture(e.TEXTURE0+G);let qe=pt.getPrimaries(pt.workingColorSpace),Re=b.colorSpace===Tr?null:pt.getPrimaries(b.colorSpace),O=b.colorSpace===Tr||qe===Re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let $=b.isCompressedTexture||b.image[0].isCompressedTexture,fe=b.image[0]&&b.image[0].isDataTexture,ee=[];for(let q=0;q<6;q++)!$&&!fe?ee[q]=m(b.image[q],!1,!0,a.maxCubemapSize):ee[q]=fe?b.image[q].image:b.image[q],ee[q]=$e(b,ee[q]);let it=ee[0],Te=f(it)||o,Ne=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type),Oe=I(b.internalFormat,Ne,Fe,b.colorSpace),He=o&&b.isVideoTexture!==!0,vt=ue.__version===void 0||ie===!0,bt=_e.dataReady,k=A(b,it,Te);ae(e.TEXTURE_CUBE_MAP,b,Te);let Le;if($){He&&vt&&i.texStorage2D(e.TEXTURE_CUBE_MAP,k,Oe,it.width,it.height);for(let q=0;q<6;q++){Le=ee[q].mipmaps;for(let we=0;we<Le.length;we++){let Se=Le[we];b.format!==Ii?Ne!==null?He?bt&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we,0,0,Se.width,Se.height,Ne,Se.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we,Oe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?bt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we,0,0,Se.width,Se.height,Ne,Fe,Se.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we,Oe,Se.width,Se.height,0,Ne,Fe,Se.data)}}}else{if(Le=b.mipmaps,He&&vt){Le.length>0&&k++;let q=et(ee[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,k,Oe,q.width,q.height)}for(let q=0;q<6;q++)if(fe){He?bt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ee[q].width,ee[q].height,Ne,Fe,ee[q].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Oe,ee[q].width,ee[q].height,0,Ne,Fe,ee[q].data);for(let we=0;we<Le.length;we++){let Se=Le[we].image[q].image;He?bt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we+1,0,0,Se.width,Se.height,Ne,Fe,Se.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we+1,Oe,Se.width,Se.height,0,Ne,Fe,Se.data)}}else{He?bt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Ne,Fe,ee[q]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Oe,Ne,Fe,ee[q]);for(let we=0;we<Le.length;we++){let Se=Le[we];He?bt&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we+1,0,0,Ne,Fe,Se.image[q]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+q,we+1,Oe,Ne,Fe,Se.image[q])}}}x(b,Te)&&w(e.TEXTURE_CUBE_MAP),ue.__version=_e.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ye(R,b,G,ie,_e,ue){let qe=s.convert(G.format,G.colorSpace),Re=s.convert(G.type),O=I(G.internalFormat,qe,Re,G.colorSpace);if(!r.get(b).__hasExternalTextures){let $=Math.max(1,b.width>>ue),fe=Math.max(1,b.height>>ue);_e===e.TEXTURE_3D||_e===e.TEXTURE_2D_ARRAY?i.texImage3D(_e,ue,O,$,fe,b.depth,0,qe,Re,null):i.texImage2D(_e,ue,O,$,fe,0,qe,Re,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),ve(b)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,_e,r.get(G).__webglTexture,0,Ue(b)):(_e===e.TEXTURE_2D||_e>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,_e,r.get(G).__webglTexture,ue),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Pe(R,b,G){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer&&!b.stencilBuffer){let ie=o===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(G||ve(b)){let _e=b.depthTexture;_e&&_e.isDepthTexture&&(_e.type===Vi?ie=e.DEPTH_COMPONENT32F:_e.type===wr&&(ie=e.DEPTH_COMPONENT24));let ue=Ue(b);ve(b)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue,ie,b.width,b.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,ie,b.width,b.height)}else e.renderbufferStorage(e.RENDERBUFFER,ie,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,R)}else if(b.depthBuffer&&b.stencilBuffer){let ie=Ue(b);G&&ve(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,e.DEPTH24_STENCIL8,b.width,b.height):ve(b)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie,e.DEPTH24_STENCIL8,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,R)}else{let ie=b.textures;for(let _e=0;_e<ie.length;_e++){let ue=ie[_e],qe=s.convert(ue.format,ue.colorSpace),Re=s.convert(ue.type),O=I(ue.internalFormat,qe,Re,ue.colorSpace),$=Ue(b);G&&ve(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,$,O,b.width,b.height):ve(b)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$,O,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,O,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ve(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),re(b.depthTexture,0);let G=r.get(b.depthTexture).__webglTexture,ie=Ue(b);if(b.depthTexture.format===Wr)ve(b)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,G,0,ie):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,G,0);else if(b.depthTexture.format===fa)ve(b)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,G,0,ie):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function T(R){let b=r.get(R),G=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ve(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]=e.createRenderbuffer(),Pe(b.__webglDepthbuffer[ie],R,!1)}else i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=e.createRenderbuffer(),Pe(b.__webglDepthbuffer,R,!1);i.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(R,b,G){let ie=r.get(R);b!==void 0&&ye(ie.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&T(R)}function le(R){let b=R.texture,G=r.get(R),ie=r.get(b);R.addEventListener("dispose",j);let _e=R.textures,ue=R.isWebGLCubeRenderTarget===!0,qe=_e.length>1,Re=f(R)||o;if(qe||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=b.version,n.memory.textures++),ue){G.__webglFramebuffer=[];for(let O=0;O<6;O++)if(o&&b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[O]=[];for(let $=0;$<b.mipmaps.length;$++)G.__webglFramebuffer[O][$]=e.createFramebuffer()}else G.__webglFramebuffer[O]=e.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let O=0;O<b.mipmaps.length;O++)G.__webglFramebuffer[O]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(qe)if(a.drawBuffers)for(let O=0,$=_e.length;O<$;O++){let fe=r.get(_e[O]);fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture(),n.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&ve(R)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let O=0;O<_e.length;O++){let $=_e[O];G.__webglColorRenderbuffer[O]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[O]);let fe=s.convert($.format,$.colorSpace),ee=s.convert($.type),it=I($.internalFormat,fe,ee,$.colorSpace,R.isXRRenderTarget===!0),Te=Ue(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,it,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+O,e.RENDERBUFFER,G.__webglColorRenderbuffer[O])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Pe(G.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ue){i.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),ae(e.TEXTURE_CUBE_MAP,b,Re);for(let O=0;O<6;O++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)ye(G.__webglFramebuffer[O][$],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,$);else ye(G.__webglFramebuffer[O],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);x(b,Re)&&w(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qe){for(let O=0,$=_e.length;O<$;O++){let fe=_e[O],ee=r.get(fe);i.bindTexture(e.TEXTURE_2D,ee.__webglTexture),ae(e.TEXTURE_2D,fe,Re),ye(G.__webglFramebuffer,R,fe,e.COLOR_ATTACHMENT0+O,e.TEXTURE_2D,0),x(fe,Re)&&w(e.TEXTURE_2D)}i.unbindTexture()}else{let O=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?O=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(O,ie.__webglTexture),ae(O,b,Re),o&&b.mipmaps&&b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)ye(G.__webglFramebuffer[$],R,b,e.COLOR_ATTACHMENT0,O,$);else ye(G.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,O,0);x(b,Re)&&w(O),i.unbindTexture()}R.depthBuffer&&T(R)}function he(R){let b=f(R)||o,G=R.textures;for(let ie=0,_e=G.length;ie<_e;ie++){let ue=G[ie];if(x(ue,b)){let qe=R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,Re=r.get(ue).__webglTexture;i.bindTexture(qe,Re),w(qe),i.unbindTexture()}}}function oe(R){if(o&&R.samples>0&&ve(R)===!1){let b=R.textures,G=R.width,ie=R.height,_e=e.COLOR_BUFFER_BIT,ue=[],qe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Re=r.get(R),O=b.length>1;if(O)for(let $=0;$<b.length;$++)i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let $=0;$<b.length;$++){ue.push(e.COLOR_ATTACHMENT0+$),R.depthBuffer&&ue.push(qe);let fe=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(fe===!1&&(R.depthBuffer&&(_e|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&(_e|=e.STENCIL_BUFFER_BIT)),O&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Re.__webglColorRenderbuffer[$]),fe===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[qe]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[qe])),O){let ee=r.get(b[$]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,G,ie,0,0,G,ie,_e,e.NEAREST),h&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue)}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),O)for(let $=0;$<b.length;$++){i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,Re.__webglColorRenderbuffer[$]);let fe=r.get(b[$]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.TEXTURE_2D,fe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function Ue(R){return Math.min(a.maxSamples,R.samples)}function ve(R){let b=r.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(R){let b=n.render.frame;c.get(R)!==b&&(c.set(R,b),R.update())}function $e(R,b){let G=R.colorSpace,ie=R.format,_e=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Ho||G!==Ar&&G!==Tr&&(pt.getTransfer(G)===_t?o===!1?t.has("EXT_sRGB")===!0&&ie===Ii?(R.format=Ho,R.minFilter=li,R.generateMipmaps=!1):b=Vu.sRGBToLinear(b):(ie!==Ii||_e!==Er)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Q,this.resetTextureUnits=L,this.setTexture2D=re,this.setTexture2DArray=Y,this.setTexture3D=U,this.setTextureCube=V,this.rebindTextures=ge,this.setupRenderTarget=le,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=T,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ve}function S_(e,t,i){let r=i.isWebGL2;function a(s,n=Tr){let o,l=pt.getTransfer(n);if(s===Er)return e.UNSIGNED_BYTE;if(s===Kh)return e.UNSIGNED_SHORT_4_4_4_4;if(s===$h)return e.UNSIGNED_SHORT_5_5_5_1;if(s===sm)return e.BYTE;if(s===nm)return e.SHORT;if(s===Do)return e.UNSIGNED_SHORT;if(s===Qh)return e.INT;if(s===wr)return e.UNSIGNED_INT;if(s===Vi)return e.FLOAT;if(s===ar)return r?e.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===om)return e.ALPHA;if(s===Ii)return e.RGBA;if(s===lm)return e.LUMINANCE;if(s===hm)return e.LUMINANCE_ALPHA;if(s===Wr)return e.DEPTH_COMPONENT;if(s===fa)return e.DEPTH_STENCIL;if(s===Ho)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===eu)return e.RED;if(s===tu)return e.RED_INTEGER;if(s===um)return e.RG;if(s===iu)return e.RG_INTEGER;if(s===ru)return e.RGBA_INTEGER;if(s===Io||s===No||s===Uo||s===Oo)if(l===_t)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Io)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===No)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Io)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===No)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Oo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===au||s===su||s===nu||s===ou)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===au)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===su)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===nu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ou)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===hu||s===uu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(s===hu)return l===_t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===uu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===cu||s===du||s===pu||s===fu||s===mu||s===gu||s===vu||s===_u||s===xu||s===yu||s===Mu||s===bu||s===Su||s===Eu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(s===cu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===du)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===pu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===fu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===mu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===vu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===_u)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===yu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Mu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===bu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Su)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Eu)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ko||s===wu||s===Tu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(s===ko)return l===_t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===wu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Tu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===cm||s===Au||s===Ru||s===Cu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(s===ko)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Au)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ru)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Cu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Vr?r?e.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):e[s]!==void 0?e[s]:null}return{convert:a}}var E_=class extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ee=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},w_={type:"move"},bl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],c=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&c>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));n!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.rotation,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(w_)))}return n!==null&&(n.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ee;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`,R_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new yi,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,r=new si({extensions:{fragDepth:!0},vertexShader:T_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ke(new xt(20,20),r)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},C_=class extends ga{constructor(e,t){super();let i=this,r=null,a=1,s=null,n="local-floor",o=1,l=null,h=null,u=null,c=null,d=null,p=null,v=new R_,g=t.getContextAttributes(),m=null,f=null,M=[],x=[],w=new se,I=null,A=new ci;A.layers.enable(1),A.viewport=new Rt;let D=new ci;D.layers.enable(2),D.viewport=new Rt;let z=[A,D],j=new E_;j.layers.enable(1),j.layers.enable(2);let _=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ae=M[H];return ae===void 0&&(ae=new bl,M[H]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(H){let ae=M[H];return ae===void 0&&(ae=new bl,M[H]=ae),ae.getGripSpace()},this.getHand=function(H){let ae=M[H];return ae===void 0&&(ae=new bl,M[H]=ae),ae.getHandSpace()};function N(H){let ae=x.indexOf(H.inputSource);if(ae===-1)return;let de=M[ae];de!==void 0&&(de.update(H.inputSource,H.frame,l||s),de.dispatchEvent({type:H.type,data:H.inputSource}))}function J(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",L);for(let H=0;H<M.length;H++){let ae=x[H];ae!==null&&(x[H]=null,M[H].disconnect(ae))}_=null,S=null,v.reset(),e.setRenderTarget(m),d=null,c=null,u=null,r=null,f=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){n=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",J),r.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ae={antialias:r.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new Mi(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:Er,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ae=null,de=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?fa:Wr,de=g.stencil?Vr:wr);let Ce={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};u=new XRWebGLBinding(r,t),c=u.createProjectionLayer(Ce),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),f=new Mi(c.textureWidth,c.textureHeight,{format:Ii,type:Er,depthTexture:new Mc(c.textureWidth,c.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let ye=e.properties.get(f);ye.__ignoreDepthValues=c.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await r.requestReferenceSpace(n),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function L(H){for(let ae=0;ae<H.removed.length;ae++){let de=H.removed[ae],xe=x.indexOf(de);xe>=0&&(x[xe]=null,M[xe].disconnect(de))}for(let ae=0;ae<H.added.length;ae++){let de=H.added[ae],xe=x.indexOf(de);if(xe===-1){for(let ye=0;ye<M.length;ye++)if(ye>=x.length){x.push(de),xe=ye;break}else if(x[ye]===null){x[ye]=de,xe=ye;break}if(xe===-1)break}let Ce=M[xe];Ce&&Ce.connect(de)}}let Q=new P,X=new P;function re(H,ae,de){Q.setFromMatrixPosition(ae.matrixWorld),X.setFromMatrixPosition(de.matrixWorld);let xe=Q.distanceTo(X),Ce=ae.projectionMatrix.elements,ye=de.projectionMatrix.elements,Pe=Ce[14]/(Ce[10]-1),Ve=Ce[14]/(Ce[10]+1),T=(Ce[9]+1)/Ce[5],ge=(Ce[9]-1)/Ce[5],le=(Ce[8]-1)/Ce[0],he=(ye[8]+1)/ye[0],oe=Pe*le,Ue=Pe*he,ve=xe/(-le+he),ze=ve*-le;ae.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ze),H.translateZ(ve),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let $e=Pe+ve,et=Ve+ve,R=oe-ze,b=Ue+(xe-ze),G=T*Ve/et*$e,ie=ge*Ve/et*$e;H.projectionMatrix.makePerspective(R,b,G,ie,$e,et),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function Y(H,ae){ae===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ae.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;v.texture!==null&&(H.near=v.depthNear,H.far=v.depthFar),j.near=D.near=A.near=H.near,j.far=D.far=A.far=H.far,(_!==j.near||S!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),_=j.near,S=j.far,A.near=_,A.far=S,D.near=_,D.far=S,A.updateProjectionMatrix(),D.updateProjectionMatrix(),H.updateProjectionMatrix());let ae=H.parent,de=j.cameras;Y(j,ae);for(let xe=0;xe<de.length;xe++)Y(de[xe],ae);de.length===2?re(j,A,D):j.projectionMatrix.copy(A.projectionMatrix),U(H,j,ae)};function U(H,ae,de){de===null?H.matrix.copy(ae.matrixWorld):(H.matrix.copy(de.matrixWorld),H.matrix.invert(),H.matrix.multiply(ae.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Vo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(c===null&&d===null))return o},this.setFoveation=function(H){o=H,c!==null&&(c.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null};let V=null;function te(H,ae){if(h=ae.getViewerPose(l||s),p=ae,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let xe=!1;de.length!==j.cameras.length&&(j.cameras.length=0,xe=!0);for(let ye=0;ye<de.length;ye++){let Pe=de[ye],Ve=null;if(d!==null)Ve=d.getViewport(Pe);else{let ge=u.getViewSubImage(c,Pe);Ve=ge.viewport,ye===0&&(e.setRenderTargetTextures(f,ge.colorTexture,c.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(f))}let T=z[ye];T===void 0&&(T=new ci,T.layers.enable(ye),T.viewport=new Rt,z[ye]=T),T.matrix.fromArray(Pe.transform.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale),T.projectionMatrix.fromArray(Pe.projectionMatrix),T.projectionMatrixInverse.copy(T.projectionMatrix).invert(),T.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ye===0&&(j.matrix.copy(T.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),xe===!0&&j.cameras.push(T)}let Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let ye=u.getDepthInformation(de[0]);ye&&ye.isValid&&ye.texture&&v.init(e,ye,r.renderState)}}for(let de=0;de<M.length;de++){let xe=x[de],Ce=M[de];xe!==null&&Ce!==void 0&&Ce.update(xe,ae,l||s)}v.render(e,j),V&&V(H,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let me=new pc;me.setAnimationLoop(te),this.setAnimationLoop=function(H){V=H},this.dispose=function(){}}},ea=new Oi,P_=new mt;function L_(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,lc(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,M,x,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),c(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(s(m,f),v(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),g(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(n(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,x):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Jt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Jt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),x=M.envMap,w=M.envMapRotation;if(x&&(m.envMap.value=x,ea.copy(w),ea.x*=-1,ea.y*=-1,ea.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),m.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(ea)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let I=e._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*I,i(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function n(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=x*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function c(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Jt&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function D_(e,t,i,r){let a={},s={},n=[],o=i.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,x){let w=x.program;r.uniformBlockBinding(M,w)}function h(M,x){let w=a[M.id];w===void 0&&(v(M),w=u(M),a[M.id]=w,M.addEventListener("dispose",m));let I=x.program;r.updateUBOMapping(M,I);let A=t.render.frame;s[M.id]!==A&&(d(M),s[M.id]=A)}function u(M){let x=c();M.__bindingPointIndex=x;let w=e.createBuffer(),I=M.__size,A=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,I,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,w),w}function c(){for(let M=0;M<o;M++)if(n.indexOf(M)===-1)return n.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let x=a[M.id],w=M.uniforms,I=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,D=w.length;A<D;A++){let z=Array.isArray(w[A])?w[A]:[w[A]];for(let j=0,_=z.length;j<_;j++){let S=z[j];if(p(S,A,j,I)===!0){let N=S.__offset,J=Array.isArray(S.value)?S.value:[S.value],L=0;for(let Q=0;Q<J.length;Q++){let X=J[Q],re=g(X);typeof X=="number"||typeof X=="boolean"?(S.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,N+L,S.__data)):X.isMatrix3?(S.__data[0]=X.elements[0],S.__data[1]=X.elements[1],S.__data[2]=X.elements[2],S.__data[3]=0,S.__data[4]=X.elements[3],S.__data[5]=X.elements[4],S.__data[6]=X.elements[5],S.__data[7]=0,S.__data[8]=X.elements[6],S.__data[9]=X.elements[7],S.__data[10]=X.elements[8],S.__data[11]=0):(X.toArray(S.__data,L),L+=re.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,S.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(M,x,w,I){let A=M.value,D=x+"_"+w;if(I[D]===void 0)return typeof A=="number"||typeof A=="boolean"?I[D]=A:I[D]=A.clone(),!0;{let z=I[D];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return I[D]=A,!0}else if(z.equals(A)===!1)return z.copy(A),!0}return!1}function v(M){let x=M.uniforms,w=0,I=16;for(let D=0,z=x.length;D<z;D++){let j=Array.isArray(x[D])?x[D]:[x[D]];for(let _=0,S=j.length;_<S;_++){let N=j[_],J=Array.isArray(N.value)?N.value:[N.value];for(let L=0,Q=J.length;L<Q;L++){let X=J[L],re=g(X),Y=w%I;Y!==0&&I-Y<re.boundary&&(w+=I-Y),N.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=re.storage}}}let A=w%I;return A>0&&(w+=I-A),M.__size=w,M.__cache={},this}function g(M){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){let x=M.target;x.removeEventListener("dispose",m);let w=n.indexOf(x.__bindingPointIndex);n.splice(w,1),e.deleteBuffer(a[x.id]),delete a[x.id],delete s[x.id]}function f(){for(let M in a)e.deleteBuffer(a[M]);n=[],a={},s={}}return{bind:l,update:h,dispose:f}}var Gc=class{constructor(e={}){let{canvas:t=Sm(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let c;i!==null?c=i.getContextAttributes().alpha:c=s;let d=new Uint32Array(4),p=new Int32Array(4),v=null,g=null,m=[],f=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mi,this._useLegacyLights=!1,this.toneMapping=Sr,this.toneMappingExposure=1;let M=this,x=!1,w=0,I=0,A=null,D=-1,z=null,j=new Rt,_=new Rt,S=null,N=new Ye(0),J=0,L=t.width,Q=t.height,X=1,re=null,Y=null,U=new Rt(0,0,L,Q),V=new Rt(0,0,L,Q),te=!1,me=new pl,H=!1,ae=!1,de=null,xe=new mt,Ce=new se,ye=new P,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return A===null?X:1}let T=i;function ge(E,F){for(let Z=0;Z<E.length;Z++){let K=E[Z],W=t.getContext(K,F);if(W!==null)return W}return null}try{let E={alpha:!0,depth:r,stencil:a,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eo}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",k,!1),T===null){let F=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&F.shift(),T=ge(F,E),T===null)throw ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&T instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),T.getShaderPrecisionFormat===void 0&&(T.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let le,he,oe,Ue,ve,ze,$e,et,R,b,G,ie,_e,ue,qe,Re,O,$,fe,ee,it,Te,Ne,Fe;function Oe(){le=new zv(T),he=new Dv(T,le,e),le.init(he),Te=new S_(T,le,he),oe=new M_(T,le,he),Ue=new Hv(T),ve=new o_,ze=new b_(T,le,oe,ve,he,Te,Ue),$e=new Nv(M),et=new kv(M),R=new qm(T,he),Ne=new Pv(T,le,R,he),b=new Fv(T,R,Ue,Ne),G=new Xv(T,b,R,Ue),fe=new Wv(T,he,ze),Re=new Iv(ve),ie=new n_(M,$e,et,le,he,Ne,Re),_e=new L_(M,ve),ue=new h_,qe=new m_(le,he),$=new Cv(M,$e,et,oe,G,c,o),O=new y_(M,G,he),Fe=new D_(T,Ue,he,oe),ee=new Lv(T,le,Ue,he),it=new Bv(T,le,Ue,he),Ue.programs=ie.programs,M.capabilities=he,M.extensions=le,M.properties=ve,M.renderLists=ue,M.shadowMap=O,M.state=oe,M.info=Ue}Oe();let He=new C_(M,T);this.xr=He,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(L,Q,!1))},this.getSize=function(E){return E.set(L,Q)},this.setSize=function(E,F,Z=!0){if(He.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,Q=F,t.width=Math.floor(E*X),t.height=Math.floor(F*X),Z===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(L*X,Q*X).floor()},this.setDrawingBufferSize=function(E,F,Z){L=E,Q=F,X=Z,t.width=Math.floor(E*Z),t.height=Math.floor(F*Z),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(U)},this.setViewport=function(E,F,Z,K){E.isVector4?U.set(E.x,E.y,E.z,E.w):U.set(E,F,Z,K),oe.viewport(j.copy(U).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(V)},this.setScissor=function(E,F,Z,K){E.isVector4?V.set(E.x,E.y,E.z,E.w):V.set(E,F,Z,K),oe.scissor(_.copy(V).multiplyScalar(X).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){oe.setScissorTest(te=E)},this.setOpaqueSort=function(E){re=E},this.setTransparentSort=function(E){Y=E},this.getClearColor=function(E){return E.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor.apply($,arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha.apply($,arguments)},this.clear=function(E=!0,F=!0,Z=!0){let K=0;if(E){let W=!1;if(A!==null){let Ae=A.texture.format;W=Ae===ru||Ae===iu||Ae===tu}if(W){let Ae=A.texture.type,Ge=Ae===Er||Ae===wr||Ae===Do||Ae===Vr||Ae===Kh||Ae===$h,Xe=$.getClearColor(),Qe=$.getClearAlpha(),lt=Xe.r,at=Xe.g,st=Xe.b;Ge?(d[0]=lt,d[1]=at,d[2]=st,d[3]=Qe,T.clearBufferuiv(T.COLOR,0,d)):(p[0]=lt,p[1]=at,p[2]=st,p[3]=Qe,T.clearBufferiv(T.COLOR,0,p))}else K|=T.COLOR_BUFFER_BIT}F&&(K|=T.DEPTH_BUFFER_BIT),Z&&(K|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",k,!1),ue.dispose(),qe.dispose(),ve.dispose(),$e.dispose(),et.dispose(),G.dispose(),Ne.dispose(),Fe.dispose(),ie.dispose(),He.dispose(),He.removeEventListener("sessionstart",Xt),He.removeEventListener("sessionend",Ci),de&&(de.dispose(),de=null),ct.stop()};function vt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let E=Ue.autoReset,F=O.enabled,Z=O.autoUpdate,K=O.needsUpdate,W=O.type;Oe(),Ue.autoReset=E,O.enabled=F,O.autoUpdate=Z,O.needsUpdate=K,O.type=W}function k(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Le(E){let F=E.target;F.removeEventListener("dispose",Le),q(F)}function q(E){we(E),ve.remove(E)}function we(E){let F=ve.get(E).programs;F!==void 0&&(F.forEach(function(Z){ie.releaseProgram(Z)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Z,K,W,Ae){F===null&&(F=Pe);let Ge=W.isMesh&&W.matrixWorld.determinant()<0,Xe=i2(E,F,Z,K,W);oe.setMaterial(K,Ge);let Qe=Z.index,lt=1;if(K.wireframe===!0){if(Qe=b.getWireframeAttribute(Z),Qe===void 0)return;lt=2}let at=Z.drawRange,st=Z.attributes.position,ti=at.start*lt,Bt=(at.start+at.count)*lt;Ae!==null&&(ti=Math.max(ti,Ae.start*lt),Bt=Math.min(Bt,(Ae.start+Ae.count)*lt)),Qe!==null?(ti=Math.max(ti,0),Bt=Math.min(Bt,Qe.count)):st!=null&&(ti=Math.max(ti,0),Bt=Math.min(Bt,st.count));let Pi=Bt-ti;if(Pi<0||Pi===1/0)return;Ne.setup(W,K,Xe,Z,Qe);let Mr,Dt=ee;if(Qe!==null&&(Mr=R.get(Qe),Dt=it,Dt.setIndex(Mr)),W.isMesh)K.wireframe===!0?(oe.setLineWidth(K.wireframeLinewidth*Ve()),Dt.setMode(T.LINES)):Dt.setMode(T.TRIANGLES);else if(W.isLine){let rt=K.linewidth;rt===void 0&&(rt=1),oe.setLineWidth(rt*Ve()),W.isLineSegments?Dt.setMode(T.LINES):W.isLineLoop?Dt.setMode(T.LINE_LOOP):Dt.setMode(T.LINE_STRIP)}else W.isPoints?Dt.setMode(T.POINTS):W.isSprite&&Dt.setMode(T.TRIANGLES);if(W.isBatchedMesh)Dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Dt.renderInstances(ti,Pi,W.count);else if(Z.isInstancedBufferGeometry){let rt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Rh=Math.min(Z.instanceCount,rt);Dt.renderInstances(ti,Pi,Rh)}else Dt.render(ti,Pi)};function Se(E,F,Z){E.transparent===!0&&E.side===Ht&&E.forceSinglePass===!1?(E.side=Jt,E.needsUpdate=!0,Mo(E,F,Z),E.side=ir,E.needsUpdate=!0,Mo(E,F,Z),E.side=Ht):Mo(E,F,Z)}this.compile=function(E,F,Z=null){Z===null&&(Z=E),g=qe.get(Z),g.init(),f.push(g),Z.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights(M._useLegacyLights);let K=new Set;return E.traverse(function(W){let Ae=W.material;if(Ae)if(Array.isArray(Ae))for(let Ge=0;Ge<Ae.length;Ge++){let Xe=Ae[Ge];Se(Xe,Z,W),K.add(Xe)}else Se(Ae,Z,W),K.add(Ae)}),f.pop(),g=null,K},this.compileAsync=function(E,F,Z=null){let K=this.compile(E,F,Z);return new Promise(W=>{function Ae(){if(K.forEach(function(Ge){ve.get(Ge).currentProgram.isReady()&&K.delete(Ge)}),K.size===0){W(E);return}setTimeout(Ae,10)}le.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let dt=null;function St(E){dt&&dt(E)}function Xt(){ct.stop()}function Ci(){ct.start()}let ct=new pc;ct.setAnimationLoop(St),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(E){dt=E,He.setAnimationLoop(E),E===null?ct.stop():ct.start()},He.addEventListener("sessionstart",Xt),He.addEventListener("sessionend",Ci),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(He.cameraAutoUpdate===!0&&He.updateCamera(F),F=He.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,F,A),g=qe.get(E,f.length),g.init(),f.push(g),xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),me.setFromProjectionMatrix(xe),ae=this.localClippingEnabled,H=Re.init(this.clippingPlanes,ae),v=ue.get(E,m.length),v.init(),m.push(v),$i(E,F,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(re,Y),this.info.render.frame++,H===!0&&Re.beginShadows();let Z=g.state.shadowsArray;if(O.render(Z,E,F),H===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset(),(He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1)&&$.render(v,E),g.setupLights(M._useLegacyLights),F.isArrayCamera){let K=F.cameras;for(let W=0,Ae=K.length;W<Ae;W++){let Ge=K[W];er(v,E,Ge,Ge.viewport)}}else er(v,E,F);A!==null&&(ze.updateMultisampleRenderTarget(A),ze.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(M,E,F),Ne.resetDefaultState(),D=-1,z=null,f.pop(),f.length>0?g=f[f.length-1]:g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function $i(E,F,Z,K){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||me.intersectsSprite(E)){K&&ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);let Ae=G.update(E),Ge=E.material;Ge.visible&&v.push(E,Ae,Ge,Z,ye.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||me.intersectsObject(E))){let Ae=G.update(E),Ge=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ye.copy(E.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ye.copy(Ae.boundingSphere.center)),ye.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(Ge)){let Xe=Ae.groups;for(let Qe=0,lt=Xe.length;Qe<lt;Qe++){let at=Xe[Qe],st=Ge[at.materialIndex];st&&st.visible&&v.push(E,Ae,st,Z,ye.z,at)}}else Ge.visible&&v.push(E,Ae,Ge,Z,ye.z,null)}}let W=E.children;for(let Ae=0,Ge=W.length;Ae<Ge;Ae++)$i(W[Ae],F,Z,K)}function er(E,F,Z,K){let W=E.opaque,Ae=E.transmissive,Ge=E.transparent;g.setupLightsView(Z),H===!0&&Re.setGlobalState(M.clippingPlanes,Z),Ae.length>0&&t2(W,Ae,F,Z),K&&oe.viewport(j.copy(K)),W.length>0&&yo(W,F,Z),Ae.length>0&&yo(Ae,F,Z),Ge.length>0&&yo(Ge,F,Z),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function t2(E,F,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let W=he.isWebGL2;de===null&&(de=new Mi(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")?ar:Er,minFilter:Gr,samples:W?4:0})),M.getDrawingBufferSize(Ce),W?de.setSize(Ce.x,Ce.y):de.setSize(Xo(Ce.x),Xo(Ce.y));let Ae=M.getRenderTarget();M.setRenderTarget(de),M.getClearColor(N),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear();let Ge=M.toneMapping;M.toneMapping=Sr,yo(E,Z,K),ze.updateMultisampleRenderTarget(de),ze.updateRenderTargetMipmap(de);let Xe=!1;for(let Qe=0,lt=F.length;Qe<lt;Qe++){let at=F[Qe],st=at.object,ti=at.geometry,Bt=at.material,Pi=at.group;if(Bt.side===Ht&&st.layers.test(K.layers)){let Mr=Bt.side;Bt.side=Jt,Bt.needsUpdate=!0,af(st,Z,K,ti,Bt,Pi),Bt.side=Mr,Bt.needsUpdate=!0,Xe=!0}}Xe===!0&&(ze.updateMultisampleRenderTarget(de),ze.updateRenderTargetMipmap(de)),M.setRenderTarget(Ae),M.setClearColor(N,J),M.toneMapping=Ge}function yo(E,F,Z){let K=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Ae=E.length;W<Ae;W++){let Ge=E[W],Xe=Ge.object,Qe=Ge.geometry,lt=K===null?Ge.material:K,at=Ge.group;Xe.layers.test(Z.layers)&&af(Xe,F,Z,Qe,lt,at)}}function af(E,F,Z,K,W,Ae){E.onBeforeRender(M,F,Z,K,W,Ae),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(M,F,Z,K,E,Ae),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=Jt,W.needsUpdate=!0,M.renderBufferDirect(Z,F,K,W,E,Ae),W.side=ir,W.needsUpdate=!0,M.renderBufferDirect(Z,F,K,W,E,Ae),W.side=Ht):M.renderBufferDirect(Z,F,K,W,E,Ae),E.onAfterRender(M,F,Z,K,W,Ae)}function Mo(E,F,Z){F.isScene!==!0&&(F=Pe);let K=ve.get(E),W=g.state.lights,Ae=g.state.shadowsArray,Ge=W.state.version,Xe=ie.getParameters(E,W.state,Ae,F,Z),Qe=ie.getProgramCacheKey(Xe),lt=K.programs;K.environment=E.isMeshStandardMaterial?F.environment:null,K.fog=F.fog,K.envMap=(E.isMeshStandardMaterial?et:$e).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,lt===void 0&&(E.addEventListener("dispose",Le),lt=new Map,K.programs=lt);let at=lt.get(Qe);if(at!==void 0){if(K.currentProgram===at&&K.lightsStateVersion===Ge)return nf(E,Xe),at}else Xe.uniforms=ie.getUniforms(E),E.onBuild(Z,Xe,M),E.onBeforeCompile(Xe,M),at=ie.acquireProgram(Xe,Qe),lt.set(Qe,at),K.uniforms=Xe.uniforms;let st=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(st.clippingPlanes=Re.uniform),nf(E,Xe),K.needsLights=a2(E),K.lightsStateVersion=Ge,K.needsLights&&(st.ambientLightColor.value=W.state.ambient,st.lightProbe.value=W.state.probe,st.directionalLights.value=W.state.directional,st.directionalLightShadows.value=W.state.directionalShadow,st.spotLights.value=W.state.spot,st.spotLightShadows.value=W.state.spotShadow,st.rectAreaLights.value=W.state.rectArea,st.ltc_1.value=W.state.rectAreaLTC1,st.ltc_2.value=W.state.rectAreaLTC2,st.pointLights.value=W.state.point,st.pointLightShadows.value=W.state.pointShadow,st.hemisphereLights.value=W.state.hemi,st.directionalShadowMap.value=W.state.directionalShadowMap,st.directionalShadowMatrix.value=W.state.directionalShadowMatrix,st.spotShadowMap.value=W.state.spotShadowMap,st.spotLightMatrix.value=W.state.spotLightMatrix,st.spotLightMap.value=W.state.spotLightMap,st.pointShadowMap.value=W.state.pointShadowMap,st.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=at,K.uniformsList=null,at}function sf(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=An.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function nf(E,F){let Z=ve.get(E);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function i2(E,F,Z,K,W){F.isScene!==!0&&(F=Pe),ze.resetTextureUnits();let Ae=F.fog,Ge=K.isMeshStandardMaterial?F.environment:null,Xe=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ar,Qe=(K.isMeshStandardMaterial?et:$e).get(K.envMap||Ge),lt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,at=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),st=!!Z.morphAttributes.position,ti=!!Z.morphAttributes.normal,Bt=!!Z.morphAttributes.color,Pi=Sr;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pi=M.toneMapping);let Mr=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Dt=Mr!==void 0?Mr.length:0,rt=ve.get(K),Rh=g.state.lights;if(H===!0&&(ae===!0||E!==z)){let Li=E===z&&K.id===D;Re.setState(K,E,Li)}let Ch=!1;K.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==Rh.state.version||rt.outputColorSpace!==Xe||W.isBatchedMesh&&rt.batching===!1||!W.isBatchedMesh&&rt.batching===!0||W.isInstancedMesh&&rt.instancing===!1||!W.isInstancedMesh&&rt.instancing===!0||W.isSkinnedMesh&&rt.skinning===!1||!W.isSkinnedMesh&&rt.skinning===!0||W.isInstancedMesh&&rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&rt.instancingMorph===!1&&W.morphTexture!==null||rt.envMap!==Qe||K.fog===!0&&rt.fog!==Ae||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Re.numPlanes||rt.numIntersection!==Re.numIntersection)||rt.vertexAlphas!==lt||rt.vertexTangents!==at||rt.morphTargets!==st||rt.morphNormals!==ti||rt.morphColors!==Bt||rt.toneMapping!==Pi||he.isWebGL2===!0&&rt.morphTargetsCount!==Dt)&&(Ch=!0):(Ch=!0,rt.__version=K.version);let ha=rt.currentProgram;Ch===!0&&(ha=Mo(K,F,W));let of=!1,js=!1,Ph=!1,ii=ha.getUniforms(),ua=rt.uniforms;if(oe.useProgram(ha.program)&&(of=!0,js=!0,Ph=!0),K.id!==D&&(D=K.id,js=!0),of||z!==E){ii.setValue(T,"projectionMatrix",E.projectionMatrix),ii.setValue(T,"viewMatrix",E.matrixWorldInverse);let Li=ii.map.cameraPosition;Li!==void 0&&Li.setValue(T,ye.setFromMatrixPosition(E.matrixWorld)),he.logarithmicDepthBuffer&&ii.setValue(T,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ii.setValue(T,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,js=!0,Ph=!0)}if(W.isSkinnedMesh){ii.setOptional(T,W,"bindMatrix"),ii.setOptional(T,W,"bindMatrixInverse");let Li=W.skeleton;Li&&(he.floatVertexTextures?(Li.boneTexture===null&&Li.computeBoneTexture(),ii.setValue(T,"boneTexture",Li.boneTexture,ze)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(ii.setOptional(T,W,"batchingTexture"),ii.setValue(T,"batchingTexture",W._matricesTexture,ze));let Lh=Z.morphAttributes;if((Lh.position!==void 0||Lh.normal!==void 0||Lh.color!==void 0&&he.isWebGL2===!0)&&fe.update(W,Z,ha),(js||rt.receiveShadow!==W.receiveShadow)&&(rt.receiveShadow=W.receiveShadow,ii.setValue(T,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ua.envMap.value=Qe,ua.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),js&&(ii.setValue(T,"toneMappingExposure",M.toneMappingExposure),rt.needsLights&&r2(ua,Ph),Ae&&K.fog===!0&&_e.refreshFogUniforms(ua,Ae),_e.refreshMaterialUniforms(ua,K,X,Q,de),An.upload(T,sf(rt),ua,ze)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(An.upload(T,sf(rt),ua,ze),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ii.setValue(T,"center",W.center),ii.setValue(T,"modelViewMatrix",W.modelViewMatrix),ii.setValue(T,"normalMatrix",W.normalMatrix),ii.setValue(T,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Li=K.uniformsGroups;for(let Dh=0,s2=Li.length;Dh<s2;Dh++)if(he.isWebGL2){let lf=Li[Dh];Fe.update(lf,ha),Fe.bind(lf,ha)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ha}function r2(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function a2(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,F,Z){ve.get(E.texture).__webglTexture=F,ve.get(E.depthTexture).__webglTexture=Z;let K=ve.get(E);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let Z=ve.get(E);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Z=0){A=E,w=F,I=Z;let K=!0,W=null,Ae=!1,Ge=!1;if(E){let Xe=ve.get(E);Xe.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(T.FRAMEBUFFER,null),K=!1):Xe.__webglFramebuffer===void 0?ze.setupRenderTarget(E):Xe.__hasExternalTextures&&ze.rebindTextures(E,ve.get(E.texture).__webglTexture,ve.get(E.depthTexture).__webglTexture);let Qe=E.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ge=!0);let lt=ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(lt[F])?W=lt[F][Z]:W=lt[F],Ae=!0):he.isWebGL2&&E.samples>0&&ze.useMultisampledRTT(E)===!1?W=ve.get(E).__webglMultisampledFramebuffer:Array.isArray(lt)?W=lt[Z]:W=lt,j.copy(E.viewport),_.copy(E.scissor),S=E.scissorTest}else j.copy(U).multiplyScalar(X).floor(),_.copy(V).multiplyScalar(X).floor(),S=te;if(oe.bindFramebuffer(T.FRAMEBUFFER,W)&&he.drawBuffers&&K&&oe.drawBuffers(E,W),oe.viewport(j),oe.scissor(_),oe.setScissorTest(S),Ae){let Xe=ve.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+F,Xe.__webglTexture,Z)}else if(Ge){let Xe=ve.get(E.texture),Qe=F||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Xe.__webglTexture,Z||0,Qe)}D=-1},this.readRenderTargetPixels=function(E,F,Z,K,W,Ae,Ge){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe){oe.bindFramebuffer(T.FRAMEBUFFER,Xe);try{let Qe=E.texture,lt=Qe.format,at=Qe.type;if(lt!==Ii&&Te.convert(lt)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let st=at===ar&&(le.has("EXT_color_buffer_half_float")||he.isWebGL2&&le.has("EXT_color_buffer_float"));if(at!==Er&&Te.convert(at)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_TYPE)&&!(at===Vi&&(he.isWebGL2||le.has("OES_texture_float")||le.has("WEBGL_color_buffer_float")))&&!st){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-K&&Z>=0&&Z<=E.height-W&&T.readPixels(F,Z,K,W,Te.convert(lt),Te.convert(at),Ae)}finally{let Qe=A!==null?ve.get(A).__webglFramebuffer:null;oe.bindFramebuffer(T.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(E,F,Z=0){let K=Math.pow(2,-Z),W=Math.floor(F.image.width*K),Ae=Math.floor(F.image.height*K);ze.setTexture2D(F,0),T.copyTexSubImage2D(T.TEXTURE_2D,Z,0,0,E.x,E.y,W,Ae),oe.unbindTexture()},this.copyTextureToTexture=function(E,F,Z,K=0){let W=F.image.width,Ae=F.image.height,Ge=Te.convert(Z.format),Xe=Te.convert(Z.type);ze.setTexture2D(Z,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Z.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,Z.unpackAlignment),F.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,K,E.x,E.y,W,Ae,Ge,Xe,F.image.data):F.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,K,E.x,E.y,F.mipmaps[0].width,F.mipmaps[0].height,Ge,F.mipmaps[0].data):T.texSubImage2D(T.TEXTURE_2D,K,E.x,E.y,Ge,Xe,F.image),K===0&&Z.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(E,F,Z,K,W=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ae=Math.round(E.max.x-E.min.x),Ge=Math.round(E.max.y-E.min.y),Xe=E.max.z-E.min.z+1,Qe=Te.convert(K.format),lt=Te.convert(K.type),at;if(K.isData3DTexture)ze.setTexture3D(K,0),at=T.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)ze.setTexture2DArray(K,0),at=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,K.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,K.unpackAlignment);let st=T.getParameter(T.UNPACK_ROW_LENGTH),ti=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Bt=T.getParameter(T.UNPACK_SKIP_PIXELS),Pi=T.getParameter(T.UNPACK_SKIP_ROWS),Mr=T.getParameter(T.UNPACK_SKIP_IMAGES),Dt=Z.isCompressedTexture?Z.mipmaps[W]:Z.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,Dt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Dt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,E.min.x),T.pixelStorei(T.UNPACK_SKIP_ROWS,E.min.y),T.pixelStorei(T.UNPACK_SKIP_IMAGES,E.min.z),Z.isDataTexture||Z.isData3DTexture?T.texSubImage3D(at,W,F.x,F.y,F.z,Ae,Ge,Xe,Qe,lt,Dt.data):K.isCompressedArrayTexture?T.compressedTexSubImage3D(at,W,F.x,F.y,F.z,Ae,Ge,Xe,Qe,Dt.data):T.texSubImage3D(at,W,F.x,F.y,F.z,Ae,Ge,Xe,Qe,lt,Dt),T.pixelStorei(T.UNPACK_ROW_LENGTH,st),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ti),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Bt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Pi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Mr),W===0&&K.generateMipmaps&&T.generateMipmap(at),oe.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?ze.setTextureCube(E,0):E.isData3DTexture?ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ze.setTexture2DArray(E,0):ze.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){w=0,I=0,A=null,oe.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Fo?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===Ks?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},I_=class extends Gc{};I_.prototype.isWebGL1Renderer=!0;var N_=class vf{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(t),this.density=i}clone(){return new vf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Vc=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}},U_=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Bu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ni=new P,Wc=class _f{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ni.fromBufferAttribute(this,i),ni.applyMatrix4(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ni.fromBufferAttribute(this,i),ni.applyNormalMatrix(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ni.fromBufferAttribute(this,i),ni.transformDirection(t),this.setXYZ(i,ni.x,ni.y,ni.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Wi(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=ft(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Wi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Wi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Wi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Wi(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=ft(i,this.array),r=ft(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=ft(i,this.array),r=ft(r,this.array),a=ft(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=ft(i,this.array),r=ft(r,this.array),a=ft(a,this.array),s=ft(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[a+s])}return new ui(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _f(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},za=class extends qr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fa,gs=new P,Ba=new P,Ha=new P,Ga=new se,vs=new se,Xc=new mt,Rn=new P,_s=new P,Cn=new P,jc=new se,Sl=new se,qc=new se,zt=class extends ri{constructor(e=new za){if(super(),this.isSprite=!0,this.type="Sprite",Fa===void 0){Fa=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new U_(t,5);Fa.setIndex([0,1,2,0,2,3]),Fa.setAttribute("position",new Wc(i,3,0,!1)),Fa.setAttribute("uv",new Wc(i,2,3,!1))}this.geometry=Fa,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ba.setFromMatrixScale(this.matrixWorld),Xc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ha.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ba.multiplyScalar(-Ha.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;Pn(Rn.set(-.5,-.5,0),Ha,s,Ba,r,a),Pn(_s.set(.5,-.5,0),Ha,s,Ba,r,a),Pn(Cn.set(.5,.5,0),Ha,s,Ba,r,a),jc.set(0,0),Sl.set(1,0),qc.set(1,1);let n=e.ray.intersectTriangle(Rn,_s,Cn,!1,gs);if(n===null&&(Pn(_s.set(-.5,.5,0),Ha,s,Ba,r,a),Sl.set(0,1),n=e.ray.intersectTriangle(Rn,Cn,_s,!1,gs),n===null))return;let o=e.ray.origin.distanceTo(gs);o<e.near||o>e.far||t.push({distance:o,point:gs.clone(),uv:ps.getInterpolation(gs,Rn,_s,Cn,jc,Sl,qc,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Pn(e,t,i,r,a,s){Ga.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(vs.x=s*Ga.x-a*Ga.y,vs.y=a*Ga.x+s*Ga.y):vs.copy(Ga),e.copy(t),e.x+=vs.x,e.y+=vs.y,e.applyMatrix4(Xc)}var O_=class extends yi{constructor(e=null,t=1,i=1,r,a,s,n,o,l=jt,h=jt,u,c){super(null,s,n,o,l,h,r,a,u,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yc=class extends ui{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Va=new mt,Jc=new mt,Ln=[],Zc=new Rr,k_=new mt,xs=new ke,ys=new ba,Dn=class extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,k_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Va),Zc.copy(e.boundingBox).applyMatrix4(Va),this.boundingBox.union(Zc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ba),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Va),ys.copy(e.boundingSphere).applyMatrix4(Va),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let n=0;n<i.length;n++)i[n]=r[s+n]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(i),e.ray.intersectsSphere(ys)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Va),Jc.multiplyMatrices(i,Va),xs.matrixWorld=Jc,xs.raycast(e,Ln);for(let s=0,n=Ln.length;s<n;s++){let o=Ln[s];o.instanceId=a,o.object=this,t.push(o)}Ln.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yc(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new O_(new Float32Array(r*this.count),r,this.count,eu,Vi));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let n=this.geometry.morphTargetsRelative?1:1-s,o=r*e;a[o]=n,a.set(i,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=class extends qr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kc=new mt,El=new tl,In=new ba,Nn=new P,z_=class extends ri{constructor(e=new Ut,t=new Qc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),In.copy(i.boundingSphere),In.applyMatrix4(r),In.radius+=a,e.ray.intersectsSphere(In)===!1)return;Kc.copy(r).invert(),El.copy(e.ray).applyMatrix4(Kc);let n=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=n*n,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,s.start),c=Math.min(l.count,s.start+s.count);for(let d=u,p=c;d<p;d++){let v=l.getX(d);Nn.fromBufferAttribute(h,v),$c(Nn,v,o,r,e,t,this)}}else{let u=Math.max(0,s.start),c=Math.min(h.count,s.start+s.count);for(let d=u,p=c;d<p;d++)Nn.fromBufferAttribute(h,d),$c(Nn,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function $c(e,t,i,r,a,s,n){let o=El.distanceSqToPoint(e);if(o<i){let l=new P;El.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:n})}}var wl=class extends yi{constructor(e,t,i,r,a,s,n,o,l){super(e,t,i,r,a,s,n,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let n=0,o=a-1,l;for(;n<=o;)if(r=Math.floor(n+(o-n)/2),l=i[r]-s,l<0)n=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===s)return r/(a-1);let h=i[r],u=i[r+1]-h,c=(s-h)/u;return(r+c)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),n=t||(a.isVector2?new se:new P);return n.copy(s).sub(a).normalize(),n}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,r=[],a=[],s=[],n=new P,o=new mt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new P)}a[0]=new P,s[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),c=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),c<=l&&i.set(0,0,1),n.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],n),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),n.crossVectors(r[d-1],r[d]),n.length()>Number.EPSILON){n.normalize();let p=Math.acos(Gt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(n,p))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Gt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(n.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Tl=class extends ji{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t=new se){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let n=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(n),l=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=o-this.aX,d=l-this.aY;o=c*h-d*u+this.aX,l=c*u+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},F_=class extends Tl{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Al(){let e=0,t=0,i=0,r=0;function a(s,n,o,l){e=s,t=o,i=-3*s+3*n-2*o-l,r=2*s-2*n+o+l}return{initCatmullRom:function(s,n,o,l,h){a(n,o,h*(o-s),h*(l-n))},initNonuniformCatmullRom:function(s,n,o,l,h,u,c){let d=(n-s)/h-(o-s)/(h+u)+(o-n)/u,p=(o-n)/u-(l-n)/(u+c)+(l-o)/c;d*=u,p*=u,a(n,o,d,p)},calc:function(s){let n=s*s,o=n*s;return e+t*s+i*n+r*o}}}var Un=new P,Rl=new Al,Cl=new Al,Pl=new Al,Ms=class extends ji{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,n=Math.floor(s),o=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/a)+1)*a:o===0&&n===a-1&&(n=a-2,o=1);let l,h;this.closed||n>0?l=r[(n-1)%a]:(Un.subVectors(r[0],r[1]).add(r[0]),l=Un);let u=r[n%a],c=r[(n+1)%a];if(this.closed||n+2<a?h=r[(n+2)%a]:(Un.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Un),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Rl.initNonuniformCatmullRom(l.x,u.x,c.x,h.x,p,v,g),Cl.initNonuniformCatmullRom(l.y,u.y,c.y,h.y,p,v,g),Pl.initNonuniformCatmullRom(l.z,u.z,c.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(l.x,u.x,c.x,h.x,this.tension),Cl.initCatmullRom(l.y,u.y,c.y,h.y,this.tension),Pl.initCatmullRom(l.z,u.z,c.z,h.z,this.tension));return i.set(Rl.calc(o),Cl.calc(o),Pl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ed(e,t,i,r,a){let s=(r-t)*.5,n=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+s+n)*l+(-3*i+3*r-2*s-n)*o+s*e+i}function B_(e,t){let i=1-e;return i*i*t}function H_(e,t){return 2*(1-e)*e*t}function G_(e,t){return e*e*t}function bs(e,t,i,r){return B_(e,t)+H_(e,i)+G_(e,r)}function V_(e,t){let i=1-e;return i*i*i*t}function W_(e,t){let i=1-e;return 3*i*i*e*t}function X_(e,t){return 3*(1-e)*e*e*t}function j_(e,t){return e*e*e*t}function Ss(e,t,i,r,a){return V_(e,t)+W_(e,i)+X_(e,r)+j_(e,a)}var td=class extends ji{constructor(e=new se,t=new se,i=new se,r=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new se){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(Ss(e,r.x,a.x,s.x,n.x),Ss(e,r.y,a.y,s.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},q_=class extends ji{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(Ss(e,r.x,a.x,s.x,n.x),Ss(e,r.y,a.y,s.y,n.y),Ss(e,r.z,a.z,s.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends ji{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Y_=class extends ji{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends ji{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(bs(e,r.x,a.x,s.x),bs(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends ji{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(bs(e,r.x,a.x,s.x),bs(e,r.y,a.y,s.y),bs(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),n=a-s,o=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(ed(n,o.x,l.x,h.x,u.x),ed(n,o.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new se().fromArray(r))}return this}},On=Object.freeze({__proto__:null,ArcCurve:F_,CatmullRomCurve3:Ms,CubicBezierCurve:td,CubicBezierCurve3:q_,EllipseCurve:Tl,LineCurve:id,LineCurve3:Y_,QuadraticBezierCurve:rd,QuadraticBezierCurve3:Ll,SplineCurve:ad}),J_=class extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new On[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,n=this.curves[a],o=n.getLength(),l=o===0?0:1-s/o;return n.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new On[r.type]().fromJSON(r))}return this}},sd=class extends J_{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new id(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new rd(this.currentPoint.clone(),new se(e,t),new se(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let n=new td(this.currentPoint.clone(),new se(e,t),new se(i,r),new se(a,s));return this.curves.push(n),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ad(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,n,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,n,o),this}absellipse(e,t,i,r,a,s,n,o){let l=new Tl(e,t,i,r,a,s,n,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Es=class xf extends Ut{constructor(t=[new se(0,-.5),new se(.5,0),new se(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Gt(a,0,Math.PI*2);let s=[],n=[],o=[],l=[],h=[],u=1/i,c=new P,d=new se,p=new P,v=new P,g=new P,m=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(v)}for(let M=0;M<=i;M++){let x=r+M*u*a,w=Math.sin(x),I=Math.cos(x);for(let A=0;A<=t.length-1;A++){c.x=t[A].x*w,c.y=t[A].y,c.z=t[A].x*I,n.push(c.x,c.y,c.z),d.x=M/i,d.y=A/(t.length-1),o.push(d.x,d.y);let D=l[3*A+0]*w,z=l[3*A+1],j=l[3*A+0]*I;h.push(D,z,j)}}for(let M=0;M<i;M++)for(let x=0;x<t.length-1;x++){let w=x+M*t.length,I=w,A=w+t.length,D=w+t.length+1,z=w+1;s.push(I,A,z),s.push(D,z,A)}this.setIndex(s),this.setAttribute("position",new ot(n,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xf(t.points,t.segments,t.phiStart,t.phiLength)}},kn=class yf extends Ut{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],n=[],o=[],l=[],h=new P,u=new se;n.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,d=3;c<=i;c++,d+=3){let p=r+c/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),n.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(n[d]/t+1)/2,u.y=(n[d+1]/t+1)/2,l.push(u.x,u.y)}for(let c=1;c<=i;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new ot(n,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yf(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Kt=class Mf extends Ut{constructor(t=1,i=1,r=1,a=32,s=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),s=Math.floor(s);let u=[],c=[],d=[],p=[],v=0,g=[],m=r/2,f=0;M(),n===!1&&(t>0&&x(!0),i>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(p,2));function M(){let w=new P,I=new P,A=0,D=(i-t)/r;for(let z=0;z<=s;z++){let j=[],_=z/s,S=_*(i-t)+t;for(let N=0;N<=a;N++){let J=N/a,L=J*l+o,Q=Math.sin(L),X=Math.cos(L);I.x=S*Q,I.y=-_*r+m,I.z=S*X,c.push(I.x,I.y,I.z),w.set(Q,D,X).normalize(),d.push(w.x,w.y,w.z),p.push(J,1-_),j.push(v++)}g.push(j)}for(let z=0;z<a;z++)for(let j=0;j<s;j++){let _=g[j][z],S=g[j+1][z],N=g[j+1][z+1],J=g[j][z+1];u.push(_,S,J),u.push(S,N,J),A+=6}h.addGroup(f,A,0),f+=A}function x(w){let I=v,A=new se,D=new P,z=0,j=w===!0?t:i,_=w===!0?1:-1;for(let N=1;N<=a;N++)c.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),v++;let S=v;for(let N=0;N<=a;N++){let J=N/a*l+o,L=Math.cos(J),Q=Math.sin(J);D.x=j*Q,D.y=m*_,D.z=j*L,c.push(D.x,D.y,D.z),d.push(0,_,0),A.x=L*.5+.5,A.y=Q*.5*_+.5,p.push(A.x,A.y),v++}for(let N=0;N<a;N++){let J=I+N,L=S+N;w===!0?u.push(L,L+1,J):u.push(L+1,L,J),z+=3}h.addGroup(f,z,w===!0?1:2),f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mf(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class bf extends Kt{constructor(t=1,i=1,r=32,a=1,s=!1,n=0,o=Math.PI*2){super(0,t,i,r,a,s,n,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:n,thetaLength:o}}static fromJSON(t){return new bf(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class extends sd{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new sd().fromJSON(r))}return this}},Z_={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=nd(e,0,a,i,!0),n=[];if(!s||s.next===s.prev)return n;let o,l,h,u,c,d,p;if(r&&(s=tx(e,t,s,i)),e.length>80*i){o=h=e[0],l=u=e[1];for(let v=i;v<a;v+=i)c=e[v],d=e[v+1],c<o&&(o=c),d<l&&(l=d),c>h&&(h=c),d>u&&(u=d);p=Math.max(h-o,u-l),p=p!==0?32767/p:0}return ws(s,n,i,o,l,p,0),n}};function nd(e,t,i,r,a){let s,n;if(a===dx(e,t,i,r)>0)for(s=t;s<i;s+=r)n=hd(s,e[s],e[s+1],n);else for(s=i-r;s>=t;s-=r)n=hd(s,e[s],e[s+1],n);return n&&zn(n,n.next)&&(As(n),n=n.next),n}function ta(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(zn(i,i.next)||Et(i.prev,i,i.next)===0)){if(As(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function ws(e,t,i,r,a,s,n){if(!e)return;!n&&s&&nx(e,r,a,s);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,s?K_(e,r,a,s):Q_(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),As(e),e=h.next,o=h.next;continue}if(e=h,e===o){n?n===1?(e=$_(ta(e),t,i),ws(e,t,i,r,a,s,2)):n===2&&ex(e,t,i,r,a,s):ws(ta(e),t,i,r,a,s,1);break}}}function Q_(e){let t=e.prev,i=e,r=e.next;if(Et(t,i,r)>=0)return!1;let a=t.x,s=i.x,n=r.x,o=t.y,l=i.y,h=r.y,u=a<s?a<n?a:n:s<n?s:n,c=o<l?o<h?o:h:l<h?l:h,d=a>s?a>n?a:n:s>n?s:n,p=o>l?o>h?o:h:l>h?l:h,v=r.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=c&&v.y<=p&&ja(a,o,s,l,n,h,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function K_(e,t,i,r){let a=e.prev,s=e,n=e.next;if(Et(a,s,n)>=0)return!1;let o=a.x,l=s.x,h=n.x,u=a.y,c=s.y,d=n.y,p=o<l?o<h?o:h:l<h?l:h,v=u<c?u<d?u:d:c<d?c:d,g=o>l?o>h?o:h:l>h?l:h,m=u>c?u>d?u:d:c>d?c:d,f=Dl(p,v,t,i,r),M=Dl(g,m,t,i,r),x=e.prevZ,w=e.nextZ;for(;x&&x.z>=f&&w&&w.z<=M;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=m&&x!==a&&x!==n&&ja(o,u,l,c,h,d,x.x,x.y)&&Et(x.prev,x,x.next)>=0||(x=x.prevZ,w.x>=p&&w.x<=g&&w.y>=v&&w.y<=m&&w!==a&&w!==n&&ja(o,u,l,c,h,d,w.x,w.y)&&Et(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=m&&x!==a&&x!==n&&ja(o,u,l,c,h,d,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;w&&w.z<=M;){if(w.x>=p&&w.x<=g&&w.y>=v&&w.y<=m&&w!==a&&w!==n&&ja(o,u,l,c,h,d,w.x,w.y)&&Et(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function $_(e,t,i){let r=e;do{let a=r.prev,s=r.next.next;!zn(a,s)&&od(a,r,r.next,s)&&Ts(a,s)&&Ts(s,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(s.i/i|0),As(r),As(r.next),r=e=s),r=r.next}while(r!==e);return ta(r)}function ex(e,t,i,r,a,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&hx(n,o)){let l=ld(n,o);n=ta(n,n.next),l=ta(l,l.next),ws(n,t,i,r,a,s,0),ws(l,t,i,r,a,s,0);return}o=o.next}n=n.next}while(n!==e)}function tx(e,t,i,r){let a=[],s,n,o,l,h;for(s=0,n=t.length;s<n;s++)o=t[s]*r,l=s<n-1?t[s+1]*r:e.length,h=nd(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push(lx(h));for(a.sort(ix),s=0;s<a.length;s++)i=rx(a[s],i);return i}function ix(e,t){return e.x-t.x}function rx(e,t){let i=ax(e,t);if(!i)return t;let r=ld(i,e);return ta(r,r.next),ta(i,i.next)}function ax(e,t){let i=t,r=-1/0,a,s=e.x,n=e.y;do{if(n<=i.y&&n>=i.next.y&&i.next.y!==i.y){let d=i.x+(n-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=s&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===s))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,u=1/0,c;i=a;do s>=i.x&&i.x>=l&&s!==i.x&&ja(n<h?s:r,n,l,h,n<h?r:s,n,i.x,i.y)&&(c=Math.abs(n-i.y)/(s-i.x),Ts(i,e)&&(c<u||c===u&&(i.x>a.x||i.x===a.x&&sx(a,i)))&&(a=i,u=c)),i=i.next;while(i!==o);return a}function sx(e,t){return Et(e.prev,e,t.prev)<0&&Et(t.next,e,e.next)<0}function nx(e,t,i,r){let a=e;do a.z===0&&(a.z=Dl(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,ox(a)}function ox(e){let t,i,r,a,s,n,o,l,h=1;do{for(i=e,e=null,s=null,n=0;i;){for(n++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),s?s.nextZ=a:e=a,a.prevZ=s,s=a;i=r}s.nextZ=null,h*=2}while(n>1);return e}function Dl(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function lx(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function ja(e,t,i,r,a,s,n,o){return(a-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(r-o)>=(i-n)*(t-o)&&(i-n)*(s-o)>=(a-n)*(r-o)}function hx(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ux(e,t)&&(Ts(e,t)&&Ts(t,e)&&cx(e,t)&&(Et(e.prev,e,t.prev)||Et(e,t.prev,t))||zn(e,t)&&Et(e.prev,e,e.next)>0&&Et(t.prev,t,t.next)>0)}function Et(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function zn(e,t){return e.x===t.x&&e.y===t.y}function od(e,t,i,r){let a=Bn(Et(e,t,i)),s=Bn(Et(e,t,r)),n=Bn(Et(i,r,e)),o=Bn(Et(i,r,t));return!!(a!==s&&n!==o||a===0&&Fn(e,i,t)||s===0&&Fn(e,r,t)||n===0&&Fn(i,e,r)||o===0&&Fn(i,t,r))}function Fn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Bn(e){return e>0?1:e<0?-1:0}function ux(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&od(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Ts(e,t){return Et(e.prev,e,e.next)<0?Et(e,t,e.next)>=0&&Et(e,e.prev,t)>=0:Et(e,t,e.prev)<0||Et(e,e.next,t)<0}function cx(e,t){let i=e,r=!1,a=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&a<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function ld(e,t){let i=new Il(e.i,e.x,e.y),r=new Il(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function hd(e,t,i,r){let a=new Il(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function As(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Il(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dx(e,t,i,r){let a=0;for(let s=t,n=i-r;s<i;s+=r)a+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return a}var qa=class Sf{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Sf.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];ud(t),cd(r,t);let n=t.length;i.forEach(ud);for(let l=0;l<i.length;l++)a.push(n),n+=i[l].length,cd(r,i[l]);let o=Z_.triangulate(r,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function ud(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cd(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var px=class Ef extends Ut{constructor(t=new Xa([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];n(h)}this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(s,2)),this.computeVertexNormals();function n(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,c=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,v=i.bevelSize!==void 0?i.bevelSize:p-.1,g=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,M=i.UVGenerator!==void 0?i.UVGenerator:fx,x,w=!1,I,A,D,z;f&&(x=f.getSpacedPoints(u),w=!0,d=!1,I=f.computeFrenetFrames(u,!1),A=new P,D=new P,z=new P),d||(m=0,p=0,v=0,g=0);let j=o.extractPoints(h),_=j.shape,S=j.holes;if(!qa.isClockWise(_)){_=_.reverse();for(let T=0,ge=S.length;T<ge;T++){let le=S[T];qa.isClockWise(le)&&(S[T]=le.reverse())}}let N=qa.triangulateShape(_,S),J=_;for(let T=0,ge=S.length;T<ge;T++){let le=S[T];_=_.concat(le)}function L(T,ge,le){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(ge,le)}let Q=_.length,X=N.length;function re(T,ge,le){let he,oe,Ue,ve=T.x-ge.x,ze=T.y-ge.y,$e=le.x-T.x,et=le.y-T.y,R=ve*ve+ze*ze,b=ve*et-ze*$e;if(Math.abs(b)>Number.EPSILON){let G=Math.sqrt(R),ie=Math.sqrt($e*$e+et*et),_e=ge.x-ze/G,ue=ge.y+ve/G,qe=le.x-et/ie,Re=le.y+$e/ie,O=((qe-_e)*et-(Re-ue)*$e)/(ve*et-ze*$e);he=_e+ve*O-T.x,oe=ue+ze*O-T.y;let $=he*he+oe*oe;if($<=2)return new se(he,oe);Ue=Math.sqrt($/2)}else{let G=!1;ve>Number.EPSILON?$e>Number.EPSILON&&(G=!0):ve<-Number.EPSILON?$e<-Number.EPSILON&&(G=!0):Math.sign(ze)===Math.sign(et)&&(G=!0),G?(he=-ze,oe=ve,Ue=Math.sqrt(R)):(he=ve,oe=ze,Ue=Math.sqrt(R/2))}return new se(he/Ue,oe/Ue)}let Y=[];for(let T=0,ge=J.length,le=ge-1,he=T+1;T<ge;T++,le++,he++)le===ge&&(le=0),he===ge&&(he=0),Y[T]=re(J[T],J[le],J[he]);let U=[],V,te=Y.concat();for(let T=0,ge=S.length;T<ge;T++){let le=S[T];V=[];for(let he=0,oe=le.length,Ue=oe-1,ve=he+1;he<oe;he++,Ue++,ve++)Ue===oe&&(Ue=0),ve===oe&&(ve=0),V[he]=re(le[he],le[Ue],le[ve]);U.push(V),te=te.concat(V)}for(let T=0;T<m;T++){let ge=T/m,le=p*Math.cos(ge*Math.PI/2),he=v*Math.sin(ge*Math.PI/2)+g;for(let oe=0,Ue=J.length;oe<Ue;oe++){let ve=L(J[oe],Y[oe],he);xe(ve.x,ve.y,-le)}for(let oe=0,Ue=S.length;oe<Ue;oe++){let ve=S[oe];V=U[oe];for(let ze=0,$e=ve.length;ze<$e;ze++){let et=L(ve[ze],V[ze],he);xe(et.x,et.y,-le)}}}let me=v+g;for(let T=0;T<Q;T++){let ge=d?L(_[T],te[T],me):_[T];w?(D.copy(I.normals[0]).multiplyScalar(ge.x),A.copy(I.binormals[0]).multiplyScalar(ge.y),z.copy(x[0]).add(D).add(A),xe(z.x,z.y,z.z)):xe(ge.x,ge.y,0)}for(let T=1;T<=u;T++)for(let ge=0;ge<Q;ge++){let le=d?L(_[ge],te[ge],me):_[ge];w?(D.copy(I.normals[T]).multiplyScalar(le.x),A.copy(I.binormals[T]).multiplyScalar(le.y),z.copy(x[T]).add(D).add(A),xe(z.x,z.y,z.z)):xe(le.x,le.y,c/u*T)}for(let T=m-1;T>=0;T--){let ge=T/m,le=p*Math.cos(ge*Math.PI/2),he=v*Math.sin(ge*Math.PI/2)+g;for(let oe=0,Ue=J.length;oe<Ue;oe++){let ve=L(J[oe],Y[oe],he);xe(ve.x,ve.y,c+le)}for(let oe=0,Ue=S.length;oe<Ue;oe++){let ve=S[oe];V=U[oe];for(let ze=0,$e=ve.length;ze<$e;ze++){let et=L(ve[ze],V[ze],he);w?xe(et.x,et.y+x[u-1].y,x[u-1].x+le):xe(et.x,et.y,c+le)}}}H(),ae();function H(){let T=a.length/3;if(d){let ge=0,le=Q*ge;for(let he=0;he<X;he++){let oe=N[he];Ce(oe[2]+le,oe[1]+le,oe[0]+le)}ge=u+m*2,le=Q*ge;for(let he=0;he<X;he++){let oe=N[he];Ce(oe[0]+le,oe[1]+le,oe[2]+le)}}else{for(let ge=0;ge<X;ge++){let le=N[ge];Ce(le[2],le[1],le[0])}for(let ge=0;ge<X;ge++){let le=N[ge];Ce(le[0]+Q*u,le[1]+Q*u,le[2]+Q*u)}}r.addGroup(T,a.length/3-T,0)}function ae(){let T=a.length/3,ge=0;de(J,ge),ge+=J.length;for(let le=0,he=S.length;le<he;le++){let oe=S[le];de(oe,ge),ge+=oe.length}r.addGroup(T,a.length/3-T,1)}function de(T,ge){let le=T.length;for(;--le>=0;){let he=le,oe=le-1;oe<0&&(oe=T.length-1);for(let Ue=0,ve=u+m*2;Ue<ve;Ue++){let ze=Q*Ue,$e=Q*(Ue+1),et=ge+he+ze,R=ge+oe+ze,b=ge+oe+$e,G=ge+he+$e;ye(et,R,b,G)}}}function xe(T,ge,le){l.push(T),l.push(ge),l.push(le)}function Ce(T,ge,le){Pe(T),Pe(ge),Pe(le);let he=a.length/3,oe=M.generateTopUV(r,a,he-3,he-2,he-1);Ve(oe[0]),Ve(oe[1]),Ve(oe[2])}function ye(T,ge,le,he){Pe(T),Pe(ge),Pe(he),Pe(ge),Pe(le),Pe(he);let oe=a.length/3,Ue=M.generateSideWallUV(r,a,oe-6,oe-3,oe-2,oe-1);Ve(Ue[0]),Ve(Ue[1]),Ve(Ue[3]),Ve(Ue[1]),Ve(Ue[2]),Ve(Ue[3])}function Pe(T){a.push(l[T*3+0]),a.push(l[T*3+1]),a.push(l[T*3+2])}function Ve(T){s.push(T.x),s.push(T.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return mx(i,r,t)}static fromJSON(t,i){let r=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=i[t.shapes[s]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new On[a.type]().fromJSON(a)),new Ef(r,t.options)}},fx={generateTopUV:function(e,t,i,r,a){let s=t[i*3],n=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],u=t[a*3+1];return[new se(s,n),new se(o,l),new se(h,u)]},generateSideWallUV:function(e,t,i,r,a,s){let n=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],u=t[r*3+1],c=t[r*3+2],d=t[a*3],p=t[a*3+1],v=t[a*3+2],g=t[s*3],m=t[s*3+1],f=t[s*3+2];return Math.abs(o-u)<Math.abs(n-h)?[new se(n,1-l),new se(h,1-c),new se(d,1-v),new se(g,1-f)]:[new se(o,1-l),new se(u,1-c),new se(p,1-v),new se(m,1-f)]}};function mx(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let s=e[r];i.shapes.push(s.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var gx=class wf extends Ut{constructor(t=.5,i=1,r=32,a=1,s=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:n},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],u=[],c=t,d=(i-t)/a,p=new P,v=new se;for(let g=0;g<=a;g++){for(let m=0;m<=r;m++){let f=s+m/r*n;p.x=c*Math.cos(f),p.y=c*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),v.x=(p.x/i+1)/2,v.y=(p.y/i+1)/2,u.push(v.x,v.y)}c+=d}for(let g=0;g<a;g++){let m=g*(r+1);for(let f=0;f<r;f++){let M=f+m,x=M,w=M+r+1,I=M+r+2,A=M+1;o.push(x,w,A),o.push(w,I,A)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Nl=class Tf extends Ut{constructor(t=new Xa([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],s=[],n=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(s,3)),this.setAttribute("uv",new ot(n,2));function h(u){let c=a.length/3,d=u.extractPoints(i),p=d.shape,v=d.holes;qa.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=v.length;m<f;m++){let M=v[m];qa.isClockWise(M)===!0&&(v[m]=M.reverse())}let g=qa.triangulateShape(p,v);for(let m=0,f=v.length;m<f;m++){let M=v[m];p=p.concat(M)}for(let m=0,f=p.length;m<f;m++){let M=p[m];a.push(M.x,M.y,0),s.push(0,0,1),n.push(M.x,M.y)}for(let m=0,f=g.length;m<f;m++){let M=g[m],x=M[0]+c,w=M[1]+c,I=M[2]+c;r.push(x,w,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return vx(i,t)}static fromJSON(t,i){let r=[];for(let a=0,s=t.shapes.length;a<s;a++){let n=i[t.shapes[a]];r.push(n)}return new Tf(r,t.curveSegments)}};function vx(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Ur=class Af extends Ut{constructor(t=1,i=32,r=16,a=0,s=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:s,thetaStart:n,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(n+o,Math.PI),h=0,u=[],c=new P,d=new P,p=[],v=[],g=[],m=[];for(let f=0;f<=r;f++){let M=[],x=f/r,w=0;f===0&&n===0?w=.5/i:f===r&&l===Math.PI&&(w=-.5/i);for(let I=0;I<=i;I++){let A=I/i;c.x=-t*Math.cos(a+A*s)*Math.sin(n+x*o),c.y=t*Math.cos(n+x*o),c.z=t*Math.sin(a+A*s)*Math.sin(n+x*o),v.push(c.x,c.y,c.z),d.copy(c).normalize(),g.push(d.x,d.y,d.z),m.push(A+w,1-x),M.push(h++)}u.push(M)}for(let f=0;f<r;f++)for(let M=0;M<i;M++){let x=u[f][M+1],w=u[f][M],I=u[f+1][M],A=u[f+1][M+1];(f!==0||n>0)&&p.push(x,w,A),(f!==r-1||l<Math.PI)&&p.push(w,I,A)}this.setIndex(p),this.setAttribute("position",new ot(v,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Af(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_i=class Rf extends Ut{constructor(t=1,i=.4,r=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:s},r=Math.floor(r),a=Math.floor(a);let n=[],o=[],l=[],h=[],u=new P,c=new P,d=new P;for(let p=0;p<=r;p++)for(let v=0;v<=a;v++){let g=v/a*s,m=p/r*Math.PI*2;c.x=(t+i*Math.cos(m))*Math.cos(g),c.y=(t+i*Math.cos(m))*Math.sin(g),c.z=i*Math.sin(m),o.push(c.x,c.y,c.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),d.subVectors(c,u).normalize(),l.push(d.x,d.y,d.z),h.push(v/a),h.push(p/r)}for(let p=1;p<=r;p++)for(let v=1;v<=a;v++){let g=(a+1)*p+v-1,m=(a+1)*(p-1)+v-1,f=(a+1)*(p-1)+v,M=(a+1)*p+v;n.push(g,m,M),n.push(m,f,M)}this.setIndex(n),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Rs=class Cf extends Ut{constructor(t=new Ll(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),i=64,r=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:s};let n=t.computeFrenetFrames(i,s);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let o=new P,l=new P,h=new se,u=new P,c=[],d=[],p=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(p,2));function g(){for(let x=0;x<i;x++)m(x);m(s===!1?i:0),M(),f()}function m(x){u=t.getPointAt(x/i,u);let w=n.normals[x],I=n.binormals[x];for(let A=0;A<=a;A++){let D=A/a*Math.PI*2,z=Math.sin(D),j=-Math.cos(D);l.x=j*w.x+z*I.x,l.y=j*w.y+z*I.y,l.z=j*w.z+z*I.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+r*l.x,o.y=u.y+r*l.y,o.z=u.z+r*l.z,c.push(o.x,o.y,o.z)}}function f(){for(let x=1;x<=i;x++)for(let w=1;w<=a;w++){let I=(a+1)*(x-1)+(w-1),A=(a+1)*x+(w-1),D=(a+1)*x+w,z=(a+1)*(x-1)+w;v.push(I,A,z),v.push(A,D,z)}}function M(){for(let x=0;x<=i;x++)for(let w=0;w<=a;w++)h.x=x/i,h.y=w/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Cf(new On[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},_x=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Iu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xx=class extends Be{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Hn(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function yx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Gn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let s;i:{r:if(!(e<r)){for(let n=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===n)break;if(a=r,r=t[++i],e<r)break t}s=t.length;break i}if(!(e>=a)){let n=t[1];e<n&&(i=2,a=n);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}s=i,i=0;break i}break e}for(;i<s;){let n=i+s>>>1;e<t[n]?s=n:i=n+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mx=class extends Gn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,n=r[a],o=r[s];if(n===void 0)switch(this.getSettings_().endingStart){case Lu:a=e,n=2*t-i;break;case Du:a=r.length-2,n=t+r[a]-r[a+1];break;default:a=e,n=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Lu:s=e,o=2*i-t;break;case Du:s=1,o=i+r[1]-r[0];break;default:s=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this._offsetPrev,u=this._offsetNext,c=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),v=p*p,g=v*p,m=-c*g+2*c*v-c*p,f=(1+c)*g+(-1.5-2*c)*v+(-.5+c)*p+1,M=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let w=0;w!==n;++w)a[w]=m*s[h+w]+f*s[l+w]+M*s[o+w]+x*s[u+w];return a}},bx=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=(i-t)/(r-t),u=1-h;for(let c=0;c!==n;++c)a[c]=s[l+c]*u+s[o+c]*h;return a}},Sx=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hn(t,this.TimeBufferType),this.values=Hn(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hn(e.times,Array),values:Hn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let n=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==a;n++){let o=i[n];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(r!==void 0&&yx(r))for(let n=0,o=r.length;n!==o;++n){let l=r[n];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zo,a=e.length-1,s=1;for(let n=1;n<a;++n){let o=!1,l=e[n],h=e[n+1];if(l!==h&&(n!==1||l!==e[0]))if(r)o=!0;else{let u=n*i,c=u-i,d=u+i;for(let p=0;p!==i;++p){let v=t[u+p];if(v!==t[c+p]||v!==t[d+p]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let u=n*i,c=s*i;for(let d=0;d!==i;++d)t[c+d]=t[u+d]}++s}}if(a>0){e[s]=e[a];for(let n=a*i,o=s*i,l=0;l!==i;++l)t[o+l]=t[n+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};dr.prototype.TimeBufferType=Float32Array,dr.prototype.ValueBufferType=Float32Array,dr.prototype.DefaultInterpolation=Qs;var Cs=class extends dr{};Cs.prototype.ValueTypeName="bool",Cs.prototype.ValueBufferType=Array,Cs.prototype.DefaultInterpolation=Zs,Cs.prototype.InterpolantFactoryMethodLinear=void 0,Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ex=class extends dr{};Ex.prototype.ValueTypeName="color";var wx=class extends dr{};wx.prototype.ValueTypeName="number";var Tx=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(i-t)/(r-t),l=e*n;for(let h=l+n;l!==h;l+=4)bi.slerpFlat(a,0,s,l-n,s,l,o);return a}},Ul=class extends dr{InterpolantFactoryMethodLinear(e){return new Tx(this.times,this.values,this.getValueSize(),e)}};Ul.prototype.ValueTypeName="quaternion",Ul.prototype.DefaultInterpolation=Qs,Ul.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends dr{};Ps.prototype.ValueTypeName="string",Ps.prototype.ValueBufferType=Array,Ps.prototype.DefaultInterpolation=Zs,Ps.prototype.InterpolantFactoryMethodLinear=void 0,Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ax=class extends dr{};Ax.prototype.ValueTypeName="vector";var Rx=class{constructor(e,t,i){let r=this,a=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){n++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,n),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,n),s===n&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,c=l.length;u<c;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Cx=new Rx,Px=class{constructor(e){this.manager=e!==void 0?e:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Px.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ol=class extends ri{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},dd=class extends Ol{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kl=new mt,pd=new P,fd=new P,md=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gd=new mt,Ls=new P,zl=new P,Lx=class extends md{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ls),zl.copy(i.position),zl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zl),i.updateMatrixWorld(),r.makeTranslation(-Ls.x,-Ls.y,-Ls.z),gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd)}},Ds=class extends Ol{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Lx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dx=class extends md{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vd=class extends Ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new Dx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ix=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_d(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=_d();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function _d(){return(typeof performance>"u"?Date:performance).now()}var Fl="\\[\\]\\.:\\/",Nx=new RegExp("["+Fl+"]","g"),Bl="[^"+Fl+"]",Ux="[^"+Fl.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",Bl),kx=/(WCOD+)?/.source.replace("WCOD",Ux),zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),Fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),Bx=new RegExp("^"+Ox+kx+zx+Fx+"$"),Hx=["material","materials","bones","map"],Gx=class{constructor(e,t,i){let r=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class ls{constructor(t,i,r){this.path=i,this.parsedPath=r||ls.parseTrackName(i),this.node=ls.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ls.Composite(t,i,r):new ls(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(t){let i=Bx.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);Hx.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=ls.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let n=t[a];if(n===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Gx,Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray],Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n2=new Float32Array(1),xd=new mt,Vx=class{constructor(e,t,i=0,r=1/0){this.ray=new tl(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(e,t=!0,i=[]){return Hl(e,this,i,t),i.sort(yd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Hl(e[r],this,i,t);return i.sort(yd),i}};function yd(e,t){return e.distance-t.distance}function Hl(e,t,i,r){if(e.layers.test(t.layers)&&e.raycast(t,i),r===!0){let a=e.children;for(let s=0,n=a.length;s<n;s++)Hl(a[s],t,i,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eo}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eo);var Md={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Ya=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Wx=new fl(-1,1,1,-1,0,1),Xx=class extends Ut{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},jx=new Xx,Gl=class{constructor(e){this._mesh=new ke(jx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Wx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},qx=class extends Ya{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof si?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ms.clone(e.uniforms),this.material=new si({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Gl(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},bd=class extends Ya{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,n;this.inverse?(s=0,n=1):(s=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Yx=class extends Ya{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Jx=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new se);this._width=i.width,this._height=i.height,t=new Mi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ar}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qx(Md),this.copyPass.material.blending=rr,this.clock=new Ix}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let n=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}bd!==void 0&&(s instanceof bd?i=!0:s instanceof Yx&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Zx=class extends Ya{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ye}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}},Qx={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Vl=class Nh extends Ya{constructor(t,i,r,a){super(),this.strength=i!==void 0?i:1,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new se(t.x,t.y):new se(256,256),this.clearColor=new Ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Mi(s,n,{type:ar}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new Mi(s,n,{type:ar});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Mi(s,n,{type:ar});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),n=Math.round(n/2)}let o=Qx;this.highPassUniforms=ms.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new si({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new se(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Md;this.copyUniforms=ms.clone(u.uniforms),this.blendMaterial=new si({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:br,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ye,this.oldClearAlpha=1,this.basic=new hi,this.fsQuad=new Gl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(r,a),this.renderTargetsVertical[s].setSize(r,a),this.separableBlurMaterials[s].uniforms.invSize.value=new se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let n=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Nh.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Nh.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=n}getSeperableBlurMaterial(t){let i=[];for(let r=0;r<t;r++)i.push(.39894*Math.exp(-.5*r*r/(t*t))/t);return new si({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new si({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Vl.BlurDirectionX=new se(1,0),Vl.BlurDirectionY=new se(0,1);var Kx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},$x=class extends Ya{constructor(){super();let e=Kx;this.uniforms=ms.clone(e.uniforms),this.material=new _x({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Gl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},yt=(e,t)=>{let i=window.__mkCanvas?window.__mkCanvas(e,t):document.createElement("canvas");return i.width=e,i.height=t,i};function Ei(e=1){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}var Ja='"Dela Gothic One","Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif',Sd='"Zen Antique","Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif';function Ft(e,{repeat:t,srgb:i=!0,aniso:r=4}={}){let a=new wl(e);return i&&(a.colorSpace=mi),a.anisotropy=r,t&&(a.wrapS=a.wrapT=Js,a.repeat.set(t[0],t[1])),a}function Is(e="#6b4326",t="#3a2314",i=3,r=256,a=256,s){let n=yt(r,a),o=n.getContext("2d"),l=Ei(i);o.fillStyle=e,o.fillRect(0,0,r,a);for(let h=0;h<70;h++){let u=l()*a,c=.05+l()*.18;o.strokeStyle=l()<.5?t:"rgba(255,220,170,.35)",o.globalAlpha=c,o.lineWidth=.6+l()*2.2,o.beginPath();for(let d=0;d<=r;d+=8)o.lineTo(d,u+Math.sin(d*.02+h)*3+Math.sin(d*.07+h*3)*1.2);o.stroke()}for(let h=0;h<6;h++){let u=l()*r,c=l()*a;o.globalAlpha=.35,o.fillStyle=t,o.beginPath(),o.ellipse(u,c,3+l()*5,2+l()*2,0,0,7),o.fill()}return o.globalAlpha=1,Ft(n,{repeat:s})}function ey(e=5){let t=yt(128,256),i=t.getContext("2d"),r=Ei(e);i.fillStyle="#c8321b",i.fillRect(0,0,128,256);for(let a=0;a<260;a++)i.globalAlpha=.06+r()*.1,i.fillStyle=r()<.6?"#7a1708":"#f0603e",i.fillRect(r()*128,r()*256,1+r()*3,2+r()*14);for(let a=0;a<20;a++)i.globalAlpha=.25,i.fillStyle="#4a2a1a",i.beginPath(),i.ellipse(r()*128,r()*256,1+r()*4,1+r()*7,0,0,7),i.fill();return i.globalAlpha=1,Ft(t)}function Za(e,t,i=7,r=256,a=6e3,s,n=[1,3]){let o=yt(r,r),l=o.getContext("2d"),h=Ei(i);l.fillStyle=e,l.fillRect(0,0,r,r);for(let u=0;u<a;u++){l.globalAlpha=.25+h()*.6,l.fillStyle=t[h()*t.length|0];let c=n[0]+h()*(n[1]-n[0]);l.beginPath(),l.ellipse(h()*r,h()*r,c,c*(.6+h()*.5),h()*3,0,7),l.fill()}return l.globalAlpha=1,Ft(o,{repeat:s})}function Vn(e="rgba(255,220,160,1)",t="rgba(255,140,60,.35)"){let i=yt(128,128),r=i.getContext("2d"),a=r.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return a.addColorStop(0,e),a.addColorStop(.25,t),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,128,128),Ft(i)}function Ed(e="red",t="祭"){let i=yt(512,256),r=i.getContext("2d"),a=e==="red"?"#d8361c":e==="white"?"#f3e6c8":"#f0c040";r.fillStyle=a,r.fillRect(0,0,512,256);let s=r.createLinearGradient(0,0,0,256);s.addColorStop(0,"rgba(0,0,0,.25)"),s.addColorStop(.5,"rgba(255,255,255,.08)"),s.addColorStop(1,"rgba(0,0,0,.25)"),r.fillStyle=s,r.fillRect(0,0,512,256),r.strokeStyle="rgba(60,20,10,.35)",r.lineWidth=2;for(let n=10;n<256;n+=14)r.beginPath(),r.moveTo(0,n),r.lineTo(512,n),r.stroke();r.fillStyle=e==="red"?"#1d1008":"#c22a14",r.font=`${t.length>1?70:120}px ${Ja}`,r.textAlign="center",r.textBaseline="middle";for(let n of[.25,.75])t.length>1?[...t].forEach((o,l)=>r.fillText(o,n*512,256/2+(l-(t.length-1)/2)*72)):r.fillText(t,n*512,256/2+6);return Ft(i)}function wd(e){let t=yt(64,64),i=t.getContext("2d"),r=i.createLinearGradient(0,0,0,64);return r.addColorStop(0,"#552"),r.addColorStop(.5,e==="red"?"#ff7a3a":"#ffd890"),r.addColorStop(1,"#552"),i.fillStyle=r,i.fillRect(0,0,64,64),Ft(t)}function Td(e=["#d23a24","#f6ecd6"],t=8,i=!0,r=256){let a=yt(r,r),s=a.getContext("2d"),n=r/t;for(let o=0;o<t;o++)s.fillStyle=e[o%e.length],i?s.fillRect(o*n,0,n,r):s.fillRect(0,o*n,r,n);s.globalAlpha=.12;for(let o=0;o<400;o++)s.fillStyle="#000",s.fillRect(Math.random()*r,Math.random()*r,1,1);return s.globalAlpha=1,Ft(a)}function ty(e,t="#1f3a7a"){let i=yt(512,256),r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,256),r.fillStyle="rgba(255,255,255,.06)";for(let s=0;s<1600;s++)r.fillRect(Math.random()*512,Math.random()*256,2,1);r.fillStyle="#f6ecd6",r.font=`${e.length>2?120:150}px ${Ja}`,r.textAlign="center",r.textBaseline="middle";let a=e.length;[...e].forEach((s,n)=>r.fillText(s,512*(n+.5)/a,256*.52)),r.fillStyle="rgba(0,0,0,.55)";for(let s=1;s<a;s++)r.fillRect(512*s/a-2,256*.25,4,256);return Ft(i)}function Qa(e,{bg:t="#1a120c",fg:i="#e7c66a",vertical:r=!0,w:a=128,h:s=256,size:n=72,border:o="#c9a24a"}={}){let l=yt(a,s),h=l.getContext("2d");h.fillStyle=t,h.fillRect(0,0,a,s),h.strokeStyle=o,h.lineWidth=6,h.strokeRect(6,6,a-12,s-12),h.fillStyle=i,h.font=`${n}px ${Ja}`,h.textAlign="center",h.textBaseline="middle";let u=[...e];return r?u.forEach((c,d)=>h.fillText(c,a/2,s/2+(d-(u.length-1)/2)*n*1.05)):h.fillText(e,a/2,s/2+4),Ft(l)}function iy(){let e=yt(256,256),t=e.getContext("2d");t.fillStyle="#e9dcbc",t.fillRect(0,0,256,256);let i=t.createRadialGradient(256/2,256*.6,10,256/2,256*.6,256*.7);i.addColorStop(0,"rgba(255,190,110,.55)"),i.addColorStop(1,"rgba(120,70,30,.2)"),t.fillStyle=i,t.fillRect(0,0,256,256),t.fillStyle="#4a2b17";for(let r=0;r<=8;r++)t.fillRect(r*256/8-3,0,6,256);for(let r=0;r<=10;r++)t.fillRect(0,r*256/10-3,256,6);return t.fillRect(0,0,12,256),t.fillRect(244,0,12,256),t.fillRect(0,0,256,12),t.fillRect(0,244,256,12),Ft(e)}var ry={koaka:["#e8401f","#ff9a63"],kuro:["#1b1b22","#55556a"],kin:["#e8c02c","#fff2a8"],shiro:["#f4f1ea","#c9c4b8"],daidai:["#f06a14","#ffae70"],ao:["#3a6fd0","#9cc0ff"],momo:["#f38fb4","#ffd0e0"],murasaki:["#7b3fb0","#c39be6"],gin:["#a9b2bd","#e6ecf2"],sarasa:["#f4f1ea","#e8401f"]};function Wl(e,t,i,r,a,s=!1){let n=ry[a];if(e.save(),e.translate(t,i),s&&e.scale(-1,1),e.scale(r,r),e.fillStyle=n[1],e.globalAlpha=.9,e.beginPath(),e.moveTo(-18,0),e.quadraticCurveTo(-40,-22,-46,-14),e.quadraticCurveTo(-34,0,-46,14),e.quadraticCurveTo(-40,22,-18,0),e.fill(),e.globalAlpha=1,e.fillStyle=n[0],e.beginPath(),e.ellipse(0,0,24,14,0,0,7),e.fill(),a==="kin"){e.fillStyle="#fffbe0";for(let[l,h]of[[-8,-5],[4,-7],[12,2],[-2,5]])e.beginPath(),e.moveTo(l,h-3),e.lineTo(l+1,h),e.lineTo(l,h+3),e.lineTo(l-1,h),e.closePath(),e.fill()}a==="sarasa"&&(e.fillStyle="#e8401f",e.beginPath(),e.ellipse(-6,-4,9,7,.3,0,7),e.ellipse(10,4,7,6,0,0,7),e.fill()),(a==="shiro"||a==="gin")&&(e.strokeStyle="rgba(0,0,0,.35)",e.lineWidth=1.2,e.beginPath(),e.ellipse(0,0,24,14,0,0,7),e.stroke()),e.fillStyle=n[1],e.beginPath(),e.moveTo(-4,-12),e.quadraticCurveTo(4,-24,10,-12),e.fill(),e.fillStyle="#fff";let o=a==="kuro";e.beginPath(),e.arc(13,-4,o?5:3.5,0,7),e.fill(),e.fillStyle="#111",e.beginPath(),e.arc(14,-4,o?3:2,0,7),e.fill(),e.restore()}function Ad(e,t,i,r){e.save(),e.fillStyle="#1d1008",e.textAlign="center",e.textBaseline="middle",[["あかい",0,-.06],["きんぎょ",38,.05],["ほしい",76,-.04]].forEach(([a,s,n])=>{e.font=`${30*r}px ${Ja}`;let o=[...a],l=30*r;o.forEach((h,u)=>{e.save(),e.translate(t+(u-(o.length-1)/2)*l*1.02,i+s*r+(u%2?3:-2)*r),e.rotate(n+(u%2?.12:-.1)),e.fillText(h,0,0),e.restore()})}),e.font=`${17*r}px ${Ja}`,e.textAlign="right",e.fillText("きつね",t+92*r,i+116*r),e.fillStyle="#7a2a12";for(let[a,s,n]of[[t-84*r,i+114*r,6],[t-93*r,i+104*r,3.4],[t-84*r,i+100*r,3.4],[t-75*r,i+104*r,3.4]])e.beginPath(),e.arc(a,s,n*r,0,7),e.fill();e.restore()}function ay(e,t){let i=yt(256,224),r=i.getContext("2d");r.beginPath(),r.moveTo(20,70),r.lineTo(256/2,12),r.lineTo(236,70),r.lineTo(236,212),r.lineTo(20,212),r.closePath(),r.fillStyle="#d9b27a",r.fill(),r.save(),r.clip();let a=Ei(11+e);for(let s=0;s<40;s++){r.globalAlpha=.12,r.strokeStyle=a()<.5?"#8a5f30":"#f2d7a8",r.lineWidth=1+a()*2,r.beginPath();let n=a()*224;r.moveTo(0,n),r.bezierCurveTo(256*.3,n+4,256*.6,n-4,256,n+2),r.stroke()}return r.globalAlpha=1,r.restore(),r.lineWidth=5,r.strokeStyle="#7a5428",r.stroke(),r.fillStyle="#3a2314",r.beginPath(),r.arc(256/2,46,6,0,7),r.fill(),t&&(e<3?Wl(r,256/2,140,2.2,["kin","kuro","koaka"][e]):Ad(r,256/2,82,1)),Ft(i)}function sy(){let e=yt(256,224),t=e.getContext("2d");return t.beginPath(),t.moveTo(20,70),t.lineTo(256/2,12),t.lineTo(236,70),t.lineTo(236,212),t.lineTo(20,212),t.closePath(),t.fillStyle="#c99d62",t.fill(),t.lineWidth=5,t.strokeStyle="#7a5428",t.stroke(),t.fillStyle="#3a2314",t.beginPath(),t.arc(256/2,46,6,0,7),t.fill(),t.fillStyle="rgba(60,30,10,.5)",t.font=`22px ${Sd}`,t.textAlign="center",t.fillText("奉納",256/2,150),Ft(e)}function ny(e){let t=yt(192,104),i=t.getContext("2d");return i.fillStyle=e==="shiro"||e==="gin"||e==="sarasa"?"#5d8fa8":"#efe2c2",i.fillRect(0,0,192,104),i.strokeStyle="#7a5428",i.lineWidth=6,i.strokeRect(3,3,186,98),Wl(i,192/2+12,104/2,1.55,e),Ft(t)}function oy(){let e=yt(512,512),t=e.getContext("2d"),i=512/2;t.fillStyle="#e8d6ad",t.fillRect(0,0,512,512);let r=t.createRadialGradient(i,i,10,i,i,i);r.addColorStop(0,"rgba(255,255,255,.15)"),r.addColorStop(.85,"rgba(120,80,40,.12)"),r.addColorStop(1,"rgba(80,40,10,.5)"),t.fillStyle=r,t.fillRect(0,0,512,512),t.fillStyle="#c42a17";for(let a=0;a<3;a++)t.save(),t.translate(i,i),t.rotate(a*Math.PI*2/3),t.beginPath(),t.arc(0,-60,48,0,7),t.fill(),t.beginPath(),t.arc(0,-60,48,Math.PI*.5,Math.PI*1.5,!0),t.quadraticCurveTo(-120,-10,-40,80),t.quadraticCurveTo(-70,0,0,-12),t.fill(),t.restore();return Ft(e)}function ly(){return yt(256,256)}function Wn(e,t,i=0,r=!1,a=!1,s="#f4d7d9"){typeof s=="number"&&(s="#"+s.toString(16).padStart(6,"0"));let n=e.getContext("2d"),o=e.width,l=o/100;n.clearRect(0,0,o,o),n.fillStyle=s,n.fillRect(0,0,o,o);let h=Ei(5);for(let c=0;c<500;c++)n.globalAlpha=.18,n.fillStyle=h()<.5?"#fff":"#c9a0a6",n.fillRect(h()*o,h()*o,2,2);n.globalAlpha=1;let u=(c=0)=>{n.beginPath();for(let d of t.lines)d.forEach(([p,v],g)=>g?n.lineTo(p*l+c,v*l+c):n.moveTo(p*l+c,v*l+c))};if(a&&(u(),n.fillStyle="#2a1a12",n.fill()),n.lineCap=n.lineJoin="round",u(1.5),n.strokeStyle="rgba(255,255,255,.7)",n.lineWidth=4,n.stroke(),u(),n.strokeStyle="rgba(120,70,60,.85)",n.lineWidth=5,n.stroke(),i>0){let c=t.len,d=i*c;n.beginPath();e:for(let p of t.lines)for(let v=0;v<p.length;v++){if(v===0){n.moveTo(p[0][0]*l,p[0][1]*l);continue}let[g,m]=p[v-1],[f,M]=p[v],x=Math.hypot(f-g,M-m);if(d<=x){let w=d/x;n.lineTo((g+(f-g)*w)*l,(m+(M-m)*w)*l);break e}n.lineTo(f*l,M*l),d-=x}n.strokeStyle="#fffbe8",n.lineWidth=7,n.shadowColor="#fff6c8",n.shadowBlur=10,n.stroke(),n.shadowBlur=0}if(r){n.strokeStyle="#5a2e26",n.lineWidth=3;let c=Ei(9);for(let d=0;d<4;d++){n.beginPath();let p=50*l,v=50*l;n.moveTo(p,v);for(let g=0;g<6;g++)p+=(c()-.5)*60+(d%2?22:-22),v+=(c()-.5)*60+(d<2?22:-22),n.lineTo(p,v);n.stroke()}}}function o2(e){let t=yt(256,256),i=t.getContext("2d"),r=256/100,a=Ei(21);i.fillStyle="#8f8c84",i.fillRect(0,0,256,256);for(let n=0;n<3e3;n++)i.globalAlpha=.3,i.fillStyle=a()<.5?"#6d6a63":"#aaa79e",i.fillRect(a()*256,a()*256,2,2);i.globalAlpha=1;let s=n=>{i.beginPath();for(let o of e.lines)o.forEach(([l,h],u)=>u?i.lineTo(70+l*r*.46+n,14+h*r*.5+n):i.moveTo(70+l*r*.46+n,14+h*r*.5+n))};i.lineCap=i.lineJoin="round",s(2),i.strokeStyle="#c9c6bc",i.lineWidth=6,i.stroke(),s(0),i.strokeStyle="#34322e",i.lineWidth=8,i.stroke();for(let n=0;n<300;n++){i.globalAlpha=.35,i.fillStyle="#3f5a2a";let o=256-a()*a()*70;i.fillRect(a()*256,o,3,2)}return i.globalAlpha=1,Ft(t)}function hy(){let e=yt(64,512),t=e.getContext("2d"),i=t.createLinearGradient(0,0,0,512);return i.addColorStop(0,"#04061a"),i.addColorStop(.38,"#0d1338"),i.addColorStop(.5,"#2a2550"),i.addColorStop(.53,"#3a2c48"),i.addColorStop(1,"#090a14"),t.fillStyle=i,t.fillRect(0,0,64,512),Ft(e)}function Rd(e,{bg:t="#f1e4c6",fg:i="#1d1510",w:r=256,h:a=96,size:s=56,font:n=Ja}={}){let o=yt(r,a),l=o.getContext("2d");return l.fillStyle=t,l.fillRect(0,0,r,a),l.fillStyle=i,l.font=`${s}px ${n}`,l.textAlign="center",l.textBaseline="middle",l.fillText(e,r/2,a/2+3),Ft(o)}function Cd(e=31){let t=yt(256,128),i=t.getContext("2d"),r=Ei(e);for(let s=0;s<900;s++){let n=r()*256,o=r()*128,l=3+r()*12;i.globalAlpha=.35+r()*.5,i.fillStyle=["#3d5a26","#4f6e2e","#2c4320","#6a8a3a","#34502a"][s%5],i.beginPath(),i.ellipse(n,o,l,l*(.6+r()*.5),r()*3,0,7),i.fill()}i.globalAlpha=1,i.globalCompositeOperation="destination-in";let a=i.createRadialGradient(256/2,128/2,128*.2,256/2,128/2,256*.62);return a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.8,"rgba(0,0,0,.9)"),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(0,0,256,128),i.globalCompositeOperation="source-over",Ft(t)}function Xl(e){let t=yt(512,256),i=t.getContext("2d"),r=Ei(23);i.fillStyle="#8a877f",i.fillRect(0,0,512,256);for(let o=0;o<4e3;o++)i.globalAlpha=.3,i.fillStyle=r()<.5?"#6d6a63":"#aaa79e",i.fillRect(r()*512,r()*256,2,2);i.globalAlpha=1,i.textAlign="center",i.textBaseline="middle";let a=e.length,s=512/(a+1),n=30;return e.forEach((o,l)=>{let h=512-s*(l+1),u=[...o];u.forEach((c,d)=>{let p=128+(d-(u.length-1)/2)*n*1.02;i.font=`${n}px ${Sd}`,i.fillStyle="#c9c6bc",i.fillText(c,h+1.5,p+1.5),i.fillStyle="#2e2c28",i.fillText(c,h,p)})}),Ft(t)}function uy(){let e=yt(600,200),t=e.getContext("2d"),i=t.createLinearGradient(0,0,0,200);return i.addColorStop(0,"#141a2e"),i.addColorStop(1,"#2a1c14"),t.fillStyle=i,t.fillRect(0,0,600,200),t.fillStyle="#6b4526",t.fillRect(0,34,600,8),["kanai","koaka","kuro","kin"].forEach((r,a)=>{let s=78+a*148,n=108;t.save(),t.translate(s,n),t.beginPath(),t.moveTo(-58,-28),t.lineTo(0,-72),t.lineTo(58,-28),t.lineTo(58,72),t.lineTo(-58,72),t.closePath(),t.fillStyle="#d9b27a",t.fill(),t.lineWidth=4,t.strokeStyle="#7a5428",t.stroke(),t.fillStyle="#3a2314",t.beginPath(),t.arc(0,-46,5,0,7),t.fill(),t.restore(),r==="kanai"?Ad(t,s,n-26,.6):Wl(t,s,n+20,1.4,r,!1)}),e}var Pd={};Uh(Pd,{DIALC:()=>es,M:()=>C,bachiModel:()=>Kl,bear:()=>Jd,bend:()=>Yi,chili:()=>to,chozuya:()=>sp,cork:()=>$n,corkGun:()=>Kd,dai:()=>qd,emaRack:()=>rp,fish:()=>rh,foxMask:()=>Qn,geta:()=>dp,haiden:()=>ip,hariModel:()=>th,hishaku:()=>na,hishakuW:()=>$l,hojuGeo:()=>ks,hojuMat:()=>zs,hyottoko:()=>Yd,initMaterials:()=>Gd,kagiModel:()=>eh,kataBoard:()=>ah,kataGoods:()=>tp,kataPiece:()=>Kn,kido:()=>jd,kingyoBag:()=>Ql,kingyoGoods:()=>ep,kitsune:()=>sh,kogitsune:()=>up,kujiModel:()=>Qd,lanternGeo:()=>Vd,lanternGroup:()=>sa,neko:()=>hp,omikujiStand:()=>np,poi:()=>ih,ramune:()=>cp,shatekiGoods:()=>$d,stoneLantern:()=>op,tag:()=>Ke,taiko:()=>ap,togarashiOki:()=>lp,torii:()=>Wd,yatai:()=>eo,zeni:()=>Os});function Ld(e,t,i=120){let r=[];for(let a=0;a<=i;a++){let s=-Math.PI/2+a/i*Math.PI*2,n=Math.cos(s),o=Math.sin(s),l=[];for(let[u,c,d]of t){let p=e[0]-u,v=e[1]-c,g=p*n+v*o,m=p*p+v*v-d*d,f=g*g-m;if(f<0)continue;let M=Math.sqrt(f),x=-g-M,w=-g+M;w>0&&l.push([Math.max(0,x),w])}l.sort((u,c)=>u[0]-c[0]);let h=0;for(let[u,c]of l)u<=h+.01&&(h=Math.max(h,c));r.push([e[0]+n*h,e[1]+o*h])}return r}var cy=e=>e.reduce((t,i)=>t+i.reduce((r,a,s)=>s?r+Math.hypot(a[0]-i[s-1][0],a[1]-i[s-1][1]):0,0),0);function Xn(e,t){return{name:e,lines:t,len:cy(t)}}var dy=Ld([50,41.5],[[50,30,13],[50,62,22]]),Dd=[[50,52,15]];for(let e=0;e<5;e++){let t=-Math.PI/2+e*Math.PI*2/5;Dd.push([50+17*Math.cos(t),52+17*Math.sin(t),13])}var py=Ld([50,52],Dd,160),Id=[];for(let e=0;e<=10;e++){let t=-Math.PI/2+e*Math.PI/5,i=e%2?16:36;Id.push([50+i*Math.cos(t),54+i*Math.sin(t)])}var jn=[];for(let e=0;e<=40;e++){let t=Math.PI+e/40*Math.PI;jn.push([50+34*Math.cos(t),50+34*Math.sin(t)])}for(let e=1;e<=4;e++){let t=84-(e-1)*17,i=84-e*17;jn.push([(t+i)/2,46]),jn.push([i,50])}var Nd=[[50,50],[50,80]];for(let e=1;e<=10;e++){let t=e/10*Math.PI;Nd.push([43+7*Math.cos(t),80+7*Math.sin(t)])}var ia={hyotan:Xn($L`ひょうたん`,[dy]),ume:Xn($L`梅`,[py]),kasa:Xn($L`傘`,[jn,Nd]),hoshi:Xn($L`星`,[Id])},Ud={};Uh(Ud,{clamp:()=>pr,cone:()=>vy,ellip:()=>gy,fbm:()=>yy,hash3:()=>kd,hex:()=>My,mesh:()=>fr,mix:()=>by,poly2:()=>Od,rbox:()=>_y,smax:()=>fy,smin:()=>ql,sphere:()=>my,union:()=>xy,vnoise:()=>Jn});var{abs:jl,max:qn,min:Yn,sqrt:l2,hypot:ra}=Math,pr=(e,t,i)=>e<t?t:e>i?i:e,ql=(e,t,i)=>{let r=pr(.5+.5*(t-e)/i,0,1);return t+(e-t)*r-i*r*(1-r)},fy=(e,t,i)=>-ql(-e,-t,i),my=(e,t,i,r)=>(a,s,n)=>ra(a-e,s-t,n-i)-r,gy=(e,t,i,r,a,s)=>(n,o,l)=>{let h=(n-e)/r,u=(o-t)/a,c=(l-i)/s,d=ra(h,u,c),p=ra(h/r,u/a,c/s);return p<1e-9?-Yn(r,a,s):d*(d-1)/p},vy=(e,t,i,r,a,s,n,o)=>{let l=r-e,h=a-t,u=s-i,c=l*l+h*h+u*u;return(d,p,v)=>{let g=d-e,m=p-t,f=v-i,M=pr((g*l+m*h+f*u)/c,0,1);return ra(g-l*M,m-h*M,f-u*M)-(n+(o-n)*M)}},_y=(e,t,i,r,a,s,n=0)=>(o,l,h)=>{let u=jl(o-e)-r+n,c=jl(l-t)-a+n,d=jl(h-i)-s+n;return ra(qn(u,0),qn(c,0),qn(d,0))+Yn(qn(u,c,d),0)-n};function Od(e){let t=e.length;return(i,r)=>{let a=1/0,s=1;for(let n=0,o=t-1;n<t;o=n++){let[l,h]=e[o],[u,c]=e[n],d=u-l,p=c-h,v=i-l,g=r-h,m=pr((v*d+g*p)/(d*d+p*p),0,1);a=Yn(a,ra(v-d*m,g-p*m));let f=r>=h,M=r<c,x=d*g>p*v;(f&&M&&x||!f&&!M&&!x)&&(s=-s)}return s*a}}var xy=(e,t=0)=>(i,r,a)=>{let s=e[0](i,r,a);for(let n=1;n<e.length;n++)s=t?ql(s,e[n](i,r,a),t):Yn(s,e[n](i,r,a));return s};function fr(e,t,i,r){let[a,s,n,o,l,h]=t,u=Math.ceil((o-a)/i)+1,c=Math.ceil((l-s)/i)+1,d=Math.ceil((h-n)/i)+1,p=new Float32Array(u*c*d);for(let _=0,S=0;_<d;_++)for(let N=0;N<c;N++)for(let J=0;J<u;J++,S++)p[S]=e(a+J*i,s+N*i,n+_*i);let v=(_,S,N)=>_+u*(S+c*N),g=new Int32Array((u-1)*(c-1)*(d-1)).fill(-1),m=(_,S,N)=>_+(u-1)*(S+(c-1)*N),f=[],M=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],x=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],w=new Float32Array(8);for(let _=0;_<d-1;_++)for(let S=0;S<c-1;S++)for(let N=0;N<u-1;N++){let J=0;for(let Y=0;Y<8;Y++)w[Y]=p[v(N+x[Y][0],S+x[Y][1],_+x[Y][2])],w[Y]<0&&J++;if(J===0||J===8)continue;let L=0,Q=0,X=0,re=0;for(let[Y,U]of M){if(w[Y]<0==w[U]<0)continue;let V=w[Y]/(w[Y]-w[U]);L+=x[Y][0]+(x[U][0]-x[Y][0])*V,Q+=x[Y][1]+(x[U][1]-x[Y][1])*V,X+=x[Y][2]+(x[U][2]-x[Y][2])*V,re++}g[m(N,S,_)]=f.length/3,f.push(a+(N+L/re)*i,s+(S+Q/re)*i,n+(_+X/re)*i)}let I=[],A=(_,S,N,J,L)=>{_<0||S<0||N<0||J<0||(L?I.push(_,S,N,_,N,J):I.push(_,N,S,_,J,N))};for(let _=1;_<d-1;_++)for(let S=1;S<c-1;S++)for(let N=0;N<u-1;N++){let J=p[v(N,S,_)],L=p[v(N+1,S,_)];J<0!=L<0&&A(g[m(N,S-1,_-1)],g[m(N,S,_-1)],g[m(N,S,_)],g[m(N,S-1,_)],J<0)}for(let _=1;_<d-1;_++)for(let S=0;S<c-1;S++)for(let N=1;N<u-1;N++){let J=p[v(N,S,_)],L=p[v(N,S+1,_)];J<0!=L<0&&A(g[m(N-1,S,_-1)],g[m(N-1,S,_)],g[m(N,S,_)],g[m(N,S,_-1)],J<0)}for(let _=0;_<d-1;_++)for(let S=1;S<c-1;S++)for(let N=1;N<u-1;N++){let J=p[v(N,S,_)],L=p[v(N,S,_+1)];J<0!=L<0&&A(g[m(N-1,S-1,_)],g[m(N,S-1,_)],g[m(N,S,_)],g[m(N-1,S,_)],J<0)}let D=new Float32Array(f.length),z=i*.5;for(let _=0;_<f.length;_+=3){let S=f[_],N=f[_+1],J=f[_+2],L=e(S+z,N,J)-e(S-z,N,J),Q=e(S,N+z,J)-e(S,N-z,J),X=e(S,N,J+z)-e(S,N,J-z),re=ra(L,Q,X)||1;D[_]=L/re,D[_+1]=Q/re,D[_+2]=X/re}let j=new Ut;if(j.setAttribute("position",new ot(f,3)),j.setAttribute("normal",new ui(D,3)),r){let _=new Float32Array(f.length);for(let S=0;S<f.length;S+=3){let N=r(f[S],f[S+1],f[S+2],D[S],D[S+1],D[S+2]);_[S]=N[0],_[S+1]=N[1],_[S+2]=N[2]}j.setAttribute("color",new ui(_,3))}return j.setIndex(I),j}function kd(e,t,i){let r=Math.sin(e*127.1+t*311.7+i*74.7)*43758.5453;return r-Math.floor(r)}function Jn(e,t,i){let r=Math.floor(e),a=Math.floor(t),s=Math.floor(i),n=e-r,o=t-a,l=i-s,h=n*n*(3-2*n),u=o*o*(3-2*o),c=l*l*(3-2*l),d=(v,g,m)=>v+(g-v)*m,p=kd;return d(d(d(p(r,a,s),p(r+1,a,s),h),d(p(r,a+1,s),p(r+1,a+1,s),h),u),d(d(p(r,a,s+1),p(r+1,a,s+1),h),d(p(r,a+1,s+1),p(r+1,a+1,s+1),h),u),c)}var yy=(e,t,i)=>Jn(e,t,i)*.55+Jn(e*2.1,t*2.1,i*2.1)*.28+Jn(e*4.3,t*4.3,i*4.3)*.17,My=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255].map(t=>t**2.2),by=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i,e[2]+(t[2]-e[2])*i],{sphere:Ns,ellip:qt,cone:$t,rbox:Sy,union:Ka,smin:Ey,smax:Or,hex:Lt,mix:mr,fbm:Zn}=Ud,zd={},kr=(e,t)=>zd[e]||(zd[e]=t()),Yl=(e={})=>new Be(Object.assign({vertexColors:!0,roughness:.6},e)),zi=(e,t)=>{let i=new ke(e,t);return i.castShadow=i.receiveShadow=!0,i},qi=(e,t,i,r)=>mr(e,t,pr((r-i)/(r*.5)+.5,0,1)),aa=(e,t,i,r,a,s)=>{let n=a-i,o=s-r,l=pr(((e-i)*n+(t-r)*o)/(n*n+o*o),0,1);return Math.hypot(e-i-n*l,t-r-o*l)};function Fd(){return Ka([qt(0,0,0,.125,.14,.085),qt(0,-.035,.01,.135,.095,.08),$t(0,-.015,.04,0,-.085,.175,.068,.02),$t(.075,.09,-.005,.115,.245,-.02,.05,.007),$t(-.075,.09,-.005,-.115,.245,-.02,.05,.007)],.028)}function wy(e=0){let t=Fd();return(i,r,a)=>Or(t(i,r,a)-e,-(a+.02),.006)}function Ty(){return kr("foxmask",()=>{let e=Fd(),t=(n,o,l)=>Or(Or(e(n,o,l),-(e(n,o,l)+.014),.004),-(l+.02),.004),i=Lt(16183782),r=Lt(14169116),a=Lt(1380622),s=Lt(14264380);return fr(t,[-.2,-.17,-.05,.2,.29,.21],.0055,(n,o,l,h,u,c)=>{if(c<-.2)return Lt(15326404);let d=Math.abs(n),p=mr(i,Lt(15261647),pr(-o*2,0,1)*.3);return o>.1&&c>.05&&(p=qi(p,r,aa(d,o,.088,.115,.107,.205),.018)),p=qi(p,r,aa(d,o,.022,.052,.098,.092),.006),p=qi(p,a,aa(d,o,.03,.03,.082,.056),.0045),p=qi(p,r,Math.max(d-.006,Math.abs(o-.095)-.022),.0035),p=qi(p,r,aa(d,o,0,-.118,.045,-.09),.004),p=qi(p,a,Math.hypot(n,o+.088,l-.176)-.016,.006),p})})}function Ay(){let e=new Ee;e.add(zi(Ty(),Yl({roughness:.35})));let t=zi(new _i(.13,.004,4,24,Math.PI),new Be({color:12855831,roughness:.8}));return t.rotation.x=Math.PI/2,t.position.set(0,.02,-.02),e.add(t),e}function Ry(){let e=kr("hyotto",()=>{let r=Ka([qt(0,0,0,.125,.15,.08),qt(.065,-.045,.035,.05,.045,.045),qt(-.065,-.045,.035,.05,.045,.045),$t(.02,-.065,.05,.045,-.085,.135,.04,.028)],.025),a=Ns(.047,-.087,.14,.016),s=(h,u,c)=>{let d=Or(Or(r(h,u,c),-(r(h,u,c)+.013),.004),-(c+.02),.004);return Or(d,-a(h,u,c),.004)},n=Lt(15781020),o=Lt(1709072),l=Lt(15764096);return fr(s,[-.17,-.18,-.05,.17,.18,.17],.0055,(h,u,c,d,p,v)=>{if(v<-.2)return Lt(14268298);let g=n;return g=qi(g,mr(n,l,.65),Math.min(Math.hypot(h+.075,u+.04)-.02,Math.hypot(h-.08,u+.045)-.018),.012),g=qi(g,o,Math.hypot(h+.052,u-.035)-.016,.005),g=qi(g,o,aa(h,u,.035,.05,.082,.046),.0045),g=qi(g,o,Math.min(aa(h,u,-.085,.085,-.02,.075),aa(h,u,.025,.08,.09,.085)),.0035),g})}),t=new Ee;t.add(zi(e,Yl({roughness:.45})));let i=zi(new _i(.128,.026,10,28,Math.PI*1.1),new Be({color:2837130,roughness:.95}));return i.position.set(0,.03,-.01),i.rotation.z=-.05*Math.PI,t.add(i),t}function Cy(){let e=kr("bear",()=>{let s=Ka([qt(0,.15,0,.13,.15,.11),Ns(0,.36,0,.11),qt(0,.33,.085,.055,.042,.045),Ns(.085,.45,-.005,.04),Ns(-.085,.45,-.005,.04),$t(.11,.25,.03,.15,.13,.085,.042,.036),$t(-.11,.25,.03,-.15,.13,.085,.042,.036),qt(.07,.045,.07,.052,.046,.075),qt(-.07,.045,.07,.052,.046,.075)],.03),n=Lt(9067060),o=Lt(14464138);return fr(s,[-.21,-.02,-.14,.21,.51,.18],.007,(l,h,u,c,d,p)=>{if(Math.hypot(l,h-.33,u-.085)<.062&&p>.2||Math.hypot(Math.abs(l)-.085,h-.45,u-.02)<.028&&p>.2||Math.hypot(Math.abs(l)-.07,h-.045,u-.14)<.035)return o;let v=Zn(l*60,h*60,u*60);return mr(n,Lt(6963750),v*.7)})}),t=new Ee;t.add(zi(e,Yl({roughness:1})));let i=new Be({color:920587,roughness:.3}),r=(s,n,o,l)=>{let h=zi(new Ur(s,14,10),i);h.position.set(n,o,l),t.add(h)};r(.016,0,.352,.13),r(.013,.045,.395,.1),r(.013,-.045,.395,.1);let a=zi(new _i(.065,.013,8,20),new Be({color:13775388,roughness:.6}));return a.rotation.x=Math.PI/2-.2,a.position.set(0,.265,.01),a.scale.set(1,1,.8),t.add(a),t}function Jl(){return Ka([qt(0,-.02,0,.105,.115,.1),$t(0,.05,0,0,.165,0,.055,.016),Ns(0,.185,0,.022)],.03)}function Py(e=0){let t=Jl();return(i,r,a)=>t(i,r,a)-e}function Ly(e){let t=kr("bag",()=>fr(Jl(),[-.13,-.15,-.13,.13,.22,.13],.006)),i=kr("bagw",()=>{let o=Jl();return fr((l,h,u)=>Or(o(l,h,u)+.008,h-.03,.01),[-.13,-.15,-.13,.13,.08,.13],.006)}),r=new Ee;if(e){let o=e("koaka");o.scale.setScalar(.75),o.position.set(0,-.04,0),o.rotation.y=.5,r.add(o),r.userData.fish=o}let a=zi(i,new Be({color:5940991,roughness:.1,transparent:!0,opacity:.32,depthWrite:!1}));a.castShadow=!1,r.add(a);let s=zi(t,new xx({color:15267071,roughness:.05,transparent:!0,opacity:.26,depthWrite:!1,side:Ht,clearcoat:1}));s.castShadow=!1,r.add(s);let n=zi(new _i(.03,.005,6,16),new Be({color:13775388,roughness:.6}));return n.position.y=.2,r.add(n),r}var Dy=e=>ia[e].lines[0].map(([t,i])=>[(t-50)/100*.26,-(i-50)/100*.26]);function Bd(e,t=0){let i=Od(Dy(e));return(r,a,s)=>{let n=i(r,-s)-t,o=Math.abs(a)-.011-t;return Math.hypot(Math.max(n,0),Math.max(o,0))+Math.min(Math.max(n,o),0)}}function Iy(e="hyotan",t=16046041){let i=kr("kata_"+e,()=>{let a=Bd(e,-.003);return fr((s,n,o)=>a(s,n,o)-.003,[-.15,-.02,-.15,.15,.02,.15],.004)}),r=new Ee;return r.add(zi(i,new Be({color:t,roughness:.7}))),r}var Zl={omen:{x:-.52,y:.848,z:0,rx:-Math.PI/2,rz:0},kingyo:{x:0,y:.905,z:0,rx:0,rz:Math.PI/2},kata:{x:.52,y:.862,z:0,rx:0,rz:0}};function Ny(e){let t=Math.cos(-e.rx),i=Math.sin(-e.rx),r=Math.cos(-e.rz),a=Math.sin(-e.rz);return(s,n,o)=>{s-=e.x,n-=e.y,o-=e.z;let l=s*r-n*a,h=s*a+n*r;return[l,h*t-o*i,h*i+o*t]}}function Uy(){return kr("daitop",()=>{let e=Sy(0,.82,0,.85,.05,.31,.012),t=[["omen",wy(.007)],["kingyo",Py(.007)],["kata",Bd(JKS,.006)]].map(([n,o])=>{let l=Ny(Zl[n]);return{P:Zl[n],f:(h,u,c)=>{let[d,p,v]=l(h,u,c);return o(d,p,v)}}}),i=(n,o,l)=>{let h=e(n,o,l);for(let u of t)Math.abs(n-u.P.x)<.27&&(h=Or(h,-u.f(n,o,l),.004));return h},r=Lt(13610626),a=Lt(10122312),s=Lt(2759184);return fr(i,[-.87,.8,-.33,.87,.885,.33],.008,(n,o,l,h,u,c)=>{if(o<.862&&Math.abs(l)<.3&&Math.abs(n)<.84){let p=pr((.862-o)/.03,0,1);return mr(mr(r,a,.5),s,p)}let d=Math.sin(l*90+Zn(n*3,o*3,l*12)*4)*.5+.5;return mr(r,a,d*.3+Zn(n*40,o*40,l*4)*.2)})})}function Oy(e,t){let i=Zl[t];return e.position.set(i.x,i.y,i.z),e.rotation.set(i.rx,0,i.rz,"ZYX"),e}function Hd(){return kr("kitsune",()=>{let e=Ka([qt(0,.2,-.05,.165,.2,.2),qt(.12,.13,-.01,.085,.12,.17),qt(-.12,.13,-.01,.085,.12,.17),qt(0,.44,.06,.12,.19,.12),$t(0,.52,.06,0,.66,.09,.09,.072),qt(0,.72,.1,.1,.092,.1),$t(0,.705,.15,0,.665,.3,.058,.02),$t(.06,.42,.14,.064,.05,.17,.036,.03),$t(-.06,.42,.14,-.064,.05,.17,.036,.03),qt(.064,.03,.2,.04,.03,.06),qt(-.064,.03,.2,.04,.03,.06),$t(0,.08,-.22,.06,.3,-.33,.065,.09),$t(.06,.3,-.33,.05,.56,-.3,.09,.075),$t(.05,.56,-.3,0,.78,-.19,.075,.03)],.045),t=Ka([$t(.055,.77,.07,.078,.93,.045,.044,.006),$t(-.055,.77,.07,-.078,.93,.045,.044,.006)],0),i=(n,o,l)=>Ey(e(n,o,l),t(n,o,l),.018),r=Lt(14472904),a=Lt(10130826),s=Lt(6122058);return fr(i,[-.26,-.02,-.47,.26,.98,.38],.009,(n,o,l,h,u,c)=>{let d=Math.abs(n);if(Math.hypot(d-.045,o-.742,l-.182)<.014)return Lt(1709586);if(Math.hypot(n,o-.67,l-.305)<.018)return Lt(2761760);let p=Zn(n*18,o*18,l*18),v=mr(r,a,pr(p*1.3-.25,0,1));return u>.55&&p>.55?mr(v,s,.45):v})})}var Us=new P;function wi(e,t,i,r,a,s){let n=2*Math.PI*a/4,o=Math.max(s-2*a,0),l=Math.PI/4;Us.copy(t),Us[r]=0,Us.normalize();let h=.5*n/(n+o),u=1-Us.angleTo(e)/l;return Math.sign(Us[i])===1?u*h:o/(n+o)+h+h*(1-u)}var ky=class extends Ct{constructor(e=1,t=1,i=1,r=2,a=.1){if(r=r*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),r===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let n=new P,o=new P,l=new P(e,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,u=this.attributes.normal.array,c=this.attributes.uv.array,d=h.length/6,p=new P,v=.5/r;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(n.fromArray(h,g),o.copy(n),o.x-=Math.sign(o.x)*v,o.y-=Math.sign(o.y)*v,o.z-=Math.sign(o.z)*v,o.normalize(),h[g+0]=l.x*Math.sign(n.x)+o.x*a,h[g+1]=l.y*Math.sign(n.y)+o.y*a,h[g+2]=l.z*Math.sign(n.z)+o.z*a,u[g+0]=o.x,u[g+1]=o.y,u[g+2]=o.z,Math.floor(g/d)){case 0:p.set(1,0,0),c[m+0]=wi(p,o,"z","y",a,i),c[m+1]=1-wi(p,o,"y","z",a,t);break;case 1:p.set(-1,0,0),c[m+0]=1-wi(p,o,"z","y",a,i),c[m+1]=1-wi(p,o,"y","z",a,t);break;case 2:p.set(0,1,0),c[m+0]=1-wi(p,o,"x","z",a,e),c[m+1]=wi(p,o,"z","x",a,i);break;case 3:p.set(0,-1,0),c[m+0]=1-wi(p,o,"x","z",a,e),c[m+1]=1-wi(p,o,"z","x",a,i);break;case 4:p.set(0,0,1),c[m+0]=1-wi(p,o,"x","y",a,e),c[m+1]=1-wi(p,o,"y","x",a,t);break;case 5:p.set(0,0,-1),c[m+0]=wi(p,o,"x","y",a,e),c[m+1]=1-wi(p,o,"y","x",a,t);break}}},ei=(e,t,i)=>new P(e,t,i),C={};function Gd(){let e=t=>new Be(t);C.shu=e({map:ey(),roughness:.55,metalness:0}),C.kuro=e({color:1511951,roughness:.6}),C.wood=e({map:Is("#7a4f2c","#3a2314",3),roughness:.8}),C.woodD=e({map:Is("#4d2f1a","#1e1109",4),roughness:.85}),C.woodL=e({map:Is("#c9a476","#8a6238",6),roughness:.75}),C.hinoki=e({map:Is("#a77a4c","#5a3a1e",8),roughness:.8}),C.roof=e({map:Za("#5a5048",["#2a2420","#4a423b","#1e1a17"],9,256,4e3,[4,4]),roughness:.9}),C.copper=e({color:5208682,roughness:.7,metalness:.25}),C.stone=e({map:Za("#8a877f",["#6d6a63","#aaa79e","#5a5853","#9c998f"],12,256,7e3,[1,1]),roughness:.95}),C.stoneD=e({map:Za("#6a6760",["#55534d","#86837a","#45433f"],13,256,7e3,[1,1]),roughness:.95}),C.plaster=e({map:Za("#e8e0cc",["#d8ceb6","#f2ecdc"],14,128,900,[2,2]),roughness:.95}),C.lattice=e({map:iy(),roughness:.9,emissive:16747066,emissiveIntensity:.12}),C.gold=e({color:13936192,roughness:.35,metalness:.8}),C.bronze=e({color:11766332,roughness:.35,metalness:.85}),C.paperW=e({color:16315626,roughness:.9}),C.rope=e({color:14205834,roughness:1}),C.white=e({color:16052196,roughness:.55}),C.red=e({color:13775388,roughness:.5}),C.black=e({color:920587,roughness:.4}),C.stripe=e({map:Td(),roughness:.85,side:Ht}),C.bellrope=e({map:Td(["#c42a17","#f6ecd6","#5a2a7a","#f6ecd6"],8,!1),roughness:.9}),C.blueTub=e({color:3108806,roughness:.35}),C.water=e({color:4163288,roughness:.08,metalness:.1,transparent:!0,opacity:.5,depthWrite:!1}),C.cloth=e({color:15852742,roughness:1,side:Ht}),C.leaf=e({color:1846050,roughness:1}),C.leaf2=e({color:2373162,roughness:1}),C.ground=e({map:Za("#5f584e",["#4a443c","#7a7268","#3a352f","#8a8276"],15,512,26e3,[18,18],[1,2.4]),roughness:1}),C.path=e({map:Za("#77736b",["#66625b","#8a867d","#55524c"],16,128,1500,[1,1]),roughness:.95}),C.glow=new za({map:Vn(),color:16777215,blending:br,depthWrite:!1,transparent:!0}),C.foxfire=new za({map:Vn("rgba(230,250,255,1)","rgba(90,200,255,.45)"),blending:br,depthWrite:!1,transparent:!0}),C.lanR=e({map:Ed("red","祭"),emissiveMap:wd("red"),emissive:16777215,emissiveIntensity:1.25,roughness:.9}),C.lanW=e({map:Ed("white","奉納"),emissiveMap:wd("white"),emissive:16777215,emissiveIntensity:1.1,roughness:.9}),C.flame=e({color:0,emissive:16756816,emissiveIntensity:2.4}),C.candy=e({color:16046041,roughness:.6}),C.fur=e({color:9067060,roughness:1}),C.fur2=e({color:14267530,roughness:1}),C.skin=e({color:15913640,roughness:.7}),C.cork=e({color:13213802,roughness:.9})}function Yi(e,t){let i=e.attributes.position;for(let r=0;r<i.count;r++)i.setY(r,i.getY(r)+t(i.getX(r),i.getZ(r)));return e.computeVertexNormals(),e}var je=(e,t,i=0,r=0,a=0)=>{let s=new ke(e,t);return s.position.set(i,r,a),s.castShadow=s.receiveShadow=!0,s},ce=(e,t,i,r,a,s,n,o=1)=>{let l=Math.min(.012,Math.min(e,t,i)*.22);return je(o>1||l<.004?new Ct(e,t,i,o,1,1):new ky(e,t,i,2,l),r,a,s,n)},gt=(e,t,i,r,a,s,n,o=16)=>je(new Kt(e,t,i,o),r,a,s,n),Yt=(e,t,i,r,a,s=1,n=1,o=1,l=20)=>{let h=je(new Ur(e,l,Math.max(8,l*.7|0)),t,i,r,a);return h.scale.set(s,n,o),h};function $a(e,t,i,r=.03,a){let s=new Xa,n=-e/2+r,o=-t/2+r,l=e-2*r,h=t-2*r;s.moveTo(n,-t/2),s.lineTo(n+l,-t/2),s.quadraticCurveTo(e/2,-t/2,e/2,o),s.lineTo(e/2,o+h),s.quadraticCurveTo(e/2,t/2,n+l,t/2),s.lineTo(n,t/2),s.quadraticCurveTo(-e/2,t/2,-e/2,o+h),s.lineTo(-e/2,o),s.quadraticCurveTo(-e/2,-t/2,n,-t/2);let u=new px(s,{depth:i-2*r,bevelEnabled:!0,bevelThickness:r,bevelSize:r*.8,bevelSegments:2,curveSegments:4});return u.translate(0,0,-(i-2*r)/2),u.computeVertexNormals(),je(u,a)}var Je=(e,t)=>(e.add(t),t),Ke=(e,t)=>(e.userData.act=t,e);function Vd(){let e=[];for(let i=0;i<=18;i++){let r=-1+2*i/18;e.push(new se(Math.max(.02,.17*Math.sqrt(1-r*r*.78)),r*.22))}let t=new Es(e,24);return t.rotateY(-Math.PI/2),t}function sa(e=C.lanR,t=1){let i=new Ee,r=new ke(Vd(),e);return i.add(r),Je(i,je(new Kt(.09,.09,.05,16),C.kuro,0,.22,0)),Je(i,je(new Kt(.09,.09,.05,16),C.kuro,0,-.22,0)),Je(i,je(new _i(.04,.008,6,12),C.kuro,0,.27,0)),i.scale.setScalar(t),i}function Wd(){let e=new Ee;for(let s of[-1,1])e.add(gt(.19,.23,4.6,C.shu,s*1.75,2.3,0,24)),e.add(gt(.27,.3,.42,C.kuro,s*1.75,.21,0,24)),Je(e,je(new _i(.215,.03,8,24),C.kuro,s*1.75,.48,0)).rotation.x=Math.PI/2;let t=je(Yi(new Ct(6.6,.3,.52,40,1,1),s=>.028*s*s),C.kuro,0,4.86,0);e.add(t);let i=je(Yi(new Ct(6,.26,.44,40,1,1),s=>.022*s*s),C.shu,0,4.6,0);e.add(i),Je(e,ce(4.6,.24,.26,C.shu,0,3.75,0));for(let s of[-1,1])Je(e,ce(.18,.26,.3,C.shu,s*2.35,3.75,0));Je(e,ce(.2,.58,.24,C.shu,0,4.18,0));let r=ce(.42,.66,.06,new Be({map:Qa("稲荷"),roughness:.6,emissive:3350544,emissiveIntensity:.4}),0,4.2,.16);e.add(r);let a=new Ms([ei(-1.6,3.5,.1),ei(0,3.28,.14),ei(1.6,3.5,.1)]);Je(e,je(new Rs(a,30,.07,8),C.rope));for(let s of[-.9,0,.9])e.add(Xd(s,3.26+.012*s*s,.18));return Ke(t,"torii"),Ke(i,"torii"),Ke(r,"torii"),e}function Xd(e,t,i){let r=new Xa;r.moveTo(0,0),r.lineTo(.07,0),r.lineTo(.07,-.1),r.lineTo(0,-.1),r.lineTo(0,-.2),r.lineTo(.07,-.2),r.lineTo(.07,-.32),r.lineTo(0,-.32),r.lineTo(0,-.4),r.lineTo(-.02,-.4),r.lineTo(-.02,-.3),r.lineTo(.05,-.3),r.lineTo(.05,-.22),r.lineTo(-.02,-.22),r.lineTo(-.02,-.12),r.lineTo(.05,-.12),r.lineTo(.05,-.02),r.lineTo(0,-.02);let a=new ke(new Nl(r),C.cloth);return a.position.set(e,t,i),a}function jd(){let e=new Ee,t=[];for(let r of[-1,1]){let a=new Ee;a.position.set(r*1.55,0,0);let s=new Ee;for(let n=0;n<6;n++)s.add(ce(.07,1.95,.07,C.woodD,-r*(.12+n*.25),1,0));for(let n of[.25,1,1.75])s.add(ce(1.5,.1,.09,C.woodD,-r*.76,n,0));s.add(ce(.11,2.05,.12,C.woodD,-r*1.5,1.02,0)),a.add(s),e.add(a),t.push(a)}let i=ce(.9,.1,.1,C.woodD,0,1.15,.1);return e.add(i),e.traverse(r=>Ke(r,"kido")),e.userData.doors=t,e.userData.bar=i,e}function qd(){let e=new Ee;e.add(je(Uy(),new Be({vertexColors:!0,roughness:.7}))),Je(e,ce(1.7,.04,.62,C.woodL,0,.79,0));for(let t of[-.75,.75])for(let i of[-.24,.24])Je(e,ce(.08,.77,.08,C.woodL,t,.385,i));return Je(e,ce(1.6,.08,.55,C.woodL,0,.3,0)),[["射的",-.52],["金魚",0],["型抜き",.52]].forEach(([t,i])=>{let r=new ke(new xt(.36,.1),new Be({map:Qa(t,{vertical:!1,w:256,h:72,size:44,bg:"#3a2414",fg:"#f0d58a",border:"#8a6a32"}),roughness:.8}));r.position.set(i,.72,.316),e.add(r)}),e.traverse(t=>Ke(t,"dai")),e.userData.slots=["omen","kingyo","kata"],e}var Qn=Ay,Yd=Ry,Jd=Cy,Kn=Iy,Ql=()=>Ly(rh);function $n(){let e=new Ee;return e.add(gt(.035,.028,.06,C.cork,0,0,0,16)),e}function Os(){let e=[new se(.018,-.006),new se(.06,-.006),new se(.062,0),new se(.06,.006),new se(.018,.006),new se(.018,-.006)],t=new Ee,i=je(new Es(e,32),new Be({color:14200906,roughness:.3,metalness:.9}));return t.add(i),t}function na(){let e=new Ee,t=new ke(new Kt(.045,.04,.075,20,1,!0),C.woodL);t.material=C.woodL,e.add(t),e.add(gt(.04,.04,.008,C.woodL,0,-.036,0,20));let i=gt(.008,.007,.46,C.woodL,0,.01,.25,8);return i.rotation.x=Math.PI/2-.12,e.add(i),e.traverse(r=>{r.isMesh&&(r.material=C.woodL)}),e}function Zd(){let e=new Ee;e.add(gt(.016,.02,.38,C.woodL,0,0,0,10));let t=gt(.022,.022,.07,C.red,0,-.15,0,10);return e.add(t),e}function Kl(){let e=new Ee;for(let t of[-1,1]){let i=Zd();i.position.x=t*.03,i.rotation.z=t*.12,e.add(i)}return e}function $l(){let e=na(),t=gt(.04,.04,.004,C.water2||(C.water2=new Be({color:8372479,roughness:.05,metalness:.1,emissive:1391206,emissiveIntensity:.6})),0,.02,0,20);return e.add(t),e}function ks(){let e=[];for(let t=0;t<=24;t++){let i=t/24,r=i*Math.PI,a=Math.sin(r)*.07;i>.6&&(a*=1-(i-.6)*1.1);let s=-Math.cos(r)*.065+(i>.75?(i-.75)*.1:0);e.push(new se(Math.max(a,5e-4),s))}return e.push(new se(0,.1)),new Es(e,28)}function zs(){return C.hoju||(C.hoju=new Be({color:9427199,emissive:2788607,emissiveIntensity:.9,roughness:.12,metalness:.1}))}function eh(){let e=new Ee,t=je(new _i(.025,.007,8,20),C.gold);return e.add(t),e.add(gt(.006,.006,.12,C.gold,0,-.085,0,8)),e.add(ce(.025,.008,.008,C.gold,.012,-.13,0)),e.add(ce(.018,.008,.008,C.gold,.009,-.112,0)),e}function th(){let e=new Ee,t=gt(.003,.001,.14,C.bronze,0,0,0,6);return t.rotation.z=Math.PI/2,e.add(t),e.add(Yt(.008,C.red,-.072,0,0)),e}function Qd(){let e=new Ee,t=ce(.05,.16,.004,C.paperW,0,0,0);return e.add(t),e.add(ce(.052,.015,.006,C.red,0,.05,0)),e}function ih(){let e=new Ee,t=je(new _i(.11,.012,8,32),new Be({color:16743080,roughness:.4}),0,0,0);t.rotation.x=Math.PI/2,e.add(t);let i=je(new kn(.11,32),new Be({color:16777215,roughness:.9,transparent:!0,opacity:.75,side:Ht}),0,0,0);return i.rotation.x=-Math.PI/2,e.add(i),Je(e,ce(.03,.012,.2,new Be({color:16743080,roughness:.4}),0,0,.2)),e}var zy={koaka:[15220767,16751203,0],kuro:[1579038,3816008,0],kin:[14262570,16770186,.55]};function rh(e="koaka"){let[t,i,r]=zy[e],a=new Ee,s=new Be({color:t,roughness:.35,metalness:r}),n=new Be({color:i,roughness:.5,transparent:!0,opacity:.85,side:Ht,metalness:r*.6});a.add(Yt(.05,s,0,0,0,1.25,.78,.66,18));let o=new Ee;o.position.set(-.055,0,0),a.add(o);let l=new Xa;l.moveTo(0,0),l.quadraticCurveTo(-.06,.07,-.1,.055),l.quadraticCurveTo(-.06,0,-.1,-.055),l.quadraticCurveTo(-.06,-.07,0,0);let h=new ke(new Nl(l,8),n);o.add(h);let u=h.clone();u.rotation.x=Math.PI/2,o.add(u);let c=new ke(new Nl((()=>{let p=new Xa;return p.moveTo(-.02,0),p.quadraticCurveTo(0,.05,.03,0),p})(),6),n);c.position.set(0,.035,0),a.add(c);let d=e==="kuro"?.018:.011;for(let p of[-1,1])a.add(Yt(d,C.white,.045,.012,p*.026)),a.add(Yt(d*.6,C.black,.05,.013,p*(.026+d*.5)));return a.userData.tail=o,a}function ah(e,t){let i=ly();Wn(i,ia[e],0,!1,!1,t);let r=new wl(i);r.colorSpace=mi;let a=new Be({map:r,roughness:.9}),s=new Be({color:new Ye(t).multiplyScalar(.85),roughness:.6}),n=je(new Ct(.28,.022,.28),[s,s,a,s,s,s]);return n.userData={k:e,c:i,tex:r,tint:t},n}function Kd(){let e=new Ee,t=$a(.09,.07,.42,.02,C.woodD);t.position.set(0,0,.18),e.add(t);let i=gt(.022,.026,.5,new Be({color:3816e3,roughness:.4,metalness:.7}),0,.035,-.2);i.rotation.x=Math.PI/2,e.add(i);let r=$n();return r.rotation.x=Math.PI/2,r.position.set(0,.035,-.47),e.add(r),e.userData.tip=r,e}function eo(e,t="#1f3a7a",i=!1){let r=new Ee,a=2.4,s=1.4;for(let c of[-a/2+.06,a/2-.06])for(let d of[-s/2+.06,s/2-.06])Je(r,ce(.09,2.5,.09,C.wood,c,1.25,d));i||(Je(r,$a(a,.9,.18,.02,C.woodD)).position.set(0,.45,s/2-.1),r.add(ce(a+.1,.07,.55,C.hinoki,0,.93,s/2-.2))),Je(r,ce(a-.1,1.9,.05,C.woodD,0,1.25,-s/2+.04));let n=je(Yi(new Ct(a+.3,.03,s+.5,1,1,12),(c,d)=>-.18*(d/(s/2+.25)+1)**2*.5),C.stripe,0,2.55,.1);n.rotation.x=.1,r.add(n);for(let c=0;c<12;c++){let d=je(new Kt(.11,.11,.03,12,1,!1,0,Math.PI),c%2?C.red:C.cloth,-a/2-.05+(c+.5)*(a+.1)/12,2.26,s/2+.33);d.rotation.z=Math.PI/2,d.rotation.y=Math.PI/2,r.add(d)}let o=new Be({map:ty(e,t),roughness:1,side:Ht}),l=je(new xt(a-.2,.42,12,2),o,0,2.08,s/2+.02);r.add(l),r.userData.noren=l;let h=Yt(.05,C.flame,0,1.9,.2);r.add(h);let u=new zt(C.glow);u.scale.set(.9,.9,1),u.position.copy(h.position),r.add(u);for(let c of[-a/2+.18,a/2-.18]){let d=sa(C.lanR,.9);d.position.set(c,2,s/2+.25),r.add(d);let p=new zt(C.glow);p.scale.set(.8,.8,1),p.position.set(c,2,s/2+.25),r.add(p)}return r}function $d(e){let t=ce(2.1,.05,.35,C.woodL,0,1.25,-.35),i=ce(2.1,.05,.35,C.woodL,0,1.75,-.35);e.add(t,i),Je(e,ce(2.1,1.4,.02,new Be({color:6951952,roughness:1}),0,1.55,-.6));let r={},a=Yd();a.position.set(-.6,1.44,-.36),r.hyotto=a;let s=Qn();s.position.set(0,1.47,-.36),r.omen=s;let n=Jd();n.position.set(.6,1.28,-.36),n.scale.setScalar(.95),r.kuma=n;for(let h in r)e.add(r[h]),r[h].userData.home=r[h].position.clone();let o=[15253568,3832528,14703242,4235360];[-.85,-.45,-.05,.35,.75].forEach((h,u)=>Je(e,$a(.16,.2+u%2*.06,.1,.015,new Be({color:o[u%4],roughness:.5}))).position.set(h,1.88+u%2*.03,-.36));let l=Kd();return l.position.set(.55,.99,.35),l.rotation.y=.5,e.add(l),{P:r,gun:l}}var es=["shiro","daidai","kuro","ao","momo","kin","murasaki","koaka","gin","sarasa"];function ep(e){let t=new Ee;t.position.set(-.28,.42,.25),e.add(t);for(let I of[-.95,.4])for(let A of[-.12,.62])e.add(ce(.06,.42,.06,C.woodD,I-.28+.28,.21,A));let i=1.5,r=.9,a=.3;t.add(ce(i,.04,r,C.blueTub,0,0,0)),t.add(ce(i,a,.05,C.blueTub,0,a/2,r/2)),t.add(ce(i,a,.05,C.blueTub,0,a/2,-r/2)),t.add(ce(.05,a,r,C.blueTub,i/2,a/2,0)),t.add(ce(.05,a,r,C.blueTub,-i/2,a/2,0));let s=new xt(i-.06,r-.06,20,12);s.rotateX(-Math.PI/2);let n=new ke(s,C.water);n.position.y=a-.05,t.add(n),n.renderOrder=2;let o=ce(i-.06,.01,r-.06,new Be({color:9425151,roughness:.5}),0,.03,0);t.add(o),e.add(ce(.62,.8,.5,C.woodD,.86,.4,.3)),e.add(ce(.66,.05,.54,C.hinoki,.86,.82,.3));let l=new Ee;l.position.set(.86,.845,.32),e.add(l),Je(l,$a(.5,.26,.3,.02,C.wood)).position.set(0,.13,0);let h=[],u=es.map(I=>new Be({map:ny(I),roughness:.6})),c=es.length,d=.085,p=d*Math.cos(Math.PI/c)+.002,v=2*d*Math.sin(Math.PI/c);for(let I=0;I<3;I++){let A=new Ee;A.position.set(-.13+I*.13,.13,.14),l.add(A);let D=new ke(new Kt(d*.97,d*.97,.1,c),C.woodL);D.rotation.z=Math.PI/2,D.rotation.x=Math.PI/c,A.add(D);for(let z=0;z<c;z++){let j=new ke(new xt(.096,v*.96),u[z]),_=z*Math.PI*2/c;j.position.set(0,Math.sin(_)*p,Math.cos(_)*p),j.rotation.x=-_,A.add(j)}A.traverse(z=>Ke(z,"dial"+I)),h.push(A),A.userData.v=0}let g=v*.56,m=.13-g;for(let I of[1,-1])l.add(ce(.48,m,.1,C.wood,0,.13+I*(g+m/2),.19)),l.add(ce(.46,.012,.014,C.woodD,0,.13+I*(g+.004),.243));for(let I of[-.195,-.065,.065,.195])l.add(ce(.03,g*2,.1,C.wood,I,.13,.19));let f=ce(.52,.04,.32,C.woodD,0,.28,0);l.add(f);let M=na();M.position.set(.55,.887,.55),M.rotation.set(0,1.45,0),M.scale.setScalar(.9),e.add(M);let x=new ke(new Ur(.2,8,6),new hi({colorWrite:!1,depthWrite:!1}));M.add(x);let w=new ke(new Kt(.035,.035,.46,6),x.material);return w.position.set(0,.01,.25),w.rotation.x=Math.PI/2-.12,M.add(w),M.traverse(I=>Ke(I,"hishaku")),{tub:t,water:n,hako:l,dials:h,lid:f,ladle:M,TW:i,TD:r,TH:a}}function tp(e){let t=[16046041,16116946,14282720,16179654],i=["ume","hyotan","kasa","hoshi"],r=i.map((n,o)=>{let l=ah(n,t[o]);return l.position.set(-.48+o*.32,.985,.3),l.rotation.y=(o-1.5)*.05,e.add(l),l.userData.home=l.position.clone(),l.traverse(h=>Ke(h,"board_"+n)),l});for(let n=0;n<3;n++){let o=ah(i[(n+2)%4],t[n]);o.rotation.x=Math.PI/2,o.position.set(-.6+n*.6,1.55,-.62),e.add(o)}let a=new ke(new xt(.5,.3),new Be({map:Rd("お気に入りの形を抜いたら賞金",{w:512,h:160,size:36,bg:"#f3e9d2"}),roughness:1}));a.scale.setScalar(.7),a.position.set(-.85,1,.5),a.rotation.x=-1.2,a.rotation.z=.1,e.add(a),e.userData.note=a;let s=gt(.004,.002,.14,C.bronze,.55,.99,.45);return s.rotation.z=Math.PI/2,s.visible=!1,e.add(s),{boards:r,pin:s}}function ip(){let e=new Ee;Je(e,ce(7.4,.6,5.4,C.stone,0,.3,-2.6)),Je(e,ce(7,.12,5,C.hinoki,0,.66,-2.5));for(let _=0;_<4;_++)Je(e,ce(2,.14,.34,C.stone,0,.07+_*0,.2+_*0)).position.set(0,.1+_*.15,.55-_*.3);for(let _ of[-3.2,-1.1,1.1,3.2])e.add(gt(.14,.14,3,C.shu,_,2.2,-.4,16));for(let _ of[-3.2,3.2])for(let S of[-2.5,-4.6])e.add(gt(.14,.14,3,C.shu,_,2.2,S,16));let t=ce(2,2.4,.08,C.lattice,-2.15,1.95,-.55),i=ce(2,2.4,.08,C.lattice,2.15,1.95,-.55),r=ce(2,2.4,.08,C.lattice,0,1.95,-.8);e.add(t,i,r),Ke(t,"tobira"),Ke(i,"tobira"),Ke(r,"tobira");let a=new Ee;a.position.set(0,1.55,-.74),e.add(a),a.add($a(.16,.2,.05,.015,C.bronze));let s=je(new _i(.05,.01,8,16,Math.PI),C.bronze,0,.1,0);a.add(s);for(let _ of[-1,1]){let S=je(new Wa(.025,.05,4),C.bronze,_*.045,.115,.02);S.rotation.z=-_*.35,a.add(S)}a.add(ce(.012,.03,.01,C.black,0,-.03,.03)),a.traverse(_=>Ke(_,"tobira"));let n=new Ee;n.position.set(0,.72,-3.4),e.add(n),Je(n,ce(1.8,.62,.7,C.hinoki,0,.31,0)),Je(n,ce(1.9,.05,.8,C.woodD,0,.645,0)),Je(n,ce(2.6,1.9,.06,new Be({color:2759184,roughness:1}),0,1.4,-.9));let o=new Ee;o.position.set(0,1.12,-.1),n.add(o);let l=je(new Kt(.26,.26,.02,40),new Be({color:15262415,roughness:.12,metalness:.75,emissive:4209194,emissiveIntensity:.5}));l.rotation.x=Math.PI/2,o.add(l);let h=je(new _i(.265,.02,10,40),C.bronze);o.add(h);for(let _ of[-1,1]){let S=ce(.04,.42,.04,C.woodD,_*.16,-.3,-.05);S.rotation.z=_*.25,o.add(S)}o.add(ce(.5,.05,.2,C.woodD,0,-.48,-.04)),o.traverse(_=>Ke(_,"kagami"));let u=new Ee;u.position.set(.58,.67,.1),n.add(u),u.add(ce(.34,.03,.14,C.shu,0,0,0));for(let _ of[-1,1]){let S=Zd();S.position.set(0,.035,_*.032),S.rotation.z=Math.PI/2,u.add(S)}u.traverse(_=>Ke(_,"bachi"));let c=u;for(let _ of[-1,1]){n.add(gt(.025,.025,.18,C.white,_*.78,.75,.1,10));let S=new zt(C.glow);S.scale.set(.25,.25,1),S.position.set(_*.78,.88,.1),n.add(S)}let d=new Ds(16756848,0,4.5,1.5);d.position.set(0,1.3,.7),n.add(d),n.traverse(_=>{_.userData.act||Ke(_,"naijin")});for(let _ of[-3.25,3.25])Je(e,ce(.08,2.4,4.2,C.plaster,_,1.95,-2.6));Je(e,ce(6.4,2.4,.1,C.plaster,0,1.95,-4.7)),Je(e,ce(7,.3,.3,C.shu,0,3.55,-.4)),Je(e,ce(7,.22,.22,C.woodD,0,3.8,-.4));let p=new Ee;p.position.set(0,3.9,-2.5),e.add(p);let v=je(Yi(new Ct(8.8,.22,4,30,1,10),(_,S)=>.012*_*_+.035*(S+2)**2),C.roof,0,0,0);v.geometry.translate(0,0,2),v.rotation.x=.5,v.position.set(0,2.1,0),p.add(v);let g=v.clone();g.rotation.set(.5,Math.PI,0,"YXZ"),p.add(g);let m=je(Yi(new Ct(8.9,.14,.16,30,1,1),_=>.012*_*_),C.copper,0,.3,3.6);p.add(m);let f=m.clone();f.position.z=-3.6,p.add(f),p.add(ce(8,.34,.5,C.roof,0,2.2,0));for(let _ of[-1,1]){let S=ce(.5,.5,.55,C.roof,_*4,2.4,0);S.rotation.z=_*.3,p.add(S)}let M=je(Yi(new Ct(3.4,.14,1.6,30,1,6),(_,S)=>-.09*_*_+.2*Math.cos(_*1.1)-.1*S),C.roof,0,3.75,.7);e.add(M);let x=je(Yi(new Ct(3.5,.1,.1,30,1,1),_=>-.09*_*_+.2*Math.cos(_*1.1)),C.copper,0,3.67,1.52);e.add(x),Ke(v,"haiden"),Ke(g,"haiden"),Ke(M,"haiden"),Je(e,ce(.9,.5,.06,new Be({map:Qa("稲荷社",{vertical:!1,w:256,h:128,size:66}),roughness:.6}),0,3.45,.02));let w=new Ms([ei(-1.8,3.25,.05),ei(-.9,3.05,.12),ei(0,2.98,.14),ei(.9,3.05,.12),ei(1.8,3.25,.05)]);Je(e,je(new Rs(w,40,.12,10),C.rope));for(let _ of[-1.2,-.4,.4,1.2])e.add(Xd(_,2.95+.03*_*_,.25));let I=new Ee;I.position.set(0,3.2,.6),e.add(I),I.add(gt(.02,.02,.14,C.kuro,0,-.07,0));let A=Yt(.2,C.bronze,0,-.32,0,1,.95,1,28);I.add(A),I.add(ce(.3,.02,.03,C.black,0,-.38,.17));let D=new Ms([ei(0,-.5,0),ei(.02,-1.2,.03),ei(-.01,-1.9,.02),ei(0,-2.25,0)]);I.add(je(new Rs(D,20,.05,10),C.bellrope)),I.add(Yt(.07,C.bellrope,0,-2.3,0,1,1.3,1)),I.traverse(_=>Ke(_,"suzu"));let z=new Ee;z.position.set(0,.66,1.5),e.add(z),Je(z,$a(1.7,.7,.7,.02,C.woodD)).position.set(0,.35,0);for(let _=0;_<9;_++){let S=ce(1.62,.04,.08,C.wood,0,.72,-.28+_*.07);S.rotation.x=.5,z.add(S)}Je(z,ce(1,.2,.02,new Be({map:Rd("奉納",{bg:"#2a1a10",fg:"#e7c66a",size:64,w:256,h:96}),roughness:.6}),0,.42,.36)),z.traverse(_=>Ke(_,"saisen"));let j=new zt(C.foxfire.clone());return j.scale.set(.5,.5,1),e.userData.glint=j,e.userData.suzu=I,e.userData.sai=z,e.userData.doorC=r,e.userData.lock=a,e.userData.nai=n,e.userData.naiL=d,e.userData.pins=c,e.userData.bachi=u,e.userData.kagami=o,e}function rp(){let e=new Ee;for(let a of[-.85,.85])Je(e,ce(.08,1.7,.08,C.wood,a,.85,0));Je(e,ce(1.9,.06,.1,C.wood,0,1.68,0));let t=je(Yi(new Ct(2.1,.05,.5,10,1,1),a=>.03*a*a),C.roof,0,1.75,0);e.add(t),Je(e,ce(1.75,.03,.03,C.red,0,1.38,.02));let i=[],r=new Be({map:sy(),transparent:!0,alphaTest:.5,roughness:.8,side:ir});for(let a=0;a<4;a++){let s=new Ee;s.position.set(-.6+a*.4,1.38,.03),e.add(s);let n=new ke(new xt(.34,.3),new Be({map:ay(a,!0),transparent:!0,alphaTest:.5,roughness:.8}));n.position.y=-.12,n.castShadow=!0;let o=new ke(new xt(.34,.3),r);o.position.y=-.12,o.rotation.y=Math.PI;let l=new Ee;l.add(n,o),l.rotation.y=Math.PI,s.add(l),i.push({piv:l,front:n,i:a})}for(let a=0;a<6;a++){let s=new ke(new xt(.26,.23),r);s.position.set(-.75+a*.3,.8+a%2*.05,.02),s.rotation.z=(a%3-1)*.1,s.rotation.y=Math.PI,e.add(s)}return Je(e,ce(1.75,.03,.03,C.red,0,.9,.02)),e.traverse(a=>Ke(a,"ema")),e.userData.emas=i,e}function ap(){let e=new Ee,t=[];for(let g=0;g<=16;g++){let m=-1+2*g/16;t.push(new se(.44+.08*(1-m*m),m*.32))}let i=je(new Es(t,40),new Be({map:Is("#7a2a18","#3a0e06",17),roughness:.45}),0,0,0);i.rotation.x=Math.PI/2,e.add(i),Ke(i,"taikoRim");let r=new Be({map:oy(),roughness:.8}),a=je(new kn(.43,48),r,0,0,.325);e.add(a),Ke(a,"taikoHead");let s=je(new kn(.43,48),r,0,0,-.325);s.rotation.y=Math.PI,e.add(s),Ke(s,"taikoHead");for(let g of[.32,-.32])for(let m=0;m<28;m++){let f=m/28*Math.PI*2;e.add(Yt(.014,C.gold,Math.cos(f)*.455,Math.sin(f)*.455,g,1,1,1,6))}for(let g of[-1,1]){let m=je(new _i(.04,.01,6,12),C.gold,g*.52,0,0);m.rotation.y=Math.PI/2,e.add(m)}let n=new Ee;n.position.y=-1.05,e.add(n);for(let g of[-1,1]){let m=ce(.08,1,.08,C.woodD,g*.5,.45,0);m.rotation.z=g*.15,n.add(m);let f=ce(.1,.06,.6,C.woodD,g*.55,.03,0);n.add(f)}n.add(ce(1.1,.06,.08,C.woodD,0,.25,0));for(let g of[-1,1]){let m=ce(.08,.1,.3,C.woodD,g*.5,.92,0);n.add(m)}let o=new Ee;for(let g of[-1,1]){let m=gt(.018,.022,.42,C.woodL,g*.1,0,0,10);m.rotation.z=g*.6,o.add(m)}o.position.set(.5,-.12,.34),o.rotation.z=.5,e.add(o),o.visible=!1,e.userData.bachi=o;let l=new Ee;l.position.set(0,-.72,0),e.add(l);let h=ce(.5,.16,.34,C.woodD,0,0,0);l.add(h);let u=new Ee;l.add(u),u.add(ce(.46,.12,.3,C.wood,0,0,.03));let c=new ke(new xt(.44,.11),new Be({map:Qa("軒の灯にならいて打つべし",{vertical:!1,bg:"#2a1a10",fg:"#e7c66a",w:512,h:128,size:40,border:"#b38a3c"}),roughness:.6}));c.position.set(0,0,.182),u.add(c);let d=new Ee,p=new ke(new xt(.2,.14),new Be({color:15985366,roughness:.9}));p.rotation.x=-Math.PI/2,p.position.y=.062,d.add(p);let v=th();return v.scale.setScalar(1.7),v.rotation.set(-Math.PI/2,0,.5),v.position.set(0,.07,0),d.add(v),d.position.z=.02,d.visible=!1,u.add(d),e.userData.drawer=u,e.userData.needle=d,e.traverse(g=>{g.userData.act||Ke(g,"taiko")}),e}function sp(){let e=new Ee;for(let h of[-1.05,1.05])for(let u of[-.85,.85])e.add(gt(.08,.08,2.6,C.shu,h,1.3,u,12));let t=new Ee;t.position.y=2.6,e.add(t);for(let h of[-1,1]){let u=je(Yi(new Ct(3,.12,1.4,20,1,1),c=>.03*c*c),C.roof,0,.3,h*.62);u.rotation.x=h*.48,t.add(u)}t.add(ce(2.6,.16,.2,C.roof,0,.62,0)),t.add(ce(2.3,.14,.14,C.shu,0,-.02,.85)),t.add(ce(2.3,.14,.14,C.shu,0,-.02,-.85));let i=new Ee;i.position.set(0,0,0),e.add(i),i.add(ce(1.7,.55,.9,C.stone,0,.28,0)),i.add(ce(1.7,.2,.1,C.stone,0,.65,.4)),i.add(ce(1.7,.2,.1,C.stone,0,.65,-.4)),i.add(ce(.1,.2,.9,C.stone,.8,.65,0)),i.add(ce(.1,.2,.9,C.stone,-.8,.65,0));let r=new xt(1.5,.7,12,6);r.rotateX(-Math.PI/2);let a=new ke(r,new Be({color:1849946,roughness:.05,metalness:.3,transparent:!0,opacity:.85}));a.position.y=.7,i.add(a);let s=Os();s.position.set(.3,.6,.05),s.rotation.x=.2,i.add(s);let n=new zt(C.glow);n.scale.set(.18,.18,1),n.position.set(.3,.69,.05),i.add(n);let o=gt(.04,.04,1,new Be({color:6982202,roughness:.5}),-.6,1,-.25);o.rotation.z=1.1,e.add(o),Je(e,ce(1.5,.03,.05,new Be({color:6982202,roughness:.6}),0,.74,.36));let l=na();return l.position.set(0,.79,.3),l.rotation.y=.15,l.visible=!1,e.add(l),i.traverse(h=>Ke(h,"chozu")),e.userData.water=a,e.userData.cork=s,e.userData.shine=n,e.userData.ladle=l,e}function sh(e=!1){let t=new Ee;if(Je(t,ce(.9,.5,.7,C.stoneD,0,.25,0)),Je(t,ce(.78,.35,.58,C.stone,0,.675,0)),Je(t,ce(.86,.08,.66,C.stoneD,0,.89,0)),e){let s=new ke(new xt(.56,.28),new Be({map:Xl(["腰はくびれて","丸ふたつ","腹は空っぽ","酒を抱いて眠る"]),roughness:.95}));s.position.set(0,.675,-.293),s.rotation.y=Math.PI,t.add(s),t.userData.carve=s;let n=new ke(new xt(.5,.25),new Be({map:Xl(["わが好物","うしろに記す"]),roughness:.95}));n.position.set(0,.675,.293),t.add(n)}let i=new Ee;i.position.y=.93,t.add(i),i.add(je(Hd(),new Be({vertexColors:!0,roughness:.92})));let r=[];for(let s of[-1,1]){let n=new ke(new Ur(.013,10,8),new hi({color:16765024}));n.position.set(s*.045,.742,.19),n.visible=!1,i.add(n),r.push(n);let o=new zt(C.eyeGlow||(C.eyeGlow=Object.assign(C.foxfire.clone(),{depthTest:!1})));o.scale.set(.2,.2,1),o.renderOrder=5,n.add(o)}t.userData.eyes=r;let a=je(new Wa(.15,.2,24,1,!0,-Math.PI*.42,Math.PI*.84),new Be({color:12855831,roughness:1,side:Ht}),0,.5,.08);if(a.rotation.x=-.12,i.add(a),e){let s=gt(.009,.009,.16,C.gold,0,.655,.24,8);s.rotation.z=Math.PI/2,i.add(s),t.userData.key=s}else{let s=new ke(ks(),zs());s.scale.setScalar(.5),s.position.set(0,.632,.262),s.visible=!1,i.add(s),t.userData.hoju=s;let n=Yt(.03,C.black,0,.642,.245,.9,.55,1.5,14);n.castShadow=!1,i.add(n),n.visible=!1;let o=new Ee;o.position.set(0,.652,.17),i.add(o);let l=je(new Kt(.016,.034,.13,14),new Be({color:12433322,roughness:.95}));l.rotation.x=Math.PI/2,l.position.set(0,-.014,.065),l.scale.set(1,.55,1),o.add(l);let h=new Be({map:Cd(),color:10137722,roughness:1,transparent:!0}),u=new Ee;i.add(u),u.add(Yt(.062,h,0,.668,.238,1.05,.8,1.25,16)),u.add(Yt(.04,h,.035,.7,.2,1,.8,1,12)),u.add(Yt(.038,h,-.03,.63,.22,1,.8,1.1,12)),t.userData.jaw=o,t.userData.cav=n,t.userData.mossM=u;let c=new ke(new xt(.62,.31),new Be({map:Xl(["失せし玉","天にちかく","青くまたたく","還る夜","弟の口","かるくならむ"]),roughness:.95}));c.position.set(0,.675,.2915),t.add(c);let d=new ke(new xt(.74,.36),new Be({map:Cd(),transparent:!0,roughness:1,depthWrite:!1}));d.position.set(0,.675,.2935),t.add(d);let p=new ke(new xt(.86,.2),d.material);p.position.set(0,.82,.2945),t.add(p),t.userData.moss=[d,p],t.userData.insc=c}return t}function np(){let e=new Ee;Je(e,ce(.6,.9,.45,C.shu,0,.45,0)),Je(e,ce(.66,.05,.5,C.woodD,0,.92,0));let t=new Ee;t.position.set(0,.95,0),t.scale.setScalar(1.35),e.add(t);let i=je(new Kt(.11,.11,.4,6),C.wood,0,.2,0);t.add(i),t.add(je(new Kt(.115,.115,.03,6),C.woodD,0,.41,0));let r=new ke(new xt(.09,.3),new Be({map:Qa("御神籤",{bg:"#f1e4c6",fg:"#1d1510",w:64,h:256,size:52,border:"#c42a17"}),roughness:.7}));r.position.set(0,.2,.0955),t.add(r);let a=gt(.008,.008,.12,C.woodL,0,.45,0,6);a.visible=!1,t.add(a);let s=new ke(new xt(.3,.72),new Be({map:Qa("おみくじ",{bg:"#f6ecd6",fg:"#1d1510",w:128,h:320,size:70,border:"#c42a17"}),roughness:.85}));return s.position.set(0,.45,.228),e.add(s),e.traverse(n=>Ke(n,"omikuji")),e.userData.box=t,e.userData.stick=a,e}function op(){let e=new Ee;e.add(gt(.32,.36,.14,C.stoneD,0,.07,0,6)),e.add(gt(.11,.14,.9,C.stone,0,.6,0,12)),e.add(gt(.28,.2,.14,C.stone,0,1.1,0,6)),Je(e,ce(.36,.34,.36,C.stone,0,1.34,0));let t=ce(.2,.16,.37,C.flame,0,1.34,0);e.add(t);let i=ce(.37,.16,.2,C.flame,0,1.34,0);e.add(i),Je(e,je(new Wa(.42,.3,6),C.stone,0,1.66,0)),e.add(Yt(.07,C.stone,0,1.86,0));let r=new zt(C.glow);return r.scale.set(1.1,1.1,1),r.position.y=1.34,e.add(r),e}function to(e=1){let t=new Ee,i=new Ms([ei(0,0,0),ei(.02,-.06,0),ei(.01,-.13,.01),ei(-.03,-.18,.02)]),r=new Rs(i,16,.026,10),a=r.attributes.position;for(let s=0;s<a.count;s++){let n=Math.min(1,Math.max(0,-a.getY(s)/.19)),o=1-n*.75,l=i.getPoint(n);a.setX(s,l.x+(a.getX(s)-l.x)*o),a.setZ(s,l.z+(a.getZ(s)-l.z)*o)}return r.computeVertexNormals(),t.add(je(r,C.chili||(C.chili=new Be({color:14163472,roughness:.3,emissive:3802112,emissiveIntensity:.4})))),t.add(gt(.024,.02,.02,C.stem||(C.stem=new Be({color:4160042,roughness:.7})),0,.01,0,10)),t.add(gt(.005,.006,.04,C.stem,0,.035,0,6)),t.scale.setScalar(e),t}function lp(){let e=new Ee;e.add(gt(.11,.12,.05,C.woodD,0,.025,0,18));let t=to(1.6);t.position.set(0,.36,0),t.rotation.z=.25,e.add(t);let i=to(1.1);return i.position.set(.05,.26,.04),i.rotation.set(.3,1.2,-.4),e.add(i),e}function hp(){let e=new Ee,t=new Be({color:15261908,roughness:1}),i=new Be({color:8018490,roughness:1});e.add(Yt(.15,t,0,.1,0,1.25,.7,1)),e.add(Yt(.06,i,-.05,.17,-.02,1.4,.5,1.3));let r=Yt(.085,t,.16,.11,.05,1,.85,1);e.add(r);for(let s of[-1,1]){let n=je(new Wa(.032,.06,4),s>0?t:i,.16+s*.045,.19,.05);n.rotation.z=-s*.25,e.add(n)}for(let s of[-1,1])e.add(ce(.025,.004,.004,C.black,.225,.125,.05+s*.03));let a=new ke(new _i(.13,.022,8,20,Math.PI*1.1),i);return a.rotation.set(Math.PI/2,0,.4),a.position.set(-.02,.04,0),e.add(a),e.userData.head=r,e}function up(){let e=new Ee,t=je(Hd(),new Be({vertexColors:!0,roughness:.92}));t.scale.setScalar(.42),e.add(t);let i=je(new Wa(.06,.08,16,1,!0,-Math.PI*.42,Math.PI*.84),new Be({color:12855831,roughness:1,side:Ht}),0,.21,.035);return e.add(i),e}function cp(){let e=new Ee,t=new Be({color:9429200,roughness:.05,metalness:.1,transparent:!0,opacity:.55}),i=[[0,0],[.032,0],[.034,.01],[.034,.1],[.024,.13],[.03,.15],[.02,.18],[.016,.2],[.016,.22],[0,.22]].map(([r,a])=>new se(r,a));return e.add(je(new Es(i,20),t)),e.add(Yt(.012,C.water2||C.white,0,.145,0)),e.add(gt(.017,.017,.01,C.blueTub,0,.222,0,12)),e}function dp(){let e=new Ee;e.add(ce(.1,.025,.23,C.woodL,0,.06,0));for(let i of[-.06,.06])e.add(ce(.09,.05,.025,C.woodL,0,.025,i));let t=new ke(new _i(.03,.006,6,14,Math.PI),C.red);return t.position.set(0,.075,.03),t.rotation.y=Math.PI/2,e.add(t),e}var{M:wt}=Pd,De=(e,t,i)=>new P(e,t,i);function Fy(e){Gd();let t={anim:[],lights:[],lan:[]};e.background=new Ye(461080),e.fog=new N_(724516,.028);let i=new ke(new Ur(90,32,16),new hi({map:hy(),side:Jt,fog:!1,depthWrite:!1}));e.add(i);let r=[],a=Ei(4);for(let O=0;O<700;O++){let $=a()*Math.PI*2,fe=.08+a()*1.3,ee=85;r.push(Math.cos($)*Math.cos(fe)*ee,Math.sin(fe)*ee,Math.sin($)*Math.cos(fe)*ee)}let s=new Ut;s.setAttribute("position",new ot(r,3)),e.add(new z_(s,new Qc({color:13621503,size:.22,sizeAttenuation:!0,fog:!1,transparent:!0,opacity:.85})));let n=new ke(new kn(3.2,40),new hi({color:16774096,fog:!1}));n.position.set(-30,38,-62),n.lookAt(0,0,0),e.add(n);let o=new zt(new za({map:Vn("rgba(255,240,200,.9)","rgba(150,170,255,.18)"),blending:br,fog:!1,depthWrite:!1}));o.position.copy(n.position),o.scale.set(34,34,1),e.add(o),Ke(n,"h_tsuki");let l=new zt(new za({map:Vn("rgba(255,255,255,1)","rgba(170,190,255,.25)"),blending:br,fog:!1,depthWrite:!1,transparent:!0}));l.position.set(24,33,-50),l.scale.setScalar(2.2),e.add(l),Ke(l,"h_hoshi");let h=new ke(new Ur(2.4,8,6),new hi({colorWrite:!1,depthWrite:!1}));h.position.copy(l.position),e.add(h),Ke(h,"h_hoshi"),t.moon=n,t.hoshi=l,e.add(new dd(3820170,1708556,.55));let u=new vd(10465535,.75);u.position.set(-12,20,12),u.castShadow=!0,u.shadow.mapSize.set(1024,1024);let c=u.shadow.camera;c.left=-22,c.right=22,c.top=22,c.bottom=-22,c.near=1,c.far=70,u.shadow.bias=-8e-4,u.shadow.normalBias=.03,e.add(u),t.moonL=u;let d=(O,$,fe,ee=6,it=9)=>{let Te=new Ds(16751184,ee,it,1.6);return Te.position.set(O,$,fe),e.add(Te),t.lights.push(Te),Te.userData.base=ee,Te},p=new ke(new xt(120,120),wt.ground);p.rotation.x=-Math.PI/2,p.receiveShadow=!0,e.add(p);let v=new Ct(1.5,.08,.7),g=[];for(let O=12;O>=-12;O-=.78)g.push([0,O,0]);for(let O=1.2;O<=9;O+=.78)g.push([O,2.2,Math.PI/2]);for(let O=-1.2;O>=-9;O-=.78)g.push([O,2.2,Math.PI/2]);let m=new Dn(v,wt.path,g.length),f=new mt,M=new bi,x=De(1,1,1);g.forEach(([O,$,fe],ee)=>{M.setFromAxisAngle(De(0,1,0),fe+(a()-.5)*.04),f.compose(De(O+(a()-.5)*.05,.03,$),M,De(1+(a()-.5)*.1,1,1)),m.setMatrixAt(ee,f)}),m.receiveShadow=!0,e.add(m);let w=[];for(let O=0;O<90;O++){let $=a()*Math.PI*2,fe=21+a()*22;w.push([Math.cos($)*fe,Math.sin($)*fe*.9,.8+a()*.7])}[[-15,-14],[15,-15],[-17,9],[17,11],[-6,-21],[7,-21],[-20,-3],[20,-2],[-13,16],[13,17]].forEach(([O,$])=>w.push([O,$,1+a()*.4]));let I=new Dn(new Kt(.25,.4,1,8),new Be({color:3810840,roughness:1}),w.length),A=new Wa(1,1,9),D=[0,1,2].map(O=>new Dn(A,O%2?wt.leaf2:wt.leaf,w.length));w.forEach(([O,$,fe],ee)=>{f.compose(De(O,3*fe,$),M.identity(),De(fe,6*fe,fe)),I.setMatrixAt(ee,f),D.forEach((it,Te)=>{f.compose(De(O,(5+Te*3.2)*fe,$),M.setFromAxisAngle(De(0,1,0),ee+Te),De((3.4-Te*.8)*fe,(5-Te*.6)*fe,(3.4-Te*.8)*fe)),it.setMatrixAt(ee,f)})}),I.castShadow=!0,e.add(I),D.forEach(O=>{O.castShadow=!0,e.add(O)});let z=new ke(new Kt(70,70,14,48,1,!0),new hi({color:658460,side:Jt,fog:!1}));z.position.y=4,e.add(z);let j=[],_=[],S=(O,$,fe,ee,it)=>{let Te=Math.round(Math.hypot(fe-O,ee-$)/1.2);for(let Ne=0;Ne<=Te;Ne++){let Fe=O+(fe-O)*Ne/Te,Oe=$+(ee-$)*Ne/Te;it&&it(Fe,Oe)||j.push([Fe,Oe])}_.push([O,$,fe,ee])};S(-15,14,-2.6,14),S(2.6,14,15,14),S(-15,14,-15,-17),S(15,14,15,-17),S(-15,-17,15,-17);let N=new Dn(new Ct(.14,1.1,.14),wt.shu,j.length);j.forEach(([O,$],fe)=>{f.compose(De(O,.55,$),M.identity(),x),N.setMatrixAt(fe,f)}),N.castShadow=!0,e.add(N);for(let[O,$,fe,ee]of _)for(let it of[.95,.45]){let Te=Math.hypot(fe-O,ee-$),Ne=new ke(new Ct(Te,.08,.08),wt.shu);Ne.position.set((O+fe)/2,it,($+ee)/2),Ne.rotation.y=-Math.atan2(ee-$,fe-O),e.add(Ne)}[[-1.6,9.2],[1.6,9.2],[-3.5,-10.4],[3.5,-10.4],[-1.6,3],[1.6,3]].forEach(([O,$])=>{let fe=op();fe.position.set(O,0,$),e.add(fe),O===-3.5&&$===-10.4&&(fe.traverse(ee=>Ke(ee,"toro")),t.toro=fe)});let J=Wd();J.position.set(0,0,13),J.rotation.y=Math.PI,e.add(J);let L=jd();L.position.set(0,0,13.05),L.rotation.y=Math.PI,e.add(L);let Q=qd();Q.position.set(0,0,11.3),Q.rotation.y=Math.PI,e.add(Q);let X=new ke(new xt(3.2,2.2),new hi({color:16752720,transparent:!0,opacity:0,blending:br,depthWrite:!1}));X.position.set(0,1.1,14.2),X.rotation.y=Math.PI,e.add(X);let re=new Ee;re.visible=!1,e.add(re);for(let O=0;O<14;O++){let $=sa(O%3?wt.lanR:wt.lanW,1.2);$.position.set((O%2?-1:1)*(1.6+O%4*.6),2.4+O%3*.2,17+O*1.6),re.add($);let fe=new zt(wt.glow);fe.scale.set(1.6,1.6,1),fe.position.copy($.position),re.add(fe)}let Y=new Ds(16752720,0,16,1.4);Y.position.set(0,2.5,17),e.add(Y),[-2.7,2.7].forEach(O=>{let $=new ke(new Kt(.04,.05,3.2,8),wt.woodD);$.position.set(O,1.6,12.2),e.add($);let fe=new ke(new Ct(.5,.04,.04),wt.woodD);fe.position.set(O-Math.sign(O)*.2,3.1,12.2),e.add(fe);let ee=sa(wt.lanW,1.5);ee.position.set(O-Math.sign(O)*.35,2.65,12.2),e.add(ee),Ke(ee,"chochin"),ee.traverse(Te=>Ke(Te,"chochin"));let it=new zt(wt.glow);it.scale.set(2,2,1),it.position.copy(ee.position),e.add(it),t.lan.push({o:ee,base:ee.position.clone(),ph:O})}),d(0,2.6,11.4,9,10);let U=ip();U.position.set(0,0,-13),e.add(U);let V=new Ee;e.add(V);let te=new ke(ks(),zs());te.scale.setScalar(1.4),V.add(te);let me=new ke(new Ur(.28,8,6),new hi({colorWrite:!1,depthWrite:!1}));V.add(me),V.add(U.userData.glint),V.traverse(O=>Ke(O,"hoju")),t.hojuHome=De(2.6,5.5,-13.75),V.position.copy(t.hojuHome);let H=new Ds(5943551,1.2,2.2,1.6);V.add(H);let ae=rp();ae.position.set(-3,0,-7.4),ae.rotation.y=.45,e.add(ae);let de=ap();de.position.set(2,1.05,-7.6),de.rotation.y=-.3,e.add(de),d(0,3,-10.4,10,10),d(-1.6,2.4,-5.8,4,5),d(1.6,2.4,-5.8,4,5),d(0,3.4,-11.6,4,6),["don","don","ka","don","ka","don","ka"].forEach((O,$)=>{let fe=-2.7+$*.9,ee=O==="don",it=ee?3.62:3.72,Te=sa(wt.lanR,ee?1.25:.72);Te.position.set(fe,it,-11.3),e.add(Te);let Ne=it+.27*(ee?1.25:.72),Fe=new ke(new Kt(.008,.008,4.15-Ne,5),wt.kuro);Fe.position.set(fe,(4.15+Ne)/2,-11.3),e.add(Fe);let Oe=new zt(wt.glow);Oe.scale.setScalar(ee?1.3:.8),Oe.position.copy(Te.position),e.add(Oe),t.lan.push({o:Te,base:Te.position.clone(),ph:$})});let xe=new Ee;e.add(xe);let Ce=eo("射的","#8a1a12");Ce.position.set(8.5,0,-.3),Ce.rotation.y=Math.PI/2-.5,e.add(Ce);let ye=$d(Ce);Ce.traverse(O=>{O.userData.act||Ke(O,"shateki")});let Pe=eo("金魚","#1f3a7a",!0);Pe.position.set(12.5,0,-.3),Pe.rotation.y=-Math.PI/2+.5,e.add(Pe);let Ve=ep(Pe);Pe.traverse(O=>{O.userData.act||Ke(O,"kingyo")});let T=eo("型抜き","#2a5a3a");T.position.set(10.5,0,-4.4),e.add(T);let ge=tp(T);T.traverse(O=>{O.userData.act||Ke(O,"katanuki")});let le=[];for(let O=0;O<4;O++){let $=2.8-O*2.3;le.push([De(8.8,3.1,$),De(12.2,3.1,$-1.3)])}le.push([De(-1.6,3.4,8),De(-1.6,3.4,-6)],[De(1.6,3.4,8),De(1.6,3.4,-6)]);for(let[O,$]of le){let fe=O.clone().lerp($,.5);fe.y-=.45;let ee=new Ll(O,fe,$),it=new ke(new Rs(ee,20,.01,4),wt.kuro);e.add(it);let Te=Math.round(O.distanceTo($)/.9);for(let Ne=1;Ne<Te;Ne++){let Fe=ee.getPoint(Ne/Te),Oe=sa(Ne%2?wt.lanR:wt.lanW,.9);if(Oe.position.copy(Fe).add(De(0,-.26,0)),e.add(Oe),t.lan.push({o:Oe,base:Oe.position.clone(),ph:Ne*1.7+Fe.z}),Ne%2){let He=new zt(wt.glow);He.scale.set(1,1,1),He.position.copy(Oe.position),e.add(He),t.lan.push({o:He,base:He.position.clone(),ph:Ne*1.7+Fe.z,spr:1})}}}d(10.5,2.6,1.5,9,9),d(10.5,2.8,-2.6,3.2,6),d(0,3,2,5,9);let he=sp();he.position.set(-10.2,0,-2.4),e.add(he);let oe=sh(!0);oe.position.set(-11.9,0,.4),oe.rotation.y=0,e.add(oe),oe.traverse(O=>Ke(O,"kitsuneL"));let Ue=sh(!1);Ue.position.set(-8.5,0,.4),Ue.rotation.y=-0,e.add(Ue),Ue.traverse(O=>Ke(O,"kitsuneR"));let ve=np();ve.position.set(-8.9,0,-1.4),ve.rotation.y=-.3,e.add(ve),d(-10.2,2.3,-1.4,7,7),d(-10.2,2,1.8,3,6),[-11.25,-9.15].forEach((O,$)=>{let fe=sa(wt.lanW,1);fe.position.set(O,2.2,-1.5),e.add(fe);let ee=new zt(wt.glow);ee.scale.set(1.2,1.2,1),ee.position.copy(fe.position),e.add(ee),t.lan.push({o:fe,base:fe.position.clone(),ph:$*2})});let ze=[n,h],$e=(O,$,fe,ee,it,Te=0)=>(O.position.set(fe,ee,it),O.rotation.y=Te,e.add(O),O.traverse(Ne=>Ke(Ne,$)),ze.push(O),O);t.oki=$e(lp(),"h_togarashi",1.6,1.72,3,.6);let et=new ke(new Ct(.6,.36,.45),C.woodD);et.position.set(-12.5,.18,6.9),e.add(et),t.neko=$e(hp(),"h_neko",-12.55,.36,6.9,-.6);let R=new ke(new Ct(.35,.3,.35),C.stoneD);R.position.set(13.2,.15,10.2),e.add(R),t.kogi=$e(up(),"h_kogitsune",13.2,.3,10.2,Math.PI+.5);let b=new ke(new Ct(.9,.42,.35),C.wood);b.position.set(7.4,.21,5.6),b.rotation.y=.4,e.add(b),$e(cp(),"h_ramune",7.45,.42,5.6),$e(dp(),"h_geta",-.9,0,5.4,.7);let G=new Ee;G.add(ce(.55,.03,.4,C.woodD,0,.015,0)),G.add(ce(.55,.3,.03,C.wood,0,.15,.185)),G.add(ce(.55,.3,.03,C.wood,0,.15,-.185)),G.add(ce(.03,.3,.34,C.wood,.26,.15,0)),G.add(ce(.03,.3,.34,C.wood,-.26,.15,0));let ie=new Ee;ie.position.set(0,.3,-.2),G.add(ie),ie.add(ce(.57,.03,.42,C.wood,0,.015,.2)),ie.add(ce(.08,.012,.03,C.woodD,0,.036,.38));let _e=Kl();_e.rotation.set(0,0,Math.PI/2),_e.position.set(0,.07,0),_e.visible=!1,G.add(_e),G.userData.lid=ie,G.userData.bachi=_e,t.bachiB=$e(G,"bachiB",9.75,0,1.5,-.25),t.hidden=ze;let ue=new Ds(16756848,2.4,7,1.4);e.add(ue),t.hand=ue;let qe=new Ee;qe.visible=!1,e.add(qe);for(let O=0;O<26;O++){let $=new zt(wt.foxfire);$.scale.set(.45,.45,1);let fe=a()*Math.PI*2,ee=3+a()*11;$.position.set(Math.cos(fe)*ee,1.4+a()*2.6,Math.sin(fe)*ee),$.userData.base=$.position.clone(),$.userData.ph=a()*6,qe.add($)}Object.assign(t,{hoju:V,torii:J,kido:L,dai:Q,beyond:X,outside:re,outL:Y,hai:U,ema:ae,tk:de,shateki:Ce,sg:ye,kingyo:Pe,kg:Ve,kata:T,kt:ge,cho:he,foxL:oe,foxR:Ue,kuji:ve,fires:qe});let Re=(O,$,fe)=>(O.updateMatrixWorld(!0),{pos:O.localToWorld($.clone()),look:O.localToWorld(fe.clone())});return t.stations=[{name:$L`鳥居`,pos:De(0,1.6,7.4),look:De(0,2.3,13)},{name:$L`拝殿`,pos:De(0,1.6,-1.4),look:De(0,2.4,-12)},{name:$L`屋台通り`,pos:De(10.5,1.6,5.2),look:De(10.5,1.5,-4)},{name:$L`手水舎`,pos:De(-10.2,1.6,4.6),look:De(-10.2,1.2,-2.6)}],t.focus={shateki:Re(Ce,De(0,1.4,1.75),De(0,1.42,-.4)),kingyoBox:Object.assign(Re(Pe,De(.86,1.14,.95),De(.86,.93,.42)),{fitW:.8,liftL:.1}),kingyoTub:Re(Pe,De(-.28,1.8,1.1),De(-.28,.62,.15)),kata:Re(T,De(0,1.5,1.3),De(0,.92,.22)),kataBoard:Re(T,De(0,1.42,.98),De(0,1,.52)),kuji:Re(ve,De(0,1.38,1.6),De(0,.9,0)),fox:Re(oe,De(-.05,1.3,2),De(0,.95,0)),sanpai:Re(U,De(0,1.55,4.4),De(0,1.8,.8)),chozuF:Re(he,De(0,2.1,.9),De(0,.5,-.1)),foxBack:Re(oe,De(.25,1.1,-1.6),De(0,.66,0)),foxR:Re(Ue,De(.05,1.2,1.85),De(0,.86,0)),foxRFace:Object.assign(Re(Ue,De(0,1.78,.74),De(0,1.63,.22)),{zoom:1.2}),foxRDai:Re(Ue,De(0,.75,1.25),De(0,.67,.29)),naijin:Re(U,De(.3,1.9,-1.3),De(0,1.5,-3.4)),naijinOut:{pos:De(.3,2,-14.3),look:De(-3,1.35,-7.4),zoom:2.7},ema:Re(ae,De(0,1.35,1.75),De(0,1.22,0)),taiko:Re(de,De(0,.05,1.8),De(0,-.3,0)),taikoDr:Re(de,De(.35,-.1,.95),De(0,-.68,.3)),dai:Re(Q,De(0,1.8,1.4),De(0,.85,0)),toro:Re(t.toro,De(.55,1.55,1.35),De(0,1.3,0)),crate_:Re(t.bachiB,De(0,1.05,.75),De(0,.1,0)),exit:{pos:De(0,1.6,16.5),look:De(0,1.8,26)}},t}function By(e,t,i){let r=(i?1.8:1)*(e.sway||1),a=e.lightMul==null?1:e.lightMul;for(let l of e.lan){let h=Math.sin(t*1.3*Math.min(r,2.4)+l.ph)*.05*r;l.o.position.x=l.base.x+h*.4,l.spr||(l.o.rotation.z=h)}for(let l of e.lights)l.intensity=l.userData.base*a*(i?1.35:1)*(1+Math.sin(t*9+l.position.x)*.03+Math.sin(t*23+l.position.z)*.02);let s=e.kg.water.geometry.attributes.position;for(let l=0;l<s.count;l++)s.setY(l,Math.sin(s.getX(l)*9+t*2)*.004+Math.cos(s.getZ(l)*11+t*1.6)*.004);s.needsUpdate=!0;let n=e.hai.userData.glint;n.material.opacity=.7+.3*Math.sin(t*2.3),n.scale.setScalar((e.hoju.position.y>3?.8:.35)+.15*Math.sin(t*3.1));let o=e.cho.userData.shine;o.visible=e.cho.userData.cork.visible,o.scale.setScalar(.26+.08*Math.sin(t*4));{let l=t%3.6/.4|0,h=t%.4/.4,u=(e.beatU||[2,2,1,2,1,2,1,0,0])[l]||0;e.hoshi.material.opacity=u?Math.max(.15,1-h*1.6):.15,e.hoshi.scale.setScalar(u===2?3:u===1?2:1.4)}if(e.neko&&(e.neko.scale.y=1+Math.sin(t*1.6)*.025),e.fires.visible)for(let l of e.fires.children)l.position.y=l.userData.base.y+Math.sin(t*1.2+l.userData.ph)*.35,l.position.x=l.userData.base.x+Math.sin(t*.6+l.userData.ph)*.4,l.material.opacity=.7}function Hy(e){let t=0,i=null,r=null,a=null,s=null,n=null,o=null,l=null,h=null,u=!0,c=0,d=0;try{u=localStorage.getItem("jinja-snd")!=="0"}catch{}function p(){if(!i)try{i=new(window.AudioContext||window.webkitAudioContext),a=i.createDynamicsCompressor(),a.threshold.value=-14,a.ratio.value=3,a.connect(i.destination),r=i.createGain(),r.gain.value=u?.85:0,r.connect(a),s=i.createConvolver();let U=i.sampleRate*2.6,V=i.createBuffer(2,U,i.sampleRate);for(let ae=0;ae<2;ae++){let de=V.getChannelData(ae);for(let xe=0;xe<U;xe++)de[xe]=(Math.random()*2-1)*Math.pow(1-xe/U,3.2)}s.buffer=V;let te=i.createGain();te.gain.value=.55,s.connect(te),te.connect(r),n=i.createGain(),n.gain.value=1,n.connect(s),o=i.createGain(),l=i.createBiquadFilter(),l.type="lowpass",l.frequency.value=1100,l.Q.value=.4,o.connect(l),l.connect(r);let me=i.createGain();me.gain.value=.9,l.connect(me),me.connect(n),o.gain.value=0,h=i.createGain(),h.gain.value=0,h.connect(r);let H=i.createGain();H.gain.value=.35,h.connect(H),H.connect(n),window.BGM&&BGM.on(i,r)}catch{i=null}return i&&i.state==="suspended"&&!document.hidden&&i.resume(),i}let v=()=>i.currentTime;function g(U,V,te,me="sine",H=.2,ae,de){let xe=p();if(!xe)return;let Ce=xe.createOscillator(),ye=xe.createGain(),Pe=v()+V;Ce.type=me,Ce.frequency.setValueAtTime(U,Pe),ae&&Ce.frequency.exponentialRampToValueAtTime(ae,Pe+te),ye.gain.setValueAtTime(0,Pe),ye.gain.linearRampToValueAtTime(H,Pe+.006),ye.gain.exponentialRampToValueAtTime(4e-4,Pe+te),Ce.connect(ye),ye.connect(de||r),Ce.start(Pe),Ce.stop(Pe+te+.05)}let m=null;function f(U,V,te=.2,me=1200,H=1,ae="bandpass",de){let xe=p();if(!xe)return;if(!m){m=xe.createBuffer(1,xe.sampleRate*2,xe.sampleRate);let T=m.getChannelData(0);for(let ge=0;ge<T.length;ge++)T[ge]=Math.random()*2-1}let Ce=xe.createBufferSource();Ce.buffer=m;let ye=xe.createBiquadFilter();ye.type=ae,ye.frequency.value=me,ye.Q.value=H;let Pe=xe.createGain(),Ve=v()+U;Pe.gain.setValueAtTime(te,Ve),Pe.gain.exponentialRampToValueAtTime(4e-4,Ve+V),Ce.connect(ye),ye.connect(Pe),Pe.connect(de||r),Ce.start(Ve,Math.random()),Ce.stop(Ve+V+.05)}let M=(U,V=1,te)=>{g(92,U,.7,"sine",.55*V,46,te),g(140,U,.18,"triangle",.12*V,70,te),f(U,.09,.3*V,260,1,"lowpass",te)},x=(U,V=1,te)=>{g(420,U,.09,"sine",.22*V,300,te),f(U,.05,.32*V,1800,2.5,"bandpass",te)},w=(U,V=1,te)=>{for(let[me,H]of[[1180,.05],[1873,.035],[2654,.03],[3412,.02],[4730,.012]])g(me,U,.22*V+.05,"square",H*V*.6,null,te);f(U,.06,.12*V,6e3,1,"highpass",te)},I=(U,V,te,me=.08,H,ae)=>{let de=p();if(!de)return;let xe=de.createOscillator(),Ce=de.createOscillator(),ye=de.createGain(),Pe=de.createOscillator(),Ve=de.createGain(),T=v()+V;xe.type="sine",Ce.type="triangle",xe.frequency.setValueAtTime(ae||U,T),xe.frequency.exponentialRampToValueAtTime(U,T+.06),Ce.frequency.setValueAtTime((ae||U)*2,T),Ce.frequency.exponentialRampToValueAtTime(U*2,T+.06),Pe.frequency.value=5.6,Ve.gain.value=U*.014,Pe.connect(Ve),Ve.connect(xe.frequency);let ge=de.createGain();ge.gain.value=.12,Ce.connect(ge),ge.connect(ye),ye.gain.setValueAtTime(0,T),ye.gain.linearRampToValueAtTime(me,T+.04),ye.gain.setValueAtTime(me*.9,T+te*.75),ye.gain.linearRampToValueAtTime(0,T+te),xe.connect(ye),ye.connect(H||r),[xe,Ce,Pe].forEach(le=>{le.start(T),le.stop(T+te+.05)}),f(V,Math.min(.12,te),me*.35,U*2.2,3,"bandpass",H)},A="x.x.xx.xx.x.xxx.",D="X.....X.X.......",z="C.cc..cCC.cc..c.",j={D:587.3,E:659.3,G:784,A:880,B:987.8,d:1174.7,e:1318.5,g:1568},_=[["A",4],["B",2],["A",2],["G",4],["E",4],["G",2],["A",2],["d",4],["B",4],["A",4],["B",2],["d",2],["e",6],["d",2],["B",4],["A",4],["G",2],["E",2],["G",4],["A",8],[0,4],["d",2],["e",2],["g",4],["e",2],["d",2],["B",4],["A",2],["B",2],["d",4],["B",2],["A",2],["G",4],["E",4],["D",8],[0,8]],S=[];{let U=0,V=0;for(let[te,me]of _)S.push([U,te?j[te]:0,me,V]),V=te?j[te]:V,U+=me;S.total=U}let N=0,J=0,L="off",Q=112;function X(U){if(!p())return;L=U,window.BGM&&BGM.mode(U);let V=v();o.gain.cancelScheduledValues(V),h.gain.cancelScheduledValues(V),o.gain.setTargetAtTime(U==="far"?.55:0,V,.8),h.gain.setTargetAtTime(U==="near"?.75:0,V,.6),U!=="off"&&!d&&(N=0,J=v()+.1,d=setInterval(re,25))}function re(){if(!i)return;if(window.BGM&&BGM.pause(e()==="pause"),window.BGM&&!BGM.failed||e()==="pause"||!u){J=v()+.1;return}let U=60/Q/4;for(;J<v()+.15;){let V=J-v(),te=N%16,me=L==="near"?h:o;if(L!=="off"){A[te]==="x"&&x(V,(te%4===0?1:.75)*(.9+Math.random()*.2),me),D[te]==="X"&&M(V,1,me),z[te]!=="."&&w(V,z[te]==="C"?1:.6,me);let H=N%S.total;for(let[ae,de,xe,Ce]of S)ae===H&&de&&I(de,V,xe*U*.96,.085,me,Ce&&Math.random()<.5?Ce:0)}J+=U,N++}}function Y(){clearInterval(c),c=setInterval(()=>{if(!u||!i||e()!=="play"||L==="near")return;let U=4200+Math.random()*300;for(let V=0;V<4;V++)g(U,V*.06,.045,"sine",.012)},1100+Math.random()*600)}return{get on(){return u},set(U){u=U;try{localStorage.setItem("jinja-snd",U?"1":"0")}catch{}r&&(r.gain.value=U?.85:0),U&&p()},wake(){p(),Y()},far(){X("far")},near(){X("near")},off(){X("off")},tap(){g(900,0,.04,"triangle",.04)},get(){g(1046,0,.18,"triangle",.13),g(1568,.09,.34,"triangle",.11),g(2093,.18,.3,"sine",.05)},no(){g(196,0,.18,"square",.045),g(155,.08,.22,"square",.045)},coin(){g(2637,0,.12,"square",.035),g(3136,.07,.3,"triangle",.07),f(.24,.12,.12,2600,2),g(2350,.26,.28,"triangle",.05)},bell(){for(let U=0;U<3;U++)[523,1046*1.01,1568*.99,2093,2794].forEach((V,te)=>g(V*(1+Math.random()*.01),U*.3,1.4-te*.15,"sine",.08/(te+1),null,n));for(let U=0;U<3;U++)[523,1046].forEach(V=>g(V,U*.3,1.2,"sine",.05))},wind(){f(0,1.6,.14,600,.5),f(.3,1.2,.06,1600,.7)},gust(){f(0,3.4,.24,380,.4),f(.4,2.8,.11,1200,.6),f(1,2.2,.06,2600,.8)},slam(){f(0,.3,.55,300,.8),g(72,0,.55,"sine",.32,40),f(.05,.5,.12,900,2)},crowd(U){clearInterval(t),U&&(t=setInterval(()=>{if(!(!u||!i))for(let V=0;V<2;V++)f(Math.random()*.1,.16+Math.random()*.25,.016+Math.random()*.018,450+Math.random()*900,3+Math.random()*4,"bandpass",h)},120))},fox(){g(1250,0,.16,"sine",.07,1700),g(1500,.2,.25,"sine",.06,1e3)},shot(){f(0,.08,.4,1900,1.2),g(330,0,.07,"square",.05,140)},plink(){g(1400,0,.06,"triangle",.08),g(1100,.05,.06,"triangle",.06)},splash(){f(0,.32,.16,900,.8),f(.05,.2,.09,2400,1)},crack(){f(0,.12,.38,2400,2),g(700,0,.1,"square",.06,200)},creak(){f(0,1.2,.14,420,7),g(88,0,1.1,"sawtooth",.028,66)},click(){g(2200,0,.03,"square",.045)},don(){M(0,1)},ka(){w(0,.5),g(1750,0,.05,"square",.05)},shake(){for(let U=0;U<5;U++)f(U*.07,.05,.18,2600+U*200,3)},clear(){let U=r;[784,880,1047,1175,1319,1568].forEach((V,te)=>I(V,te*.14,.5,.09,U)),M(0),M(.42),w(.7),M(.84)}}}var Me=e=>document.getElementById(e),Ji=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Fi=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches),Nt=e=>e<.5?2*e*e:1-(-2*e+2)**2/2,Ze=(e,t,i)=>new P(e,t,i),Fs=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),pp=e=>{e=Math.max(0,Math.round(e));let t=Math.floor(e/60);return(t?$L`${t}分${e%60}秒`:$L`${e%60}秒`)},di=window.TG&&TG.game?TG.game("jinja",{title:$L`神社からの脱出`,order:"low",rank:e=>Math.max(1,Math.round(e)),unrank:e=>e,format:e=>pp(e),tags:TGL.tags("여우사당탈출","EscapeTheFoxShrine")||[$L`神社からの脱出`,"とうがらしGAMES"]}):null,zr=Me("gl"),gr=window.__glCtx||null,Tt=new Gc(gr?{canvas:gr.canvas,context:gr.gl}:{canvas:zr,antialias:!0,powerPreference:"high-performance"});Tt.toneMapping=Ao,Tt.toneMappingExposure=1.08,Tt.shadowMap.enabled=!0,Tt.shadowMap.type=zh;var nh=Math.min(window.devicePixelRatio||1,1.75);Tt.setPixelRatio(nh);var At=new Vc,B=Fy(At),ht=new ci(60,1,.05,200);At.add(ht);var Zi=null,io=null,Gy=Tt.capabilities.isWebGL2||Tt.extensions.has("OES_texture_half_float")&&Tt.extensions.has("EXT_color_buffer_half_float");if(Gy)try{Zi=new Jx(Tt),Zi.addPass(new Zx(At,ht)),io=new Vl(new se(256,256),.55,.5,.9),Zi.addPass(io),Zi.addPass(new $x)}catch{Zi=null}function oh(){let e=gr?gr.w:innerWidth,t=gr?gr.h:innerHeight;Tt.setSize(e,t,!1),Zi&&(Zi.setPixelRatio(nh),Zi.setSize(e,t)),ht.aspect=e/t,hh=Math.min(85,Math.max(55,(i=>2*Math.atan(Math.tan(i/2*Math.PI/180)/ht.aspect)*180/Math.PI)(62))),fp()}var lh=1,hh=62;function fp(){ht.fov=hh/lh,ht.updateProjectionMatrix()}function ro(e,t){let i=lh;Math.abs(e-i)<.01||We(t,r=>{lh=i+(e-i)*Nt(r),fp()})}addEventListener("resize",oh),oh();var y,pe=Hy(()=>y?y.st:"menu"),Qi={kuji:{name:$L`おみくじ`,mk:Qd,s:1,rx:.2,desc:$L`おみくじ掛けの箱から引いた、おみくじ。`},hishaku:{name:$L`柄杓`,mk:na,s:1,rx:.5,desc:$L`金魚屋台の水槽に掛かっていた柄杓。手水舎の柄杓かけの物らしい。手の届かないものをすくったり、水をくんだりできる。`},hishakuW:{name:$L`水の入った柄杓`,mk:$l,s:1,rx:.5,desc:$L`手水鉢の水をなみなみとくんだ柄杓。こぼさないように。`},bachi:{name:$L`撥`,mk:Kl,s:1,rx:.3,desc:$L`狐の窓ごしに、太鼓の上から取った撥。`},zeni:{name:$L`五円玉`,mk:Os,s:2.2,rx:1.2,desc:$L`狐の窓ごしに、手水鉢の底から拾った五円玉。`},hoju:{name:$L`青い玉`,mk:()=>{let e=new Ee;return e.add(new ke(ks(),zs())),e},s:1.1,rx:.1,desc:$L`屋根から転がり落ちてきた、青く光る玉。ほんのり温かい。`},kagi:{name:$L`金の鍵`,mk:eh,s:1.1,rx:.2,desc:$L`左の狐がくわえていた金の鍵。持ち手が狐の顔の形をしている。`},hari:{name:$L`針`,mk:th,s:1,rx:.4,desc:$L`太鼓台の引き出しに入っていた、型抜き用の針。型抜きの屋台で使えそうだ。`},cork:{name:$L`コルク弾`,mk:$n,s:2.6,desc:$L`石灯籠の火袋に隠してあった、射的のコルクの弾。`},omen:{name:$L`狐のお面`,mk:Qn,s:1,desc:$L`射的で落とした狐のお面。鳥居の台の「射的」のくぼみに合いそうだ。`},kata:{name:$L`型抜き（${ia[JKS].name}）`,mk:()=>Kn(JKS),s:1.1,rx:.9,desc:$L`きれいに抜けた、${ia[JKS].name}の型抜き。鳥居の台の「型抜き」のくぼみに合いそうだ。`},poi:{name:$L`ポイ`,mk:ih,s:1,rx:.9,desc:$L`道具箱に入っていた、新しいポイ。`},kingyo:{name:$L`金魚`,mk:Ql,s:1,desc:$L`すくった赤い金魚。袋の中で元気に泳いでいる。鳥居の台の「金魚」のくぼみに合いそうだ。`}},Bs={};function Vy(){let e=new Mi(160,160);e.texture.colorSpace=mi;let t=new Vc;t.add(new dd(16773341,4206624,1.6));let i=new vd(16777215,2.2);i.position.set(1,2,3),t.add(i);let r=new ci(30,1,.01,10);r.position.set(0,0,1.25);let a=new Uint8Array(160*160*4),s=yt(160,160),n=s.getContext("2d"),o=Tt.toneMapping;for(let l in Qi){let h=Qi[l],u=h.mk(),c=new Rr().setFromObject(u),d=c.getCenter(new P),p=c.getSize(new P).length();u.position.sub(d);let v=new Ee;v.add(u),v.scale.setScalar(.62/p*h.s*(l==="cork"||l==="zeni"||l==="hoju"?.45:1)),v.rotation.x=h.rx||.25,v.rotation.y=-.35,t.add(v),Tt.setRenderTarget(e),Tt.setClearColor(0,0),Tt.clear(),Tt.render(t,r),Tt.readRenderTargetPixels(e,0,0,160,160,a);let g=n.createImageData(160,160);for(let m=0;m<160;m++)g.data.set(a.subarray((159-m)*160*4,(160-m)*160*4),m*160*4);n.clearRect(0,0,160,160),n.putImageData(g,0,0);try{Bs[l]=s.toDataURL("image/png")}catch{Bs[l]=""}t.remove(v)}Tt.setRenderTarget(null),Tt.setClearColor(0,1),Tt.toneMapping=o,e.dispose()}var ao=e=>Bs[e]?`<img src="${Bs[e]}" alt="">`:`<span class="ph">${Ji(Qi[e].name[0])}</span>`;function uh(){y={st:"menu",view:0,focus:null,t:0,pen:0,hints:0,inv:[],sel:null,f:{},n:{},placed:{omen:0,kingyo:0,kata:0},beats:[],secret:!1,lock:[0,0,0],busy:0}}uh();var vr=e=>y.inv.includes(e);function pi(e){vr(e)||(y.inv.push(e),Fr(e),pe.get(),qy($L`${Qi[e].name} を手に入れた`),window.JK&&JK.got(e))}function Bi(e){y.inv=y.inv.filter(t=>t!==e),y.sel===e&&(y.sel=null),Fr()}function Wy(e,t){let i=y.inv.indexOf(e);i<0||(y.inv[i]=t,y.sel===e&&(y.sel=t),Fr(t))}function Fr(e){let t=Me("bag"),i=Me("bHint2");t.querySelectorAll(".slot").forEach(r=>r.remove());for(let r=0;r<8;r++){let a=document.createElement("button");a.className="slot";let s=y.inv[r];s?(a.innerHTML=ao(s),s===e&&a.classList.add("nw"),s===y.sel&&a.classList.add("sel"),a.setAttribute("aria-label",(s===y.sel?$L`${Qi[s].name}（手に持っている。もう一度押すとしまう）`:$L`${Qi[s].name}を手に持つ`)),a.setAttribute("aria-pressed",s===y.sel),a.onclick=()=>{pe.tap(),ch(y.sel===s?null:s)}):(a.setAttribute("aria-label",$L`空き`),a.tabIndex=-1),t.insertBefore(a,i)}Xy()}function ch(e){e&&!vr(e)&&(e=null),y.sel=e,Fr(),e&&ne($L`${Qi[e].name}を手に持った。使いたい場所をタップしよう。`,$L`持ち物`)}function Xy(){let e=Me("sel");if(!e)return;let t=y.sel;if(!t){e.innerHTML="",e.classList.remove("on");return}e.innerHTML=`<span class="si">${ao(t)}</span><span class="st"><b>${Ji(Qi[t].name)}</b>${$L`を手に持っている`}</span><button id="selLook">${$L`よく見る`}</button><button id="selOff">${$L`しまう`}</button>`,e.classList.add("on"),Me("selLook").onclick=()=>{pe.tap(),jy(t)},Me("selOff").onclick=()=>{pe.tap(),ch(null)}}function jy(e){if(e==="kuji")return Eh();let t=Qi[e];no(t.name,`<div class="ic">${ao(e)}</div><p>${Ji(t.desc)}</p>`)}var mp=0;function ne(e,t){Me("mt").textContent=e,Me("mo").textContent=t||(y.focus?oo[y.focus]:Ai[y.view].name);let i=Me("msg");i.classList.remove("flash"),i.offsetWidth,i.classList.add("flash","on"),Me("say").textContent=e,clearTimeout(mp),mp=setTimeout(()=>i.classList.remove("on"),Math.min(9e3,2600+e.length*90))}var ts=[["escape",$L`脱出`,$L`神社から抜け出した`],["matsuri",$L`祭りばやし`,$L`太鼓で祭りばやしを呼び戻した`],["fast",$L`狐もびっくり`,$L`15分以内に抜け出した`],["tsuki",$L`月見`,$L`月にさわろうとした`],["hoshi",$L`拍子星`,$L`祭りばやしの拍子で瞬く星を見つけた`],["togarashi",$L`とうがらし祭り`,$L`とうがらしの置物を見つけた`],["neko",$L`猫の手`,$L`木箱の上の猫をなでた`],["kogitsune",$L`かくれんぼ`,$L`柵の陰の子狐を見つけた`],["ramune",$L`ビー玉`,$L`ラムネの瓶を見つけた`],["geta",$L`落とし物`,$L`片方だけの下駄を見つけた`],["tatari",$L`祟り`,$L`狐を100回続けてさわった`],["suzu",$L`鳴らしすぎ`,$L`鈴を10回鳴らした`],["kuji",$L`おみくじ好き`,$L`おみくじを5回引いた`],["kuma",$L`びくともしない`,$L`射的でくまに当てた`],["wari",$L`不器用`,$L`型抜きを3回割った`],["temizu",$L`身も心も`,$L`手水で3回清めた`],["nige",$L`逃げ足`,$L`黒と金の金魚に逃げられた`],["bake",$L`見やぶり名人`,$L`化けくらべを、一度もまちがえずに勝った`],["men",$L`まばたき禁止`,$L`面くらべを、一度もまちがえずに勝った`],["daruma",$L`ぴたり`,$L`だるまさんがころんだを、一度も見つからずに勝った`],["kon",$L`こんの友だち`,$L`かくれているこんを、四か所ぜんぶで見つけた`]],gp=Object.fromEntries(ts.map(e=>[e[0],e])),_r={};try{_r=JSON.parse(localStorage.getItem("jinja_ach")||"{}")||{}}catch{_r={}}var dh=[],ph=!1;function Ti(e){if(!gp[e]||y.ach&&y.ach[e])return;(y.ach||(y.ach={}))[e]=1;let t=!_r[e];_r[e]=1;try{localStorage.setItem("jinja_ach",JSON.stringify(_r))}catch{}dh.push([gp[e][1],t]),vp()}function vp(){if(ph||!dh.length)return;ph=!0;let[e,t]=dh.shift(),i=Me("ach");i.innerHTML=`<small>${$L`実績解除${t?"":$L`（ふたたび）`}`}</small><b>${Ji(e)}</b>`,i.classList.add("on"),pe.plink&&pe.plink(),setTimeout(()=>{i.classList.remove("on"),setTimeout(()=>{ph=!1,vp()},400)},2600)}var so=e=>y.n[e]=(y.n[e]||0)+1;function _p(){return`<p style="margin:4px 0 8px">${ts.filter(e=>_r[e[0]]).length} / ${ts.length}</p><ul class="achl">${ts.map(e=>_r[e[0]]?`<li class="on"><b>${Ji(e[1])}</b><small>${Ji(e[2])}</small></li>`:`<li><b>${Ji(e[1])}</b><small>${$L`まだ`}</small></li>`).join("")}</ul>`}var xp=0;function qy(e){let t=Me("toast");t.textContent=e,t.classList.add("on"),clearTimeout(xp),xp=setTimeout(()=>t.classList.remove("on"),1800)}function no(e,t){oa();let i=document.createElement("div");i.className="paper",i.id="paper",i.setAttribute("role","dialog"),i.setAttribute("aria-label",e),i.innerHTML=`<div class="ph2"><b>${Ji(e)}</b><button class="x" aria-label="${$L`閉じる`}"></button></div><div class="pb">${t}</div>`,i.querySelector(".x").onclick=()=>{pe.tap(),oa()},document.body.appendChild(i),setTimeout(()=>i.querySelector(".x").focus({preventScroll:!0}),30)}function oa(){let e=Me("paper");e&&e.remove()}var Ai=B.stations,oo={foxRFace:$L`右の狐の顔`,foxRDai:$L`右の狐の台座`,naijinOut:$L`鏡の間（ふり返り）`,sanpai:$L`拝殿の前`,chozuF:$L`手水舎`,foxBack:$L`左の狐`,foxR:$L`右の狐`,naijin:$L`鏡の間`,shateki:$L`射的`,kingyoBox:$L`金魚すくい`,kingyoTub:$L`金魚すくい`,kata:$L`型抜き`,kataBoard:$L`型抜き`,kuji:$L`おみくじ`,fox:$L`左の狐`,ema:$L`絵馬`,taiko:$L`太鼓`,dai:$L`奉納台`,toro:$L`石灯籠`,crate_:$L`木箱`,exit:$L`鳥居の外`},Ie={from:null,to:null,t:1,dur:1,pos:new P,q:new bi,yaw:0,pitch:0,tyaw:0,tpitch:0},fh=e=>{let t=new mt().lookAt(e.pos,e.look,Ze(0,1,0));return new bi().setFromRotationMatrix(t)};function oi(e,t=1.1,i=0){let r=Ie.q.clone().premultiply(new bi().setFromAxisAngle(Ze(0,1,0),Ie.yaw)).multiply(new bi().setFromAxisAngle(Ze(1,0,0),Ie.pitch));Ie.yaw=Ie.pitch=0;let a=e.pos.clone();if(e.fitW){let s=Math.atan(Math.tan(hh/(e.zoom||1)/2*Math.PI/180)*ht.aspect),n=e.fitW/2/Math.tan(s),o=a.clone().sub(e.look),l=o.length();l<n&&(a=e.look.clone().add(o.multiplyScalar(n/l)))}if(e.liftL&&ht.aspect>1&&(a.y-=e.liftL,e={pos:a,look:e.look.clone().setY(e.look.y-e.liftL)}),Ie.from={pos:Ie.pos.clone(),q:r},Ie.to={pos:a,q:fh(e)},Ie.t=0,Ie.dur=Fi?.01:t,Ie.tyaw=0,Ie.tpitch=0,Ie.turn=null,i){let s=new Oi().setFromQuaternion(Ie.from.q,"YXZ"),n=new Oi().setFromQuaternion(Ie.to.q,"YXZ"),o=n.y-s.y;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;i>0&&o>.02&&(o-=2*Math.PI),i<0&&o<-.02&&(o+=2*Math.PI),Ie.turn={y0:s.y,dy:o,x0:s.x,x1:n.x}}}function Ri(e,t=150){let i=()=>{Ie.from?setTimeout(i,60):setTimeout(e,t)};i()}function mh(e){Ie.pos.copy(e.pos),Ie.q.copy(fh(e)),Ie.t=1,Ie.from=null,Ie.yaw=Ie.pitch=Ie.tyaw=Ie.tpitch=0}function Yy(e,t){if(Ie.from){Ie.t=Math.min(1,Ie.t+e/Ie.dur);let r=Nt(Ie.t);if(Ie.pos.lerpVectors(Ie.from.pos,Ie.to.pos,r),Ie.turn){let a=Ie.turn;Ie.q.setFromEuler(new Oi(a.x0+(a.x1-a.x0)*r,a.y0+a.dy*r,0,"YXZ"))}else Ie.q.slerpQuaternions(Ie.from.q,Ie.to.q,r);Ie.dur>.5&&Ie.dur<3&&(Ie.pos.y+=Math.sin(r*Math.PI*6)*.025*Math.sin(r*Math.PI)),Ie.t>=1&&(Ie.from=null)}Ie.yaw+=(Ie.tyaw-Ie.yaw)*Math.min(1,e*8),Ie.pitch+=(Ie.tpitch-Ie.pitch)*Math.min(1,e*8),ht.position.copy(Ie.pos),!Fi&&y.st!=="menu"&&(ht.position.y+=Math.sin(t*.9)*.012),ht.quaternion.copy(Ie.q),ht.rotateOnWorldAxis(Ze(0,1,0),Ie.yaw),ht.rotateX(Ie.pitch);let i=y.focus?.5:y.st==="movie"?.6:1.4;B.hand.intensity+=(i-B.hand.intensity)*Math.min(1,e*4),B.hand.position.copy(ht.position).add(Ze(0,.45,0)),zM()}function Jy(e){let t=e*.06+.6,i=9;Ie.pos.set(Math.sin(t)*i,2.6+Math.sin(e*.2)*.3,Math.cos(t)*i+1),Ie.q.copy(fh({pos:Ie.pos,look:Ze(0,1.8,0)})),Ie.from=null}var yp=new Vx,Mp=new se,bp=[B.toro,B.hoju,B.torii,B.kido,B.dai,B.beyond,B.hai,B.ema,B.tk,B.shateki,B.kingyo,B.kata,B.cho,B.foxL,B.foxR,B.kuji,...B.hidden];At.traverse(e=>{e.userData.act==="chochin"&&e.isGroup&&bp.push(e)}),Ke(B.beyond,"exit"),Ke(B.kg.water,"water");var Sp=[["torii","kido","dai","chochin","exit"],["haiden","suzu","saisen","tobira","ema","taiko","taikoHead","taikoRim","hoju","naijin","kagami","bachi","toro"],["shateki","kingyo","katanuki","board","dial","water","bachiB"],["chozu","kitsuneL","kitsuneR","omikuji"]],Zy={shateki:[],kingyoBox:["dial","hishaku","water"],kingyoTub:["water","hishaku"],kata:["board"],kataBoard:[],kuji:["omikuji"],fox:["kitsuneL"],foxBack:["kitsuneL"],sanpai:["saisen","suzu","tobira","hoju","haiden"],chozuF:["chozu"],foxR:["kitsuneR"],foxRFace:["kitsuneR"],foxRDai:["kitsuneR"],naijin:["kagami","naijin","tobira","ema"],naijinOut:["ema","kagami","naijin","tobira"],toro:["toro"],crate_:["bachiB"],ema:["ema"],taiko:["taikoHead","taikoRim","taiko"],dai:["dai"],exit:[]},Ep=e=>e.replace(/^board_.*/,"board").replace(/^dial\d/,"dial");function wp(e,t){for(let[i,r]of[[0,0],[14,0],[-14,0],[0,14],[0,-14],[20,20],[-20,20],[20,-20],[-20,-20],[28,0],[-28,0],[0,28],[0,-28]]){let a=Qy(e+i,t+r);if(a)return a}return null}function Qy(e,t){let i=zr.getBoundingClientRect();Mp.set((e-i.left)/i.width*2-1,-(t-i.top)/i.height*2+1),yp.setFromCamera(Mp,ht);let r=yp.intersectObjects(bp,!0),a=y.focus?Zy[y.focus]:Sp[y.view];for(let s of r){let n=s.object;for(;n&&!n.userData.act;)n=n.parent;if(!n){let h=s.object;if(h.isSprite||h.material&&h.material.transparent||h.isPoints)continue;return null}let o=!0;for(let h=s.object;h;h=h.parent)if(!h.visible){o=!1;break}if(!o)continue;let l=n.userData.act;if(!(l==="exit"&&!y.f.open)){if(a.includes(Ep(l))||l.startsWith("h_"))return{a:l,h:s};if(!y.focus)return null}}return null}var fi=null;zr.addEventListener("pointerdown",e=>{if(!(y.st==="menu"||y.st==="end"||y.st==="movie")){fi={x:e.clientX,y:e.clientY,t:performance.now(),yaw:Ie.tyaw,pitch:Ie.tpitch,id:e.pointerId,moved:!1};try{zr.setPointerCapture(e.pointerId)}catch{}}}),zr.addEventListener("pointermove",e=>{if(!fi||e.pointerId!==fi.id)return;let t=e.clientX-fi.x,i=e.clientY-fi.y;Math.hypot(t,i)>9&&(fi.moved=!0),fi.moved&&!Ie.from&&(Ie.tyaw=kM(fi.yaw+t*.0055),Ie.tpitch=Math.max(-.55,Math.min(.6,fi.pitch+i*.0035)))}),zr.addEventListener("pointerup",e=>{if(!fi||e.pointerId!==fi.id)return;let t=fi;if(fi=null,t.moved||y.st!=="play"||window.JK&&JK.tap(e.clientX,e.clientY))return;Ky(e.clientX,e.clientY);let i=wp(e.clientX,e.clientY);i&&Gs(i.a,i.h)}),zr.addEventListener("pointercancel",()=>{fi=null});function Ky(e,t){let i=document.createElement("i");i.className="rip",i.style.left=e+"px",i.style.top=t+"px",document.body.appendChild(i),setTimeout(()=>i.remove(),600)}var Tp=[0,3,1,2];function Hs(e){if(y.st!=="play"||window.JK&&JK.lock||Ie.from&&Ie.t<.6)return;oa(),is(!0);let t=Tp.indexOf(y.view);y.view=Tp[(t+e+4)%4],pe.tap(),oi(Ai[y.view],1.25,e),Ap()}var $y={0:$L`鳥居の木戸は閉まっている。足もとの台に、三つのくぼみ。屋台の名前が彫ってある。`,1:$L`拝殿。軒の提灯が七つ、しずかにともっている。`,2:$L`屋台通り。灯りはついているのに、誰もいない。`,3:$L`手水舎。石の狐が二匹、向かい合わずに並んでいる。`};function Ap(){document.body.dataset.view=y.view,Me("vname").innerHTML=Ji(Ai[y.view].name)+'<span class="dots">'+[0,1,2,3].map(e=>`<i class="${e===y.view?"on":""}"></i>`).join("")+"</span>",Me("mo").textContent=Ai[y.view].name,y.f["seen"+y.view]||(y.f["seen"+y.view]=1,ne($y[y.view])),ss()}function ut(e,t=.9){y.focus=e,ro(B.focus[e].zoom||1,t),document.body.classList.add("focus"),oi(B.focus[e],t),Me("mo").textContent=oo[e],ss()}function is(e){if(!y.focus)return;let t=y.focus;y.focus=null,ro(1,.8),document.body.classList.remove("focus"),Wt(""),xr=null,B.sg.gun.visible=!0,xi.visible=!1,Hi.visible=!1,t==="kataBoard"&&bh(),e||(oi(Ai[y.view],.8),ne($L`${Ai[y.view].name}にもどった。`,Ai[y.view].name)),ss()}Me("bBack").onclick=()=>{if(pe.tap(),y.focus==="kataBoard"){bh(),y.focus="kata",ut("kata",.6),Wt(""),ne($L`板をえらびなおそう。`);return}is()};var xr=null;function Wt(e){Me("acts").innerHTML=e}function Gs(e,t){if(!(y.st!=="play"||y.busy||window.JK&&JK.act(e,t))){if(pe.tap(),e!=="kitsuneL"&&e!=="kitsuneR"&&(y.foxRun=0),e.startsWith("h_"))return Cp(e.slice(2),t);if(y.sel){let i=y.sel,r=eM(i,e,t);r===!1?(pe.no(),y.sel=null,Fr(),ne($L`${Qi[i].name}は、ここでは使えないようだ。`)):r!=="keep"&&y.sel===i&&(y.sel=null,Fr());return}if(e.startsWith("board_"))return Gp(e.slice(6));if(e.startsWith("dial"))return Fp(+e.slice(4));switch(e){case"torii":ne($L`鳥居の外は真っ暗。祭りばやしだけが、遠くから聞こえてくる。`);break;case"chochin":ne(y.secret?$L`提灯が、祭りばやしに合わせてゆれている。`:$L`提灯の灯りだけが、ぽつんとともっている。`);break;case"kido":if(y.f.open){$p();break}ne($L`木戸は固く閉まっている。足もとの台に、屋台の名前が彫られた三つのくぼみがある。`);break;case"exit":y.f.open&&$p();break;case"dai":VM();break;case"haiden":ne(y.f.hojuDrop?$L`古い拝殿。屋根の上の青い光は、もう消えた。`:$L`古い拝殿。屋根の上で、青い光がちらちらしている。`);break;case"tobira":case"naijin":fM();break;case"kagami":gM();break;case"bachi":vM();break;case"bachiB":OM();break;case"toro":jp();break;case"hoju":pM();break;case"hishaku":aM();break;case"saisen":case"suzu":if(y.focus!=="sanpai"){_h();break}e==="saisen"?ne(y.f.saisen?$L`賽銭箱。底のほうで、葉っぱがかさっと鳴った。`:$L`賽銭箱。お賽銭を入れたら、鈴を鳴らそう。`):xM();break;case"ema":if(y.focus==="naijin"||y.focus==="naijinOut"){y.f.ema?Ip():vh();break}y.focus==="ema"?ne(y.f.ema?$L`表は拝殿の奥、鏡の間からしか見えない。`:$L`裏返そうとしたが、絵馬はしっかり結ばれている。表は、拝殿のほうを向いている。`):yM();break;case"taiko":case"taikoHead":case"taikoRim":if(y.focus!=="taiko"){MM();break}y.f.bachi?bM(e,t):ne($L`ぺちっ。手でたたいても、いい音は出ない。撥があれば……`);break;case"shateki":wM();break;case"kingyo":case"water":y.focus==="kingyoTub"&&e==="water"?ne(y.f.kingyo?$L`水槽の金魚は、もうすくわなくていい。`:$L`ポイを手に持って、水面をタップすると金魚をすくえる。`):uo();break;case"katanuki":LM();break;case"kitsuneL":if(Pp(),y.focus==="foxR"){Lp(t);break}if(y.focus==="fox"){BM();break}FM();break;case"kitsuneR":Pp(),Lp(t);break;case"kitsuneRDai":y.focus==="foxRDai"?gh():Dp();break;case"omikuji":y.focus==="kuji"?Vp():IM();break;case"chozu":if(y.focus!=="chozuF"){ut("chozuF"),ne(y.f.coin?$L`手水鉢。冷たい水がたまっている。`:$L`手水鉢。底で、何か丸いものが光っている。`);break}if(!y.f.coin){ne($L`手水鉢の底で、何か丸いものが光っている。手を入れても底まで届かない。……柄杓かけは空っぽだ。`);break}pe.splash(),so("temizu")>=3&&Ti("temizu"),ne($L`冷たい水。手と口を清めた。`);break}}}function eM(e,t,i){let r=Ep(t);switch(e){case"hishaku":return r==="chozu"?sM():r==="kitsuneR"?(ne($L`乾いた柄杓でこすっても、苔は落ちない。水があれば……`),!0):!1;case"hishakuW":return r==="kitsuneR"?nM():r==="chozu"?(ne($L`柄杓には、もう水が入っている。`),"keep"):!1;case"zeni":return r==="saisen"?_M():!1;case"hoju":return r==="kitsuneR"?lM():r==="kitsuneL"?(ne($L`左の狐は、鍵をくわえていて口がふさがっている。`),!0):!1;case"kagi":return r==="tobira"||r==="naijin"?mM():!1;case"bachi":return r.startsWith("taiko")?Op():!1;case"hari":return r==="katanuki"||r==="board"?DM():!1;case"cork":return r==="shateki"?TM():!1;case"kuji":return r==="toro"?(jp(),!0):!1;case"poi":return r==="water"||r==="kingyo"?PM(i,r):!1;case"omen":case"kingyo":case"kata":return r==="dai"||r==="kido"?WM(e):!1}return!1}var Rp={tsuki:$L`まんまるの月。手をのばしても、もちろん届かない。よく見ると、うさぎが餅をついている……気がする。`,hoshi:$L`ひとつだけ、どん、どん、かっ……と拍子をとって瞬く星がある。どこかで聞いた祭りばやしの拍子だ。`,togarashi:$L`灯籠のてっぺんに、とうがらしの置物。さわったとたん、とうがらしがどさどさ降ってきた！`,neko:$L`木箱の上で、猫が丸くなって寝ている。なでると、しっぽだけで返事をした。`,kogitsune:$L`石の台の上から、小さな石の狐がこっちを見ている。目が合うと、すまして前を向いた。`,ramune:$L`縁台に、飲みかけのラムネの瓶。中のビー玉は、どうやっても取れない。`,geta:$L`参道に、片方だけの下駄。持ち主は、ちゃんと帰れたのだろうか。`};function Cp(e,t){if(Rp[e]){if(ne($L`${Rp[e]}……脱出とは関係ないようだ。`,$L`ひとやすみ`),e==="togarashi"&&tM(),e==="neko"){let i=B.neko.userData.head,r=i.position.y;We(.9,a=>i.position.y=r+Math.sin(a*Math.PI)*.04)}if(e==="kogitsune"){let i=B.kogi,r=i.rotation.y;We(1.4,a=>i.rotation.y=r+Math.sin(a*Math.PI)*.6)}Ti(e)}}var lo=new Ee;At.add(lo);function tM(){pe.shake&&pe.shake();let e=ht.getWorldDirection(Ze());e.y=0,e.normalize();let t=Ze(-e.z,0,e.x),i=ht.position.clone().add(e.clone().multiplyScalar(1.6)),r=[];for(let a=0;a<46;a++){let s=to(1+Math.random()*.5),n=i.clone().add(t.clone().multiplyScalar((Math.random()-.5)*3)).add(e.clone().multiplyScalar((Math.random()-.3)*1.6));n.y=3+Math.random()*2.5,s.position.copy(n),s.userData.v=-Math.random()*1.5,s.userData.w=Ze(Math.random()*6,Math.random()*6,Math.random()*6),s.userData.d=Math.random()*.8,lo.add(s),r.push(s)}We(3.6,a=>{for(let s of r){let n=s.userData;a*3.6<n.d||(n.v-=9.8*.016,s.position.y+=n.v*.016,s.position.y<.03&&(s.position.y=.03,n.v=-n.v*.35,n.w.multiplyScalar(.6)),s.rotation.x+=n.w.x*.016,s.rotation.y+=n.w.y*.016,s.rotation.z+=n.w.z*.016)}},()=>setTimeout(()=>{r.forEach(a=>lo.remove(a))},2500))}function Pp(){y.foxRun=(y.foxRun||0)+1,y.foxRun===100&&!y.f.tatari&&iM()}function iM(){y.f.tatari=1,pe.fox&&pe.fox(),document.body.classList.add("tatari"),setTimeout(()=>document.body.classList.remove("tatari"),1400);let e=[B.foxL,B.foxR].flatMap(r=>r.userData.eyes),t=e.map(r=>r.material.color.getHex()),i=e.map(r=>r.visible);e.forEach(r=>{r.visible=!0,r.material.color.setHex(16722448)}),setTimeout(()=>e.forEach((r,a)=>{r.visible=i[a],r.material.color.setHex(t[a])}),1600),setTimeout(()=>{ne($L`狐の目が、赤く光った……。さわりすぎたらしい。背すじがぞくっとした。`,$L`祟り`),Ti("tatari")},200)}var ho=[];function We(e,t,i){ho.push({t:0,dur:Fi?Math.min(e,.05):e,f:t,done:i})}function rM(e){for(let t=ho.length-1;t>=0;t--){let i=ho[t];i.t=Math.min(1,i.t+e/i.dur),i.f(i.t),i.t>=1&&(ho.splice(t,1),i.done&&i.done())}}function aM(){y.f.ladle||(y.f.ladle=1,B.kg.ladle.visible=!1,pi("hishaku"),ne($L`道具箱のわきに、柄杓が一本置いてあった。持ち手に「手水舎」と焼き印がある。`),y.focus==="kingyoBox"&&y.f.box&&!y.f.kingyo&&setTimeout(()=>{y.focus==="kingyoBox"&&!y.busy&&uo()},1400))}function sM(){let e=!y.f.coin;return y.focus!=="chozuF"&&ut("chozuF"),y.busy=1,Ri(()=>{let t=B.cho.userData;t.cork.updateMatrixWorld(!0);let i=t.cork.getWorldPosition(Ze()),r=na();r.scale.setScalar(1.6),At.add(r);let a=i.clone().add(Ze(0,.55,.1)),s=i.clone().add(Ze(0,.05,0)),n=null;pe.tap(),We(.6,o=>{r.position.lerpVectors(a,s,Nt(o)),r.rotation.set(-.4+o*.3,.3,0)},()=>{if(pe.splash(),e)t.cork.visible=!1,n=Os(),n.scale.setScalar(1.2),n.position.set(0,.04,0),r.add(n);else{let o=$l().children.at(-1).clone();r.add(o)}We(.8,o=>{r.position.lerpVectors(s,a,Nt(o)),r.rotation.set(-.1-o*.2,.3,0)},()=>{setTimeout(()=>{At.remove(r),y.busy=0,e?(y.f.coin=1,pi("zeni"),ne($L`柄杓をしずめて、底の光るものをすくい上げた。五円玉だ。`)):(Wy("hishaku","hishakuW"),ne($L`柄杓に、手水鉢の水をなみなみとくんだ。こぼさないように持っていこう。`))},250)})})}),e?!0:"keep"}function nM(){return y.f.wash?(ne($L`苔はもう落ちている。`),"keep"):(y.focus!=="foxR"&&ut("foxR",1),y.busy=1,Ri(()=>{let e=B.foxR.userData,t=B.foxR;t.updateMatrixWorld(!0);let i=t.localToWorld(Ze(0,1.95,.35)),r=na();r.scale.setScalar(1.6),At.add(r),r.position.copy(i).add(Ze(.3,.25,0)),pe.tap(),We(.5,a=>{r.position.lerpVectors(i.clone().add(Ze(.3,.25,0)),i,Nt(a)),r.rotation.z=a*1.4},()=>{pe.splash();let a=[],s=C.water2||new hi({color:8372479});for(let n=0;n<26;n++){let o=new ke(new Ur(.018,6,5),s);o.userData.t0=n*.045,o.userData.x=(Math.random()-.5)*.25,At.add(o),a.push(o)}We(1.8,n=>{let o=n*1.8;for(let h of a){let u=h.userData,c=Math.max(0,o-u.t0);h.visible=c>0&&c<1;let d=t.localToWorld(Ze(u.x*Math.min(1,c*2),1.85-c*c*3.2,.3+c*.05));h.position.copy(d)}let l=Math.min(1,Math.max(0,(o-.4)/1.2));e.moss.forEach(h=>h.material.opacity=1-l),e.mossM.children.forEach((h,u)=>{h.material.opacity=1-l,h.position.y-=.0025*l}),o>1&&(e.cav.visible=!0,e.jaw.rotation.x=Math.min(1,(o-1)/.6)*.42)},()=>{a.forEach(n=>At.remove(n)),At.remove(r),e.moss.forEach(n=>n.visible=!1),e.mossM.visible=!1,y.f.wash=1,y.busy=0,Bi("hishakuW"),B.cho.userData.ladle.visible=!0,ne($L`柄杓の水をかけると、苔が流れ落ちた。台座に文字があらわれて……狐の口が、ぱかりと開いた。柄杓は手水舎の柄杓かけに戻しておいた。`)})})}),!0)}function Lp(e){if(y.focus==="foxR"||y.focus==="foxRFace"||y.focus==="foxRDai"){let t=y.focus==="foxRFace";if(y.focus==="foxR"&&(t=!0,e&&e.point&&(t=B.foxR.worldToLocal(e.point.clone()).y>1.25)),y.focus==="foxRDai"){gh();return}if(t){y.focus!=="foxRFace"&&ut("foxRFace",.8),oM();return}Dp();return}ut("foxR",1),ne(y.f.wash?y.f.hojuBack?$L`右の狐。青い玉をくわえて満足そうだ。`:$L`右の狐。苔が落ちて、すっきりした。顔と台座を見てみよう。`:$L`右の狐。顔も台座も苔におおわれている。顔と台座を、近くで見てみよう。`)}function oM(){ne(y.f.wash?y.f.hojuBack?$L`青い玉をくわえて、満足そうな顔をしている。`:$L`苔が落ちて、狐の口が開いていることがわかった。心なしか、寂しそうな顔をしている。`:$L`右の狐の顔。口のまわりまで苔がびっしり生えて、口がふさがっている。`)}function Dp(){if(!y.f.wash){ne($L`台座の正面は苔におおわれて、何が彫ってあるか読めない。`);return}ut("foxRDai",.8),ne($L`台座の正面に、文字が彫ってある。タップすると読める。`)}function gh(){ne($L`台座の文字：「失せし玉　天にちかく　青くまたたく　還る夜　弟の口　かるくならむ」`)}function lM(){return y.f.wash?(y.focus!=="foxRFace"&&ut("foxRFace",1),y.busy=1,Ri(hM),!0):(ne($L`狐の口は苔でふさがっていて、くわえさせられない。`),!0)}function hM(){y.f.hojuBack=1,Bi("hoju");let e=B.foxR.userData,t=new Ee;t.add(new ke(ks(),zs()));let i=new zt(C.foxfire.clone());i.scale.setScalar(.35),t.add(i),At.add(t);let r=ht.position.clone().add(ht.getWorldDirection(Ze()).multiplyScalar(.3)).add(Ze(0,-.12,0));B.foxR.updateMatrixWorld(!0);let a=e.hoju.getWorldPosition(Ze());ne($L`青い玉を、右の狐の口もとへ差し出した……`),We(1.2,s=>{let n=Nt(s);t.position.lerpVectors(r,a,n),t.position.y+=Math.sin(n*Math.PI)*.12,t.rotation.y=s*9,t.scale.setScalar(.7-.3*n),i.material.opacity=.6+.4*Math.sin(s*20)},()=>{At.remove(t),e.hoju.visible=!0,pe.plink();let s=e.hoju.parent,n=s.scale.clone(),o=s.rotation.x;We(.35,h=>{e.jaw.rotation.x=.42*(1-h)+.18*h}),We(.7,h=>{let u=Math.sin(h*Math.PI);s.scale.set(n.x*(1+u*.06),n.y*(1-u*.05),n.z*(1+u*.06)),s.rotation.x=o+Math.sin(h*Math.PI*2)*.05},()=>{s.scale.copy(n),s.rotation.x=o});let l=new zt(C.foxfire.clone());l.position.copy(a),At.add(l),We(.9,h=>{l.scale.setScalar(.15+h*.9),l.material.opacity=1-h},()=>At.remove(l)),ne($L`右の狐が、青い玉をぱくりとくわえた。目に青い火がともる。`),setTimeout(()=>{e.eyes.forEach(h=>h.visible=!0),pe.fox()},500),setTimeout(()=>{B.foxL.userData.eyes.forEach(h=>h.visible=!0),is(!0),oi({pos:Ze(-10.4,1.5,2.6),look:Ze(-11.6,.9,.3)},.9),Ri(()=>{let h=B.foxL.userData.key,u=h.position.y,c=h.position.z;pe.click(),We(.8,d=>{h.position.y=u-(u+.9)*d*d,h.position.z=c+d*.32,h.rotation.x=d*3},()=>{h.visible=!1,pe.coin(),pi("kagi"),ne($L`すると左の狐が、くわえていた金の鍵をぽとりと落とした。`),y.busy=0,setTimeout(()=>{[B.foxL,B.foxR].forEach(d=>d.userData.eyes.forEach(p=>p.visible=!1)),y.focus||oi(Ai[y.view],.9)},1800)})},400)},2200)})}var rs=new Ee;rs.visible=!1,At.add(rs);{let e=[13214282,9071146,11883306,15260864,7305774];for(let t=0;t<70;t++){let i=new ke(new xt(t%5===3?.2:.15,.1),new hi({color:e[t%5],side:Ht,transparent:!0}));i.userData.r=[Math.random(),Math.random(),Math.random(),Math.random()],rs.add(i)}}function uM(){rs.visible=!0;let e=B.sway||1;We(3.2,t=>{B.sway=e+3.5*Math.sin(Math.min(1,t*1.6)*Math.PI/2)*(1-t);for(let i of rs.children){let[r,a,s,n]=i.userData.r,o=Math.max(0,Math.min(1,t*1.6-r*.55));i.position.set(-4.5+o*10+Math.sin(o*9+n*6)*.4,.3+a*1.8+o*o*(2.5+s*2.8)+Math.sin(o*7+r*5)*.3,-5.6-s*3.2-o*(3+n*2.5)),i.rotation.set(o*14*(r+.5),o*11*(a+.5),o*8),i.material.opacity=o<=0?0:Math.min(1,(1-o)*4)}},()=>{rs.visible=!1,B.sway=e})}var cM={pos:Ze(.4,1.5,-3.8),look:Ze(1.8,2.4,-11)};function dM(){if(y.f.hojuDrop)return;y.f.hojuDrop=1;let e=B.hoju,t=B.hojuHome.clone(),i=Ze(2.6,4.25,-11.9),r=Ze(1.6,.07,-10.6),a=Ze(1.1,.07,-8.9);We(1.3,s=>{e.rotation.z=Math.sin(s*Math.PI*7)*.35*s,e.position.x=t.x+Math.sin(s*Math.PI*5)*.03*s}),setTimeout(()=>{pe.click(),e.rotation.z=0,We(.9,s=>{e.position.lerpVectors(t,i,s*s),e.rotation.x-=.25},()=>{We(.55,s=>{e.position.lerpVectors(i,r,s),e.position.y=i.y+(r.y-i.y)*s*s+Math.sin(s*Math.PI)*.15},()=>{pe.plink(),We(.9,s=>{e.position.lerpVectors(r,a,Nt(s)),e.position.y=.07+Math.abs(Math.sin(s*Math.PI*2))*.08*(1-s),e.rotation.x-=.2},()=>{ne($L`風にあおられて、屋根の上の青い玉が転がり落ちてきた。拝殿の前に落ちている。`),setTimeout(()=>{y.focus||oi(Ai[y.view],1)},900)})})})},1400)}function pM(){if(!y.f.hojuDrop||y.f.hojuGot){ne($L`屋根の上で、青い光がちらちらしている。手は届かない。`);return}y.f.hojuGot=1,B.hoju.visible=!1,pi("hoju"),ne($L`青く光る玉を拾った。ほんのり温かい。`)}function fM(){if(y.f.door){Vs();return}ne(y.f.suzu?$L`格子戸には、狐の顔の形の錠前。すき間から、あたたかい風が吹いてくる。`:$L`格子戸には、狐の顔の形の錠前がかかっている。中は暗くて見えない。`)}function mM(){return y.f.door?(Vs(),!0):(y.focus!=="sanpai"&&_h(!0),y.busy=1,Ri(()=>{let e=B.hai.userData;Bi("kagi"),pe.click();let t=eh();t.scale.setScalar(1.4),At.add(t),e.lock.updateMatrixWorld(!0);let i=e.lock.getWorldPosition(Ze()).add(Ze(0,0,.06)),r=ht.position.clone().add(ht.getWorldDirection(Ze()).multiplyScalar(.5)).add(Ze(.1,-.15,0));ne($L`金の鍵を、狐の顔の錠前に差しこんだ……`),We(.8,a=>{t.position.lerpVectors(r,i,Nt(a)),t.rotation.set(0,-Math.PI/2,0)},()=>{We(.4,a=>t.rotation.x=a*Math.PI/2,()=>{pe.click(),ne($L`カチリ。錠前が外れた。`),setTimeout(()=>{At.remove(t),pe.creak(),e.lock.visible=!1,y.f.door=1;let a=e.doorC,s=a.position.x;We(1.4,n=>a.position.x=s+Nt(n)*2),We(1.6,n=>e.naiL.intensity=n*3.2),setTimeout(()=>{y.busy=0,Vs()},1300)},500)})})}),!0)}function Vs(){ut("naijin",1.2),ne($L`鏡の間。祭壇の神鏡が、こちらを映している。`)}function vh(){y.f.ema||(y.f.ema=1,pe.plink(),y.busy=1,ut("naijinOut",1),ne($L`ふり返ると……格子戸の向こうの絵馬が、こちらに表を向けていた。外からは裏しか見えなかった絵馬だ。`),setTimeout(()=>{y.busy=0,Ip()},1700))}function Ip(){let e="";try{e=uy().toDataURL("image/png")}catch{}no($L`鏡の間から見た絵馬`,`${e?`<img src="${e}" alt="${$L`左から、よれよれの字で「あかい きんぎょ ほしい　きつね」と書かれた絵馬、赤い金魚、黒い金魚、金の金魚の絵馬`}" style="width:100%;border:3px solid #b38a3c;border-radius:6px">`:$L`<p>左から、「あかい きんぎょ ほしい　きつね」の絵馬・赤い金魚・黒い金魚・金の金魚。</p>`}<p style="margin:8px 0 0">${$L`外からは裏しか見えなかった絵馬。いちばん左は、よれよれの字。書いたのは……きつね？`}</p>`)}function gM(){if(y.focus!=="naijin"){Vs();return}ne(y.f.ema?$L`神鏡に、自分の顔と、背中ごしの絵馬掛けが映っている。`:$L`神鏡に、自分の顔と……背中ごしの格子戸と境内が映っている。後ろに、何かあるのだろうか。`)}function vM(){if(y.focus!=="naijin"){Vs();return}if(y.f.bachiGot){ne($L`撥はもうお借りした。`);return}y.f.bachiGot=1,B.hai.userData.bachi.visible=!1,pi("bachi"),ne($L`神楽の撥を、一組お借りした。`)}function _h(e){ut("sanpai"),e||ne($L`拝殿の前。賽銭箱と、鈴の緒が下がっている。`)}function _M(){return y.f.saisen?(ne($L`この五円玉は、入れずにとっておこう。`),!0):(y.focus!=="sanpai"&&_h(!0),y.busy=1,Ri(()=>{Bi("zeni"),y.f.saisen=1;let e=Os();At.add(e);let t=ht.position.clone().add(ht.getWorldDirection(Ze()).multiplyScalar(.6)).add(Ze(0,-.2,0)),i=B.hai.userData.sai;i.updateMatrixWorld();let r=i.localToWorld(Ze(0,.8,0));We(.8,a=>{e.position.lerpVectors(t,r,a),e.position.y+=Math.sin(a*Math.PI)*.6,e.rotation.x=a*12,e.rotation.z=a*5},()=>{At.remove(e),pe.coin(),y.busy=0,ne($L`五円玉を賽銭箱に入れた。チャリン。鈴を鳴らそう。`)})}),!0)}function xM(){let e=B.hai.userData.suzu;if(We(1.6,t=>{e.rotation.z=Math.sin(t*Math.PI*5)*.18*(1-t),e.rotation.x=Math.sin(t*Math.PI*4)*.06*(1-t)}),so("suzu")===10){pe.bell(),Ti("suzu"),ne($L`ガランガラン。……神さまが、少しうるさそうにしている気がする。`);return}if(!y.f.saisen){pe.bell(),ne($L`ガランガラン。……お賽銭を入れてから鳴らそう。`);return}if(y.f.suzu){pe.bell(),ne($L`ガランガラン。鈴の音が、境内にひろがった。`);return}y.f.suzu=1,pe.bell(),ne($L`ガランガラン……`),y.busy=1,setTimeout(()=>{y.focus&&is(!0),oi(cM,1),Ri(()=>{pe.wind(),uM(),ne($L`ごうっと、境内を風が吹き抜けた。屋根の上で、青い光がぐらりとゆれる……`),dM(),setTimeout(()=>y.busy=0,4200)},100)},900)}function yM(){ut("ema"),ne(y.f.ema?$L`絵馬はどれも、拝殿のほうへ表を向けて掛けてある。表は、鏡の間から見た。`:$L`絵馬はどれも、拝殿のほうへ表を向けて掛けてある。こちらからは裏しか見えない。`)}var Np=["don","don","ka","don","ka","don","ka"];function Up(){Wt(`<div class="beats" id="bt">${y.f.drawer?$L`祭りばやしが鳴っている`:"&nbsp;"}</div><div class="row"><button class="btn sm2" id="bDon">${$L`どん`}</button><button class="btn sm2 ka" id="bKa">${$L`かっ`}</button></div>`),Me("bDon").onclick=()=>Gs("taikoHead"),Me("bKa").onclick=()=>Gs("taikoRim")}function MM(){if(ut("taiko"),y.beats=[],!y.f.bachi){Wt(""),ne($L`祭りの太鼓。台の引き出しに札「軒の灯にならいて打つべし」。引き出しは開かない。……撥がない。`);return}Up(),ne(y.f.drawer?$L`太鼓。もう一度たたいても楽しい。`:$L`札「軒の灯にならいて打つべし。灯るは どん、消えたるは かっ」。`)}function Op(){return y.f.bachi?!1:(y.focus!=="taiko"&&ut("taiko"),y.busy=1,Ri(()=>{Bi("bachi"),y.f.bachi=1;let e=B.tk.userData.bachi;e.visible=!0;let t=e.position.y;pe.tap(),We(.5,i=>{e.position.y=t+(1-Nt(i))*.3},()=>{y.busy=0,y.beats=[],Up(),ne($L`撥を構えた。札「軒の灯にならいて打つべし。灯るは どん、消えたるは かっ」。`)})}),!0)}function bM(e,t){let i=e==="taikoRim"?"ka":"don";t&&t.uv&&e==="taikoHead"&&(i=Math.hypot(t.uv.x-.5,t.uv.y-.5)*2<.66?"don":"ka"),t&&e==="taiko"&&(i="ka"),i==="don"?pe.don():pe.ka();let r=B.tk;We(.18,o=>{r.scale.z=1-Math.sin(o*Math.PI)*(i==="don"?.05:.02)});let a=B.tk.userData.bachi;We(.16,o=>{a.rotation.x=-Math.sin(o*Math.PI)*.5,a.position.z=.34+Math.sin(o*Math.PI)*.06});let s=t?t.point.clone():B.tk.localToWorld(Ze(i==="don"?0:.38,i==="don"?0:.2,.35));if(EM(i==="don"?$L`どん`:$L`かっ`,s),y.f.drawer)return;y.beats.push(i),y.beats=y.beats.slice(-Np.length);let n=Me("bt");n&&(n.textContent=y.beats.map(o=>o==="don"?$L`どん`:$L`かっ`).join(" ")),y.beats.join()===Np.join()&&(y.busy=1,setTimeout(SM,350))}function SM(){kp();let e=B.tk.userData,t=e.drawer,i=t.position.z;setTimeout(()=>{oi(B.focus.taikoDr,.9),Ri(()=>{pe.creak&&pe.creak(),e.needle.visible=!0,We(.9,r=>t.position.z=i+Nt(r)*.26,()=>{setTimeout(()=>{e.needle.visible=!1,pi("hari"),y.busy=0,ne($L`太鼓台の引き出しが、すうっと開いた。中に、型抜き用の針が一本。書き置き「よい拍子でした　型抜き屋」。`),setTimeout(()=>{y.focus==="taiko"&&oi(B.focus.taiko,.8)},1400)},1700)})},200)},1300)}function EM(e,t){let i=t.clone().project(ht),r=zr.getBoundingClientRect(),a=document.createElement("span");a.className="hitfx",a.textContent=e,a.style.left=r.left+(i.x+1)/2*r.width+"px",a.style.top=r.top+(1-i.y)/2*r.height+"px",document.body.appendChild(a),setTimeout(()=>a.remove(),700)}function kp(){if(y.secret)return;y.secret=!0,y.f.drawer=1,document.body.classList.add("fest"),pe.near(),B.fires.visible=!0;let e=Me("bt");e&&(e.textContent=$L`祭りばやしが戻ってきた！`),Ti("matsuri"),ne($L`どん、かっ、どん。……笛の音がかさなって、祭りばやしがすぐそばで鳴りはじめた。狐火がともる。`)}var xi=new ke(new gx(.075,.095,32),new hi({color:16769162,transparent:!0,opacity:.95,depthTest:!1}));xi.renderOrder=10,xi.visible=!1,B.shateki.add(xi);var xh=new ke(new xt(.26,.012),xi.material);xi.add(xh);var yh=xh.clone();yh.rotation.z=Math.PI/2,xi.add(yh),xh.renderOrder=yh.renderOrder=10;var yr=$n();yr.visible=!1,B.shateki.add(yr);function wM(){if(ut("shateki"),y.f.omen){Wt(""),ne($L`棚には、もう欲しい景品はない。`);return}if(y.f.loaded){zp();return}Wt(""),ne(vr("cork")?$L`射的の銃。コルクの弾を手に持って、銃をタップすると込められる。`:$L`射的の銃はあるのに、コルクの弾が一発もない。立て札「弾切れ。運だめしでもどうぞ」。`)}function TM(){return y.f.omen?!1:(y.focus!=="shateki"&&ut("shateki"),y.busy=1,Ri(()=>{Bi("cork"),y.f.loaded=1;let e=B.sg.gun;e.position.set(.14,1.14,1.02),e.rotation.set(0,0,0);let t=e.localToWorld(Ze(0,.035,-.47)),i=B.shateki.worldToLocal(t),r=i.clone().add(Ze(.05,.25,.2));yr.visible=!0,pe.click(),We(.55,a=>yr.position.lerpVectors(r,i,Nt(a)),()=>{yr.visible=!1,pe.click(),y.busy=0,zp()})}),!0)}function zp(){let e=B.sg.P,t=B.sg.gun;Wt($L`<button class="btn" id="fire">撃つ</button>`);let i=Me("fire");ne($L`コルクを込めた。ゆれる照準が狐のお面に重なったら撃とう。`),t.position.set(.14,1.14,1.02),t.rotation.set(0,0,0),xi.visible=!0;let r=50,a=!1,s=performance.now(),n=o=>(o-50)/31*.6;xr=o=>{if(a)return;let l=(o-s)/1e3;r=50+38*Math.sin(l*1.9)+6*Math.sin(l*4.3),xi.position.set(n(r),1.47,-.2),t.lookAt(B.shateki.localToWorld(xi.position.clone())),t.rotateY(Math.PI)},i.onclick=()=>{if(a||!y.f.loaded||y.st!=="play")return;a=!0,pe.shot();let o=t.localToWorld(Ze(0,.035,-.47)),l=B.shateki.worldToLocal(o),h=xi.position.clone();yr.visible=!0,We(.24,c=>yr.position.lerpVectors(l,h,c));let u=[["hyotto",19],["omen",50],["kuma",81]].find(([c,d])=>Math.abs(r-d)<8.5);setTimeout(()=>{if(yr.visible=!1,!u){pe.no(),ne($L`はずれ。コルクは足もとに転がってきた。もう一度。`),a=!1;return}let c=e[u[0]];if(pe.plink(),u[0]==="omen"){y.f.omen=1,y.f.loaded=0,xi.visible=!1,i.disabled=!0,i.textContent=$L`おしまい`,xr=null,We(.55,d=>{c.rotation.x=-d*1.6,c.position.y=c.userData.home.y-d*d*.5,c.position.z=c.userData.home.z-d*.12},()=>{c.visible=!1,pi("omen"),ne($L`狐のお面が落ちた！`)});return}We(.5,d=>{c.rotation.z=Math.sin(d*Math.PI*3)*.14*(1-d)}),u[0]==="kuma"&&Ti("kuma"),ne(u[0]==="kuma"?$L`くまはびくともしない。コルクは跳ね返ってきた。`:$L`ひょっとこが笑っただけだった。コルクは跳ね返ってきた。`),a=!1},260)}}var AM={shiro:$L`白`,daidai:$L`橙`,kuro:$L`黒`,ao:$L`青`,momo:$L`桃色`,kin:$L`金`,murasaki:$L`紫`,koaka:$L`赤`,gin:$L`銀`,sarasa:$L`紅白`},Mh=es.length,RM=["koaka","kuro","kin"].map(e=>es.indexOf(e)).join(),Ws=[];{let e=B.kg.tub;["koaka","kuro","kin","koaka","kuro","koaka"].forEach((t,i)=>{let r=rh(t);r.position.set(-.5+i*.2,.16,i%2?.15:-.15),r.userData=Object.assign(r.userData,{k:t,ok:t==="koaka",a:Math.random()*6.28,v:t==="kin"?.3:t==="kuro"?.12:.18}),e.add(r),Ws.push(r)})}var Hi=ih();Hi.visible=!1,B.kg.tub.add(Hi);function CM(e,t){let i=B.kg.TW/2-.1,r=B.kg.TD/2-.08;for(let a of Ws){let s=a.userData;if(s.gone)continue;s.a+=(Math.random()-.5)*2.2*e;let n=s.v*(s.boost||1);a.position.x+=Math.cos(s.a)*n*e,a.position.z+=Math.sin(s.a)*n*e,Math.abs(a.position.x)>i&&(s.a=Math.PI-s.a,a.position.x=Math.sign(a.position.x)*i),Math.abs(a.position.z)>r&&(s.a=-s.a,a.position.z=Math.sign(a.position.z)*r),a.rotation.y=-s.a,s.tail.rotation.y=Math.sin(t*9*(s.boost||1)+s.a*3)*.5}}function uo(){if(y.f.kingyo){ut("kingyoTub"),ne($L`水槽の金魚は、もうすくわなくていい。`);return}if(!y.f.box){ut("kingyoBox"),Wt($L`<button class="btn" id="open">開ける</button>`),ne($L`金魚屋台の道具箱。ふたに、金魚の絵の駒が三つ。金魚をタップすると、色が変わる。`),Me("open").onclick=Bp;return}if(!y.f.ladle&&y.focus!=="kingyoBox"){ut("kingyoBox"),Wt(""),ne($L`道具箱は開いている。箱のわきに、柄杓が一本置いてある。`);return}ut("kingyoTub",.8),Wt(""),ne(vr("poi")?$L`ポイを手に持って、水面をタップすると金魚をすくえる。`:$L`ポイがない。`)}function Fp(e,t=1){if(y.focus!=="kingyoBox"||y.f.box)return;pe.click();let i=B.kg.dials[e];y.lock[e]=(y.lock[e]+t+Mh)%Mh,i.userData.v=(i.userData.v||0)+t;let r=i.rotation.x,a=i.userData.v*Math.PI*2/Mh,s={};i.userData.tok=s,We(.18,n=>{i.userData.tok===s&&(i.rotation.x=r+(a-r)*Nt(n))}),Me("say").textContent=$L`左から${e+1}つめ：${AM[es[y.lock[e]]]}の金魚`}function Bp(){if(y.lock.join()===(window.MADO?MADO.lock:RM)){y.f.box=1,pe.get();let e=B.kg.lid;We(.6,t=>{e.rotation.x=-t*1.4,e.position.z=-t*.12,e.position.y=.28+t*.1}),pi("poi"),ne($L`カチリ。箱が開いて、新しいポイが出てきた。`),Wt(""),setTimeout(()=>{y.focus==="kingyoBox"&&y.f.ladle&&uo()},1100)}else{pe.no(),y.f.lockTry=(y.f.lockTry||0)+1;let e=B.kg.hako;We(.35,t=>e.position.x=.86+Math.sin(t*Math.PI*4)*.015*(1-t)),ne(y.f.lockTry>=2&&y.f.ema?$L`開かない。……三匹の金魚の並びを、どこかで見た気がする。`:$L`ガチャ。開かない。金魚の並びが違うらしい。`)}}function PM(e,t){return y.f.kingyo?!1:y.focus!=="kingyoTub"?(y.f.box?(ut("kingyoTub",.8),Wt(""),ne($L`水面をタップして、金魚をすくおう。`)):uo(),"keep"):(Hp(e),"keep")}var co=!1;function Hp(e){if((!e||!e.point)&&(B.kg.tub.updateMatrixWorld(!0),e={point:B.kg.tub.localToWorld(Ze(0,.16,0))}),co||!vr("poi")||y.f.kingyo){!vr("poi")&&!y.f.kingyo&&ne($L`ポイがない。`);return}let t=B.kg.tub,i=t.worldToLocal(e.point.clone());co=!0,pe.splash(),Hi.visible=!0,Hi.position.set(i.x,.34,i.z),Hi.rotation.set(0,.6,0),We(.5,s=>{Hi.position.y=.34-Math.sin(s*Math.PI)*.16});let r=null,a=1e9;for(let s of Ws){if(s.userData.gone)continue;let n=Math.hypot(s.position.x-i.x,s.position.z-i.z);n<a&&(a=n,r=s)}setTimeout(()=>{if(co=!1,!r||a>.14){Hi.visible=!1,ne($L`水をすくっただけだった。`);return}let s=r.userData;if(!s.ok){s.a+=Math.PI,s.boost=2.6,setTimeout(()=>s.boost=1,800),Hi.visible=!1,pe.no(),y.f["nige_"+s.k]=1,y.f.nige_kin&&y.f.nige_kuro&&Ti("nige"),ne(s.k==="kin"?$L`金色の金魚はすばしこくて、するりと逃げた。`:$L`黒い出目金は重くて、ポイからこぼれた。`);return}s.gone=1;let n=r.position.clone();We(.6,o=>{r.position.set(n.x,n.y+o*.45,n.z),Hi.position.y=.2+o*.45,r.rotation.z=Math.sin(o*20)*.3},()=>{r.visible=!1,Hi.visible=!1}),y.f.kingyo=1,Bi("poi"),setTimeout(()=>{pi("kingyo"),ne($L`赤い金魚をすくった！袋に入れてもらった。`)},500)},450)}var Ki=null,la=0,as=!1,Xs=!1;function LM(){if(y.f.kata){ut("kata"),ne($L`${ia[JKS].name}の型は、もうきれいに抜けた。`);return}if(ut("kata"),Wt(""),y.f.pin){ne($L`針は置いてある。書き置き「狐さまのお気に入りの形を、きれいに抜いてごらん」。板をえらぼう。`);return}ne($L`型抜きの屋台。板が四枚と書き置き「狐さまのお気に入りの形を、きれいに抜いてごらん」。……なぞる針が一本もない。`)}function DM(){return y.f.pin||y.f.kata?!1:(y.focus!=="kata"&&ut("kata"),y.busy=1,Ri(()=>{Bi("hari"),y.f.pin=1;let e=B.kt.pin;e.visible=!0;let t=e.position.y;pe.click(),We(.5,i=>e.position.y=t+(1-Nt(i))*.25,()=>{y.busy=0,ne($L`針を置いた。書き置き「狐さまのお気に入りの形を、きれいに抜いてごらん」。板をえらぼう。`)})}),!0)}function Gp(e){if(y.focus!=="kata"||y.f.kata)return;if(!y.f.pin){pe.no(),ne($L`針がないと、型はなぞれない。`);return}if(!window.MADO&&!y.f.foxMark){pe.no(),ne($L`狐さまのお気に入りの形がわからない。どこかに書いてあるはずだ。`);return}Ki=B.kt.boards.find(o=>o.userData.k===e);let t=Ki.position.clone(),i=Ze(0,1,.55);We(.45,o=>Ki.position.lerpVectors(t,i,Nt(o))),y.focus="kataBoard",oi(B.focus.kataBoard,.7),ss(),la=0,as=!1,Xs=!1,Wt($L`<button class="btn" id="hold">長押しでなぞる</button>`),ne($L`${ia[e].name}の型。針で、ボタンを押しているあいだなぞる。手をはなすと失敗。`);let r=Me("hold"),a=o=>{o.preventDefault(),!Xs&&(as=!0)},s=()=>{!as||Xs||(as=!1,la<1&&(la=0,po(),pe.no(),ne($L`手をはなしたら、針がすべった。もう一度、最後まで押したまま。`)))};r.addEventListener("pointerdown",a),r.addEventListener("pointerup",s),r.addEventListener("pointerleave",s),r.addEventListener("pointercancel",s),r.addEventListener("keydown",o=>{(o.key===" "||o.key==="Enter")&&!o.repeat&&a(o)}),r.addEventListener("keyup",o=>{(o.key===" "||o.key==="Enter")&&s()}),r.addEventListener("contextmenu",o=>o.preventDefault());let n=performance.now();xr=o=>{let l=(o-n)/1e3;if(n=o,!(!as||Xs)&&(la=Math.min(1,la+l/1.6),po(),Math.random()<l*14&&pe.click(),la>=1))if(Xs=!0,as=!1,r.disabled=!0,e===JKS){y.f.kata=1,po(!1,!0),pe.get();let h=Ki,u=Kn(JKS,h.userData.tint),c=h.position.y+.012;u.position.copy(h.position),u.position.y=c,B.kata.add(u),We(.8,d=>{u.position.y=c+Nt(d)*.12,u.rotation.y=d*1.2},()=>{B.kata.remove(u)}),pi("kata"),B.kt.pin.visible=!1,r.textContent=$L`抜けた`,ne($L`きれいに抜けた！${ia[JKS].name}の型を手に入れた。`)}else pe.crack(),po(!0),r.textContent=$L`割れた`,so("wari")===3&&Ti("wari"),We(.35,h=>Ki.rotation.z=Math.sin(h*Math.PI*4)*.08*(1-h)),ne($L`パキッ！割れた。`),setTimeout(()=>{y.focus==="kataBoard"&&(bh(),y.focus="kata",oi(B.focus.kata,.6),ss(),Wt(""),ne($L`板は新しいのがまだある。`))},1600)}}function po(e,t){if(!Ki)return;let i=Ki.userData;Wn(i.c,ia[i.k],la,!!e,!!t,i.tint),i.tex.needsUpdate=!0}function bh(){if(!Ki)return;let e=Ki;Ki=null,xr=null,e.userData.done||(Wn(e.userData.c,ia[e.userData.k],0,!1,y.f.kata&&e.userData.k===JKS,e.userData.tint),e.userData.tex.needsUpdate=!0);let t=e.position.clone();We(.4,i=>e.position.lerpVectors(t,e.userData.home,Nt(i))),e.rotation.z=0}function IM(){ut("kuji"),Wt($L`<button class="btn" id="shk">振る</button>`),Me("shk").onclick=Vp,ne($L`おみくじの箱。代金は……いいらしい。`)}var Sh=!1;function Vp(){if(Sh)return;Sh=!0,pe.shake();let e=B.kuji.userData.box,t=B.kuji.userData.stick;We(.7,i=>{e.rotation.z=Math.sin(i*Math.PI*6)*.35*(1-i*.6),e.rotation.x=Math.PI*Math.sin(i*Math.PI)*.9},()=>{e.rotation.set(0,0,0),t.visible=!0,t.position.y=.45,We(.3,i=>t.position.y=.45+i*.06),setTimeout(()=>{Sh=!1;let i=!y.f.kuji;y.kujiNo=Math.random()*Wp.length|0,y.kujiBan=1+Math.random()*49|0,i&&(y.f.kuji=1,y.f.kujiNo=y.kujiNo,y.f.kujiBan=y.kujiBan),so("kuji")===5&&Ti("kuji"),Eh(!0),ne(i?$L`おみくじを引いた。`:$L`もう一枚引いた。`)},350)})}var Wp=[[$L`大吉`,$L`思いのまま叶う`,$L`来る　便りあり`,$L`出る　思わぬところに`,$L`よし`],[$L`吉`,$L`叶う　焦るな`,$L`来る`,$L`出る`,$L`よし`],[$L`中吉`,$L`人の助けで叶う`,$L`遅れて来る`,$L`近くにある`,$L`日を選べ`],[$L`小吉`,$L`時を待て`,$L`来ず　便りあり`,$L`出にくい`,$L`急ぐな`],[$L`末吉`,$L`のちに叶う`,$L`来る　遅し`,$L`根気よく探せ`,$L`控えよ`]];function Eh(e){let t=e?y.kujiNo:y.f.kujiNo,i=e?y.kujiBan:y.f.kujiBan,r=Wp[t??0],a=["〇",$L`一`,$L`二`,$L`三`,$L`四`,$L`五`,$L`六`,$L`七`,$L`八`,$L`九`],s=TGL.lang!=="ja"?i:i<10?a[i]:(i/10|0)>1?a[i/10|0]+$L`十`+(i%10?a[i%10]:""):$L`十`+(i%10?a[i%10]:""),n=`<div class="slip"><div class="no">${$L`第${s}番`}</div><div class="kk">${r[0]}</div>
    <dl><div><dt>${$L`願い事`}</dt><dd>${r[1]}</dd></div><div><dt>${$L`待ち人`}</dt><dd>${r[2]}</dd></div><div><dt>${$L`失せ物`}</dt><dd>${r[3]}</dd></div><div><dt>${$L`旅立ち`}</dt><dd>${r[4]}</dd></div></dl></div>`;if(e||!vr("kuji")){no($L`おみくじ`,n);return}NM();let o="";try{o=UM().toDataURL("image/png")}catch{}no($L`おみくじ`,`<div class="kflip" id="kflip" tabindex="0" role="group" aria-label="${$L`おみくじ`}"><div class="kin" id="kin"><div class="kf">${n}<i class="kmimi"></i></div><div class="kb" aria-hidden="true"><div class="slip kura"><div class="kghost" aria-hidden="true">${n}</div>${o?`<img src="${o}" alt="${$L`拝殿の前の絵。向かって左の石灯籠に、赤い丸`}">`:$L`<p>拝殿の前の絵。向かって左の石灯籠に、赤い丸。</p>`}</div></div></div></div>`),Xp()}function NM(){if(Me("kujiCss"))return;let e=document.createElement("style");e.id="kujiCss",e.textContent=".kflip{perspective:900px;touch-action:pan-y;user-select:none;-webkit-user-select:none;outline:none;cursor:grab}.kflip .kin{display:grid;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.3,.7,.3,1)}.kflip .kin>div{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden;position:relative}.kflip .kb{transform:rotateY(180deg)}.kflip .slip{margin:4px 0 0;height:calc(100% - 4px);box-sizing:border-box}.kflip .kura{position:relative;overflow:hidden}.kflip .kghost{transform:scaleX(-1);opacity:.09;filter:blur(.4px);pointer-events:none}.kflip .kura img{position:absolute;inset:8px;width:calc(100% - 16px);height:calc(100% - 16px);object-fit:contain;display:block}.kflip .kmimi{position:absolute;right:0;bottom:0;width:22px;height:22px;background:linear-gradient(135deg,transparent 50%,#e9dcc2 50%,#d8c7a6);box-shadow:-1px -1px 2px rgba(0,0,0,.18);pointer-events:none}.kflip:focus-visible{outline:2px solid #c42a17;outline-offset:4px}",document.head.appendChild(e)}function Xp(){let e=Me("kflip"),t=Me("kin");if(!e||!t)return;let i=!!y.kujiUraNow,r=null,a=0,s=()=>{t.style.transition="",t.style.transform=i?"rotateY(180deg)":"",e.setAttribute("aria-label",i?$L`おみくじの裏。拝殿の前の絵`:$L`おみくじ`),t.children[0].setAttribute("aria-hidden",i?"true":"false"),t.children[1].setAttribute("aria-hidden",i?"false":"true")},n=l=>{i=!i,y.kujiUraNow=i,pe.tap(),i&&!y.f.ura&&(y.f.ura=1),s()};s(),e.addEventListener("pointerdown",l=>{r=l.clientX,a=0,t.style.transition="none";try{e.setPointerCapture(l.pointerId)}catch{}}),e.addEventListener("pointermove",l=>{r!=null&&(a=l.clientX-r,t.style.transform=`rotateY(${(i?180:0)+Math.max(-90,Math.min(90,a*.6))}deg)`)});let o=()=>{r!=null&&(r=null,Math.abs(a)>40?n():s())};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",()=>{r=null,s()}),e.addEventListener("keydown",l=>{(l.key==="ArrowLeft"||l.key==="ArrowRight")&&(l.preventDefault(),n())})}function h2(){y.kujiUraNow=0,Eh(),Me("kflip")&&(y.kujiUraNow=1,y.f.ura=1,Xp())}function UM(){let e=yt(360,440),t=e.getContext("2d"),i="#fffaf0",r=(o,l,h,u)=>{t.lineWidth=l,t.beginPath(),o.forEach(([c,d],p)=>p?t.lineTo(c,d):t.moveTo(c,d)),h&&t.closePath(),u&&(t.fillStyle=u,t.fill()),t.stroke()};t.clearRect(0,0,360,440),t.lineCap="round",t.lineJoin="round",t.strokeStyle="#2a1a10",t.globalAlpha=.4,r([[20,330],[340,330]],2),r([[150,330],[120,425]],2),r([[210,330],[240,425]],2);for(let o of[350,375,405]){let l=(o-330)/95;r([[150-30*l,o],[210+30*l,o]],2)}t.globalAlpha=1,r([[70,300],[290,300]],4),r([[60,322],[300,322],[290,300],[70,300]],3,!0);for(let o of[82,130,230,278])r([[o,300],[o,178]],4);r([[106,180],[106,300]],2),r([[254,180],[254,300]],2),t.globalAlpha=.45;for(let o=136;o<=224;o+=11)r([[o,192],[o,292]],1.5);for(let o=200;o<=290;o+=12)r([[136,o],[224,o]],1.5);t.globalAlpha=1,r([[30,182],[60,166],[180,150],[300,166],[330,182]],4),r([[60,166],[95,110],[265,110],[300,166]],4),r([[95,110],[180,62],[265,110]],4),r([[150,98],[180,80],[210,98]],2.5,!0),r([[30,182],[22,176]],4),r([[330,182],[338,176]],4);for(let o=0;o<3;o++)r([[150-o*4,300+o*7],[210+o*4,300+o*7]],2);r([[152,266],[208,266],[208,292],[152,292]],3,!0,i);for(let o=158;o<206;o+=8)r([[o,270],[o,288]],1.5);r([[180,152],[180,232]],2.5),t.beginPath(),t.arc(180,160,9,0,7),t.fillStyle=i,t.fill(),t.lineWidth=3,t.stroke();let a=(o,l,h)=>{let u=(c,d)=>[o+c*h,l-d*h];return r([u(-26,0),u(26,0),u(20,8),u(-20,8)],3,!0,i),r([u(-7,8),u(7,8),u(7,58),u(-7,58)],3,!0,i),r([u(-20,58),u(20,58),u(16,66),u(-16,66)],3,!0,i),r([u(-14,66),u(14,66),u(14,92),u(-14,92)],3,!0,i),r([u(-7,72),u(7,72),u(7,86),u(-7,86)],2.5,!0,"#7a5a3a"),r([u(-30,92),u(0,110),u(30,92)],3,!0,i),r([u(-30,92),u(-34,96)],3),r([u(30,92),u(34,96)],3),t.beginPath(),t.arc(...u(0,116),5,0,7),t.fillStyle=i,t.fill(),t.lineWidth=3,t.stroke(),u(0,79)},[s,n]=a(62,420,1.55);return a(298,420,1.55),t.fillStyle="rgba(194,42,20,.88)",t.fillRect(s-9,n-10,18,20),t.strokeStyle="#c22a14",t.lineWidth=5,t.beginPath(),t.ellipse(s+2,n,38,33,-.25,.35,6.95),t.stroke(),e}function OM(){let e=B.bachiB.userData;if(y.focus!=="crate_"){ut("crate_",.9),ne(y.f.bachiGot?$L`古い木箱。中は、もう空っぽだ。`:y.f.crateOpen?$L`古い木箱。中に、太鼓の撥が入っている。`:$L`屋台の裏に、古い木箱がひとつ。ふたが閉まっている。`);return}if(!y.f.crateOpen){y.f.crateOpen=1,y.busy=1,pe.click(),e.bachi.visible=!0,We(.6,t=>e.lid.rotation.x=-Nt(t)*1.9,()=>{y.busy=0,ne($L`ふたを開けると、中に太鼓の撥が入っていた。`)});return}if(y.f.bachiGot){ne($L`木箱の中は、もう空っぽだ。`);return}y.f.bachiGot=1,e.bachi.visible=!1,pi("bachi"),ne($L`木箱の中から、太鼓の撥を取り出した。`)}function kM(e){if(!y.focus||y.focus==="naijin"||y.focus==="naijinOut")return e;let t=y.focus==="chozuF"?[-.5,2.4]:[-.5,.5];return Math.max(t[0],Math.min(t[1],e))}function zM(){if(window.MADO||y.f.foxMark||y.focus!=="chozuF"||Ie.from||y.busy||y.st!=="play")return;let e=B.foxL.userData.carve;ht.updateMatrixWorld(),e.updateMatrixWorld(!0);let t=e.getWorldPosition(new P),i=t.clone().project(ht);if(i.z>1||Math.abs(i.x)>.8||Math.abs(i.y)>.85)return;let r=Ze(0,0,1).applyQuaternion(e.getWorldQuaternion(new bi)),a=ht.position.clone().sub(t).normalize();r.dot(a)<.3||(y.f.foxMark=1,pe.get(),ne($L`左の狐の台座のうしろに、文字が彫ってある。「腰はくびれて　丸ふたつ　腹は空っぽ　酒を抱いて眠る」`))}function jp(){if(y.f.ura&&!y.f.corkGot){y.focus!=="toro"&&ut("toro",.9),y.f.corkGot=1,pe.get(),pi("cork");let t=vr("kuji");t&&Bi("kuji"),ne($L`おみくじの絵の、赤い丸の灯籠だ。火袋の奥をさぐると、コルクの弾が隠してあった！`+(t?$L`役目を終えたおみくじは、灯籠のそばの枝に結んでおいた。`:""));return}if(!y.f.ura){ne($L`拝殿の前の石灯籠。火袋の中で、灯りがゆれている。`);return}if(y.focus!=="toro"){ut("toro",.9),ne(y.f.corkGot?$L`石灯籠。火袋の中は、もう空っぽだ。`:y.f.ura?$L`おみくじの裏の絵で、赤い丸がついていた灯籠だ。`:$L`拝殿の前の石灯籠。火袋の中で、灯りがゆれている。`);return}if(y.f.corkGot){ne($L`火袋の中には、もう何もない。`);return}if(!y.f.ura){ne($L`火袋をのぞいた。灯りがゆれているだけだ。`);return}y.f.corkGot=1,pe.get(),pi("cork");let e=vr("kuji");e&&Bi("kuji"),ne($L`火袋の奥をさぐると、コルクの弾が隠してあった！`+(e?$L`役目を終えたおみくじは、灯籠のそばの枝に結んでおいた。`:""))}function FM(){y.f.fox=1,ut("fox",1.1),ne(y.f.hojuBack?$L`左の狐。口にはもう何もくわえていない。`:$L`左の狐は、金の鍵をくわえている。引っぱっても石のように動かない。`)}function BM(){ne(y.f.foxMark?$L`台座の正面に「わが好物　うしろに記す」。うしろの文字は、手水鉢のほうから見えた。`:$L`台座の正面に「わが好物　うしろに記す」と彫ってある。うしろは、ここからでは見えない。`)}var HM={omen:Qn,kingyo:Ql,kata:()=>Kn(JKS)},qp=[];function GM(e,t){let i=Oy(HM[e](),e);if(B.dai.add(i),qp.push(i),t){pe.plink();let r=i.position.y;We(.45,a=>{i.position.y=r+(1-Nt(a))*.35})}}function VM(){let e=["omen","kingyo","kata"].filter(t=>!y.placed[t]).length;y.focus!=="dai"&&ut("dai",.8),ne(e===3?$L`台に三つのくぼみ。それぞれの下に、屋台の名前が彫ってある。左から「射的」「金魚」「型抜き」。`:$L`くぼみはあと${e}つ。屋台の景品を手に持って、台をタップすると供えられる。`)}function WM(e){return y.placed[e]?!1:(y.focus!=="dai"&&ut("dai",.8),y.busy=1,Ri(()=>{y.placed[e]=1,Bi(e),GM(e,!0),pe.get(),setTimeout(()=>{if(y.placed.omen&&y.placed.kingyo&&y.placed.kata)ne($L`三つの景品がそろった。……どこかで、コンと狐が鳴いた。`),setTimeout(()=>{is(!0),oi(Ai[0],.8),setTimeout(()=>{y.busy=0,window.JK?JK.finale(Yp):Yp()},700)},1e3);else{y.busy=0;let t=["omen","kingyo","kata"].filter(i=>!y.placed[i]).length;ne($L`${Qi[e].name}を台に供えた。くぼみは、あと${t}つ。`)}},550)}),!0)}function Yp(e){y.f.open=1;let t=B.kido.userData.doors,i=B.kido.userData.bar;e||(pe.creak(),ne($L`木戸がひとりでに開いた。向こうから、祭りの灯りと祭りばやしが近づいてくる。`),pe.near()),B.outside.visible=!0,We(e?.01:2.2,r=>{let a=Nt(r);i.position.y=1.15+a*1.5,i.visible=r<.6,t[0].rotation.y=a*1.45,t[1].rotation.y=-a*1.45,B.beyond.material.opacity=a*.55,B.outL.intensity=a*10}),ss()}var Jp={hishaku:$L`柄杓`,hoju:$L`青い玉`,naijin:$L`拝殿の中`,kagami:$L`神鏡`,bachi:$L`撥`,bachiB:$L`木箱`,toro:$L`石灯籠`,kitsuneRDai:$L`右の狐の台座`,torii:$L`鳥居`,kido:$L`木戸`,dai:$L`奉納台`,chochin:$L`提灯`,exit:$L`開いた木戸をくぐる`,haiden:$L`拝殿の屋根`,suzu:$L`鈴`,saisen:$L`賽銭箱`,tobira:$L`格子戸`,ema:$L`絵馬掛け`,taiko:$L`太鼓`,shateki:$L`射的の屋台`,kingyo:$L`金魚の屋台`,katanuki:$L`型抜きの屋台`,chozu:$L`手水鉢`,kitsuneL:$L`左の狐`,kitsuneR:$L`右の狐`,omikuji:$L`おみくじ`};function ss(){let e=Me("keys");if(!e)return;let t=[];y.focus?y.focus==="kingyoBox"||y.focus==="kingyoTub"?t=[...y.focus==="kingyoBox"&&!y.f.box?["dial0","dial1","dial2"]:[],...y.f.ladle?[]:["hishaku"]]:y.focus==="kata"?t=["board_ume","board_hyotan","board_kasa","board_hoshi"]:y.focus==="taiko"?t=["taikoHead","taikoRim"]:y.focus==="crate_"?t=["bachiB"]:y.focus==="naijin"?t=["kagami","ema"]:(y.focus==="foxR"||y.focus==="foxRFace"||y.focus==="foxRDai")&&(t=["kitsuneR","kitsuneRDai"]):t=Sp[y.view].filter(r=>Jp[r]&&(r!=="exit"||y.f.open)&&(r!=="hishaku"||!y.f.ladle)&&(r!=="hoju"||y.f.hojuDrop&&!y.f.hojuGot)&&!["naijin","kagami","bachi"].includes(r));let i=r=>Jp[r]||{dial0:$L`左の駒を回す`,dial1:$L`まん中の駒を回す`,dial2:$L`右の駒を回す`,taikoHead:$L`どん`,taikoRim:$L`かっ`}[r]||(r.startsWith("board_")?$L`${ia[r.slice(6)].name}の板`:r);e.innerHTML=t.map(r=>`<button data-a="${r}">${Ji(i(r))}</button>`).join(""),e.querySelectorAll("button").forEach(r=>r.onclick=()=>Gs(r.dataset.a))}function XM(e){let t=yt(128,256),i=t.getContext("2d"),r=Ei(e),a=e%4===3,s=a?.72:1,n=64,o=252;i.fillStyle="#fff";let l=232*s,h=15*s,u=o-l;i.beginPath(),i.ellipse(n+(r()-.5)*4,u+h,h*.92,h,0,0,7),i.fill(),r()<.4&&!a&&(i.beginPath(),i.ellipse(n+3,u+h*.4,h*1.05,h*.6,-.3,0,7),i.fill());let c=30*s+r()*6,d=26*s+r()*5,p=30*s+r()*6,v=u+h*2-2;i.beginPath(),i.moveTo(n-6*s,v),i.lineTo(n+6*s,v),i.quadraticCurveTo(n+c,v+6,n+c,v+26*s),i.lineTo(n+c+6*s,v+92*s),i.lineTo(n+d,v+96*s),i.lineTo(n+p,o-12*s),i.lineTo(n+8,o-12*s),i.lineTo(n+8,o),i.lineTo(n-8,o),i.lineTo(n-8,o-12*s),i.lineTo(n-p,o-12*s),i.lineTo(n-d,v+96*s),i.lineTo(n-c-6*s,v+92*s),i.lineTo(n-c,v+26*s),i.quadraticCurveTo(n-c,v+6,n-6*s,v),i.fill();let g=r();return g<.3?(i.fillRect(n+c+2,v+40*s,3,60*s),i.beginPath(),i.ellipse(n+c+3,v+34*s,13*s,15*s,0,0,7),i.fill()):g<.5?(i.fillRect(n-c-4,v+20*s,2,50*s),i.beginPath(),i.ellipse(n-c-3,v+12*s,9*s,12*s,0,0,7),i.fill()):g<.65&&(i.beginPath(),i.ellipse(n+c+8,v+104*s,11*s,13*s,0,0,7),i.fill(),i.fillRect(n+c+6,v+86*s,2,12*s)),new wl(t)}var Gi=new Ee;Gi.visible=!1,At.add(Gi);{let e=Ei(77),t=[];for(let i=0;i<9;i++)t.push([(e()-.5)*5.2,8.4+e()*2.2]);for(let i=0;i<12;i++)t.push([7.6+e()*5.6,-1.5+e()*6.5]);for(let i=0;i<6;i++)t.push([-8+e()*6,1+e()*5]);t.forEach(([i,r],a)=>{let s=new za({map:XM(a+1),color:722693,transparent:!0,opacity:.92,depthWrite:!1}),n=new zt(s),o=(a%4===3?1.15:1.55)+e()*.12;n.scale.set(o*.5,o,1),n.position.set(i,o/2,r),n.userData.ph=e()*6,Gi.add(n)})}var Br=new Ee;Br.visible=!1,At.add(Br),[[-.62,1.3,11.25],[.64,1.4,11.2],[0,1.62,11.75],[-.3,1.15,10.9],[.32,1.12,10.95]].forEach(([e,t,i],r)=>{let a=new zt(B.fires.children[0].material);a.scale.set(.42,.42,1),a.position.set(e,t,i),a.userData.base=a.position.clone(),a.userData.ph=r*1.3,Br.add(a)});function jM(e){if(Gi.visible)for(let t of Gi.children)t.position.x+=Math.sin(e*.7+t.userData.ph)*8e-4;if(Br.visible)for(let t of Br.children)t.position.y=t.userData.base.y+Math.sin(e*1.4+t.userData.ph)*.12}var fo=null,Mt=(e,t,i)=>Ze(e,t,i);function Zp(){if(fo)return;uh(),Qp(),y.st="movie",oa(),Me("ov").hidden=!0,document.body.classList.remove("menu","playing","focus","fest"),document.body.classList.add("movie"),pe.wake(),pe.near(),pe.crowd(!0);let e=fo={dead:!1,timers:[]},t=l=>new Promise(h=>{e.timers.push(setTimeout(h,Fi?Math.min(l,2600):l))}),i=Me("cineSub"),r=l=>{if(e.dead)return;i.textContent="",i.classList.remove("on"),i.offsetWidth,i.classList.add("on");let h=0,u=[...l],c=()=>{e.dead||(h++,i.textContent=u.slice(0,h).join(""),h<u.length&&e.timers.push(setTimeout(c,Fi?0:TGL.lang==="ja"?55:1900/u.length)))};c()},a=(l,h,u)=>{mh(l),oi(h,Fi?.01:u)},s=async()=>{Me("cineBlk").classList.add("on"),await t(380),Me("cineBlk").classList.remove("on")},n=B.kido.userData.doors;n[0].rotation.y=1.45,n[1].rotation.y=-1.45,B.kido.userData.bar.visible=!1,B.outside.visible=!0,B.outL.intensity=10,B.beyond.material.opacity=.55,B.lightMul=1.3,Gi.visible=!0;let o=(l,h)=>(B.foxL.updateMatrixWorld(!0),{pos:B.foxL.localToWorld(l),look:B.foxL.localToWorld(h)});(async()=>(Me("cineBlk").classList.add("on"),document.body.classList.add("cine"),a({pos:Mt(0,1.55,19.3),look:Mt(0,1.7,6)},{pos:Mt(0,1.65,15.6),look:Mt(0,1.6,5)},5.2),await t(300),Me("cineBlk").classList.remove("on"),r($L`年に一度の、狐の夜祭り。境内は、屋台の灯りと人でにぎわっていた。`),await t(5e3),!e.dead&&(await s(),a({pos:Mt(6.6,1.75,7.4),look:Mt(11,1.4,-3)},{pos:Mt(9.6,1.65,5.6),look:Mt(10.8,1.35,-3.6)},5.2),r($L`射的に金魚すくい、型抜き。……でも景品は、いつも人間がもらっていく。`),await t(5e3),!e.dead&&(await s(),a(o(Mt(.3,1.45,1.7),Mt(0,1.45,0)),o(Mt(.08,1.6,.95),Mt(0,1.58,0)),4.4),await t(1200),[B.foxL,B.foxR].forEach(l=>l.userData.eyes.forEach(h=>h.visible=!0)),pe.fox(),r($L`それをじっと見ていた狐たちは、すっかりすねてしまった。`),await t(3600),!e.dead&&(await s(),a({pos:Mt(7.4,1.25,6.2),look:Mt(10.6,2.7,-1.5)},{pos:Mt(7.9,1.2,5.4),look:Mt(10.8,2.8,-2)},5),pe.gust(),pe.crowd(!1),pe.far(),B.sway=3.2,r($L`つむじ風が吹いて、提灯がいっせいにゆれた。祭りばやしが、急に遠くなる。`),We(2.6,l=>{B.lightMul=1.3-l*.75+Math.sin(l*40)*.12*(1-l),Gi.children.forEach(h=>h.material.opacity=.92*(1-l))},()=>{Gi.visible=!1}),await t(4700),!e.dead&&(await s(),B.sway=1.4,B.lightMul=.85,a({pos:Mt(0,1.6,8.2),look:Mt(0,1.7,13)},{pos:Mt(0,1.6,8.8),look:Mt(0,1.7,13)},4.5),await t(700),We(.45,l=>{let h=l*l;n[0].rotation.y=1.45*(1-h),n[1].rotation.y=-1.45*(1-h),B.beyond.material.opacity=.55*(1-h),B.outL.intensity=10*(1-h)},()=>{pe.slam(),B.outside.visible=!1;let l=B.kido.userData.bar;l.visible=!0,We(.25,h=>{l.position.y=1.6-h*.45})}),r($L`気づけば、人の姿はひとりもない。鳥居の木戸は、ぴしゃりと閉まっていた。`),await t(4600),!e.dead&&(await s(),B.sway=1,B.lightMul=1,Br.visible=!0,a({pos:Mt(0,1.9,9.4),look:Mt(0,.9,11.3)},{pos:Mt(0,1.65,9.9),look:Mt(0,.88,11.3)},5.5),await t(500),pe.fox(),r($L`「射的、金魚すくい、型抜き。三つの屋台の景品を、この台に供えよ。そうすれば、帰してやろう」`),await t(5200),!e.dead&&mo())))))))()}Me("cineSkip").onclick=()=>{pe.tap(),mo()};function mo(){let e=fo;e&&(e.dead=!0,e.timers.forEach(clearTimeout),fo=null,pe.crowd(!1),Me("cineBlk").classList.add("on"),Me("cineSub").textContent="",setTimeout(()=>{document.body.classList.remove("movie","cine"),mh({pos:Ze(0,1.6,9.2),look:Ze(0,1.4,13)}),go(),Me("cineBlk").classList.remove("on")},Fi?50:500))}function Qp(){let e=B.sg.P;for(let n in e)e[n].visible=!0,e[n].position.copy(e[n].userData.home),e[n].rotation.set(0,0,0);B.cho.userData.cork.visible=!0,B.ema.userData.emas.forEach(n=>{n.piv.rotation.set(0,Math.PI,0)}),B.kg.dials.forEach(n=>{n.rotation.x=0,n.userData.v=0}),co=!1,B.kg.lid.rotation.x=0,B.kg.lid.position.set(0,.28,0),Ws.forEach((n,o)=>{n.visible=!0,n.userData.gone=0,n.position.set(-.5+o*.2,.16,o%2?.15:-.15)}),B.kt.boards.forEach(n=>{Wn(n.userData.c,ia[n.userData.k],0,!1,!1,n.userData.tint),n.userData.tex.needsUpdate=!0,n.position.copy(n.userData.home)}),qp.splice(0).forEach(n=>B.dai.remove(n));let t=B.kido.userData.doors;t[0].rotation.y=t[1].rotation.y=0,B.kido.userData.bar.position.y=1.15,B.kido.userData.bar.visible=!0,B.beyond.material.opacity=0,B.outL.intensity=0,B.outside.visible=!1,B.fires.visible=!1,B.kg.ladle.visible=!0,B.cho.userData.ladle.visible=!1;let i=B.foxR.userData;i.moss.forEach(n=>{n.visible=!0,n.material.opacity=1}),i.hoju.visible=!1,i.mossM.visible=!0,i.mossM.children.forEach(n=>{n.userData.h0=n.userData.h0||n.position.clone(),n.position.copy(n.userData.h0),n.material.opacity=1}),i.cav.visible=!1,i.jaw.rotation.x=0;let r=B.tk.userData;r.drawer.position.z=0,r.needle.visible=!1,r.bachi.visible=!1,r.bachi.rotation.x=0,r.bachi.position.z=.34,B.tk.scale.z=1,lo.clear(),yr.visible=!1,xi.visible=!1,document.body.classList.remove("tatari");let a=B.foxL.userData.key;a.visible=!0,a.position.set(0,.655,.24),a.rotation.set(0,0,Math.PI/2),B.hoju.visible=!0,B.hoju.position.copy(B.hojuHome),B.hoju.rotation.set(0,0,0);let s=B.hai.userData;s.lock.visible=!0,s.doorC.position.x=0,s.naiL.intensity=0,s.bachi.visible=!1,B.bachiB.visible=!0,B.bachiB.userData.lid.rotation.x=0,B.bachiB.userData.bachi.visible=!1,B.kt.pin.visible=!1,B.lightMul=1,B.sway=1,[B.foxL,B.foxR].forEach(n=>n.userData.eyes.forEach(o=>o.visible=!1)),Gi.visible=!1,Gi.children.forEach(n=>n.material.opacity=.92),Br.visible=!1,B.kuji.userData.stick.visible=!1,B.sg.gun.position.set(.55,.99,.35),B.sg.gun.rotation.set(0,.5,0)}function go(){uh(),Qp(),y.st="play",oa(),Me("ov").hidden=!0,document.body.classList.remove("fest","focus","menu"),document.body.classList.add("playing"),Wt(""),xr=null,Me("fade").classList.remove("on"),y.view=0,oi(Ai[0],Fi?.01:2),Ap(),Fr(),Me("tm").textContent="0:00",Me("pen").textContent="",ne($L`祭りばやしが遠くに聞こえる。境内をひと回りして、気になるものを調べよう。`,$L`境内`),pe.wake(),pe.far(),di&&di.start()}var escJ_=null,escS_=0,escN_=0;var qM=[[600,$L`狐もびっくり`],[900,$L`お祭り名人`],[1200,$L`ちょうちん持ち`],[1800,$L`迷い子`],[1e9,$L`化かされ上手`]],Kp="",KpC=null;function $p(){if(y.st!=="play")return;y.st="end",escN_=0,escJ_=window.TGEscape?TGEscape.start("jinja"):null,oa(),Wt(""),pe.clear(),pe.near(),document.body.classList.remove("playing"),oi(B.focus.exit,Fi?.01:2.4),setTimeout(()=>Me("fade").classList.add("on"),Fi?0:1500);let e=Math.round(y.t+y.pen);escS_=e;let t=di?di.finish(e):{best:e,isNew:!0,plays:1},i=qM.find(a=>e<=a[0])[1];KpC={cut:1,bg:"#33265c",rays:"rgba(255,190,90,.13)",head:$L`神社から抜け出した`,big:pp(e),sub:$L`称号「${i}」`},Ti("escape"),e<=900&&Ti("fast");let r=Object.keys(y.ach||{}).length;Kp=$L`神社からの脱出：${pp(e)}で抜け出した！${window.JK?JK.share():""}（実績${Object.keys(_r).length}/${ts.length}）`,escJ_&&escJ_.on(a=>{a.n&&a.state==="ok"&&!a.preview&&!escN_&&(escN_=1,Kp=TGL.lang==="ja"?Kp.replace("神社からの脱出：",`神社からの脱出：${a.n.toLocaleString("ja-JP")}人目の脱出！`):$L`${a.n.toLocaleString("ja-JP")}人目の脱出！`+" "+Kp)}),setTimeout(()=>{Me("card").innerHTML=`${escJ_?'<canvas id="escImg" width="1200" height="675" role="img" aria-label="'+$L`脱出成功`+'" style="display:block;width:100%;height:auto;margin:0 0 14px;border-radius:4px;box-shadow:0 6px 16px rgba(0,0,0,.55)"></canvas>':`<p class="sub">${$L`脱出成功`}</p>
  <div class="hero">${["omen","kingyo","kata"].map(a=>ao(a)).join("")}</div>`}
  <p class="story">${window.JK?JK.story():y.secret?$L`木戸をくぐると、狐火がふわりと灯り、祭りばやしに合わせて狐たちが踊りながら見送ってくれた。気づけば、いつもの夜店のにぎわいの中にいた。`:$L`木戸をくぐると、祭りばやしが一気に近くなった。振り返ると、鳥居の台の景品はもう消えていた。狐は満足したらしい。`}</p>
  <div class="bigt">${Fs(e)}</div><div class="rank">${i}</div>
  <div class="stats"><div><small>${$L`かかった時間`}</small><b>${Fs(y.t)}</b></div>${window.JK?JK.stat():""}<div><small>${$L`実績`}</small><b>${Object.keys(_r).length} / ${ts.length}</b></div><div><small>${$L`自己ベスト`}</small><b class="${t.isNew?"new":""}">${Fs(t.best)}${t.isNew&&t.plays>1?$L`　更新！`:""}</b></div></div>
  <p style="font-size:13px;opacity:.8">${$L`今回見つけた実績：${r}こ。境内には、まだ隠れているものがあるかもしれない。`}</p>
  <button class="go" id="again">${$L`もう一度あそぶ`}</button>
  <div class="nav"><button class="sm" id="share">${$L`Xにシェア`}</button><button class="sm" id="rk">${$L`ランキング`}</button></div>
  <div class="nav"><button class="sm" id="achB">${$L`実績`}</button><button class="sm" id="top">${$L`トップへもどる`}</button></div>`,Me("ov").hidden=!1,ns(),Me("again").focus({preventScroll:!0})},Fi?100:2600)}function ns(){escJ_&&window.TGEscape&&Me("escImg")&&TGEscape.paint(Me("escImg"),escJ_,{secs:escS_});let e=(t,i)=>{let r=Me(t);r&&(r.onclick=()=>{pe.tap(),i(r)})};e("again",()=>go()),e("start",Zp),e("share",async t=>{if(!di){t.textContent=$L`できなかった`;return}let i=await di.share(Kp,escJ_&&escJ_.state!=="wait"&&Me("escImg")?{image:Me("escImg")}:KpC&&(ht.position.copy(Ai[0].pos),ht.quaternion.copy(fh(Ai[0])),ht.updateMatrixWorld(),$M(),{canvas:Tt.domElement,...KpC}));t.textContent={shared:$L`シェアした！`,copied:$L`コピーした！`,cancel:$L`Xにシェア`,fail:$L`できなかった`}[i]||$L`Xにシェア`}),e("rk",()=>{di&&TG.ui&&TG.ui.ranking(di)}),e("top",()=>{location.href="../"}),e("how",()=>JM()),e("resume",()=>{Me("ov").hidden=!0,y.st="play"}),e("restart",()=>go()),e("achB",()=>YM())}function YM(){let e=Me("card").innerHTML,t=y.st;Me("card").innerHTML=`<h1 style="font-size:28px">${$L`実績`}</h1>${_p()}<button class="go" id="achBack">${$L`もどる`}</button>`,Me("achBack").onclick=()=>{pe.tap(),t==="menu"?vo():(Me("card").innerHTML=e,ns())}}function JM(){Me("card").innerHTML=`<h1 style="font-size:28px">${$L`遊び方`}</h1>
 <ol class="how">
  <li>${$L`気になるものをタップすると、近づいて調べたり使ったりできる。`}</li>
  <li>${$L`左右の矢印で、鳥居・拝殿・屋台通り・手水舎を歩いて回る。画面をなぞると、ぐるりと後ろまで見回せる。`}</li>
  <li>${$L`近づいて見ているときは「もどる」で元の場所へ。`}</li>
  <li>${$L`右下の「狐の窓」を開くと、窓の中だけ、祭りの夜が見える。窓は指で引いて動かし、中に見えるものはタップでさわれる。`}</li>
  <li>${$L`手に入れたものは下の「持ち物」に入る。持ち物をタップして手に持ち、使いたい場所をタップすると使う。「よく見る」で説明が読める。`}</li>
  <li>${$L`窓の中と外で、ちがうところをさがそう。答えは遊ぶたびに変わる。`}</li>
  <li>${$L`すねた狐たちのために、鳥居の台に屋台の景品を三つ供えると、木戸が開いて脱出。`}</li>
  <li>${$L`はじめのムービーは「とばす」で飛ばせる。`}</li>
  <li>${$L`謎は三つの屋台ごとに分かれている。どれから進めてもいい。`}</li>
  <li>${$L`景品を一つ取るたびに、狐の子「こん」が勝負をしかけてくる。勝負のあいだ時計は止まり、しくじると5〜10秒足される。`}</li>
  <li>${$L`こんは境内の四か所にかくれている。見つけたらタップ。`}</li>
  <li>${$L`かかった時間が記録になる。`}</li>
 </ol>
 <p style="font-size:13px;opacity:.8">${$L`音が出ます。脱出とは関係ない隠し要素や実績も、境内のあちこちにある。`}</p>
 <button class="go" id="${y.st==="pause"?"resume":"menuB"}">${y.st==="pause"?$L`つづける`:$L`もどる`}</button>`,ns();let e=Me("menuB");e&&(e.onclick=()=>{pe.tap(),vo()})}var ef=!!document.querySelector('meta[name="tg-preview"]'),tf=!1;function ZM(){return!0}function QM(){Me("card").innerHTML=`<p class="sub">${$L`狐の夜祭り`}</p><h1>${$L`神社からの脱出`}</h1>
  <p class="story">${$L`この神社への道は、まだ閉じている。`}<br>${$L`祭りばやしの夜空で星座をむすんだ人にだけ、鳥居が見えるという。`}</p>
  <p style="font-size:13.5px;opacity:.85">${$L`祭りばやしのどこかに、ひみつの屋台がある。そこで「星むすび」を夜明けまで遊んでから、またおいで。`}</p>
  <a class="go" id="toMatsuri" href="../matsuri/" style="display:block;text-decoration:none;text-align:center">${$L`祭りばやしへ`}</a>
  ${ef?$L`<button class="sm" id="pvOpen" style="margin-top:10px">（試し版だけ）星むすびを遊んだことにする</button>`:""}
  <div class="nav"><button class="sm" id="how">${$L`遊び方`}</button><button class="sm" id="top">${$L`トップへもどる`}</button></div>`,ns();let e=Me("pvOpen");e&&(e.onclick=()=>{pe.tap(),tf=!0,vo()})}function vo(){if(y.st="menu",Me("ov").hidden=!1,document.body.classList.add("menu"),document.body.classList.remove("playing","focus"),Me("card").innerHTML=`<p class="sub">${$L`狐の夜祭り`}</p><h1>${$L`神社からの脱出`}</h1>
  <p class="story">${$L`年に一度の狐の夜祭り。景品をもらえずにすねた狐たちが、境内の木戸を閉めてしまった。屋台の景品を三つ供えて、外へ帰ろう。`}</p>
  ${di&&di.best!=null?`<p>${$L`自己ベスト`} <b style="font-family:var(--kazu);font-size:20px">${Fs(di.best)}</b></p>`:""}
  <button class="go" id="start">${$L`はじめる`}<small style="display:block;font:500 13px var(--maru)">${$L`20分くらいの謎解きと、狐との三本勝負`}</small></button>
  <div class="nav"><button class="sm" id="how">${$L`遊び方`}</button><button class="sm" id="rk">${$L`ランキング`}</button></div>
  <div class="nav"><button class="sm" id="achB">${$L`実績`}</button><button class="sm" id="top">${$L`トップへもどる`}</button></div>`,!ZM())return QM();ns()}Me("bMenu").onclick=()=>{y.st==="play"&&(pe.tap(),y.st="pause",Me("ov").hidden=!1,Me("card").innerHTML=`<h1 style="font-size:28px">${$L`ひと休み`}</h1><p>${$L`時間は止まっています。`}</p>
  <button class="go" id="resume">${$L`つづける`}</button>
  <div class="nav"><button class="sm" id="how">${$L`遊び方`}</button><button class="sm" id="restart">${$L`はじめから`}</button></div>
  <div class="nav"><button class="sm" id="achB">${$L`実績`}</button><button class="sm" id="top">${$L`トップへもどる`}</button></div>`,ns(),Me("resume").focus({preventScroll:!0}))},Me("bSnd").onclick=()=>{pe.set(!pe.on),rf()};function rf(){Me("sndL").textContent=pe.on?$L`あり`:$L`なし`,Me("bSnd").setAttribute("aria-pressed",pe.on)}rf(),Me("aL").onclick=()=>Hs(-1),Me("aR").onclick=()=>Hs(1),document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(Me("paper")){oa();return}if(y.focus&&y.st==="play"){Me("bBack").click();return}if(y.st==="movie"){mo();return}y.st==="play"?Me("bMenu").click():y.st==="pause"&&(Me("ov").hidden=!0,y.st="play")}y.st==="play"&&!y.focus&&!Me("paper")&&(e.key==="ArrowLeft"&&Hs(-1),e.key==="ArrowRight"&&Hs(1))}),document.addEventListener("visibilitychange",()=>{document.hidden&&y.st==="play"&&Me("bMenu").click()});var wh=performance.now(),KM=wh,_o=0,Th=0,xo=0;function Ah(e){let t=Math.min(.1,(e-wh)/1e3);wh=e;let i=(e-KM)/1e3;if(y.st==="play"&&!document.hidden&&(window.JK&&JK.duel||(y.t+=t),Me("tm").textContent=Fs(y.t+y.pen)),y.st==="menu"?Jy(i):Yy(t,i),y.st==="menu"&&(ht.position.copy(Ie.pos),ht.quaternion.copy(Ie.q)),xr&&y.st==="play"&&xr(e),y.st==="play"&&(y.focus==="naijin"||y.focus==="naijinOut")&&!Ie.from&&!y.busy){let r=ht.getWorldDirection(Ze());y.focus==="naijin"&&r.z>.55?y.f.ema?(y.focus="naijinOut",ro(2.4,.6),Me("mo").textContent=oo.naijinOut):vh():y.focus==="naijinOut"&&r.z<-.2&&(y.focus="naijin",ro(1,.6),Me("mo").textContent=oo.naijin)}window.JK&&JK.tick(t,i),rM(t),CM(t,i),By(B,i,y.secret),jM(i),$M(),y.st==="play"&&xo<2&&(_o++,Th+=t,_o===90&&(Th/_o>.03?(xo++,xo===1?(nh=1,Tt.setPixelRatio(1),oh()):(Tt.shadowMap.enabled=!1,io&&(io.enabled=!1))):xo=2,_o=0,Th=0)),gr||requestAnimationFrame(Ah)}function $M(){Zi?Zi.render():Tt.render(At,ht);window.MADO&&MADO.draw()}async function e2(){try{document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load('40px "Dela Gothic One"'),document.fonts.load('20px "Kiwi Maru"')]),new Promise(e=>setTimeout(e,2500))])}catch{}Vy(),Fr(),mh(Ai[0]),vo(),Me("ld")&&Me("ld").remove(),gr||requestAnimationFrame(Ah)}e2(),window.__jinja={scene:At,focus:ut,setPin:DM,ringBell:xM,wipeActs:Wt,carve:Xl,sign:Rd,forms:ia,drawFish:Wl,fishNames:es,twist:We,set beat(v){Np=v;B.beatU=[...v.map(x=>x==="don"?2:1),0,0]},sfx:pe,say:ne,move:oi,cut:mh,take:Bi,give:pi,stations:Ai,label:Ap,acts:Wt,mask:Qn,lantern:sa,statue:sh,mats:C,T:{Group:Ee,Mesh:ke,Sphere:Ur,Cyl:Kt,Lathe:Es,Box:Ct,Cone:Wa,Circle:kn,Basic:hi,Std:Be,Sprite:zt,SpriteMat:za,Light:Ds,V3:P,V2:se,CanvasTex:wl,Color:Ye,SRGB:mi,Plane:xt,Ortho:fl,Target:Mi,Half:ar},selectItem:ch,unlock:Ti,achList:_p,hiddenAct:Cp,setBachi:Op,lookedBack:vh,readInsc:gh,get camS(){return Ie},playIntro:Zp,endIntro:mo,crowd:Gi,daiFire:Br,get S(){return y},W:B,act:Gs,start:go,go:Hs,openGate:Yp,festival:kp,pick:wp,frame:Ah,cam:ht,thumbs:Bs,scoop:Hp,fishes:Ws,leaveFocus:is,tryLock:Bp,turnDial:Fp,pickBoard:Gp,get tick(){return xr},renderer:Tt}})();
