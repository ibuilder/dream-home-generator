(()=>{var jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Kn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,kl=1,Mf=2;var Qh=1,qc=2,Hn=3,hi=0,Jt=1,an=2,ci=0,os=1,Hl=2,Vl=3,Gl=4,bf=5,Si=100,Sf=101,wf=102,Ef=103,Tf=104,Af=200,Rf=201,Cf=202,If=203,Ra=204,Ca=205,Pf=206,Df=207,Lf=208,Nf=209,Uf=210,Of=211,Ff=212,Bf=213,zf=214,Ia=0,Pa=1,Da=2,hs=3,La=4,Na=5,Ua=6,Oa=7,eu=0,kf=1,Hf=2,li=0,Vf=1,Gf=2,Wf=3,Zc=4,Xf=5,$f=6,Yf=7;var tu=300,us=301,fs=302,Fa=303,Ba=304,Io=306,Ti=1e3,Vn=1001,Ys=1002,hn=1003,jc=1004;var is=1005;var gn=1006,ks=1007;var Gn=1008;var Yn=1009,nu=1010,iu=1011,qs=1012,Kc=1013,Ai=1014,Wn=1015,cr=1016,Jc=1017,Qc=1018,ds=1020,su=35902,ru=1021,ou=1022,cn=1023,au=1024,cu=1025,as=1026,ps=1027,lu=1028,el=1029,hu=1030,tl=1031;var nl=1033,qr=33776,Zr=33777,jr=33778,Kr=33779,za=35840,ka=35841,Ha=35842,Va=35843,Ga=36196,Wa=37492,Xa=37496,$a=37808,Ya=37809,qa=37810,Za=37811,ja=37812,Ka=37813,Ja=37814,Qa=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,Jr=36492,oc=36494,ac=36495,uu=36283,cc=36284,lc=36285,hc=36286;var ms=2300,Zs=2301,jo=2302,Wl=2400,Xl=2401,$l=2402;var qf=3200,Zf=3201;var fu=0,jf=1,Cn="",Ht="srgb",ws="srgb-linear",Po="linear",ft="srgb";var Vi=7680;var Yl=519,Kf=512,Jf=513,Qf=514,du=515,ed=516,td=517,nd=518,id=519,ql=35044;var Zl="300 es",Xn=2e3,Qr=2001,qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jl=1234567,Hs=Math.PI/180,js=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function il(i,e){return(i%e+e)%e}function sd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rd(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function od(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function ad(i,e=1){return e-Math.abs(il(i,e*2)-e)}function cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ud(i,e){return i+Math.random()*(e-i)}function fd(i){return i*(.5-Math.random())}function dd(i){i!==void 0&&(jl=i);let e=jl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pd(i){return i*Hs}function md(i){return i*js}function gd(i){return(i&i-1)===0&&i!==0}function xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _d(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ns(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fi={DEG2RAD:Hs,RAD2DEG:js,generateUUID:Ui,clamp:Ut,euclideanModulo:il,mapLinear:sd,inverseLerp:rd,lerp:Vs,damp:od,pingpong:ad,smoothstep:cd,smootherstep:ld,randInt:hd,randFloat:ud,randFloatSpread:fd,seededRandom:dd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:xd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:_d,normalize:$t,denormalize:ns},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],w=s[1],M=s[4],y=s[7],C=s[2],P=s[5],S=s[8];return r[0]=o*x+a*w+c*C,r[3]=o*m+a*M+c*P,r[6]=o*f+a*y+c*S,r[1]=l*x+h*w+u*C,r[4]=l*m+h*M+u*P,r[7]=l*f+h*y+u*S,r[2]=d*x+p*w+g*C,r[5]=d*m+p*M+g*P,r[8]=d*f+p*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ko.makeScale(e,t)),this}rotate(e){return this.premultiply(Ko.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ko=new Je;function pu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=eo("canvas");return i.style.display="block",i}var Kl={};function Bs(i){i in Kl||(Kl[i]=!0,console.warn(i))}function Md(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function bd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cn?Po:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jl=[.64,.33,.3,.6,.15,.06],Ql=[.2126,.7152,.0722],eh=[.3127,.329],th=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[ws]:{primaries:Jl,whitePoint:eh,transfer:Po,toXYZ:th,fromXYZ:nh,luminanceCoefficients:Ql,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:Jl,whitePoint:eh,transfer:ft,toXYZ:th,fromXYZ:nh,luminanceCoefficients:Ql,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}});var Gi,uc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=eo("canvas")),Gi.width=e.width,Gi.height=e.height;let n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wd=0,gs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jo(s[o].image)):r.push(Jo(s[o]))}else r=Jo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ed=0,Qt=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=gn,o=Gn,a=cn,c=Yn,l=i.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ui(),this.name="",this.source=new gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=tu;Qt.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(p+1)/2,C=(f+1)/2,P=(h+d)/4,S=(u+x)/4,I=(g+m)/4;return M>y&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=S/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=P/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=S/r,s=I/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends qn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new gs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},to=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*x,w=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let C=Math.sqrt(M),P=Math.atan2(C,f*w);m=Math.sin(m*P)/C,a=Math.sin(a*P)/C}let y=a*w;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*d,e[t+1]=c*g+h*d+l*u-a*p,e[t+2]=l*g+h*p+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qo.copy(this).projectOnVector(e),this.sub(Qo)}reflect(e){return this.sub(Qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new G,ih=new un,Ri=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Sr.subVectors(this.max,Ls),Wi.subVectors(e.a,Ls),Xi.subVectors(e.b,Ls),$i.subVectors(e.c,Ls),ni.subVectors(Xi,Wi),ii.subVectors($i,Xi),gi.subVectors(Wi,$i);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-gi.z,gi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,gi.z,0,-gi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-gi.y,gi.x,0];return!ea(t,Wi,Xi,$i,Sr)||(t=[1,0,0,0,1,0,0,0,1],!ea(t,Wi,Xi,$i,Sr))?!1:(wr.crossVectors(ni,ii),t=[wr.x,wr.y,wr.z],ea(t,Wi,Xi,$i,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},On=[new G,new G,new G,new G,new G,new G,new G,new G],Mn=new G,br=new Ri,Wi=new G,Xi=new G,$i=new G,ni=new G,ii=new G,gi=new G,Ls=new G,Sr=new G,wr=new G,xi=new G;function ea(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Td=new Ri,Ns=new G,ta=new G,xs=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);let t=Ns.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(ta)),this.expandByPoint(Ns.copy(e.center).sub(ta))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new G,na=new G,Er=new G,si=new G,ia=new G,Tr=new G,sa=new G,Ci=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){na.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),si.copy(this.origin).sub(na);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Er),a=si.dot(this.direction),c=-si.dot(Er),l=si.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(na).addScaledVector(Er,d),p}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){ia.subVectors(t,e),Tr.subVectors(n,e),sa.crossVectors(ia,Tr);let o=this.direction.dot(sa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,e);let c=a*this.direction.dot(Tr.crossVectors(si,Tr));if(c<0)return null;let l=a*this.direction.dot(ia.cross(si));if(l<0||c+l>o)return null;let h=-a*si.dot(sa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ad,e,Rd)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ri.crossVectors(n,sn),ri.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ri.crossVectors(n,sn)),ri.normalize(),Ar.crossVectors(sn,ri),s[0]=ri.x,s[4]=Ar.x,s[8]=sn.x,s[1]=ri.y,s[5]=Ar.y,s[9]=sn.y,s[2]=ri.z,s[6]=Ar.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],w=n[3],M=n[7],y=n[11],C=n[15],P=s[0],S=s[4],I=s[8],_=s[12],b=s[1],v=s[5],A=s[9],R=s[13],O=s[2],F=s[6],B=s[10],Z=s[14],U=s[3],K=s[7],X=s[11],re=s[15];return r[0]=o*P+a*b+c*O+l*U,r[4]=o*S+a*v+c*F+l*K,r[8]=o*I+a*A+c*B+l*X,r[12]=o*_+a*R+c*Z+l*re,r[1]=h*P+u*b+d*O+p*U,r[5]=h*S+u*v+d*F+p*K,r[9]=h*I+u*A+d*B+p*X,r[13]=h*_+u*R+d*Z+p*re,r[2]=g*P+x*b+m*O+f*U,r[6]=g*S+x*v+m*F+f*K,r[10]=g*I+x*A+m*B+f*X,r[14]=g*_+x*R+m*Z+f*re,r[3]=w*P+M*b+y*O+C*U,r[7]=w*S+M*v+y*F+C*K,r[11]=w*I+M*A+y*B+C*X,r[15]=w*_+M*R+y*Z+C*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+x*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],w=u*m*l-x*d*l+x*c*p-a*m*p-u*c*f+a*d*f,M=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,y=h*x*l-g*u*l+g*a*p-o*x*p-h*a*f+o*u*f,C=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,P=t*w+n*M+s*y+r*C;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/P;return e[0]=w*S,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*S,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*f+n*c*f)*S,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*S,e[4]=M*S,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*S,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*S,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*p+t*c*p)*S,e[8]=y*S,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*S,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*f+t*a*f)*S,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*S,e[12]=C*S,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*S,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*S,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,w=c*l,M=c*h,y=c*u,C=n.x,P=n.y,S=n.z;return s[0]=(1-(x+f))*C,s[1]=(p+y)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(p-y)*P,s[5]=(1-(d+f))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(g+M)*S,s[9]=(m-w)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let l=1/r,h=1/o,u=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Xn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(a===Xn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,p=(n+s)*h,g,x;if(a===Xn)g=(o+r)*u,x=-2*u;else if(a===Qr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new G,bn=new pt,Ad=new G(0,0,0),Rd=new G(1,1,1),ri=new G,Ar=new G,sn=new G,sh=new pt,rh=new un,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cd=0,oh=new G,qi=new un,Bn=new pt,Rr=new G,Us=new G,Id=new G,Pd=new un,ah=new G(1,0,0),ch=new G(0,1,0),lh=new G(0,0,1),hh={type:"added"},Dd={type:"removed"},Zi={type:"childadded",child:null},ra={type:"childremoved",child:null},Gt=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new In,n=new un,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Je}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(lh,e)}translateOnAxis(e,t){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Us,Rr,this.up):Bn.lookAt(Rr,Us,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Bn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),ra.child=e,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new G(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new G,zn=new G,oa=new G,kn=new G,ji=new G,Ki=new G,uh=new G,aa=new G,ca=new G,la=new G,ha=new wt,ua=new wt,fa=new wt,wi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),zn.subVectors(n,t),oa.subVectors(e,t);let o=Sn.dot(Sn),a=Sn.dot(zn),c=Sn.dot(oa),l=zn.dot(zn),h=zn.dot(oa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ha.setScalar(0),ua.setScalar(0),fa.setScalar(0),ha.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ha,r.x),o.addScaledVector(ua,r.y),o.addScaledVector(fa,r.z),o}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),zn.subVectors(e,t),Sn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Sn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ji.subVectors(s,n),Ki.subVectors(r,n),aa.subVectors(e,n);let c=ji.dot(aa),l=Ki.dot(aa);if(c<=0&&l<=0)return t.copy(n);ca.subVectors(e,s);let h=ji.dot(ca),u=Ki.dot(ca);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ji,o);la.subVectors(e,r);let p=ji.dot(la),g=Ki.dot(la);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ki,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return uh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(uh,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(ji,o).addScaledVector(Ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=il(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=da(o,r,e+1/3),this.g=da(o,r,e),this.b=da(o,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return st.fromWorkingColorSpace(kt.copy(this),e),Math.round(Ut(kt.r*255,0,255))*65536+Math.round(Ut(kt.g*255,0,255))*256+Math.round(Ut(kt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(kt.copy(this),t);let n=kt.r,s=kt.g,r=kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Ht){st.fromWorkingColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,s=kt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Cr);let n=Vs(oi.h,Cr.h,t),s=Vs(oi.s,Cr.s,t),r=Vs(oi.l,Cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Ze;Ze.NAMES=mu;var Ld=0,ui=class extends qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ui(),this.name="",this.blending=os,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ys=class extends ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new G,Ir=new Le,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ql&&(e.usage=this.usage),e}};var no=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nd=0,mn=new pt,pa=new Gt,Ji=new G,rn=new Ri,Os=new Ri,Nt=new G,It=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pu(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return pa.lookAt(e),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(rn.min,Os.min),rn.expandByPoint(Nt),Nt.addVectors(rn.max,Os.max),rn.expandByPoint(Nt)):(rn.expandByPoint(Os.min),rn.expandByPoint(Os.max))}rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Nt.fromBufferAttribute(a,l),c&&(Ji.fromBufferAttribute(e,l),Nt.add(Ji)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new G,c[I]=new G;let l=new G,h=new G,u=new G,d=new Le,p=new Le,g=new Le,x=new G,m=new G;function f(I,_,b){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let v=1/(p.x*g.y-g.x*p.y);isFinite(v)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(v),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(v),a[I].add(x),a[_].add(x),a[b].add(x),c[I].add(m),c[_].add(m),c[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,_=w.length;I<_;++I){let b=w[I],v=b.start,A=b.count;for(let R=v,O=v+A;R<O;R+=3)f(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new G,y=new G,C=new G,P=new G;function S(I){C.fromBufferAttribute(s,I),P.copy(C);let _=a[I];M.copy(_),M.sub(C.multiplyScalar(C.dot(_))).normalize(),y.crossVectors(P,_);let v=y.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,v)}for(let I=0,_=w.length;I<_;++I){let b=w[I],v=b.start,A=b.count;for(let R=v,O=v+A;R<O;R+=3)S(e.getX(R+0)),S(e.getX(R+1)),S(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new _t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fh=new pt,yi=new Ci,Pr=new xs,dh=new G,Dr=new G,Lr=new G,Nr=new G,ma=new G,Ur=new G,ph=new G,Or=new G,Vt=class extends Gt{constructor(e=new It,t=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ma.fromBufferAttribute(u,e),o?Ur.addScaledVector(ma,h):Ur.addScaledVector(ma.sub(t),h))}t.add(Ur)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Pr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Pr,dh)===null||yi.origin.distanceToSquared(dh)>(e.far-e.near)**2))&&(fh.copy(r).invert(),yi.copy(e.ray).applyMatrix4(fh),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,C=M;y<C;y+=3){let P=a.getX(y),S=a.getX(y+1),I=a.getX(y+2);s=Fr(this,f,e,n,l,h,u,P,S,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Fr(this,o,e,n,l,h,u,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,C=M;y<C;y+=3){let P=y,S=y+1,I=y+2;s=Fr(this,f,e,n,l,h,u,P,S,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,M=m+1,y=m+2;s=Fr(this,o,e,n,l,h,u,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ud(i,e,t,n,s,r,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===hi,a),c===null)return null;Or.copy(a),Or.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Or);return l<t.near||l>t.far?null:{distance:l,point:Or.clone(),object:i}}function Fr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Dr),i.getVertexPosition(c,Lr),i.getVertexPosition(l,Nr);let h=Ud(i,e,t,n,Dr,Lr,Nr,ph);if(h){let u=new G;wi.getBarycoord(ph,Dr,Lr,Nr,u),s&&(h.uv=wi.getInterpolatedAttribute(s,a,c,l,u,new Le)),r&&(h.uv1=wi.getInterpolatedAttribute(r,a,c,l,u,new Le)),o&&(h.normal=wi.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new G,materialIndex:0};wi.getNormal(Dr,Lr,Nr,d.normal),h.face=d,h.barycoord=u}return h}var Js=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(x,m,f,w,M,y,C,P,S,I,_){let b=y/S,v=C/I,A=y/2,R=C/2,O=P/2,F=S+1,B=I+1,Z=0,U=0,K=new G;for(let X=0;X<B;X++){let re=X*v-R;for(let be=0;be<F;be++){let Ee=be*b-A;K[x]=Ee*w,K[m]=re*M,K[f]=O,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[f]=P>0?1:-1,h.push(K.x,K.y,K.z),u.push(be/S),u.push(1-X/I),Z+=1}}for(let X=0;X<I;X++)for(let re=0;re<S;re++){let be=d+re+F*X,Ee=d+re+F*(X+1),j=d+(re+1)+F*(X+1),ge=d+(re+1)+F*X;c.push(be,Ee,ge),c.push(Ee,j,ge),U+=6}a.addGroup(p,U,_),p+=U,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let s in n)e[s]=n[s]}return e}function Od(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Fd={clone:_s,merge:Yt},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},so=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Xn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new G,mh=new Le,gh=new Le,qt=class extends so{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qi=-90,es=1,pc=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Qi,es,e,t);s.layers=this.layers,this.add(s);let r=new qt(Qi,es,e,t);r.layers=this.layers,this.add(r);let o=new qt(Qi,es,e,t);o.layers=this.layers,this.add(o);let a=new qt(Qi,es,e,t);a.layers=this.layers,this.add(a);let c=new qt(Qi,es,e,t);c.layers=this.layers,this.add(c);let l=new qt(Qi,es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends Qt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:us,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mc=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ci});r.uniforms.tEquirect.value=t;let o=new Vt(s,r),a=t.minFilter;return t.minFilter===Gn&&(t.minFilter=gn),new pc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ga=new G,kd=new G,Hd=new Je,on=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ga.subVectors(n,t).cross(kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ga),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hd.getNormalMatrix(e),s=this.coplanarPoint(ga).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new xs,Br=new G,Qs=class{constructor(e=new on,t=new on,n=new on,s=new on,r=new on,o=new on){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],w=s[13],M=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-p,y-f).normalize(),n[1].setComponents(c+r,d+l,m+p,y+f).normalize(),n[2].setComponents(c+o,d+h,m+g,y+w).normalize(),n[3].setComponents(c-o,d-h,m-g,y-w).normalize(),n[4].setComponents(c-a,d-u,m-x,y-M).normalize(),t===Xn)n[5].setComponents(c+a,d+u,m+x,y+M).normalize();else if(t===Qr)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vd(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var oo=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let M=0;M<l;M++){let y=M*u-r;g.push(y,-w,0),x.push(0,0,1),m.push(M/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let M=w+l*f,y=w+l*(f+1),C=w+1+l*(f+1),P=w+1+l*f;p.push(M,y,P),p.push(y,C,P)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Gd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:$d,alphatest_fragment:Yd,alphatest_pars_fragment:qd,aomap_fragment:Zd,aomap_pars_fragment:jd,batching_pars_vertex:Kd,batching_vertex:Jd,begin_vertex:Qd,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:op,clipping_planes_vertex:ap,color_fragment:cp,color_pars_fragment:lp,color_pars_vertex:hp,color_vertex:up,common:fp,cube_uv_reflection_fragment:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:yp,colorspace_fragment:_p,colorspace_pars_fragment:vp,envmap_fragment:Mp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Sp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Up,envmap_vertex:Ep,fog_vertex:Tp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Pp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Np,lights_toon_fragment:Op,lights_toon_pars_fragment:Fp,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:kp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Vp,lights_fragment_maps:Gp,lights_fragment_end:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:qp,map_fragment:Zp,map_pars_fragment:jp,map_particle_fragment:Kp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:om,normal_fragment_maps:am,normal_pars_fragment:cm,normal_pars_vertex:lm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:xm,premultiplied_alpha_fragment:ym,project_vertex:_m,dithering_fragment:vm,dithering_pars_fragment:Mm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Em,shadowmap_vertex:Tm,shadowmask_pars_fragment:Am,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Im,skinnormal_vertex:Pm,specularmap_fragment:Dm,specularmap_pars_fragment:Lm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:Om,transmission_pars_fragment:Fm,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:km,worldpos_vertex:Hm,background_vert:Vm,background_frag:Gm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:$m,cube_frag:Ym,depth_vert:qm,depth_frag:Zm,distanceRGBA_vert:jm,distanceRGBA_frag:Km,equirect_vert:Jm,equirect_frag:Qm,linedashed_vert:e0,linedashed_frag:t0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:o0,meshmatcap_frag:a0,meshnormal_vert:c0,meshnormal_frag:l0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:f0,meshphysical_frag:d0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:x0,shadow_vert:y0,shadow_frag:_0,sprite_vert:v0,sprite_frag:M0},De={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Rn={basic:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Yt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Yt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Yt([De.points,De.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Yt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Yt([De.common,De.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Yt([De.sprite,De.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Yt([De.common,De.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Yt([De.lights,De.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Rn.physical={uniforms:Yt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var zr={r:0,b:0,g:0},vi=new In,b0=new pt;function S0(i,e,t,n,s,r,o){let a=new Ze(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function x(w){let M=!1,y=g(w);y===null?f(a,c):y&&y.isColor&&(f(y,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===Io)?(h===void 0&&(h=new Vt(new Js(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:_s(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,P,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(M.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(vi)),h.material.toneMapped=st.getTransfer(y.colorSpace)!==ft,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Vt(new oo(2,2),new Pn({name:"BackgroundMaterial",uniforms:_s(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,M){w.getRGB(zr,gu(i)),n.buffers.color.setClear(zr.r,zr.g,zr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:x,addToRenderList:m}}function w0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,v,A,R,O){let F=!1,B=u(R,A,v);r!==B&&(r=B,l(r.object)),F=p(b,R,A,O),F&&g(b,R,A,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(b,v,A,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,v,A){let R=A.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let F=O[v.id];F===void 0&&(F={},O[v.id]=F);let B=F[R];return B===void 0&&(B=d(c()),F[R]=B),B}function d(b){let v=[],A=[],R=[];for(let O=0;O<t;O++)v[O]=0,A[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:A,attributeDivisors:R,object:b,attributes:{},index:null}}function p(b,v,A,R){let O=r.attributes,F=v.attributes,B=0,Z=A.getAttributes();for(let U in Z)if(Z[U].location>=0){let X=O[U],re=F[U];if(re===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),X===void 0||X.attribute!==re||re&&X.data!==re.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function g(b,v,A,R){let O={},F=v.attributes,B=0,Z=A.getAttributes();for(let U in Z)if(Z[U].location>=0){let X=F[U];X===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(X=b.instanceColor));let re={};re.attribute=X,X&&X.data&&(re.data=X.data),O[U]=re,B++}r.attributes=O,r.attributesNum=B,r.index=R}function x(){let b=r.newAttributes;for(let v=0,A=b.length;v<A;v++)b[v]=0}function m(b){f(b,0)}function f(b,v){let A=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;A[b]=1,R[b]===0&&(i.enableVertexAttribArray(b),R[b]=1),O[b]!==v&&(i.vertexAttribDivisor(b,v),O[b]=v)}function w(){let b=r.newAttributes,v=r.enabledAttributes;for(let A=0,R=v.length;A<R;A++)v[A]!==b[A]&&(i.disableVertexAttribArray(A),v[A]=0)}function M(b,v,A,R,O,F,B){B===!0?i.vertexAttribIPointer(b,v,A,O,F):i.vertexAttribPointer(b,v,A,R,O,F)}function y(b,v,A,R){x();let O=R.attributes,F=A.getAttributes(),B=v.defaultAttributeValues;for(let Z in F){let U=F[Z];if(U.location>=0){let K=O[Z];if(K===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let X=K.normalized,re=K.itemSize,be=e.get(K);if(be===void 0)continue;let Ee=be.buffer,j=be.type,ge=be.bytesPerElement,Re=j===i.INT||j===i.UNSIGNED_INT||K.gpuType===Kc;if(K.isInterleavedBufferAttribute){let we=K.data,de=we.stride,_e=K.offset;if(we.isInstancedInterleavedBuffer){for(let Ae=0;Ae<U.locationSize;Ae++)f(U.location+Ae,we.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ae=0;Ae<U.locationSize;Ae++)m(U.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let Ae=0;Ae<U.locationSize;Ae++)M(U.location+Ae,re/U.locationSize,j,X,de*ge,(_e+re/U.locationSize*Ae)*ge,Re)}else{if(K.isInstancedBufferAttribute){for(let we=0;we<U.locationSize;we++)f(U.location+we,K.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let we=0;we<U.locationSize;we++)m(U.location+we);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let we=0;we<U.locationSize;we++)M(U.location+we,re/U.locationSize,j,X,re*ge,re/U.locationSize*we*ge,Re)}}else if(B!==void 0){let X=B[Z];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}w()}function C(){I();for(let b in n){let v=n[b];for(let A in v){let R=v[A];for(let O in R)h(R[O].object),delete R[O];delete v[A]}delete n[b]}}function P(b){if(n[b.id]===void 0)return;let v=n[b.id];for(let A in v){let R=v[A];for(let O in R)h(R[O].object),delete R[O];delete v[A]}delete n[b.id]}function S(b){for(let v in n){let A=n[v];if(A[b.id]===void 0)continue;let R=A[b.id];for(let O in R)h(R[O].object),delete R[O];delete A[b.id]}}function I(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function E0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function T0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==cn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let I=S===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Yn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Wn&&!I)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:C,maxSamples:P}}function A0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new on,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,M=w*4,y=f.clippingState||null;c.value=y,y=h(g,d,M,p);for(let C=0;C!==M;++C)y[C]=t[C];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,y=p;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function R0(i){let e=new WeakMap;function t(o,a){return a===Fa?o.mapping=us:a===Ba&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fa||a===Ba)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new mc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vs=class extends so{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ss=4,xh=[.125,.215,.35,.446,.526,.582],Ei=20,xa=new vs,yh=new Ze,ya=null,_a=0,va=0,Ma=!1,bi=(1+Math.sqrt(5))/2,ts=1/bi,_h=[new G(-bi,ts,0),new G(bi,ts,0),new G(-ts,0,bi),new G(ts,0,bi),new G(0,bi,-ts),new G(0,bi,ts),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],ao=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ya=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ya,_a,va),this._renderer.xr.enabled=Ma,e.scissorTest=!1,kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ya=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:cr,format:cn,colorSpace:ws,depthBuffer:!1},s=vh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C0(r)),this._blurMaterial=I0(r,e,t)}return s}_compileMaterial(e){let t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,xa)}_sceneToCubeUV(e,t,n,s){let a=new qt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(yh),h.toneMapping=li,h.autoClear=!1;let p=new ys({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new Vt(new Js,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(yh),x=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let M=this._cubeSize;kr(s,w*M,f>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===us||e.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;kr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_h[(s-r-1)%_h.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Vt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);let f=[],w=0;for(let S=0;S<Ei;++S){let I=S/x,_=Math.exp(-I*I/2);f.push(_),S===0?w+=_:S<m&&(w+=2*_)}for(let S=0;S<f.length;S++)f[S]=f[S]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let y=this._sizeLods[s],C=3*y*(s>M-ss?s-M+ss:0),P=4*(this._cubeSize-y);kr(t,C,P,3*y,2*y),c.setRenderTarget(t),c.render(u,xa)}};function C0(i){let e=[],t=[],n=[],s=i,r=i-ss+1+xh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ss?c=xh[o-i+ss-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),M=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let P=0;P<p;P++){let S=P%3*2/3-1,I=P>2?0:-1,_=[S,I,0,S+2/3,I,0,S+2/3,I+1,0,S,I,0,S+2/3,I+1,0,S,I+1,0];w.set(_,x*g*P),M.set(d,m*g*P);let b=[P,P,P,P,P,P];y.set(b,f*g*P)}let C=new It;C.setAttribute("position",new _t(w,x)),C.setAttribute("uv",new _t(M,m)),C.setAttribute("faceIndex",new _t(y,f)),e.push(C),s>ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vh(i,e,t){let n=new Zn(i,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I0(i,e,t){let n=new Float32Array(Ei),s=new G(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Mh(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function bh(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function P0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fa||c===Ba,h=c===us||c===fs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ao(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ao(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function D0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L0(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let M=0,y=w.length;M<y;M+=3){let C=w[M+0],P=w[M+1],S=w[M+2];d.push(C,P,P,S,S,C)}}else if(g!==void 0){let w=g.array;x=g.version;for(let M=0,y=w.length/3-1;M<y;M+=3){let C=M+0,P=M+1,S=M+2;d.push(C,P,P,S,S,C)}}else return;let m=new(pu(d)?io:no)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function N0(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function U0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function O0(i,e,t){let n=new WeakMap,s=new wt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let P=new Float32Array(y*C*4*u),S=new to(P,y,C,u);S.type=Wn,S.needsUpdate=!0;let I=M*4;for(let b=0;b<u;b++){let v=m[b],A=f[b],R=w[b],O=y*C*4*b;for(let F=0;F<v.count;F++){let B=F*I;p===!0&&(s.fromBufferAttribute(v,F),P[O+B+0]=s.x,P[O+B+1]=s.y,P[O+B+2]=s.z,P[O+B+3]=0),g===!0&&(s.fromBufferAttribute(A,F),P[O+B+4]=s.x,P[O+B+5]=s.y,P[O+B+6]=s.z,P[O+B+7]=0),x===!0&&(s.fromBufferAttribute(R,F),P[O+B+8]=s.x,P[O+B+9]=s.y,P[O+B+10]=s.z,P[O+B+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new Le(y,C)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var co=class extends Qt{constructor(e,t,n,s,r,o,a,c,l,h=as){if(h!==as&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Ai),n===void 0&&h===ps&&(n=ds),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yu=new Qt,Sh=new co(1,1),_u=new to,vu=new dc,Mu=new ro,wh=[],Eh=[],Th=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function Es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Do(i,e){let t=Eh[e];t===void 0&&(t=new Int32Array(e),Eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function V0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;Rh.set(n),i.uniformMatrix2fv(this.addr,!1,Rh),Dt(t,n)}}function G0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),Dt(t,n)}}function W0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),Dt(t,n)}}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sh.compareFunction=du,r=Sh):r=yu,t.setTexture2D(e||r,s)}function eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vu,s)}function tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mu,s)}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_u,s)}function ig(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return H0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return $0;case 35668:case 35672:return Y0;case 35669:case 35673:return q0;case 5125:return Z0;case 36294:return j0;case 36295:return K0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,e){i.uniform1fv(this.addr,e)}function rg(i,e){let t=Es(e,this.size,2);i.uniform2fv(this.addr,t)}function og(i,e){let t=Es(e,this.size,3);i.uniform3fv(this.addr,t)}function ag(i,e){let t=Es(e,this.size,4);i.uniform4fv(this.addr,t)}function cg(i,e){let t=Es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lg(i,e){let t=Es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hg(i,e){let t=Es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ug(i,e){i.uniform1iv(this.addr,e)}function fg(i,e){i.uniform2iv(this.addr,e)}function dg(i,e){i.uniform3iv(this.addr,e)}function pg(i,e){i.uniform4iv(this.addr,e)}function mg(i,e){i.uniform1uiv(this.addr,e)}function gg(i,e){i.uniform2uiv(this.addr,e)}function xg(i,e){i.uniform3uiv(this.addr,e)}function yg(i,e){i.uniform4uiv(this.addr,e)}function _g(i,e,t){let n=this.cache,s=e.length,r=Do(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||yu,r[o])}function vg(i,e,t){let n=this.cache,s=e.length,r=Do(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vu,r[o])}function Mg(i,e,t){let n=this.cache,s=e.length,r=Do(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Mu,r[o])}function bg(i,e,t){let n=this.cache,s=e.length,r=Do(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_u,r[o])}function Sg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return cg;case 35675:return lg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}var gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ig(t.type)}},xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}},yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ba=/(\w+)(\])?(\[|\.)?/g;function Ch(i,e){i.seq.push(e),i.map[e.id]=e}function wg(i,e,t){let n=i.name,s=n.length;for(ba.lastIndex=0;;){let r=ba.exec(n),o=ba.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ch(t,l===void 0?new gc(a,i,e):new xc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new yc(a),Ch(t,u)),t=u}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);wg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ih(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Eg=37297,Tg=0;function Ag(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ph=new Je;function Rg(i){st._getMatrix(Ph,st.workingColorSpace,i);let e=`mat3( ${Ph.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ag(i.getShaderSource(e),o)}else return s}function Cg(i,e){let t=Rg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ig(i,e){let t;switch(e){case Vf:t="Linear";break;case Gf:t="Reinhard";break;case Wf:t="Cineon";break;case Zc:t="ACESFilmic";break;case $f:t="AgX";break;case Yf:t="Neutral";break;case Xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hr=new G;function Pg(){st.getLuminanceCoefficients(Hr);let i=Hr.x.toFixed(4),e=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Lg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ng(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function zs(i){return i!==""}function Lh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(Ug,Fg)}var Og=new Map;function Fg(i,e){let t=Qe[e];if(t===void 0){let n=Og.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _c(t)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(Bg,zg)}function zg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function kg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fs&&(e="ENVMAP_MODE_REFRACTION"),e}function Gg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eu:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case Hf:e="ENVMAP_BLENDING_ADD";break}return e}function Wg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Xg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=kg(t),l=Hg(t),h=Vg(t),u=Gg(t),d=Wg(t),p=Dg(t),g=Lg(r),x=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zs).join(`
`),f.length>0&&(f+=`
`)):(m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),f=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Qe.tonemapping_pars_fragment:"",t.toneMapping!==li?Ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zs).join(`
`)),o=_c(o),o=Lh(o,t),o=Nh(o,t),a=_c(a),a=Lh(a,t),a=Nh(a,t),o=Uh(o),a=Uh(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=w+m+o,y=w+f+a,C=Ih(s,s.VERTEX_SHADER,M),P=Ih(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(v){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(x).trim(),R=s.getShaderInfoLog(C).trim(),O=s.getShaderInfoLog(P).trim(),F=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,P);else{let Z=Dh(s,C,"vertex"),U=Dh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+A+`
`+Z+`
`+U)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(R===""||O==="")&&(B=!1);B&&(v.diagnostics={runnable:F,programLog:A,vertexShader:{log:R,prefix:m},fragmentShader:{log:O,prefix:f}})}s.deleteShader(C),s.deleteShader(P),I=new ls(s,x),_=Ng(s,x)}let I;this.getUniforms=function(){return I===void 0&&S(this),I};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Eg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=P,this}var $g=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mc(e),t.set(e,n)),n}},Mc=class{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}};function Yg(i,e,t,n,s,r,o){let a=new Ks,c=new vc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,v,A,R){let O=A.fog,F=R.geometry,B=_.isMeshStandardMaterial?A.environment:null,Z=(_.isMeshStandardMaterial?t:e).get(_.envMap||B),U=Z&&Z.mapping===Io?Z.image.height:null,K=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=X!==void 0?X.length:0,be=0;F.morphAttributes.position!==void 0&&(be=1),F.morphAttributes.normal!==void 0&&(be=2),F.morphAttributes.color!==void 0&&(be=3);let Ee,j,ge,Re;if(K){let ve=Rn[K];Ee=ve.vertexShader,j=ve.fragmentShader}else Ee=_.vertexShader,j=_.fragmentShader,c.update(_),ge=c.getVertexShaderID(_),Re=c.getFragmentShaderID(_);let we=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),_e=R.isInstancedMesh===!0,Ae=R.isBatchedMesh===!0,ze=!!_.map,q=!!_.matcap,Te=!!Z,k=!!_.aoMap,$e=!!_.lightMap,He=!!_.bumpMap,Ye=!!_.normalMap,Ue=!!_.displacementMap,je=!!_.emissiveMap,ke=!!_.metalnessMap,D=!!_.roughnessMap,E=_.anisotropy>0,ie=_.clearcoat>0,Me=_.dispersion>0,N=_.iridescence>0,H=_.sheen>0,$=_.transmission>0,z=E&&!!_.anisotropyMap,Y=ie&&!!_.clearcoatMap,xe=ie&&!!_.clearcoatNormalMap,V=ie&&!!_.clearcoatRoughnessMap,se=N&&!!_.iridescenceMap,le=N&&!!_.iridescenceThicknessMap,ce=H&&!!_.sheenColorMap,ee=H&&!!_.sheenRoughnessMap,ye=!!_.specularMap,Se=!!_.specularColorMap,Fe=!!_.specularIntensityMap,L=$&&!!_.transmissionMap,oe=$&&!!_.thicknessMap,W=!!_.gradientMap,te=!!_.alphaMap,me=_.alphaTest>0,ne=!!_.alphaHash,fe=!!_.extensions,ae=li;_.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ae=i.toneMapping);let pe={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:j,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&R._colorsTexture!==null,instancing:_e,instancingColor:_e&&R.instanceColor!==null,instancingMorph:_e&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:ws,alphaToCoverage:!!_.alphaToCoverage,map:ze,matcap:q,envMap:Te,envMapMode:Te&&Z.mapping,envMapCubeUVHeight:U,aoMap:k,lightMap:$e,bumpMap:He,normalMap:Ye,displacementMap:d&&Ue,emissiveMap:je,normalMapObjectSpace:Ye&&_.normalMapType===jf,normalMapTangentSpace:Ye&&_.normalMapType===fu,metalnessMap:ke,roughnessMap:D,anisotropy:E,anisotropyMap:z,clearcoat:ie,clearcoatMap:Y,clearcoatNormalMap:xe,clearcoatRoughnessMap:V,dispersion:Me,iridescence:N,iridescenceMap:se,iridescenceThicknessMap:le,sheen:H,sheenColorMap:ce,sheenRoughnessMap:ee,specularMap:ye,specularColorMap:Se,specularIntensityMap:Fe,transmission:$,transmissionMap:L,thicknessMap:oe,gradientMap:W,opaque:_.transparent===!1&&_.blending===os&&_.alphaToCoverage===!1,alphaMap:te,alphaTest:me,alphaHash:ne,combine:_.combine,mapUv:ze&&x(_.map.channel),aoMapUv:k&&x(_.aoMap.channel),lightMapUv:$e&&x(_.lightMap.channel),bumpMapUv:He&&x(_.bumpMap.channel),normalMapUv:Ye&&x(_.normalMap.channel),displacementMapUv:Ue&&x(_.displacementMap.channel),emissiveMapUv:je&&x(_.emissiveMap.channel),metalnessMapUv:ke&&x(_.metalnessMap.channel),roughnessMapUv:D&&x(_.roughnessMap.channel),anisotropyMapUv:z&&x(_.anisotropyMap.channel),clearcoatMapUv:Y&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&x(_.sheenRoughnessMap.channel),specularMapUv:ye&&x(_.specularMap.channel),specularColorMapUv:Se&&x(_.specularColorMap.channel),specularIntensityMapUv:Fe&&x(_.specularIntensityMap.channel),transmissionMapUv:L&&x(_.transmissionMap.channel),thicknessMapUv:oe&&x(_.thicknessMap.channel),alphaMapUv:te&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ye||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(ze||te),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:de,skinning:R.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:ze&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:je&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:fe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&_.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function f(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let v in _.defines)b.push(v),b.push(_.defines[v]);return _.isRawShaderMaterial===!1&&(w(b,_),M(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function w(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let b=g[_.type],v;if(b){let A=Rn[b];v=Fd.clone(A.uniforms)}else v=_.uniforms;return v}function C(_,b){let v;for(let A=0,R=h.length;A<R;A++){let O=h[A];if(O.cacheKey===b){v=O,++v.usedTimes;break}}return v===void 0&&(v=new Xg(i,b,_,r),h.push(v)),v}function P(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function S(_){c.remove(_)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:P,releaseShaderCache:S,programs:h,dispose:I}}function qg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||Zg),n.length>1&&n.sort(d||Fh),s.length>1&&s.sort(d||Fh)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function jg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bh,i.set(n,[o])):s>=r.length?(o=new Bh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ze};break;case"SpotLight":t={position:new G,direction:new G,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qg=0;function ex(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tx(i){let e=new Kg,t=Jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new pt,o=new pt;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,M=0,y=0,C=0,P=0,S=0;l.sort(ex);for(let _=0,b=l.length;_<b;_++){let v=l[_],A=v.color,R=v.intensity,O=v.distance,F=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=A.r*R,u+=A.g*R,d+=A.b*R;else if(v.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(v.sh.coefficients[B],R);S++}else if(v.isDirectionalLight){let B=e.get(v);if(B.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let Z=v.shadow,U=t.get(v);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=v.shadow.matrix,w++}n.directional[p]=B,p++}else if(v.isSpotLight){let B=e.get(v);B.position.setFromMatrixPosition(v.matrixWorld),B.color.copy(A).multiplyScalar(R),B.distance=O,B.coneCos=Math.cos(v.angle),B.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),B.decay=v.decay,n.spot[x]=B;let Z=v.shadow;if(v.map&&(n.spotLightMap[C]=v.map,C++,Z.updateMatrices(v),v.castShadow&&P++),n.spotLightMatrix[x]=Z.matrix,v.castShadow){let U=t.get(v);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=F,y++}x++}else if(v.isRectAreaLight){let B=e.get(v);B.color.copy(A).multiplyScalar(R),B.halfWidth.set(v.width*.5,0,0),B.halfHeight.set(0,v.height*.5,0),n.rectArea[m]=B,m++}else if(v.isPointLight){let B=e.get(v);if(B.color.copy(v.color).multiplyScalar(v.intensity),B.distance=v.distance,B.decay=v.decay,v.castShadow){let Z=v.shadow,U=t.get(v);U.shadowIntensity=Z.intensity,U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,U.shadowCameraNear=Z.camera.near,U.shadowCameraFar=Z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=v.shadow.matrix,M++}n.point[g]=B,g++}else if(v.isHemisphereLight){let B=e.get(v);B.skyColor.copy(v.color).multiplyScalar(R),B.groundColor.copy(v.groundColor).multiplyScalar(R),n.hemi[f]=B,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==w||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==C||I.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+C-P,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=S,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=w,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=C,I.numLightProbes=S,n.version=Qg++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let M=l[f];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function zh(i){let e=new tx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function nx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zh(i),e.set(s,[a])):r>=o.length?(a=new zh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var bc=class extends ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`;function rx(i,e,t){let n=new Qs,s=new Le,r=new Le,o=new wt,a=new bc({depthPacking:Zf}),c=new Sc,l={},h=t.maxTextureSize,u={[hi]:Jt,[Jt]:hi,[an]:an},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:ix,fragmentShader:sx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let f=this.type;this.render=function(P,S,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),A=i.state;A.setBlending(ci),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let R=f!==Hn&&this.type===Hn,O=f===Hn&&this.type!==Hn;for(let F=0,B=P.length;F<B;F++){let Z=P[F],U=Z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let K=U.getFrameExtents();if(s.multiply(K),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,U.mapSize.y=r.y)),U.map===null||R===!0||O===!0){let re=this.type!==Hn?{minFilter:hn,magFilter:hn}:{};U.map!==null&&U.map.dispose(),U.map=new Zn(s.x,s.y,re),U.map.texture.name=Z.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let X=U.getViewportCount();for(let re=0;re<X;re++){let be=U.getViewport(re);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),A.viewport(o),U.updateMatrices(Z,re),n=U.getFrustum(),y(S,I,U.camera,Z,this.type)}U.isPointLightShadow!==!0&&this.type===Hn&&w(U,I),U.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(_,b,v)};function w(P,S){let I=e.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Zn(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(S,null,I,d,x,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(S,null,I,p,x,null)}function M(P,S,I,_){let b=null,v=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(v!==void 0)b=v;else if(b=I.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let A=b.uuid,R=S.uuid,O=l[A];O===void 0&&(O={},l[A]=O);let F=O[R];F===void 0&&(F=b.clone(),O[R]=F,S.addEventListener("dispose",C)),b=F}if(b.visible=S.visible,b.wireframe=S.wireframe,_===Hn?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let A=i.properties.get(b);A.light=I}return b}function y(P,S,I,_,b){if(P.visible===!1)return;if(P.layers.test(S.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Hn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);let R=e.update(P),O=P.material;if(Array.isArray(O)){let F=R.groups;for(let B=0,Z=F.length;B<Z;B++){let U=F[B],K=O[U.materialIndex];if(K&&K.visible){let X=M(P,K,_,b);P.onBeforeShadow(i,P,S,I,R,X,U),i.renderBufferDirect(I,null,R,X,P,U),P.onAfterShadow(i,P,S,I,R,X,U)}}}else if(O.visible){let F=M(P,O,_,b);P.onBeforeShadow(i,P,S,I,R,F,null),i.renderBufferDirect(I,null,R,F,P,null),P.onAfterShadow(i,P,S,I,R,F,null)}}let A=P.children;for(let R=0,O=A.length;R<O;R++)y(A[R],S,I,_,b)}function C(P){P.target.removeEventListener("dispose",C);for(let I in l){let _=l[I],b=P.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var ox={[Ia]:Pa,[Da]:Ua,[La]:Oa,[hs]:Na,[Pa]:Ia,[Ua]:Da,[Oa]:La,[Na]:hs};function ax(i,e){function t(){let L=!1,oe=new wt,W=null,te=new wt(0,0,0,0);return{setMask:function(me){W!==me&&!L&&(i.colorMask(me,me,me,me),W=me)},setLocked:function(me){L=me},setClear:function(me,ne,fe,ae,pe){pe===!0&&(me*=ae,ne*=ae,fe*=ae),oe.set(me,ne,fe,ae),te.equals(oe)===!1&&(i.clearColor(me,ne,fe,ae),te.copy(oe))},reset:function(){L=!1,W=null,te.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,W=null,te=null,me=null;return{setReversed:function(ne){if(oe!==ne){let fe=e.get("EXT_clip_control");oe?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT);let ae=me;me=null,this.setClear(ae)}oe=ne},getReversed:function(){return oe},setTest:function(ne){ne?we(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(ne){W!==ne&&!L&&(i.depthMask(ne),W=ne)},setFunc:function(ne){if(oe&&(ne=ox[ne]),te!==ne){switch(ne){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=ne}},setLocked:function(ne){L=ne},setClear:function(ne){me!==ne&&(oe&&(ne=1-ne),i.clearDepth(ne),me=ne)},reset:function(){L=!1,W=null,te=null,me=null,oe=!1}}}function s(){let L=!1,oe=null,W=null,te=null,me=null,ne=null,fe=null,ae=null,pe=null;return{setTest:function(ve){L||(ve?we(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(ve){oe!==ve&&!L&&(i.stencilMask(ve),oe=ve)},setFunc:function(ve,Be,tt){(W!==ve||te!==Be||me!==tt)&&(i.stencilFunc(ve,Be,tt),W=ve,te=Be,me=tt)},setOp:function(ve,Be,tt){(ne!==ve||fe!==Be||ae!==tt)&&(i.stencilOp(ve,Be,tt),ne=ve,fe=Be,ae=tt)},setLocked:function(ve){L=ve},setClear:function(ve){pe!==ve&&(i.clearStencil(ve),pe=ve)},reset:function(){L=!1,oe=null,W=null,te=null,me=null,ne=null,fe=null,ae=null,pe=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,M=null,y=null,C=null,P=null,S=new Ze(0,0,0),I=0,_=!1,b=null,v=null,A=null,R=null,O=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(U)[1]),B=Z>=1):U.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),B=Z>=2);let K=null,X={},re=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Ee=new wt().fromArray(re),j=new wt().fromArray(be);function ge(L,oe,W,te){let me=new Uint8Array(4),ne=i.createTexture();i.bindTexture(L,ne),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<W;fe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(oe+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ne}let Re={};Re[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(i.DEPTH_TEST),o.setFunc(hs),He(!1),Ye(kl),we(i.CULL_FACE),k(ci);function we(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function de(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function _e(L,oe){return u[L]!==oe?(i.bindFramebuffer(L,oe),u[L]=oe,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ae(L,oe){let W=p,te=!1;if(L){W=d.get(oe),W===void 0&&(W=[],d.set(oe,W));let me=L.textures;if(W.length!==me.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,fe=me.length;ne<fe;ne++)W[ne]=i.COLOR_ATTACHMENT0+ne;W.length=me.length,te=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,te=!0);te&&i.drawBuffers(W)}function ze(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let q={[Si]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};q[Ef]=i.MIN,q[Tf]=i.MAX;let Te={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function k(L,oe,W,te,me,ne,fe,ae,pe,ve){if(L===ci){x===!0&&(de(i.BLEND),x=!1);return}if(x===!1&&(we(i.BLEND),x=!0),L!==bf){if(L!==m||ve!==_){if((f!==Si||y!==Si)&&(i.blendEquation(i.FUNC_ADD),f=Si,y=Si),ve)switch(L){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,M=null,C=null,P=null,S.set(0,0,0),I=0,m=L,_=ve}return}me=me||oe,ne=ne||W,fe=fe||te,(oe!==f||me!==y)&&(i.blendEquationSeparate(q[oe],q[me]),f=oe,y=me),(W!==w||te!==M||ne!==C||fe!==P)&&(i.blendFuncSeparate(Te[W],Te[te],Te[ne],Te[fe]),w=W,M=te,C=ne,P=fe),(ae.equals(S)===!1||pe!==I)&&(i.blendColor(ae.r,ae.g,ae.b,pe),S.copy(ae),I=pe),m=L,_=!1}function $e(L,oe){L.side===an?de(i.CULL_FACE):we(i.CULL_FACE);let W=L.side===Jt;oe&&(W=!W),He(W),L.blending===os&&L.transparent===!1?k(ci):k(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let te=L.stencilWrite;a.setTest(te),te&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),je(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function Ye(L){L!==vf?(we(i.CULL_FACE),L!==v&&(L===kl?i.cullFace(i.BACK):L===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),v=L}function Ue(L){L!==A&&(B&&i.lineWidth(L),A=L)}function je(L,oe,W){L?(we(i.POLYGON_OFFSET_FILL),(R!==oe||O!==W)&&(i.polygonOffset(oe,W),R=oe,O=W)):de(i.POLYGON_OFFSET_FILL)}function ke(L){L?we(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function D(L){L===void 0&&(L=i.TEXTURE0+F-1),K!==L&&(i.activeTexture(L),K=L)}function E(L,oe,W){W===void 0&&(K===null?W=i.TEXTURE0+F-1:W=K);let te=X[W];te===void 0&&(te={type:void 0,texture:void 0},X[W]=te),(te.type!==L||te.texture!==oe)&&(K!==W&&(i.activeTexture(W),K=W),i.bindTexture(L,oe||Re[L]),te.type=L,te.texture=oe)}function ie(){let L=X[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Me(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(L){Ee.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ee.copy(L))}function ee(L){j.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function ye(L,oe){let W=l.get(oe);W===void 0&&(W=new WeakMap,l.set(oe,W));let te=W.get(L);te===void 0&&(te=i.getUniformBlockIndex(oe,L.name),W.set(L,te))}function Se(L,oe){let te=l.get(oe).get(L);c.get(oe)!==te&&(i.uniformBlockBinding(oe,te,L.__bindingPointIndex),c.set(oe,te))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,X={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,M=null,y=null,C=null,P=null,S=new Ze(0,0,0),I=0,_=!1,b=null,v=null,A=null,R=null,O=null,Ee.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:de,bindFramebuffer:_e,drawBuffers:Ae,useProgram:ze,setBlending:k,setMaterial:$e,setFlipSided:He,setCullFace:Ye,setLineWidth:Ue,setPolygonOffset:je,setScissorTest:ke,activeTexture:D,bindTexture:E,unbindTexture:ie,compressedTexImage2D:Me,compressedTexImage3D:N,texImage2D:se,texImage3D:le,updateUBOMapping:ye,uniformBlockBinding:Se,texStorage2D:xe,texStorage3D:V,texSubImage2D:H,texSubImage3D:$,compressedTexSubImage2D:z,compressedTexSubImage3D:Y,scissor:ce,viewport:ee,reset:Fe}}function kh(i,e,t,n){let s=cx(n);switch(t){case ru:return i*e;case au:return i*e;case cu:return i*e*2;case lu:return i*e/s.components*s.byteLength;case el:return i*e/s.components*s.byteLength;case hu:return i*e*2/s.components*s.byteLength;case tl:return i*e*2/s.components*s.byteLength;case ou:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case nl:return i*e*4/s.components*s.byteLength;case qr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:case Va:return Math.max(i,16)*Math.max(e,8)/4;case za:case Ha:return Math.max(i,8)*Math.max(e,8)/2;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jr:case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uu:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cx(i){switch(i){case Yn:case nu:return{byteLength:1,components:1};case qs:case iu:case cr:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case Ai:case Kc:case Wn:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function lx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return p?new OffscreenCanvas(D,E):eo("canvas")}function x(D,E,ie){let Me=1,N=ke(D);if((N.width>ie||N.height>ie)&&(Me=ie/Math.max(N.width,N.height)),Me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let H=Math.floor(Me*N.width),$=Math.floor(Me*N.height);u===void 0&&(u=g(H,$));let z=E?g(H,$):u;return z.width=H,z.height=$,z.getContext("2d").drawImage(D,0,0,H,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+H+"x"+$+")."),z}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,E,ie,Me,N=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let H=E;if(E===i.RED&&(ie===i.FLOAT&&(H=i.R32F),ie===i.HALF_FLOAT&&(H=i.R16F),ie===i.UNSIGNED_BYTE&&(H=i.R8)),E===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(H=i.R8UI),ie===i.UNSIGNED_SHORT&&(H=i.R16UI),ie===i.UNSIGNED_INT&&(H=i.R32UI),ie===i.BYTE&&(H=i.R8I),ie===i.SHORT&&(H=i.R16I),ie===i.INT&&(H=i.R32I)),E===i.RG&&(ie===i.FLOAT&&(H=i.RG32F),ie===i.HALF_FLOAT&&(H=i.RG16F),ie===i.UNSIGNED_BYTE&&(H=i.RG8)),E===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(H=i.RG8UI),ie===i.UNSIGNED_SHORT&&(H=i.RG16UI),ie===i.UNSIGNED_INT&&(H=i.RG32UI),ie===i.BYTE&&(H=i.RG8I),ie===i.SHORT&&(H=i.RG16I),ie===i.INT&&(H=i.RG32I)),E===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(H=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(H=i.RGB16UI),ie===i.UNSIGNED_INT&&(H=i.RGB32UI),ie===i.BYTE&&(H=i.RGB8I),ie===i.SHORT&&(H=i.RGB16I),ie===i.INT&&(H=i.RGB32I)),E===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),ie===i.UNSIGNED_INT&&(H=i.RGBA32UI),ie===i.BYTE&&(H=i.RGBA8I),ie===i.SHORT&&(H=i.RGBA16I),ie===i.INT&&(H=i.RGBA32I)),E===i.RGB&&ie===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),E===i.RGBA){let $=N?Po:st.getTransfer(Me);ie===i.FLOAT&&(H=i.RGBA32F),ie===i.HALF_FLOAT&&(H=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(H=$===ft?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(D,E){let ie;return D?E===null||E===Ai||E===ds?ie=i.DEPTH24_STENCIL8:E===Wn?ie=i.DEPTH32F_STENCIL8:E===qs&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===ds?ie=i.DEPTH_COMPONENT24:E===Wn?ie=i.DEPTH_COMPONENT32F:E===qs&&(ie=i.DEPTH_COMPONENT16),ie}function C(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==hn&&D.minFilter!==gn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function P(D){let E=D.target;E.removeEventListener("dispose",P),I(E),E.isVideoTexture&&h.delete(E)}function S(D){let E=D.target;E.removeEventListener("dispose",S),b(E)}function I(D){let E=n.get(D);if(E.__webglInit===void 0)return;let ie=D.source,Me=d.get(ie);if(Me){let N=Me[E.__cacheKey];N.usedTimes--,N.usedTimes===0&&_(D),Object.keys(Me).length===0&&d.delete(ie)}n.remove(D)}function _(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let ie=D.source,Me=d.get(ie);delete Me[E.__cacheKey],o.memory.textures--}function b(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(E.__webglFramebuffer[Me]))for(let N=0;N<E.__webglFramebuffer[Me].length;N++)i.deleteFramebuffer(E.__webglFramebuffer[Me][N]);else i.deleteFramebuffer(E.__webglFramebuffer[Me]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Me])}else{if(Array.isArray(E.__webglFramebuffer))for(let Me=0;Me<E.__webglFramebuffer.length;Me++)i.deleteFramebuffer(E.__webglFramebuffer[Me]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Me=0;Me<E.__webglColorRenderbuffer.length;Me++)E.__webglColorRenderbuffer[Me]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Me]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ie=D.textures;for(let Me=0,N=ie.length;Me<N;Me++){let H=n.get(ie[Me]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(ie[Me])}n.remove(D)}let v=0;function A(){v=0}function R(){let D=v;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),v+=1,D}function O(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function F(D,E){let ie=n.get(D);if(D.isVideoTexture&&Ue(D),D.isRenderTargetTexture===!1&&D.version>0&&ie.__version!==D.version){let Me=D.image;if(Me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(ie,D,E);return}}t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+E)}function B(D,E){let ie=n.get(D);if(D.version>0&&ie.__version!==D.version){j(ie,D,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+E)}function Z(D,E){let ie=n.get(D);if(D.version>0&&ie.__version!==D.version){j(ie,D,E);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+E)}function U(D,E){let ie=n.get(D);if(D.version>0&&ie.__version!==D.version){ge(ie,D,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+E)}let K={[Ti]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Ys]:i.MIRRORED_REPEAT},X={[hn]:i.NEAREST,[jc]:i.NEAREST_MIPMAP_NEAREST,[is]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ks]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},re={[Kf]:i.NEVER,[id]:i.ALWAYS,[Jf]:i.LESS,[du]:i.LEQUAL,[Qf]:i.EQUAL,[nd]:i.GEQUAL,[ed]:i.GREATER,[td]:i.NOTEQUAL};function be(D,E){if(E.type===Wn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===gn||E.magFilter===ks||E.magFilter===is||E.magFilter===Gn||E.minFilter===gn||E.minFilter===ks||E.minFilter===is||E.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,K[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,K[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,K[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,X[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,re[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hn||E.minFilter!==is&&E.minFilter!==Gn||E.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ee(D,E){let ie=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",P));let Me=E.source,N=d.get(Me);N===void 0&&(N={},d.set(Me,N));let H=O(E);if(H!==D.__cacheKey){N[H]===void 0&&(N[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),N[H].usedTimes++;let $=N[D.__cacheKey];$!==void 0&&(N[D.__cacheKey].usedTimes--,$.usedTimes===0&&_(E)),D.__cacheKey=H,D.__webglTexture=N[H].texture}return ie}function j(D,E,ie){let Me=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Me=i.TEXTURE_3D);let N=Ee(D,E),H=E.source;t.bindTexture(Me,D.__webglTexture,i.TEXTURE0+ie);let $=n.get(H);if(H.version!==$.__version||N===!0){t.activeTexture(i.TEXTURE0+ie);let z=st.getPrimaries(st.workingColorSpace),Y=E.colorSpace===Cn?null:st.getPrimaries(E.colorSpace),xe=E.colorSpace===Cn||z===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let V=x(E.image,!1,s.maxTextureSize);V=je(E,V);let se=r.convert(E.format,E.colorSpace),le=r.convert(E.type),ce=M(E.internalFormat,se,le,E.colorSpace,E.isVideoTexture);be(Me,E);let ee,ye=E.mipmaps,Se=E.isVideoTexture!==!0,Fe=$.__version===void 0||N===!0,L=H.dataReady,oe=C(E,V);if(E.isDepthTexture)ce=y(E.format===ps,E.type),Fe&&(Se?t.texStorage2D(i.TEXTURE_2D,1,ce,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,ce,V.width,V.height,0,se,le,null));else if(E.isDataTexture)if(ye.length>0){Se&&Fe&&t.texStorage2D(i.TEXTURE_2D,oe,ce,ye[0].width,ye[0].height);for(let W=0,te=ye.length;W<te;W++)ee=ye[W],Se?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ee.width,ee.height,se,le,ee.data):t.texImage2D(i.TEXTURE_2D,W,ce,ee.width,ee.height,0,se,le,ee.data);E.generateMipmaps=!1}else Se?(Fe&&t.texStorage2D(i.TEXTURE_2D,oe,ce,V.width,V.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,V.width,V.height,se,le,V.data)):t.texImage2D(i.TEXTURE_2D,0,ce,V.width,V.height,0,se,le,V.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ce,ye[0].width,ye[0].height,V.depth);for(let W=0,te=ye.length;W<te;W++)if(ee=ye[W],E.format!==cn)if(se!==null)if(Se){if(L)if(E.layerUpdates.size>0){let me=kh(ee.width,ee.height,E.format,E.type);for(let ne of E.layerUpdates){let fe=ee.data.subarray(ne*me/ee.data.BYTES_PER_ELEMENT,(ne+1)*me/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ne,ee.width,ee.height,1,se,fe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ee.width,ee.height,V.depth,se,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,ce,ee.width,ee.height,V.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ee.width,ee.height,V.depth,se,le,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,ce,ee.width,ee.height,V.depth,0,se,le,ee.data)}else{Se&&Fe&&t.texStorage2D(i.TEXTURE_2D,oe,ce,ye[0].width,ye[0].height);for(let W=0,te=ye.length;W<te;W++)ee=ye[W],E.format!==cn?se!==null?Se?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,ee.width,ee.height,se,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,W,ce,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ee.width,ee.height,se,le,ee.data):t.texImage2D(i.TEXTURE_2D,W,ce,ee.width,ee.height,0,se,le,ee.data)}else if(E.isDataArrayTexture)if(Se){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ce,V.width,V.height,V.depth),L)if(E.layerUpdates.size>0){let W=kh(V.width,V.height,E.format,E.type);for(let te of E.layerUpdates){let me=V.data.subarray(te*W/V.data.BYTES_PER_ELEMENT,(te+1)*W/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,V.width,V.height,1,se,le,me)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,se,le,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,V.width,V.height,V.depth,0,se,le,V.data);else if(E.isData3DTexture)Se?(Fe&&t.texStorage3D(i.TEXTURE_3D,oe,ce,V.width,V.height,V.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,se,le,V.data)):t.texImage3D(i.TEXTURE_3D,0,ce,V.width,V.height,V.depth,0,se,le,V.data);else if(E.isFramebufferTexture){if(Fe)if(Se)t.texStorage2D(i.TEXTURE_2D,oe,ce,V.width,V.height);else{let W=V.width,te=V.height;for(let me=0;me<oe;me++)t.texImage2D(i.TEXTURE_2D,me,ce,W,te,0,se,le,null),W>>=1,te>>=1}}else if(ye.length>0){if(Se&&Fe){let W=ke(ye[0]);t.texStorage2D(i.TEXTURE_2D,oe,ce,W.width,W.height)}for(let W=0,te=ye.length;W<te;W++)ee=ye[W],Se?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,se,le,ee):t.texImage2D(i.TEXTURE_2D,W,ce,se,le,ee);E.generateMipmaps=!1}else if(Se){if(Fe){let W=ke(V);t.texStorage2D(i.TEXTURE_2D,oe,ce,W.width,W.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,le,V)}else t.texImage2D(i.TEXTURE_2D,0,ce,se,le,V);m(E)&&f(Me),$.__version=H.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ge(D,E,ie){if(E.image.length!==6)return;let Me=Ee(D,E),N=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ie);let H=n.get(N);if(N.version!==H.__version||Me===!0){t.activeTexture(i.TEXTURE0+ie);let $=st.getPrimaries(st.workingColorSpace),z=E.colorSpace===Cn?null:st.getPrimaries(E.colorSpace),Y=E.colorSpace===Cn||$===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let xe=E.isCompressedTexture||E.image[0].isCompressedTexture,V=E.image[0]&&E.image[0].isDataTexture,se=[];for(let te=0;te<6;te++)!xe&&!V?se[te]=x(E.image[te],!0,s.maxCubemapSize):se[te]=V?E.image[te].image:E.image[te],se[te]=je(E,se[te]);let le=se[0],ce=r.convert(E.format,E.colorSpace),ee=r.convert(E.type),ye=M(E.internalFormat,ce,ee,E.colorSpace),Se=E.isVideoTexture!==!0,Fe=H.__version===void 0||Me===!0,L=N.dataReady,oe=C(E,le);be(i.TEXTURE_CUBE_MAP,E);let W;if(xe){Se&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,ye,le.width,le.height);for(let te=0;te<6;te++){W=se[te].mipmaps;for(let me=0;me<W.length;me++){let ne=W[me];E.format!==cn?ce!==null?Se?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me,0,0,ne.width,ne.height,ce,ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me,ye,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me,0,0,ne.width,ne.height,ce,ee,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me,ye,ne.width,ne.height,0,ce,ee,ne.data)}}}else{if(W=E.mipmaps,Se&&Fe){W.length>0&&oe++;let te=ke(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,ye,te.width,te.height)}for(let te=0;te<6;te++)if(V){Se?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,se[te].width,se[te].height,ce,ee,se[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ye,se[te].width,se[te].height,0,ce,ee,se[te].data);for(let me=0;me<W.length;me++){let fe=W[me].image[te].image;Se?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me+1,0,0,fe.width,fe.height,ce,ee,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me+1,ye,fe.width,fe.height,0,ce,ee,fe.data)}}else{Se?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ce,ee,se[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ye,ce,ee,se[te]);for(let me=0;me<W.length;me++){let ne=W[me];Se?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me+1,0,0,ce,ee,ne.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me+1,ye,ce,ee,ne.image[te])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),H.__version=N.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Re(D,E,ie,Me,N,H){let $=r.convert(ie.format,ie.colorSpace),z=r.convert(ie.type),Y=M(ie.internalFormat,$,z,ie.colorSpace),xe=n.get(E),V=n.get(ie);if(V.__renderTarget=E,!xe.__hasExternalTextures){let se=Math.max(1,E.width>>H),le=Math.max(1,E.height>>H);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?t.texImage3D(N,H,Y,se,le,E.depth,0,$,z,null):t.texImage2D(N,H,Y,se,le,0,$,z,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ye(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,N,V.__webglTexture,0,He(E)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,N,V.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(D,E,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let Me=E.depthTexture,N=Me&&Me.isDepthTexture?Me.type:null,H=y(E.stencilBuffer,N),$=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=He(E);Ye(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,H,E.width,E.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,H,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,H,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,D)}else{let Me=E.textures;for(let N=0;N<Me.length;N++){let H=Me[N],$=r.convert(H.format,H.colorSpace),z=r.convert(H.type),Y=M(H.internalFormat,$,z,H.colorSpace),xe=He(E);ie&&Ye(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Y,E.width,E.height):Ye(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Me=n.get(E.depthTexture);Me.__renderTarget=E,(!Me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);let N=Me.__webglTexture,H=He(E);if(E.depthTexture.format===as)Ye(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,N,0);else if(E.depthTexture.format===ps)Ye(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function _e(D){let E=n.get(D),ie=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let Me=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Me){let N=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Me.removeEventListener("dispose",N)};Me.addEventListener("dispose",N),E.__depthDisposeCallback=N}E.__boundDepthTexture=Me}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");de(E.__webglFramebuffer,D)}else if(ie){E.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Me]),E.__webglDepthbuffer[Me]===void 0)E.__webglDepthbuffer[Me]=i.createRenderbuffer(),we(E.__webglDepthbuffer[Me],D,!1);else{let N=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=E.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,H)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),we(E.__webglDepthbuffer,D,!1);else{let Me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,N)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(D,E,ie){let Me=n.get(D);E!==void 0&&Re(Me.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&_e(D)}function ze(D){let E=D.texture,ie=n.get(D),Me=n.get(E);D.addEventListener("dispose",S);let N=D.textures,H=D.isWebGLCubeRenderTarget===!0,$=N.length>1;if($||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=E.version,o.memory.textures++),H){ie.__webglFramebuffer=[];for(let z=0;z<6;z++)if(E.mipmaps&&E.mipmaps.length>0){ie.__webglFramebuffer[z]=[];for(let Y=0;Y<E.mipmaps.length;Y++)ie.__webglFramebuffer[z][Y]=i.createFramebuffer()}else ie.__webglFramebuffer[z]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ie.__webglFramebuffer=[];for(let z=0;z<E.mipmaps.length;z++)ie.__webglFramebuffer[z]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if($)for(let z=0,Y=N.length;z<Y;z++){let xe=n.get(N[z]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ye(D)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let z=0;z<N.length;z++){let Y=N[z];ie.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[z]);let xe=r.convert(Y.format,Y.colorSpace),V=r.convert(Y.type),se=M(Y.internalFormat,xe,V,Y.colorSpace,D.isXRRenderTarget===!0),le=He(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,se,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,ie.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),we(ie.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),be(i.TEXTURE_CUBE_MAP,E);for(let z=0;z<6;z++)if(E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)Re(ie.__webglFramebuffer[z][Y],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Y);else Re(ie.__webglFramebuffer[z],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);m(E)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($){for(let z=0,Y=N.length;z<Y;z++){let xe=N[z],V=n.get(xe);t.bindTexture(i.TEXTURE_2D,V.__webglTexture),be(i.TEXTURE_2D,xe),Re(ie.__webglFramebuffer,D,xe,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,0),m(xe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let z=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Me.__webglTexture),be(z,E),E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)Re(ie.__webglFramebuffer[Y],D,E,i.COLOR_ATTACHMENT0,z,Y);else Re(ie.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,z,0);m(E)&&f(z),t.unbindTexture()}D.depthBuffer&&_e(D)}function q(D){let E=D.textures;for(let ie=0,Me=E.length;ie<Me;ie++){let N=E[ie];if(m(N)){let H=w(D),$=n.get(N).__webglTexture;t.bindTexture(H,$),f(H),t.unbindTexture()}}}let Te=[],k=[];function $e(D){if(D.samples>0){if(Ye(D)===!1){let E=D.textures,ie=D.width,Me=D.height,N=i.COLOR_BUFFER_BIT,H=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=n.get(D),z=E.length>1;if(z)for(let Y=0;Y<E.length;Y++)t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let Y=0;Y<E.length;Y++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$.__webglColorRenderbuffer[Y]);let xe=n.get(E[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,ie,Me,0,0,ie,Me,N,i.NEAREST),c===!0&&(Te.length=0,k.length=0,Te.push(i.COLOR_ATTACHMENT0+Y),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Te.push(H),k.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let Y=0;Y<E.length;Y++){t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,$.__webglColorRenderbuffer[Y]);let xe=n.get(E[Y]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function He(D){return Math.min(s.maxSamples,D.samples)}function Ye(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ue(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function je(D,E){let ie=D.colorSpace,Me=D.format,N=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ie!==ws&&ie!==Cn&&(st.getTransfer(ie)===ft?(Me!==cn||N!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),E}function ke(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=A,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=U,this.rebindTextures=Ae,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ye}function hx(i,e){function t(n,s=Cn){let r,o=st.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===cn)return i.RGBA;if(n===au)return i.LUMINANCE;if(n===cu)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===lu)return i.RED;if(n===el)return i.RED_INTEGER;if(n===hu)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===qr||n===Zr||n===jr||n===Kr)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===ka||n===Ha||n===Va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Wa)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Ya||n===qa||n===Za||n===ja||n===Ka||n===Ja||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jr||n===oc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jr)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===cc||n===lc||n===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wc=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ln=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:fx,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new oo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new Ec,m=t.getContextAttributes(),f=null,w=null,M=[],y=[],C=new Le,P=null,S=new qt;S.viewport=new wt;let I=new qt;I.viewport=new wt;let _=[S,I],b=new wc,v=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=M[j];return ge===void 0&&(ge=new Gs,M[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=M[j];return ge===void 0&&(ge=new Gs,M[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=M[j];return ge===void 0&&(ge=new Gs,M[j]=ge),ge.getHandSpace()};function R(j){let ge=y.indexOf(j.inputSource);if(ge===-1)return;let Re=M[ge];Re!==void 0&&(Re.update(j.inputSource,j.frame,l||o),Re.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",F);for(let j=0;j<M.length;j++){let ge=y[j];ge!==null&&(y[j]=null,M[j].disconnect(ge))}v=null,A=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",O),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Zn(p.framebufferWidth,p.framebufferHeight,{format:cn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ge=null,Re=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?ps:as,Re=m.stencil?ds:Ai);let de={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(de),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Zn(d.textureWidth,d.textureHeight,{format:cn,type:Yn,depthTexture:new co(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(j){for(let ge=0;ge<j.removed.length;ge++){let Re=j.removed[ge],we=y.indexOf(Re);we>=0&&(y[we]=null,M[we].disconnect(Re))}for(let ge=0;ge<j.added.length;ge++){let Re=j.added[ge],we=y.indexOf(Re);if(we===-1){for(let _e=0;_e<M.length;_e++)if(_e>=y.length){y.push(Re),we=_e;break}else if(y[_e]===null){y[_e]=Re,we=_e;break}if(we===-1)break}let de=M[we];de&&de.connect(Re)}}let B=new G,Z=new G;function U(j,ge,Re){B.setFromMatrixPosition(ge.matrixWorld),Z.setFromMatrixPosition(Re.matrixWorld);let we=B.distanceTo(Z),de=ge.projectionMatrix.elements,_e=Re.projectionMatrix.elements,Ae=de[14]/(de[10]-1),ze=de[14]/(de[10]+1),q=(de[9]+1)/de[5],Te=(de[9]-1)/de[5],k=(de[8]-1)/de[0],$e=(_e[8]+1)/_e[0],He=Ae*k,Ye=Ae*$e,Ue=we/(-k+$e),je=Ue*-k;if(ge.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(je),j.translateZ(Ue),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),de[10]===-1)j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let ke=Ae+Ue,D=ze+Ue,E=He-je,ie=Ye+(we-je),Me=q*ze/D*ke,N=Te*ze/D*ke;j.projectionMatrix.makePerspective(E,ie,Me,N,ke,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,Re=j.far;x.texture!==null&&(x.depthNear>0&&(ge=x.depthNear),x.depthFar>0&&(Re=x.depthFar)),b.near=I.near=S.near=ge,b.far=I.far=S.far=Re,(v!==b.near||A!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),v=b.near,A=b.far),S.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,b.layers.mask=S.layers.mask|I.layers.mask;let we=j.parent,de=b.cameras;K(b,we);for(let _e=0;_e<de.length;_e++)K(de[_e],we);de.length===2?U(b,S,I):b.projectionMatrix.copy(S.projectionMatrix),X(j,b,we)};function X(j,ge,Re){Re===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=js*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let re=null;function be(j,ge){if(h=ge.getViewerPose(l||o),g=ge,h!==null){let Re=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let we=!1;Re.length!==b.cameras.length&&(b.cameras.length=0,we=!0);for(let _e=0;_e<Re.length;_e++){let Ae=Re[_e],ze=null;if(p!==null)ze=p.getViewport(Ae);else{let Te=u.getViewSubImage(d,Ae);ze=Te.viewport,_e===0&&(e.setRenderTargetTextures(w,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(w))}let q=_[_e];q===void 0&&(q=new qt,q.layers.enable(_e),q.viewport=new wt,_[_e]=q),q.matrix.fromArray(Ae.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Ae.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(ze.x,ze.y,ze.width,ze.height),_e===0&&(b.matrix.copy(q.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),we===!0&&b.cameras.push(q)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")){let _e=u.getDepthInformation(Re[0]);_e&&_e.isValid&&_e.texture&&x.init(e,_e,s.renderState)}}for(let Re=0;Re<M.length;Re++){let we=y[Re],de=M[Re];we!==null&&de!==void 0&&de.update(we,ge,l||o)}re&&re(j,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let Ee=new xu;Ee.setAnimationLoop(be),this.setAnimationLoop=function(j){re=j},this.dispose=function(){}}},Mi=new In,px=new pt;function mx(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,gu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,M,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Jt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Jt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),M=w.envMap,y=w.envMapRotation;M&&(m.envMap.value=M,Mi.copy(y),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(Mi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Jt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let y=M.program;n.uniformBlockBinding(w,y)}function l(w,M){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(w,C);let P=e.render.frame;r[w.id]!==P&&(d(w),r[w.id]=P)}function h(w){let M=u();w.__bindingPointIndex=M;let y=i.createBuffer(),C=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=s[w.id],y=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,S=y.length;P<S;P++){let I=Array.isArray(y[P])?y[P]:[y[P]];for(let _=0,b=I.length;_<b;_++){let v=I[_];if(p(v,P,_,C)===!0){let A=v.__offset,R=Array.isArray(v.value)?v.value:[v.value],O=0;for(let F=0;F<R.length;F++){let B=R[F],Z=x(B);typeof B=="number"||typeof B=="boolean"?(v.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,A+O,v.__data)):B.isMatrix3?(v.__data[0]=B.elements[0],v.__data[1]=B.elements[1],v.__data[2]=B.elements[2],v.__data[3]=0,v.__data[4]=B.elements[3],v.__data[5]=B.elements[4],v.__data[6]=B.elements[5],v.__data[7]=0,v.__data[8]=B.elements[6],v.__data[9]=B.elements[7],v.__data[10]=B.elements[8],v.__data[11]=0):(B.toArray(v.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,M,y,C){let P=w.value,S=M+"_"+y;if(C[S]===void 0)return typeof P=="number"||typeof P=="boolean"?C[S]=P:C[S]=P.clone(),!0;{let I=C[S];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return C[S]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function g(w){let M=w.uniforms,y=0,C=16;for(let S=0,I=M.length;S<I;S++){let _=Array.isArray(M[S])?M[S]:[M[S]];for(let b=0,v=_.length;b<v;b++){let A=_[b],R=Array.isArray(A.value)?A.value:[A.value];for(let O=0,F=R.length;O<F;O++){let B=R[O],Z=x(B),U=y%C,K=U%Z.boundary,X=U+K;y+=K,X!==0&&C-X<Z.storage&&(y+=C-X),A.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=y,y+=Z.storage}}}let P=y%C;return P>0&&(y+=C-P),w.__size=y,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var lo=class{constructor(e={}){let{canvas:t=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=li,this.toneMappingExposure=1;let y=this,C=!1,P=0,S=0,I=null,_=-1,b=null,v=new wt,A=new wt,R=null,O=new Ze(0),F=0,B=t.width,Z=t.height,U=1,K=null,X=null,re=new wt(0,0,B,Z),be=new wt(0,0,B,Z),Ee=!1,j=new Qs,ge=!1,Re=!1,we=new pt,de=new pt,_e=new G,Ae=new wt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function Te(){return I===null?U:1}let k=n;function $e(T,J){return t.getContext(T,J)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ne,!1),k===null){let J="webgl2";if(k=$e(J,T),k===null)throw $e(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let He,Ye,Ue,je,ke,D,E,ie,Me,N,H,$,z,Y,xe,V,se,le,ce,ee,ye,Se,Fe,L;function oe(){He=new D0(k),He.init(),Se=new hx(k,He),Ye=new T0(k,He,e,Se),Ue=new ax(k,He),Ye.reverseDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),je=new U0(k),ke=new qg,D=new lx(k,He,Ue,ke,Ye,Se,je),E=new R0(y),ie=new P0(y),Me=new Vd(k),Fe=new w0(k,Me),N=new L0(k,Me,je,Fe),H=new F0(k,N,Me,je),ce=new O0(k,Ye,D),V=new A0(ke),$=new Yg(y,E,ie,He,Ye,Fe,V),z=new mx(y,ke),Y=new jg,xe=new nx(He),le=new S0(y,E,ie,Ue,H,p,c),se=new rx(y,H,Ye),L=new gx(k,je,Ye,Ue),ee=new E0(k,He,je),ye=new N0(k,He,je),je.programs=$.programs,y.capabilities=Ye,y.extensions=He,y.properties=ke,y.renderLists=Y,y.shadowMap=se,y.state=Ue,y.info=je}oe();let W=new Tc(y,k);this.xr=W,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=He.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=He.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(T){T!==void 0&&(U=T,this.setSize(B,Z,!1))},this.getSize=function(T){return T.set(B,Z)},this.setSize=function(T,J,he=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,Z=J,t.width=Math.floor(T*U),t.height=Math.floor(J*U),he===!0&&(t.style.width=T+"px",t.style.height=J+"px"),this.setViewport(0,0,T,J)},this.getDrawingBufferSize=function(T){return T.set(B*U,Z*U).floor()},this.setDrawingBufferSize=function(T,J,he){B=T,Z=J,U=he,t.width=Math.floor(T*he),t.height=Math.floor(J*he),this.setViewport(0,0,T,J)},this.getCurrentViewport=function(T){return T.copy(v)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,J,he,ue){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,J,he,ue),Ue.viewport(v.copy(re).multiplyScalar(U).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,J,he,ue){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,J,he,ue),Ue.scissor(A.copy(be).multiplyScalar(U).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){Ue.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){X=T},this.getClearColor=function(T){return T.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(T=!0,J=!0,he=!0){let ue=0;if(T){let Q=!1;if(I!==null){let Ie=I.texture.format;Q=Ie===nl||Ie===tl||Ie===el}if(Q){let Ie=I.texture.type,Oe=Ie===Yn||Ie===Ai||Ie===qs||Ie===ds||Ie===Jc||Ie===Qc,Ve=le.getClearColor(),Ge=le.getClearAlpha(),qe=Ve.r,Ke=Ve.g,We=Ve.b;Oe?(g[0]=qe,g[1]=Ke,g[2]=We,g[3]=Ge,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=qe,x[1]=Ke,x[2]=We,x[3]=Ge,k.clearBufferiv(k.COLOR,0,x))}else ue|=k.COLOR_BUFFER_BIT}J&&(ue|=k.DEPTH_BUFFER_BIT),he&&(ue|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Y.dispose(),xe.dispose(),ke.dispose(),E.dispose(),ie.dispose(),H.dispose(),Fe.dispose(),L.dispose(),$.dispose(),W.dispose(),W.removeEventListener("sessionstart",nt),W.removeEventListener("sessionend",mt),Mt.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=je.autoReset,J=se.enabled,he=se.autoUpdate,ue=se.needsUpdate,Q=se.type;oe(),je.autoReset=T,se.enabled=J,se.autoUpdate=he,se.needsUpdate=ue,se.type=Q}function ne(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){let J=T.target;J.removeEventListener("dispose",fe),ae(J)}function ae(T){pe(T),ke.remove(T)}function pe(T){let J=ke.get(T).programs;J!==void 0&&(J.forEach(function(he){$.releaseProgram(he)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,J,he,ue,Q,Ie){J===null&&(J=ze);let Oe=Q.isMesh&&Q.matrixWorld.determinant()<0,Ve=xf(T,J,he,ue,Q);Ue.setMaterial(ue,Oe);let Ge=he.index,qe=1;if(ue.wireframe===!0){if(Ge=N.getWireframeAttribute(he),Ge===void 0)return;qe=2}let Ke=he.drawRange,We=he.attributes.position,ot=Ke.start*qe,gt=(Ke.start+Ke.count)*qe;Ie!==null&&(ot=Math.max(ot,Ie.start*qe),gt=Math.min(gt,(Ie.start+Ie.count)*qe)),Ge!==null?(ot=Math.max(ot,0),gt=Math.min(gt,Ge.count)):We!=null&&(ot=Math.max(ot,0),gt=Math.min(gt,We.count));let xt=gt-ot;if(xt<0||xt===1/0)return;Fe.setup(Q,ue,Ve,he,Ge);let Kt,at=ee;if(Ge!==null&&(Kt=Me.get(Ge),at=ye,at.setIndex(Kt)),Q.isMesh)ue.wireframe===!0?(Ue.setLineWidth(ue.wireframeLinewidth*Te()),at.setMode(k.LINES)):at.setMode(k.TRIANGLES);else if(Q.isLine){let Xe=ue.linewidth;Xe===void 0&&(Xe=1),Ue.setLineWidth(Xe*Te()),Q.isLineSegments?at.setMode(k.LINES):Q.isLineLoop?at.setMode(k.LINE_LOOP):at.setMode(k.LINE_STRIP)}else Q.isPoints?at.setMode(k.POINTS):Q.isSprite&&at.setMode(k.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)at.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))at.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Xe=Q._multiDrawStarts,Un=Q._multiDrawCounts,ct=Q._multiDrawCount,vn=Ge?Me.get(Ge).bytesPerElement:1,Hi=ke.get(ue).currentProgram.getUniforms();for(let nn=0;nn<ct;nn++)Hi.setValue(k,"_gl_DrawID",nn),at.render(Xe[nn]/vn,Un[nn])}else if(Q.isInstancedMesh)at.renderInstances(ot,xt,Q.count);else if(he.isInstancedBufferGeometry){let Xe=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Un=Math.min(he.instanceCount,Xe);at.renderInstances(ot,xt,Un)}else at.render(ot,xt)};function ve(T,J,he){T.transparent===!0&&T.side===an&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,Nn(T,J,he),T.side=hi,T.needsUpdate=!0,Nn(T,J,he),T.side=an):Nn(T,J,he)}this.compile=function(T,J,he=null){he===null&&(he=T),f=xe.get(he),f.init(J),M.push(f),he.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(f.pushLight(Q),Q.castShadow&&f.pushShadow(Q))}),T!==he&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(f.pushLight(Q),Q.castShadow&&f.pushShadow(Q))}),f.setupLights();let ue=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ie=Q.material;if(Ie)if(Array.isArray(Ie))for(let Oe=0;Oe<Ie.length;Oe++){let Ve=Ie[Oe];ve(Ve,he,Q),ue.add(Ve)}else ve(Ie,he,Q),ue.add(Ie)}),M.pop(),f=null,ue},this.compileAsync=function(T,J,he=null){let ue=this.compile(T,J,he);return new Promise(Q=>{function Ie(){if(ue.forEach(function(Oe){ke.get(Oe).currentProgram.isReady()&&ue.delete(Oe)}),ue.size===0){Q(T);return}setTimeout(Ie,10)}He.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Be=null;function tt(T){Be&&Be(T)}function nt(){Mt.stop()}function mt(){Mt.start()}let Mt=new xu;Mt.setAnimationLoop(tt),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(T){Be=T,W.setAnimationLoop(T),T===null?Mt.stop():Mt.start()},W.addEventListener("sessionstart",nt),W.addEventListener("sessionend",mt),this.render=function(T,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(J),J=W.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,J,I),f=xe.get(T,M.length),f.init(J),M.push(f),de.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),j.setFromProjectionMatrix(de),Re=this.localClippingEnabled,ge=V.init(this.clippingPlanes,Re),m=Y.get(T,w.length),m.init(),w.push(m),W.enabled===!0&&W.isPresenting===!0){let Ie=y.xr.getDepthSensingMesh();Ie!==null&&Xt(Ie,J,-1/0,y.sortObjects)}Xt(T,J,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,X),q=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,q&&le.addToRenderList(m,T),this.info.render.frame++,ge===!0&&V.beginShadows();let he=f.state.shadowsArray;se.render(he,T,J),ge===!0&&V.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=m.opaque,Q=m.transmissive;if(f.setupLights(),J.isArrayCamera){let Ie=J.cameras;if(Q.length>0)for(let Oe=0,Ve=Ie.length;Oe<Ve;Oe++){let Ge=Ie[Oe];ut(ue,Q,T,Ge)}q&&le.render(T);for(let Oe=0,Ve=Ie.length;Oe<Ve;Oe++){let Ge=Ie[Oe];Ln(m,T,Ge,Ge.viewport)}}else Q.length>0&&ut(ue,Q,T,J),q&&le.render(T),Ln(m,T,J);I!==null&&(D.updateMultisampleRenderTarget(I),D.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(y,T,J),Fe.resetDefaultState(),_=-1,b=null,M.pop(),M.length>0?(f=M[M.length-1],ge===!0&&V.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Xt(T,J,he,ue){if(T.visible===!1)return;if(T.layers.test(J.layers)){if(T.isGroup)he=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(J);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){ue&&Ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);let Oe=H.update(T),Ve=T.material;Ve.visible&&m.push(T,Oe,Ve,he,Ae.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){let Oe=H.update(T),Ve=T.material;if(ue&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ae.copy(T.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Ae.copy(Oe.boundingSphere.center)),Ae.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(Ve)){let Ge=Oe.groups;for(let qe=0,Ke=Ge.length;qe<Ke;qe++){let We=Ge[qe],ot=Ve[We.materialIndex];ot&&ot.visible&&m.push(T,Oe,ot,he,Ae.z,We)}}else Ve.visible&&m.push(T,Oe,Ve,he,Ae.z,null)}}let Ie=T.children;for(let Oe=0,Ve=Ie.length;Oe<Ve;Oe++)Xt(Ie[Oe],J,he,ue)}function Ln(T,J,he,ue){let Q=T.opaque,Ie=T.transmissive,Oe=T.transparent;f.setupLightsView(he),ge===!0&&V.setGlobalState(y.clippingPlanes,he),ue&&Ue.viewport(v.copy(ue)),Q.length>0&&Ct(Q,J,he),Ie.length>0&&Ct(Ie,J,he),Oe.length>0&&Ct(Oe,J,he),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function ut(T,J,he,ue){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ue.id]===void 0&&(f.state.transmissionRenderTarget[ue.id]=new Zn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?cr:Yn,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let Ie=f.state.transmissionRenderTarget[ue.id],Oe=ue.viewport||v;Ie.setSize(Oe.z,Oe.w);let Ve=y.getRenderTarget();y.setRenderTarget(Ie),y.getClearColor(O),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),q&&le.render(he);let Ge=y.toneMapping;y.toneMapping=li;let qe=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),f.setupLightsView(ue),ge===!0&&V.setGlobalState(y.clippingPlanes,ue),Ct(T,he,ue),D.updateMultisampleRenderTarget(Ie),D.updateRenderTargetMipmap(Ie),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let We=0,ot=J.length;We<ot;We++){let gt=J[We],xt=gt.object,Kt=gt.geometry,at=gt.material,Xe=gt.group;if(at.side===an&&xt.layers.test(ue.layers)){let Un=at.side;at.side=Jt,at.needsUpdate=!0,Tt(xt,he,ue,Kt,at,Xe),at.side=Un,at.needsUpdate=!0,Ke=!0}}Ke===!0&&(D.updateMultisampleRenderTarget(Ie),D.updateRenderTargetMipmap(Ie))}y.setRenderTarget(Ve),y.setClearColor(O,F),qe!==void 0&&(ue.viewport=qe),y.toneMapping=Ge}function Ct(T,J,he){let ue=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,Ie=T.length;Q<Ie;Q++){let Oe=T[Q],Ve=Oe.object,Ge=Oe.geometry,qe=ue===null?Oe.material:ue,Ke=Oe.group;Ve.layers.test(he.layers)&&Tt(Ve,J,he,Ge,qe,Ke)}}function Tt(T,J,he,ue,Q,Ie){T.onBeforeRender(y,J,he,ue,Q,Ie),T.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(y,J,he,ue,T,Ie),Q.transparent===!0&&Q.side===an&&Q.forceSinglePass===!1?(Q.side=Jt,Q.needsUpdate=!0,y.renderBufferDirect(he,J,ue,Q,T,Ie),Q.side=hi,Q.needsUpdate=!0,y.renderBufferDirect(he,J,ue,Q,T,Ie),Q.side=an):y.renderBufferDirect(he,J,ue,Q,T,Ie),T.onAfterRender(y,J,he,ue,Q,Ie)}function Nn(T,J,he){J.isScene!==!0&&(J=ze);let ue=ke.get(T),Q=f.state.lights,Ie=f.state.shadowsArray,Oe=Q.state.version,Ve=$.getParameters(T,Q.state,Ie,J,he),Ge=$.getProgramCacheKey(Ve),qe=ue.programs;ue.environment=T.isMeshStandardMaterial?J.environment:null,ue.fog=J.fog,ue.envMap=(T.isMeshStandardMaterial?ie:E).get(T.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&T.envMap===null?J.environmentRotation:T.envMapRotation,qe===void 0&&(T.addEventListener("dispose",fe),qe=new Map,ue.programs=qe);let Ke=qe.get(Ge);if(Ke!==void 0){if(ue.currentProgram===Ke&&ue.lightsStateVersion===Oe)return Bl(T,Ve),Ke}else Ve.uniforms=$.getUniforms(T),T.onBeforeCompile(Ve,y),Ke=$.acquireProgram(Ve,Ge),qe.set(Ge,Ke),ue.uniforms=Ve.uniforms;let We=ue.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=V.uniform),Bl(T,Ve),ue.needsLights=_f(T),ue.lightsStateVersion=Oe,ue.needsLights&&(We.ambientLightColor.value=Q.state.ambient,We.lightProbe.value=Q.state.probe,We.directionalLights.value=Q.state.directional,We.directionalLightShadows.value=Q.state.directionalShadow,We.spotLights.value=Q.state.spot,We.spotLightShadows.value=Q.state.spotShadow,We.rectAreaLights.value=Q.state.rectArea,We.ltc_1.value=Q.state.rectAreaLTC1,We.ltc_2.value=Q.state.rectAreaLTC2,We.pointLights.value=Q.state.point,We.pointLightShadows.value=Q.state.pointShadow,We.hemisphereLights.value=Q.state.hemi,We.directionalShadowMap.value=Q.state.directionalShadowMap,We.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,We.spotShadowMap.value=Q.state.spotShadowMap,We.spotLightMatrix.value=Q.state.spotLightMatrix,We.spotLightMap.value=Q.state.spotLightMap,We.pointShadowMap.value=Q.state.pointShadowMap,We.pointShadowMatrix.value=Q.state.pointShadowMatrix),ue.currentProgram=Ke,ue.uniformsList=null,Ke}function Is(T){if(T.uniformsList===null){let J=T.currentProgram.getUniforms();T.uniformsList=ls.seqWithValue(J.seq,T.uniforms)}return T.uniformsList}function Bl(T,J){let he=ke.get(T);he.outputColorSpace=J.outputColorSpace,he.batching=J.batching,he.batchingColor=J.batchingColor,he.instancing=J.instancing,he.instancingColor=J.instancingColor,he.instancingMorph=J.instancingMorph,he.skinning=J.skinning,he.morphTargets=J.morphTargets,he.morphNormals=J.morphNormals,he.morphColors=J.morphColors,he.morphTargetsCount=J.morphTargetsCount,he.numClippingPlanes=J.numClippingPlanes,he.numIntersection=J.numClipIntersection,he.vertexAlphas=J.vertexAlphas,he.vertexTangents=J.vertexTangents,he.toneMapping=J.toneMapping}function xf(T,J,he,ue,Q){J.isScene!==!0&&(J=ze),D.resetTextureUnits();let Ie=J.fog,Oe=ue.isMeshStandardMaterial?J.environment:null,Ve=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ws,Ge=(ue.isMeshStandardMaterial?ie:E).get(ue.envMap||Oe),qe=ue.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Ke=!!he.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),We=!!he.morphAttributes.position,ot=!!he.morphAttributes.normal,gt=!!he.morphAttributes.color,xt=li;ue.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xt=y.toneMapping);let Kt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,at=Kt!==void 0?Kt.length:0,Xe=ke.get(ue),Un=f.state.lights;if(ge===!0&&(Re===!0||T!==b)){let pn=T===b&&ue.id===_;V.setState(ue,T,pn)}let ct=!1;ue.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Un.state.version||Xe.outputColorSpace!==Ve||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==Ge||ue.fog===!0&&Xe.fog!==Ie||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==V.numPlanes||Xe.numIntersection!==V.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==Ke||Xe.morphTargets!==We||Xe.morphNormals!==ot||Xe.morphColors!==gt||Xe.toneMapping!==xt||Xe.morphTargetsCount!==at)&&(ct=!0):(ct=!0,Xe.__version=ue.version);let vn=Xe.currentProgram;ct===!0&&(vn=Nn(ue,J,Q));let Hi=!1,nn=!1,Ps=!1,yt=vn.getUniforms(),An=Xe.uniforms;if(Ue.useProgram(vn.program)&&(Hi=!0,nn=!0,Ps=!0),ue.id!==_&&(_=ue.id,nn=!0),Hi||b!==T){Ue.buffers.depth.getReversed()?(we.copy(T.projectionMatrix),bd(we),Sd(we),yt.setValue(k,"projectionMatrix",we)):yt.setValue(k,"projectionMatrix",T.projectionMatrix),yt.setValue(k,"viewMatrix",T.matrixWorldInverse);let ei=yt.map.cameraPosition;ei!==void 0&&ei.setValue(k,_e.setFromMatrixPosition(T.matrixWorld)),Ye.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&yt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,nn=!0,Ps=!0)}if(Q.isSkinnedMesh){yt.setOptional(k,Q,"bindMatrix"),yt.setOptional(k,Q,"bindMatrixInverse");let pn=Q.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),yt.setValue(k,"boneTexture",pn.boneTexture,D))}Q.isBatchedMesh&&(yt.setOptional(k,Q,"batchingTexture"),yt.setValue(k,"batchingTexture",Q._matricesTexture,D),yt.setOptional(k,Q,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",Q._indirectTexture,D),yt.setOptional(k,Q,"batchingColorTexture"),Q._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",Q._colorsTexture,D));let Ds=he.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&ce.update(Q,he,vn),(nn||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,yt.setValue(k,"receiveShadow",Q.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(An.envMap.value=Ge,An.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&J.environment!==null&&(An.envMapIntensity.value=J.environmentIntensity),nn&&(yt.setValue(k,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&yf(An,Ps),Ie&&ue.fog===!0&&z.refreshFogUniforms(An,Ie),z.refreshMaterialUniforms(An,ue,U,Z,f.state.transmissionRenderTarget[T.id]),ls.upload(k,Is(Xe),An,D)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(ls.upload(k,Is(Xe),An,D),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&yt.setValue(k,"center",Q.center),yt.setValue(k,"modelViewMatrix",Q.modelViewMatrix),yt.setValue(k,"normalMatrix",Q.normalMatrix),yt.setValue(k,"modelMatrix",Q.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let pn=ue.uniformsGroups;for(let ei=0,ti=pn.length;ei<ti;ei++){let zl=pn[ei];L.update(zl,vn),L.bind(zl,vn)}}return vn}function yf(T,J){T.ambientLightColor.needsUpdate=J,T.lightProbe.needsUpdate=J,T.directionalLights.needsUpdate=J,T.directionalLightShadows.needsUpdate=J,T.pointLights.needsUpdate=J,T.pointLightShadows.needsUpdate=J,T.spotLights.needsUpdate=J,T.spotLightShadows.needsUpdate=J,T.rectAreaLights.needsUpdate=J,T.hemisphereLights.needsUpdate=J}function _f(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,J,he){ke.get(T.texture).__webglTexture=J,ke.get(T.depthTexture).__webglTexture=he;let ue=ke.get(T);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=he===void 0,ue.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,J){let he=ke.get(T);he.__webglFramebuffer=J,he.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(T,J=0,he=0){I=T,P=J,S=he;let ue=!0,Q=null,Ie=!1,Oe=!1;if(T){let Ge=ke.get(T);if(Ge.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(k.FRAMEBUFFER,null),ue=!1;else if(Ge.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(Ge.__hasExternalTextures)D.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(Ge.__boundDepthTexture!==We){if(We!==null&&ke.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}let qe=T.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Oe=!0);let Ke=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ke[J])?Q=Ke[J][he]:Q=Ke[J],Ie=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?Q=ke.get(T).__webglMultisampledFramebuffer:Array.isArray(Ke)?Q=Ke[he]:Q=Ke,v.copy(T.viewport),A.copy(T.scissor),R=T.scissorTest}else v.copy(re).multiplyScalar(U).floor(),A.copy(be).multiplyScalar(U).floor(),R=Ee;if(Ue.bindFramebuffer(k.FRAMEBUFFER,Q)&&ue&&Ue.drawBuffers(T,Q),Ue.viewport(v),Ue.scissor(A),Ue.setScissorTest(R),Ie){let Ge=ke.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ge.__webglTexture,he)}else if(Oe){let Ge=ke.get(T.texture),qe=J||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.__webglTexture,he||0,qe)}_=-1},this.readRenderTargetPixels=function(T,J,he,ue,Q,Ie,Oe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){Ue.bindFramebuffer(k.FRAMEBUFFER,Ve);try{let Ge=T.texture,qe=Ge.format,Ke=Ge.type;if(!Ye.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=T.width-ue&&he>=0&&he<=T.height-Q&&k.readPixels(J,he,ue,Q,Se.convert(qe),Se.convert(Ke),Ie)}finally{let Ge=I!==null?ke.get(I).__webglFramebuffer:null;Ue.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,J,he,ue,Q,Ie,Oe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){let Ge=T.texture,qe=Ge.format,Ke=Ge.type;if(!Ye.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=T.width-ue&&he>=0&&he<=T.height-Q){Ue.bindFramebuffer(k.FRAMEBUFFER,Ve);let We=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,We),k.bufferData(k.PIXEL_PACK_BUFFER,Ie.byteLength,k.STREAM_READ),k.readPixels(J,he,ue,Q,Se.convert(qe),Se.convert(Ke),0);let ot=I!==null?ke.get(I).__webglFramebuffer:null;Ue.bindFramebuffer(k.FRAMEBUFFER,ot);let gt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Md(k,gt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,We),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ie),k.deleteBuffer(We),k.deleteSync(gt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,J=null,he=0){T.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,T=arguments[1]);let ue=Math.pow(2,-he),Q=Math.floor(T.image.width*ue),Ie=Math.floor(T.image.height*ue),Oe=J!==null?J.x:0,Ve=J!==null?J.y:0;D.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,he,0,0,Oe,Ve,Q,Ie),Ue.unbindTexture()},this.copyTextureToTexture=function(T,J,he=null,ue=null,Q=0){T.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,T=arguments[1],J=arguments[2],Q=arguments[3]||0,he=null);let Ie,Oe,Ve,Ge,qe,Ke,We,ot,gt,xt=T.isCompressedTexture?T.mipmaps[Q]:T.image;he!==null?(Ie=he.max.x-he.min.x,Oe=he.max.y-he.min.y,Ve=he.isBox3?he.max.z-he.min.z:1,Ge=he.min.x,qe=he.min.y,Ke=he.isBox3?he.min.z:0):(Ie=xt.width,Oe=xt.height,Ve=xt.depth||1,Ge=0,qe=0,Ke=0),ue!==null?(We=ue.x,ot=ue.y,gt=ue.z):(We=0,ot=0,gt=0);let Kt=Se.convert(J.format),at=Se.convert(J.type),Xe;J.isData3DTexture?(D.setTexture3D(J,0),Xe=k.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(D.setTexture2DArray(J,0),Xe=k.TEXTURE_2D_ARRAY):(D.setTexture2D(J,0),Xe=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,J.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,J.unpackAlignment);let Un=k.getParameter(k.UNPACK_ROW_LENGTH),ct=k.getParameter(k.UNPACK_IMAGE_HEIGHT),vn=k.getParameter(k.UNPACK_SKIP_PIXELS),Hi=k.getParameter(k.UNPACK_SKIP_ROWS),nn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,xt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,qe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke);let Ps=T.isDataArrayTexture||T.isData3DTexture,yt=J.isDataArrayTexture||J.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let An=ke.get(T),Ds=ke.get(J),pn=ke.get(An.__renderTarget),ei=ke.get(Ds.__renderTarget);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ti=0;ti<Ve;ti++)Ps&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.get(T).__webglTexture,Q,Ke+ti),T.isDepthTexture?(yt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.get(J).__webglTexture,Q,gt+ti),k.blitFramebuffer(Ge,qe,Ie,Oe,We,ot,Ie,Oe,k.DEPTH_BUFFER_BIT,k.NEAREST)):yt?k.copyTexSubImage3D(Xe,Q,We,ot,gt+ti,Ge,qe,Ie,Oe):k.copyTexSubImage2D(Xe,Q,We,ot,gt+ti,Ge,qe,Ie,Oe);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else yt?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Xe,Q,We,ot,gt,Ie,Oe,Ve,Kt,at,xt.data):J.isCompressedArrayTexture?k.compressedTexSubImage3D(Xe,Q,We,ot,gt,Ie,Oe,Ve,Kt,xt.data):k.texSubImage3D(Xe,Q,We,ot,gt,Ie,Oe,Ve,Kt,at,xt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Q,We,ot,Ie,Oe,Kt,at,xt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Q,We,ot,xt.width,xt.height,Kt,xt.data):k.texSubImage2D(k.TEXTURE_2D,Q,We,ot,Ie,Oe,Kt,at,xt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Un),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ct),k.pixelStorei(k.UNPACK_SKIP_PIXELS,vn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Hi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,nn),Q===0&&J.generateMipmaps&&k.generateMipmap(Xe),Ue.unbindTexture()},this.copyTextureToTexture3D=function(T,J,he=null,ue=null,Q=0){return T.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),he=arguments[0]||null,ue=arguments[1]||null,T=arguments[2],J=arguments[3],Q=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,J,he,ue,Q)},this.initRenderTarget=function(T){ke.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),Ue.unbindTexture()},this.resetState=function(){P=0,S=0,I=null,Ue.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var ho=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ii=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pi=class extends ui{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uo=new G,fo=new G,Hh=new pt,Fs=new Ci,Vr=new xs,Sa=new G,Vh=new G,er=class extends Gt{constructor(e=new It,t=new Pi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)uo.fromBufferAttribute(t,s-1),fo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=uo.distanceTo(fo);e.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,e.ray.intersectsSphere(Vr)===!1)return;Hh.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(Hh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=h.getX(x),w=h.getX(x+1),M=Gr(this,e,Fs,c,f,w);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Gr(this,e,Fs,c,x,m);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=Gr(this,e,Fs,c,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Gr(this,e,Fs,c,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gr(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(uo.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,r),t.distanceSqToSegment(uo,fo,Sa,Vh)>n)return;Sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sa);if(!(c<e.near||c>e.far))return{distance:c,point:Vh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var po=class extends er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Ms=class extends Qt{constructor(e,t,n,s,r,o,a,c,l,h,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var mo=class extends Qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Le:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new G,s=[],r=[],o=[],a=new G,c=new pt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ut(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ut(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},tr=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ac=class extends tr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Wr=new G,wa=new rl,Ea=new rl,Ta=new rl,Rc=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),l=Wr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),wa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Ea.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Ta.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ea.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ta.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(wa.calc(c),Ea.calc(c),Ta.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function xx(i,e){let t=1-i;return t*t*e}function yx(i,e){return 2*(1-i)*i*e}function _x(i,e){return i*i*e}function Ws(i,e,t,n){return xx(i,e)+yx(i,t)+_x(i,n)}function vx(i,e){let t=1-i;return t*t*t*e}function Mx(i,e){let t=1-i;return 3*t*t*i*e}function bx(i,e){return 3*(1-i)*i*i*e}function Sx(i,e){return i*i*i*e}function Xs(i,e,t,n,s){return vx(i,e)+Mx(i,t)+bx(i,n)+Sx(i,s)}var go=class extends xn{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xs(e,s.x,r.x,o.x,a.x),Xs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends xn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xs(e,s.x,r.x,o.x,a.x),Xs(e,s.y,r.y,o.y,a.y),Xs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends xn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends xn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends xn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ws(e,s.x,r.x,o.x),Ws(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends xn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ws(e,s.x,r.x,o.x),Ws(e,s.y,r.y,o.y),Ws(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Gh(a,c.x,l.x,h.x,u.x),Gh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},Wh=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:Rc,CubicBezierCurve:go,CubicBezierCurve3:Cc,EllipseCurve:tr,LineCurve:xo,LineCurve3:Ic,QuadraticBezierCurve:yo,QuadraticBezierCurve3:Pc,SplineCurve:_o}),Dc=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wh[s.type]().fromJSON(s))}return this}},bs=class extends Dc{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xo(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new yo(this.currentPoint.clone(),new Le(e,t),new Le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new go(this.currentPoint.clone(),new Le(e,t),new Le(n,s),new Le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _o(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new tr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var vo=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;w(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(p,2));function w(){let y=new G,C=new G,P=0,S=(t-e)/n;for(let I=0;I<=r;I++){let _=[],b=I/r,v=b*(t-e)+e;for(let A=0;A<=s;A++){let R=A/s,O=R*c+a,F=Math.sin(O),B=Math.cos(O);C.x=v*F,C.y=-b*n+m,C.z=v*B,u.push(C.x,C.y,C.z),y.set(F,S,B).normalize(),d.push(y.x,y.y,y.z),p.push(R,1-b),_.push(g++)}x.push(_)}for(let I=0;I<s;I++)for(let _=0;_<r;_++){let b=x[_][I],v=x[_+1][I],A=x[_+1][I+1],R=x[_][I+1];(e>0||_!==0)&&(h.push(b,v,R),P+=3),(t>0||_!==r-1)&&(h.push(v,A,R),P+=3)}l.addGroup(f,P,0),f+=P}function M(y){let C=g,P=new Le,S=new G,I=0,_=y===!0?e:t,b=y===!0?1:-1;for(let A=1;A<=s;A++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let v=g;for(let A=0;A<=s;A++){let O=A/s*c+a,F=Math.cos(O),B=Math.sin(O);S.x=_*B,S.y=m*b,S.z=_*F,u.push(S.x,S.y,S.z),d.push(0,b,0),P.x=F*.5+.5,P.y=B*.5*b+.5,p.push(P.x,P.y),g++}for(let A=0;A<s;A++){let R=C+A,O=v+A;y===!0?h.push(O,O+1,R):h.push(O+1,O,R),I+=3}l.addGroup(f,I,y===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nr=class extends bs{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new bs().fromJSON(s))}return this}},wx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(n&&(r=Cx(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return ir(r,o,t,a,c,p,0),o}};function bu(i,e,t,n,s){let r,o;if(s===kx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Xh(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Xh(r,i[r],i[r+1],o);return o&&Lo(o,o.next)&&(rr(o),o=o.next),o}function Di(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lo(t,t.next)||bt(t.prev,t,t.next)===0)){if(rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ir(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Nx(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Tx(i,n,s,r):Ex(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),rr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ax(Di(i),e,t),ir(i,e,t,n,s,r,2)):o===2&&Rx(i,e,t,n,s,r):ir(Di(i),e,t,n,s,r,1);break}}}function Ex(i){let e=i.prev,t=i,n=i.next;if(bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&rs(s,a,r,c,o,l,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(bt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=Lc(p,g,e,t,n),w=Lc(x,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=f&&y&&y.z<=w;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&rs(a,h,c,u,l,d,M.x,M.y)&&bt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&rs(a,h,c,u,l,d,y.x,y.y)&&bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&rs(a,h,c,u,l,d,M.x,M.y)&&bt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=w;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&rs(a,h,c,u,l,d,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ax(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Lo(s,r)&&Su(s,n,n.next,r)&&sr(s,r)&&sr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),rr(n),rr(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function Rx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fx(o,a)){let c=wu(o,a);o=Di(o,o.next),c=Di(c,c.next),ir(o,e,t,n,s,r,0),ir(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cx(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=bu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Ox(l));for(s.sort(Ix),r=0;r<s.length;r++)t=Px(s[r],t);return t}function Ix(i,e){return i.x-e.x}function Px(i,e){let t=Dx(i,e);if(!t)return e;let n=wu(t,i);return Di(n,n.next),Di(t,t.next)}function Dx(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&rs(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),sr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Lx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Lx(i,e){return bt(i.prev,i,e.prev)<0&&bt(e.next,i,i.next)<0}function Nx(i,e,t,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ux(s)}function Ux(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Lc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ox(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Bx(i,e)&&(sr(i,e)&&sr(e,i)&&zx(i,e)&&(bt(i.prev,i,e.prev)||bt(i,e.prev,e))||Lo(i,e)&&bt(i.prev,i,i.next)>0&&bt(e.prev,e,e.next)>0)}function bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lo(i,e){return i.x===e.x&&i.y===e.y}function Su(i,e,t,n){let s=$r(bt(i,e,t)),r=$r(bt(i,e,n)),o=$r(bt(t,n,i)),a=$r(bt(t,n,e));return!!(s!==r&&o!==a||s===0&&Xr(i,t,e)||r===0&&Xr(i,n,e)||o===0&&Xr(t,i,n)||a===0&&Xr(t,e,n))}function Xr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function Bx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Su(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sr(i,e){return bt(i.prev,i,i.next)<0?bt(i,e,i.next)>=0&&bt(i,i.prev,e)>=0:bt(i,e,i.prev)<0||bt(i,i.next,e)<0}function zx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wu(i,e){let t=new Nc(i.i,i.x,i.y),n=new Nc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xh(i,e,t,n){let s=new Nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $s=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];$h(e),Yh(n,e);let o=e.length;t.forEach($h);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Yh(n,t[c]);let a=wx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $h(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Mo=class i extends It{constructor(e=new nr([new Le(0,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(r,3)),this.setAttribute("uv",new St(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;$s.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let w=g[m];$s.isClockWise(w)===!0&&(g[m]=w.reverse())}let x=$s.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let w=g[m];p=p.concat(w)}for(let m=0,f=p.length;m<f;m++){let w=p[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,f=x.length;m<f;m++){let w=x[m],M=w[0]+u,y=w[1]+u,C=w[2]+u;n.push(M,y,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Hx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var bo=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new G,d=new G,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let w=[],M=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let P=C/t;u.x=-e*Math.cos(s+P*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+P*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+y,1-M),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<t;w++){let M=h[f][w+1],y=h[f][w],C=h[f+1][w],P=h[f+1][w+1];(f!==0||o>0)&&p.push(M,y,P),(f!==n-1||c<Math.PI)&&p.push(y,C,P)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var or=class extends ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Yr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uc=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xl:r=e,a=2*t-n;break;case $l:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:o=e,c=2*n-t;break;case $l:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+w*o[l+C]+M*o[c+C]+y*o[u+C];return r}},Oc=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Fc=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case Zs:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Vx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Zs;var Li=class extends wn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ms;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends wn{};Bc.prototype.ValueTypeName="color";var zc=class extends wn{};zc.prototype.ValueTypeName="number";var kc=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)un.slerpFlat(r,0,o,l-a,o,l,c);return r}},So=class extends wn{InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};So.prototype.ValueTypeName="quaternion";So.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends wn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ms;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends wn{};Hc.prototype.ValueTypeName="vector";var Vc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Gx=new Vc,Gc=class{constructor(e){this.manager=e!==void 0?e:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Eo=class extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Aa=new pt,qh=new G,Zh=new G,Wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zh),t.updateMatrixWorld(),Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xc=class extends Wc{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ao=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=jh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function jh(){return performance.now()}var ol="\\[\\]\\.:\\/",Wx=new RegExp("["+ol+"]","g"),al="[^"+ol+"]",Xx="[^"+ol.replace("\\.","")+"]",$x=/((?:WC+[\/:])*)/.source.replace("WC",al),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),jx=new RegExp("^"+$x+Yx+qx+Zx+"$"),Kx=["material","materials","bones","map"],$c=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(e){let t=jx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=$c;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var Kh=new pt,Ro=class{constructor(e,t,n=0,s=1/0){this.ray=new Ci(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(e,t=!0,n=[]){return Yc(e,this,n,t),n.sort(Jh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yc(e[s],this,n,t);return n.sort(Jh),n}};function Jh(i,e){return i.distance-e.distance}function Yc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Yc(r[o],e,t,!0)}}var ar=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ut(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Co=class extends qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Eu={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Oi=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new fl(e)}),this.register(function(e){return new dl(e)}),this.register(function(e){return new xl(e)}),this.register(function(e){return new yl(e)}),this.register(function(e){return new _l(e)}),this.register(function(e){return new vl(e)}),this.register(function(e){return new pl(e)}),this.register(function(e){return new ml(e)}),this.register(function(e){return new gl(e)}),this.register(function(e){return new Ml(e)}),this.register(function(e){return new bl(e)}),this.register(function(e){return new Sl(e)}),this.register(function(e){return new wl(e)}),this.register(function(e){return new El(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,s){let r=new ul,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,s,r,t)})}},it={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},ll="KHR_mesh_quantization",fn={};fn[hn]=it.NEAREST;fn[jc]=it.NEAREST_MIPMAP_NEAREST;fn[is]=it.NEAREST_MIPMAP_LINEAR;fn[gn]=it.LINEAR;fn[ks]=it.LINEAR_MIPMAP_NEAREST;fn[Gn]=it.LINEAR_MIPMAP_LINEAR;fn[Vn]=it.CLAMP_TO_EDGE;fn[Ti]=it.REPEAT;fn[Ys]=it.MIRRORED_REPEAT;var Tu={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Qx=new Ze,Au=12,ey=1179937895,ty=2,Ru=8,ny=1313821514,iy=5130562;function lr(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function sy(i){return new TextEncoder().encode(i).buffer}function ry(i){return lr(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function oy(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=fi.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function Pu(i){return Math.ceil(i/4)*4}function hl(i,e=0){let t=Pu(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let s=i.byteLength;s<t;s++)n[s]=e;return n.buffer}return i}function Cu(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Iu(i,e){if(i.toBlob!==void 0)return new Promise(n=>i.toBlob(n,e));let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}var ul=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r170"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(c);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(l),d.onloadend=function(){let p=hl(d.result),g=new DataView(new ArrayBuffer(Ru));g.setUint32(0,p.byteLength,!0),g.setUint32(4,iy,!0);let x=hl(sy(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(Ru));m.setUint32(0,x.byteLength,!0),m.setUint32(4,ny,!0);let f=new ArrayBuffer(Au),w=new DataView(f);w.setUint32(0,ey,!0),w.setUint32(4,ty,!0);let M=Au+m.byteLength+x.byteLength+g.byteLength+p.byteLength;w.setUint32(8,M,!0);let y=new Blob([f,m,x,g,p],{type:"application/octet-stream"}),C=new FileReader;C.readAsArrayBuffer(y),C.onloadend=function(){t(C.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(l),d.onloadend=function(){let p=d.result;o.buffers[0].uri=p,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new G;for(let s=0,r=e.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),s=new G;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(s.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(p){return p.colorSpace===Ht?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Ms&&(e=await this.decompressTextureAsync(e)),t instanceof Ms&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=Cu();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let h=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let p=n(e),g=l.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)h.data[x]=p(g[x]/256)*256}if(r){l.drawImage(r,0,0,o,a);let p=n(t),g=l.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)h.data[x]=p(g[x]/256)*256}l.putImageData(h,0,0);let d=(e||t).clone();return d.source=new gs(c),d.colorSpace=Cn,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case it.BYTE:case it.UNSIGNED_BYTE:a=1;break;case it.SHORT:case it.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===it.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=Pu(s*c),h=new DataView(new ArrayBuffer(l)),u=0;for(let g=n;g<n+s;g++){for(let x=0;x<e.itemSize;x++){let m;e.itemSize>4?m=e.array[g*e.itemSize+x]:(x===0?m=e.getX(g):x===1?m=e.getY(g):x===2?m=e.getZ(g):x===3&&(m=e.getW(g)),e.normalized===!0&&(m=fi.normalize(m,e.array))),t===it.FLOAT?h.setFloat32(u,m,!0):t===it.INT?h.setInt32(u,m,!0):t===it.UNSIGNED_INT?h.setUint32(u,m,!0):t===it.SHORT?h.setInt16(u,m,!0):t===it.UNSIGNED_SHORT?h.setUint16(u,m,!0):t===it.BYTE?h.setInt8(u,m):t===it.UNSIGNED_BYTE&&h.setUint8(u,m),u+=a}u%c!==0&&(u+=c-u%c)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(d.target=r),r===it.ARRAY_BUFFER&&(d.byteStride=c),this.byteOffset+=l,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=hl(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=it.FLOAT;else if(e.array.constructor===Int32Array)a=it.INT;else if(e.array.constructor===Uint32Array)a=it.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=it.SHORT;else if(e.array.constructor===Uint16Array)a=it.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=it.BYTE;else if(e.array.constructor===Uint8Array)a=it.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=oy(e,n,s),l;t!==void 0&&(l=e===t.index?it.ELEMENT_ARRAY_BUFFER:it.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,s,l),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let d={mimeType:s},p=Cu();p.width=Math.min(e.width,c.maxTextureSize),p.height=Math.min(e.height,c.maxTextureSize);let g=p.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,p.height),g.scale(1,-1)),e.data!==void 0){t!==cn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let f=0;f<m.length;f+=4)m[f+0]=e.data[f+0],m[f+1]=e.data[f+1],m[f+2]=e.data[f+2],m[f+3]=e.data[f+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(Iu(p,s).then(m=>r.processBufferViewImage(m)).then(m=>{d.bufferView=m})):p.toDataURL!==void 0?d.uri=p.toDataURL(s):l.push(Iu(p,s).then(m=>new FileReader().readAsDataURL(m)).then(m=>{d.uri=m}));let x=a.images.push(d)-1;return h[u]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:fn[e.magFilter],minFilter:fn[e.minFilter],wrapS:fn[e.wrapS],wrapT:fn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof Ms&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});let c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(lr(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===an&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});let o=n.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,n=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let y=0,C=e.material.length;y<C;y++)s.push(e.material[y].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=it.LINES:e.isLineLoop?a=it.LINE_LOOP:e.isLine?a=it.LINE_STRIP:e.isPoints?a=it.POINTS:a=e.material.wireframe?it.LINES:it.TRIANGLES;let c={},l={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=o.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let g=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let C=o.attributes[y];if(y=d[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),t.attributes.has(this.getUID(C))){l[y]=t.attributes.get(this.getUID(C));continue}g=null;let S=C.array;y==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new _t(new Uint16Array(S),C.itemSize,C.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),g=Oi.Utils.toFloat32BufferAttribute(C));let I=this.processAccessor(g||C,o);I!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,C),l[y]=I,t.attributes.set(this.getUID(C),I))}if(p!==void 0&&o.setAttribute("normal",p),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let y=[],C=[],P={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)P[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let I={},_=!1;for(let b in o.morphAttributes){if(b!=="position"&&b!=="normal"){_||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),_=!0);continue}let v=o.morphAttributes[b][S],A=b.toUpperCase(),R=o.attributes[b];if(t.attributes.has(this.getUID(v,!0))){I[A]=t.attributes.get(this.getUID(v,!0));continue}let O=v.clone();if(!o.morphTargetsRelative)for(let F=0,B=v.count;F<B;F++)for(let Z=0;Z<v.itemSize;Z++)Z===0&&O.setX(F,v.getX(F)-R.getX(F)),Z===1&&O.setY(F,v.getY(F)-R.getY(F)),Z===2&&O.setZ(F,v.getZ(F)-R.getZ(F)),Z===3&&O.setW(F,v.getW(F)-R.getW(F));I[A]=this.processAccessor(O,o),t.attributes.set(this.getUID(R,!0),I[A])}u.push(I),y.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&C.push(P[S])}c.weights=y,C.length>0&&(c.extras={},c.extras.targetNames=C)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let m=!1;if(x&&o.index===null){let y=[];for(let C=0,P=o.attributes.position.count;C<P;C++)y[C]=C;o.setIndex(y),m=!0}let f=x?e.material:[e.material],w=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,C=w.length;y<C;y++){let P={mode:a,attributes:l};if(this.serializeUserData(o,P),u.length>0&&(P.targets=u),o.index!==null){let I=this.getUID(o.index);(w[y].start!==void 0||w[y].count!==void 0)&&(I+=":"+w[y].start+":"+w[y].count),t.attributes.has(I)?P.indices=t.attributes.get(I):(P.indices=this.processAccessor(o.index,o,w[y].start,w[y].count),t.attributes.set(I,P.indices)),P.indices===null&&delete P.indices}let S=await this.processMaterialAsync(f[w[y].materialIndex]);S!==null&&(P.material=S),h.push(P)}m===!0&&o.setIndex(null),c.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(e,c)});let M=n.meshes.push(c)-1;return t.meshes.set(r,M),M}detectMeshQuantization(e,t){if(this.extensionsUsed[ll])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let s=e.split("_",1)[0];Eu[s]&&Eu[s].includes(n)&&(this.extensionsUsed[ll]=!0,this.extensionsRequired[ll]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:fi.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),e=Oi.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let l=r[c],h=lt.parseTrackName(l.name),u=lt.findNode(t,h.nodeName),d=Tu[h.propertyName];if(h.objectName==="bones"&&(u.isSkinnedMesh===!0?u=u.skeleton.getBoneByName(h.objectIndex):u=void 0),!u||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',l.name);continue}let p=1,g=l.values.length/l.times.length;d===Tu.morphTargetInfluences&&(g/=u.morphTargetInfluences.length);let x;l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(x="CUBICSPLINE",g/=3):l.getInterpolation()===ms?x="STEP":x="LINEAR",a.push({input:this.processAccessor(new _t(l.times,p)),output:this.processAccessor(new _t(l.values,g)),interpolation:x}),o.push({sampler:a.length-1,target:{node:s.get(u),path:d}})}return n.animations.push({name:e.name||"clip_"+n.animations.length,samplers:a,channels:o}),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,s=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new pt;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),l.copy(r.boneInverses[u]),l.multiply(e.bindMatrix).toArray(c,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new _t(c,16)),joints:a,skeleton:n.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(n.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();lr(a,[0,0,0,1])||(r.rotation=a),lr(c,[0,0,0])||(r.translation=c),lr(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),ry(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));if(e.isSkinnedMesh&&this.skins.push(e),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let h=e.children[c];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)});let o=t.nodes.push(r)-1;return s.set(e,o),o}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||n.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new Ii;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let n=[];for(let s=0;s<e.length;s++)e[s]instanceof Ii?await this.processSceneAsync(e[s]):n.push(e[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},fl=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},dl=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},pl=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ml=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},gl=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},xl=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},yl=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},_l=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},vl=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Qx)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Ml=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},bl=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},Sl=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},wl=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},El=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new pt,l=new G,h=new un,u=new G;for(let p=0;p<s.count;p++)s.getMatrixAt(p,c),c.decompose(l,h,u),l.toArray(r,p*3),h.toArray(o,p*4),u.toArray(a,p*3);let d={TRANSLATION:n.processAccessor(new _t(r,3)),ROTATION:n.processAccessor(new _t(o,4)),SCALE:n.processAccessor(new _t(a,3))};s.instanceColor&&(d._COLOR_0=n.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Oi.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=e;for(let c=0;c<n;c++)r[c]=0;a=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;s[0]=e,s.set(i.times,1),r.set(o.evaluate(e),0),r.set(i.values,n),a=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;s[s.length-1]=e,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(e),i.values.length),a=s.length-1}else for(let c=0;c<i.times.length;c++){if(Math.abs(i.times[c]-e)<.001)return c;if(i.times[c]<e&&i.times[c+1]>e){s.set(i.times.slice(0,c+1),0),s[c+1]=e,s.set(i.times.slice(c+1),c+2),r.set(i.values.slice(0,(c+1)*n),0),r.set(o.evaluate(e),(c+1)*n),r.set(i.values.slice((c+1)*n),(c+2)*n),a=c+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,e){let t=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=lt.parseTrackName(o.name),c=lt.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Zs)}let l=c.morphTargetInfluences.length,h=c.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[c.uuid]===void 0){u=o.clone();let p=new u.ValueBufferType(l*u.times.length);for(let g=0;g<u.times.length;g++)p[g*l+h]=u.values[g];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=p,n[c.uuid]=u,t.push(u);continue}let d=o.createInterpolant(new o.ValueBufferType(1));u=n[c.uuid];for(let p=0;p<u.times.length;p++)u.values[p*l+h]=d.evaluate(u.times[p]);for(let p=0;p<o.times.length;p++){let g=this.insertKeyframe(u,o.times[p]);u.values[g*l+h]=o.values[p]}}return i.tracks=t,i},toFloat32BufferAttribute:function(i){let e=new _t(new Float32Array(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let t=0,n=i.count;t<n;t++)for(let s=0;s<i.itemSize;s++)e.setComponent(t,s,i.getComponent(t,s));return e}};var ht={brick:{name:"Brick",color:10902086,tex:"brick"},vinyl:{name:"Vinyl siding",color:15330538,tex:"siding"},wood:{name:"Wood siding",color:12157523,tex:"siding"},stucco:{name:"Stucco",color:15129286,tex:"noise"},stone:{name:"Stone",color:9868172,tex:"stone"},concrete:{name:"Concrete",color:11842220,tex:"noise"},drywall:{name:"Painted drywall",color:16052714},trim:{name:"Painted trim",color:16448250,rough:.5},door:{name:"Interior door",color:15328214,rough:.5},entry:{name:"Entry door",color:3099203,rough:.5},glass:{name:"Glass",color:11127766,opacity:.35,rough:.05},roof_asphalt:{name:"Asphalt shingles",color:4868685,tex:"shingle"},roof_metal:{name:"Standing seam metal",color:8358541,tex:"seam",rough:.4},roof_tile:{name:"Clay tile",color:11821631,tex:"shingle"},roof_slate:{name:"Slate",color:5595499,tex:"shingle"},roof_flat:{name:"Roof membrane",color:13619146,tex:"noise"},floor_hardwood:{name:"Hardwood",color:11565640,tex:"plank"},floor_tile:{name:"Floor tile",color:14473423,tex:"tile"},floor_carpet:{name:"Carpet",color:12827048,tex:"noise"},floor_laminate:{name:"Laminate",color:13280890,tex:"plank"},floor_vinyl:{name:"Luxury vinyl plank",color:11115402,tex:"plank"},top_granite:{name:"Granite",color:5591631,tex:"noise",rough:.25},top_quartz:{name:"Quartz",color:15790060,rough:.2},"top_butcher-block":{name:"Butcher block",color:11895117,tex:"plank"},top_marble:{name:"Marble",color:15197926,tex:"noise",rough:.2},top_concrete:{name:"Polished concrete",color:10197654,tex:"noise"},cabinet:{name:"Cabinetry",color:4151900,rough:.6},steel:{name:"Stainless steel",color:12172736,rough:.35},grey:{name:"Enamelled metal",color:9278359,rough:.5},black:{name:"Black plastic",color:1908513,rough:.4},porcelain:{name:"Porcelain",color:16777215,rough:.15},fabric:{name:"Upholstery",color:7307146},linen:{name:"Bedding",color:15526112},timber:{name:"Timber",color:9068346,tex:"plank"},felt:{name:"Billiard felt",color:2911050},light:{name:"Light diffuser",color:16774358,emissive:16771504},solar:{name:"Photovoltaic glass",color:1780550,rough:.15},water:{name:"Water",color:4169412,opacity:.75,rough:.05}},ay={white:["White",15987695],cream:["Cream",15326656],grey:["Grey",10725803],sage:["Sage",9938314],blue:["Slate blue",7177366],navy:["Navy",2832978],charcoal:["Charcoal",4409162],black:["Black",2171685],green:["Forest green",3099195],red:["Barn red",9056808],natural:["Stained wood",8147507]};for(let[i,[e,t]]of Object.entries(ay)){for(let n of["brick","vinyl","wood","stucco"])i!=="natural"&&(ht[`${n}_${i}`]={...ht[n],name:`${e} ${n==="brick"?"painted brick":ht[n].name.toLowerCase()}`,color:t});ht[`shutter_${i}`]={name:`${e} shutter`,color:t,rough:.6},ht[`entry_${i}`]={name:`${e} entry door`,color:t,rough:.45}}var Ce=.2,dn=.12,Zt=.3,No=1.15,hr=2.2,di=.254,cy=.09290304,Bi={living:[3.4,1.7],kitchen:[2.8,1.2],dining:[2.6,1],bed:[2.7,1.1],primary:[3.2,1.5],bath:[1.7,.3],half:[1.4,.15],office:[2.3,.8],utility:[1.9,.3],game:[3.6,1.6],theater:[3.6,1.5],loft:[2.4,1],storage:[1.8,.8],entry:[1.7,.2],stair:[hr,0]},Du=(i,e,t=.12)=>({s:"mesh",v:[...i,...i.map(([n,s,r])=>[n,s,r-t])],f:[[0,1,2,3],[7,6,5,4],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],m:e}),Pe=(i,e,t,n,s,r,o)=>({s:"box",x:i,y:e,z:t,w:n,d:s,h:r,m:o}),Fi=(i,e,t,n,s,r)=>({s:"cyl",x:i,y:e,z:t,r:n,h:s,m:r});function ly(i){let e=Array.from({length:i.stories},()=>[]),t=e.slice(1),n=e[0],s=i.basement?[]:null,r=(h,u,d)=>h.push({type:u,name:d}),o=i.layout==="main"&&t.length;r(n,"living","Living Room"),r(n,"kitchen","Kitchen"),r(n,"dining","Dining Room");for(let h=0;h<i.bedrooms;h++)r(o&&!h?n:t.length?t[(o?h-1:h)%t.length]:n,h?"bed":"primary",h?`Bedroom ${h+1}`:"Primary Bedroom");let a=Math.floor(i.bathrooms),c=i.bathrooms%1>0;for(let h=0;h<a;h++){let u=!t.length||(o?h===0:a>=3&&h===a-1);r(u?n:t[(o?h-1:h)%t.length],"bath",h?`Bathroom ${h+1}`:"Primary Bath")}c&&r(n,"half","Powder Room"),i.office&&r(n,"office","Home Office");let l=s||e[e.length-1];return i.gameRoom&&r(l,"game","Game Room"),i.theater&&r(l,"theater","Home Theater"),r(s||n,"utility","Utility Room"),{levels:e,base:s}}var Lu=["living","kitchen","dining"];function hy(i,e,t,n){let s=[],r=[],o=h=>h.reduce((u,d)=>u+Bi[d.type][0]+dn,0);t&&r.push({type:"stair",name:"Stair"}),e&&s.push({type:"entry",name:"Entry"});let a=[],c=n==="open"?["kitchen","dining","living"]:["kitchen"];for(let h of c)r.push(...i.filter(u=>u.type===h));for(let h of i)c.includes(h.type)||(h.type==="living"?s.push(h):a.push(h));a.sort((h,u)=>Bi[u.type][0]-Bi[h.type][0]);for(let h of a)(o(s)<=o(r)?s:r).push(h);let l=h=>h.some(u=>u.type!=="stair"&&u.type!=="entry");if(l(s)||s.push({type:e===null?"storage":"loft",name:e===null?"Storage":"Loft"}),l(r)||r.push({type:e===null?"storage":"loft",name:e===null?"Storage 2":"Sitting Area"}),e){let h=s.shift();s.splice(1,0,h)}if(n==="main"&&!t){let h=u=>u.type==="primary"||u.name==="Primary Bath"?9:u.type==="bed"||u.type==="bath"?0:u.type==="entry"?4:5;s.sort((u,d)=>h(u)-h(d)),r.sort((u,d)=>h(u)-h(d))}return{front:s,rear:r}}var Uo=(i,e,t)=>`${i}|${e?"f":"r"}|${t.map(n=>n.name).join(",")}`;function Nu(i,e,t){let n=e-dn*(i.length-1),s=i.reduce((a,c)=>a+Bi[c.type][0],0);if(s>n+1e-6)return!1;let r=i.reduce((a,c)=>a+Bi[c.type][1],0)||1;for(let a of i)a.min=Bi[a.type][0],a.w=a.min+(n-s)*Bi[a.type][1]/r;if(t?.length===i.length){i.forEach((h,u)=>{h.w=h.type==="stair"?hr:Math.max(h.min,t[u]*n)});let a=i.reduce((h,u)=>h+u.w,0)-n,c=i.reduce((h,u)=>h+(u.type==="stair"?0:u.w-u.min),0),l=i.filter(h=>h.type!=="stair");for(let h of l)h.w-=a>0?a*(h.w-h.min)/c:a/l.length}let o=Ce;for(let a of i)a.x0=o,a.x1=o+a.w,o=a.x1+dn;return!0}function Uu(i){let e=i.ceiling*.3048,t=e+Zt,n=i.stories>1||i.basement,s=Math.round(t/.18);s%2&&s++;let r=s/2-1,a=2*(n?Math.max(2.9,r*di+.95):2.9)+No+2*dn+2*Ce,c=i.sqft*cy/i.stories,l=Math.max(a,Math.min(15,Math.sqrt(c/({wide:1.9,compact:1}[i.shape]||1.35)))),h=c/l,u=l-2*Ce-2*dn-No,d=2.6,p=n?r*di+.95:2.6,g=Math.max(d,Math.min(u-p,u/2+(i.adjust?.hall||0))),x=u-g,{levels:m,base:f}=ly(i),w=[],M=(y,C,P)=>{let S=hy(y,C<0?null:C===0,n,i.layout),I=i.adjust?.rows||{};return!Nu(S.front,h-2*Ce,I[Uo(C,!0,S.front)])||!Nu(S.rear,h-2*Ce,I[Uo(C,!1,S.rear)])?!1:(w.push({name:P,z:C*t,i:C,...S}),!0)};if(f&&!M(f,-1,"Basement"))return null;for(let y=0;y<m.length;y++)if(!M(m[y],y,`Level ${y+1}`))return null;return{W:h,D:l,H:t,ceil:e,rdF:g,rdR:x,hallRange:[d-u/2,u/2-p],storeys:w,hasStair:n,n:s,m:r}}function pi(i){let e=Uu(i);if(!e){let N=i.sqft;for(;N<4e4&&!Uu({...i,sqft:N});)N+=50;return{ok:!1,needSqft:N}}let{W:t,D:n,H:s,ceil:r,rdF:o,rdR:a,storeys:c,hasStair:l,n:h,m:u}=e,d=i.basement?1:0,p=[],g=[],x=Ce,m=Ce+o,f=m+dn,w=f+No,M=w+dn,y=n-Ce,C=ht[`${i.exterior}_${i.sidingColor}`]?`${i.exterior}_${i.sidingColor}`:i.exterior,P=i.stories-1,S=(N,H,$,z,Y={})=>{let xe={c:N,name:H,st:$,parts:z,voids:[],props:{},...Y};return p.push(xe),xe},I=i.homeType==="modern",_=i.accent&&i.accent!=="none"&&i.accentMat!==i.exterior?i.accent:null,b=N=>_==="front"||_==="first"&&N?i.accentMat:C,v=_==="base"?.95:0,A=(N,H,$,z,Y,xe,V,se,le,ce,ee=0)=>{let Se=Ce-.05,Fe=$==="x",L=le<0,oe=(W,te,me)=>Fe?Pe(z,Y+W,V,xe,te,se,me):Pe(z+W,Y,V,te,xe,se,me);return ee?S("IfcWall",N,H,[{...oe(0,Se,i.accentMat),h:ee},{...oe(0,Se,ce),z:V+ee,h:se-ee},oe(Se,.05,"drywall")],{axis:$,mat:ce,outer:le,low:ee,box:{x:z,y:Y,z:V,w:xe,d:Ce,h:se},pre:"SOLIDWALL",props:{IsExternal:!0}}):S("IfcWall",N,H,L?[oe(0,Se,ce),oe(Se,.05,"drywall")]:[oe(0,.05,"drywall"),oe(.05,Se,ce)],{axis:$,mat:ce,outer:le,box:Fe?{x:z,y:Y,z:V,w:xe,d:Ce,h:se}:{x:z,y:Y,z:V,w:Ce,d:xe,h:se},pre:"SOLIDWALL",props:{IsExternal:!0}})},R=(N,H,$,z,Y,xe,V,se=r,le=dn)=>{let ce=$==="x"?Pe(z,Y,V,xe,le,se,"drywall"):Pe(z,Y,V,le,xe,se,"drywall");return S("IfcWall",N,H,[ce],{axis:$,mat:"drywall",box:ce,pre:"PARTITIONING",props:{IsExternal:!1}})},O=(N,H,$,z,Y)=>{let xe=N.box,V=N.axis==="x"?{x:H,y:xe.y,z:$,w:z,d:xe.d,h:Y}:{x:xe.x,y:H,z:$,w:xe.w,d:z,h:Y};return N.voids.push(V),V},F=(N,H)=>($,z,Y,xe,V,se,le)=>{let ce=N.axis==="x"?H.y+H.d/2:H.x+H.w/2;return N.axis==="x"?Pe(H.x+$,ce+z-V/2,H.z+Y,xe,V,se,le):Pe(ce+z-V/2,H.y+$,H.z+Y,V,xe,se,le)},B=(N,H,$,z,Y,xe,V)=>{let se=O(N,H,$,z,Y),le=F(N,se),ce=.06,ee=N.outer;se.kind=V?"bay":"window";let ye=[];if(V){let Se=ee*.5;ye.push(le(0,Se,0,z,ce,.08,"trim"),le(0,Se,Y-.08,z,ce,.08,"trim"),le(.04,Se,.08,z-.08,.02,Y-.16,"glass"));for(let Fe of[0,z/3-ce/2,2*z/3-ce/2,z-ce])ye.push(le(Fe,Se,.08,ce,ce,Y-.16,"trim"));ye.push(le(0,Se/2,-.06,z,.56,.06,"trim"),le(0,Se/2,Y,z,.56,.06,"trim")),ye.push(le(0,Se/2,0,.02,.44,Y,"glass"),le(z-.02,Se/2,0,.02,.44,Y,"glass"))}else ye.push(le(0,0,0,z,.1,ce,"trim"),le(0,0,Y-ce,z,.1,ce,"trim"),le(0,0,ce,ce,.1,Y-2*ce,"trim"),le(z-ce,0,ce,ce,.1,Y-2*ce,"trim")),ye.push(le(ce,0,ce,z-2*ce,.02,Y-2*ce,"glass")),/hung/.test(i.windows)&&ye.push(le(ce,0,Y/2-.025,z-2*ce,.06,.05,"trim")),i.windows==="double-hung"&&ye.push(le(z/2-.012,0,ce,.024,.035,Y-2*ce,"trim")),i.windows==="casement"&&ye.push(le(z/2-.03,0,ce,.06,.06,Y-2*ce,"trim"));if(i.trim&&!V){let Fe=ee*.11;ye.push(le(-.09,Fe,-.09,z+2*.09,.03,.09,"trim"),le(-.09,Fe,Y,z+2*.09,.03,.09*1.3,"trim"),le(-.09,Fe,0,.09,.03,Y,"trim"),le(z,Fe,0,.09,.03,Y,"trim"))}se.fill=S("IfcWindow",xe,N.st,ye,{pre:"WINDOW",size:[z,Y],props:{IsExternal:!0,WindowStyle:i.windows}})},Z=(N,H,$,z,Y,xe,V)=>{let se=O(N,H,$,z,Y);if(Object.assign(se,{kind:V,hinge:"lo",side:V==="entry"?1:N.swing||1}),V==="opening")return;let le=F(N,se),ce=.05,ee=[le(0,0,0,ce,.14,Y,"trim"),le(z-ce,0,0,ce,.14,Y,"trim"),le(ce,0,Y-ce,z-2*ce,.14,ce,"trim")];if(V==="slider")ee.push(le(ce,.03,.03,z/2,.03,Y-.1,"glass"),le(z/2-.03,0,0,.06,.08,Y-ce,"trim"));else if(V==="garage")for(let ye=0;ye<4;ye++)ee.push(le(ce,0,ye*(Y-ce)/4,z-2*ce,.05,(Y-ce)/4-.015,"trim"));else{let ye=V==="entry"?1:N.swing||1,Se=z-2*ce,Fe=N.box,L=N.axis==="x",oe=ye>0?(L?Fe.d:Fe.w)/2:-(L?Fe.d:Fe.w)/2-Se,W=V==="entry"?ht[`entry_${i.doorColor}`]?`entry_${i.doorColor}`:"entry":"door",te=L?se.y+se.d/2:se.x+se.w/2;ee.push(L?Pe(se.x+ce,te+oe,$,.04,Se,Y-ce,W):Pe(te+oe,se.y+ce,$,Se,.04,Y-ce,W))}se.fill=S("IfcDoor",xe,N.st,ee,{pre:V==="garage"?"GATE":"DOOR",size:[z,Y],props:{IsExternal:V!=="int"}})},U=[0,3.8,6.3,9.3,12.3][i.garage],K=Math.max(6.4,w+.5),X=i.porch||{craftsman:"front",colonial:"portico",mediterranean:"portico"}[i.homeType]||"stoop",re=X==="front"||X==="wrap"?2.4:1.6,be=X==="wrap"?re:0,Ee=null,j=t/2,ge=null;c.forEach((N,H)=>{let $=N.z,z=N.i<0,Y=N.i===0,xe=z?"concrete":C,V=A(`${N.name} front wall`,H,"x",0,0,t,$,s,-1,z?xe:b(Y),Y?v:0),se=A(`${N.name} rear wall`,H,"x",0,y,t,$,s,1,xe),le=A(`${N.name} left wall`,H,"y",0,Ce,n-2*Ce,$,s,-1,xe),ce=A(`${N.name} right wall`,H,"y",t-Ce,Ce,n-2*Ce,$,s,1,xe),ee=S("IfcSlab",`${N.name} floor`,H,H===0?[Pe(Ce,Ce,$-Zt,t-2*Ce,n-2*Ce,Zt,"concrete")]:[Pe(Ce,Ce,$-Zt,t-2*Ce,n-2*Ce,.016,"drywall"),Pe(Ce,Ce,$-Zt+.016,t-2*Ce,n-2*Ce,Zt-.016,"concrete")],{axis:"z",mat:"concrete",pre:H===0?"BASESLAB":"FLOOR"});ee.box=Pe(Ce,Ce,$-Zt,t-2*Ce,n-2*Ce,Zt),l&&H>0&&ee.voids.push({x:Ce,y:M-dn,z:$-Zt,w:hr,d:y-M+dn,h:Zt});let ye=Math.min(2.15,r-.2),Se=I||i.windows==="picture",Fe=(oe,W,te,me,ne,fe)=>{if(z||["utility","stair","theater","entry","storage"].includes(me))return;let ae=te-W;if(fe||me==="bath"||me==="half"){let nt=Math.min(.7,ae-.4);nt>.35&&B(oe,W+(ae-nt)/2,$+ye-.65,nt,.65,`${ne} window`);return}let pe=Se?1.7:1.1,ve=Math.max(1,Math.floor(ae/(pe+1.5)));if(pe=Math.min(pe,ae/ve-.5),pe<.45)return;let Be=me==="kitchen"?1:Se?1.75:1.35;if(i.windows==="bay"&&Y&&oe===V&&me==="living"){let nt=Math.min(2.4,ae-.6);B(oe,W+(ae-nt)/2,$+.55,nt,ye-.55,`${ne} bay window`,!0);return}for(let nt=0;nt<ve;nt++)B(oe,W+(nt+.5)*ae/ve-pe/2,$+ye-Be,pe,Be,`${ne} window ${nt+1}`)};for(let[oe,W]of[[N.front,!0],[N.rear,!1]]){let te=W?o:a,me=W?x:M,ne=W?m:y,fe=W?m:w;oe.forEach((ae,pe)=>{let ve=["bath","half","utility"].includes(ae.type),Be=ae.name,tt=pe===oe.length-1,nt=i.layout==="open"&&Y&&Lu.includes(ae.type)&&Lu.includes(oe[pe+1]?.type);if(pe<oe.length-1&&!nt&&R(`${N.name} partition ${Be}`,H,"y",ae.x1,W?me:fe,te+dn,$),ae.type!=="stair"&&ae.type!=="entry"){let Tt=R(`${Be} hall wall`,H,"x",ae.x0,fe,ae.w,$);Tt.swing=W?-1:1;let Nn=["living","kitchen","dining","loft"].includes(ae.type),Is=Nn?Math.min(1.8,ae.w-.8):.86;Z(Tt,ae.x1-Is-.1,$,Is,Math.min(2.08,r-.1),`${Be} door`,Nn?"opening":"int")}let mt=W?V:se;Y&&ae.type==="entry"?(j=(ae.x0+ae.x1)/2,Z(mt,j-.5,$,1,2.13,"Front door","entry")):Y&&ae.type==="kitchen"?(Ee={x:ae.x1-1.8-.15,w:1.8},Z(mt,Ee.x,$,1.8,2.08,"Patio door","slider"),ae.w>3.9&&B(mt,ae.x0+.75,$+ye-1,Math.min(1.2,ae.w-3),1,"Kitchen window")):Fe(mt,ae.x0,ae.x1,ae.type,Be);let Mt=!ve&&ae.type!=="kitchen";tt&&Mt&&Fe(ce,me,ne,ae.type,`${Be} side`),pe===0&&Mt&&!(Y&&U)&&Fe(le,me,ne,ae.type,`${Be} side`);let Xt=z||ae.type==="utility"?ae.type==="utility"?"concrete":"floor_"+i.flooring:ve?"floor_tile":"floor_"+i.flooring;ae.type==="stair"&&H>0||S("IfcCovering",`${Be} floor finish`,H,[Pe(ae.x0,me,$,ae.w,te,.012,Xt)],{pre:"FLOORING",mat:Xt});let ut={name:Be,type:ae.type,st:H,x0:ae.x0,x1:ae.x1,y0:me,y1:ne,z:$,h:r,area:ae.w*te};g.push(ut),Re(ut,W,H),ae.type==="utility"&&(ge={...ut,front:W}),ae.type!=="stair"&&S("IfcLightFixture",`${Be} light`,H,[Fi((ae.x0+ae.x1)/2,(me+ne)/2,$+r-.07,.17,.07,"light")],{pre:"POINTSOURCE",props:{SmartControl:i.smartLighting}})})}S("IfcCovering",`${N.name} hall floor finish`,H,[Pe(Ce,m,$,t-2*Ce,M-m,.011,"floor_"+i.flooring)],{pre:"FLOORING",mat:"floor_"+i.flooring}),g.push({name:`${N.name} Hall`,type:"hall",st:H,x0:Ce,x1:t-Ce,y0:f,y1:w,z:$,h:r,area:(t-2*Ce)*No});let L=(f+w)/2;Y&&U?Z(le,L-.45,$,.9,2.05,"Garage entry door","int"):z||B(le,L-.35,$+ye-1.2,.7,1.2,`${N.name} hall window left`),z||B(ce,L-.35,$+ye-1.2,.7,1.2,`${N.name} hall window right`);for(let oe=1;oe<=Math.max(1,Math.round(t/6));oe++)S("IfcLightFixture",`${N.name} hall light ${oe}`,H,[Fi(oe*t/(Math.max(1,Math.round(t/6))+1),L,$+r-.07,.14,.07,"light")],{pre:"POINTSOURCE",props:{SmartControl:i.smartLighting}});if(l){let oe=Ce,W=(hr-.1)/2,te=s/h,me=M,ne=me+u*di;if(N.i<P){let ae=[];for(let pe=1;pe<=u;pe++){let ve=Math.min(.22,pe*te);ae.push(Pe(oe,me+(pe-1)*di,$+pe*te-ve,W,di,ve,"timber"))}ae.push(Pe(oe,ne,$+(u+1)*te-.22,hr,y-ne,.22,"timber"));for(let pe=1;pe<=u;pe++)ae.push(Pe(oe+W+.1,ne-pe*di,$+(u+1+pe)*te-.22,W,di,.22,"timber"));S("IfcStair",`Stair ${N.name} to ${c[H+1].name}`,H,ae,{pre:"HALF_TURN_STAIR",props:{NumberOfRiser:h,RiserHeight:+te.toFixed(4),TreadLength:di}}),R(`${N.name} stair spine`,H,"y",oe+W,me,ne-me,$,s,.1)}else{let ae=(ve,Be)=>S("IfcRailing",ve,H,[{...Be,z:$+.95,h:.06,m:"timber"},...pe(Be)],{pre:"GUARDRAIL"}),pe=ve=>{let Be=[],tt=ve.w>ve.d,nt=tt?ve.w:ve.d,mt=Math.ceil(nt/.14);for(let Mt=0;Mt<=mt;Mt++){let Xt=Mt*(nt-.03)/mt;Be.push(Pe(tt?ve.x+Xt:ve.x+.015,tt?ve.y+.015:ve.y+Xt,$,.03,.03,.95,"black"))}return Be};ae(`${N.name} stair guard`,{s:"box",x:oe,y:me-.06,w:W+.05,d:.06}),ae(`${N.name} stair centre guard`,{s:"box",x:oe+W+.02,y:me,w:.06,d:ne-me})}}});function Re(N,H,$){let z=N.x1-N.x0,Y=N.y1-N.y0,xe=N.z+.012,V=(ee,ye,Se,Fe,L,oe,W)=>Pe(N.x0+ee,H?N.y0+ye:N.y1-ye-L,xe+Se,Fe,L,oe,W),se=(ee,ye,Se="USERDEFINED")=>S("IfcFurniture",`${N.name} ${ee}`,$,ye,{pre:Se,tag:ee}),le=(ee,ye,Se)=>S("IfcSanitaryTerminal",`${N.name} ${ee}`,$,ye,{pre:Se}),ce="top_"+i.countertops;if(N.type==="primary"||N.type==="bed"){let ee=N.type==="primary"?1.93:z>3?1.52:1,ye=Math.max(.1,(z-ee)/2);se("bed",[V(ye,.08,0,ee,.08,1,"timber"),V(ye,.16,.05,ee,2,.25,"timber"),V(ye+.03,.16,.3,ee-.06,1.97,.25,"linen"),V(ye+.12,.2,.55,ee-.24,.4,.12,"porcelain")],"BED"),ye>.6&&se("nightstand",[V(ye-.52,.08,0,.45,.4,.55,"timber")],"TABLE")}else if(N.type==="living"||N.type==="loft"){let ee=Math.min(2.1,z-.8);se("sofa",[V((z-ee)/2,.35,.08,ee,.9,.35,"fabric"),V((z-ee)/2,.35,.43,ee,.22,.42,"fabric"),V((z-ee)/2,.57,.43,.18,.68,.2,"fabric"),V((z+ee)/2-.18,.57,.43,.18,.68,.2,"fabric")],"SOFA"),se("coffee table",[V(z/2-.5,1.6,.36,1,.5,.05,"timber"),V(z/2-.42,1.68,0,.84,.34,.36,"black")],"TABLE")}else if(N.type==="dining"){let ee=Math.min(1.8,z-1.4),ye=(z-ee)/2,Se=Y/2-.45,Fe=[V(ye,Se,.71,ee,.9,.04,"timber"),V(ye+.15,Se+.4,0,.1,.1,.71,"timber"),V(ye+ee-.25,Se+.4,0,.1,.1,.71,"timber")];se("table",Fe,"TABLE");let L=[];for(let oe=0;oe<Math.max(1,Math.floor(ee/.6));oe++)for(let W of[-.42,.92])L.push(V(ye+.1+oe*.6,Se+W,0,.42,.4,.45,"fabric"));se("chairs",L,"CHAIR")}else if(N.type==="kitchen"){let ee=Y-.95-.85;se("base cabinets",[V(0,.05,.1,.6,ee,.77,"cabinet"),V(0,.05,0,.53,ee,.1,"black")]),se("countertop",[V(0,.02,.87,.64,ee+.03,.04,ce)]),p[p.length-1].props.Countertop=i.countertops,se("wall cabinets",[V(0,.3,1.45,.35,ee-.3,.75,"cabinet")]),S("IfcElectricAppliance","Refrigerator",$,[V(0,ee+.1,0,.75,.8,1.78,"steel")],{pre:"REFRIGERATOR"}),le("sink",[V(.12,.05+ee*.35,.905,.4,.6,.012,"steel")],"SINK"),z>3.7&&Y>3.4&&se("island",[V(1.65,Y/2-.75,0,.75,1.4,.87,"cabinet"),V(1.6,Y/2-.8,.87,.9,1.5,.04,ce)])}else if(N.type==="bath"||N.type==="half")N.type==="bath"&&le("tub",[V(.02,.02,0,Math.min(1.65,z-.04),.75,.12,"porcelain"),V(.02,.02,.12,Math.min(1.65,z-.04),.07,.4,"porcelain"),V(.02,.7,.12,Math.min(1.65,z-.04),.07,.4,"porcelain"),V(.02,.09,.12,.07,.61,.4,"porcelain"),V(Math.min(1.67,z-.02)-.07,.09,.12,.07,.61,.4,"porcelain")],"BATH"),le("toilet",[V(.02,1,.38,.2,.42,.38,"porcelain"),V(.2,1.03,0,.46,.36,.42,"porcelain")],"TOILETPAN"),le("vanity",[V(0,1.65,0,.5,.75,.82,"cabinet"),V(0,1.63,.82,.52,.79,.04,"top_quartz"),V(.1,1.82,.86,.34,.42,.02,"porcelain")],"WASHHANDBASIN");else if(N.type==="office"){let ee=Math.min(1.5,z-.4);se("desk",[V(.15,.1,.7,ee,.7,.04,"timber"),V(.15,.1,0,.05,.7,.7,"black"),V(.1+ee,.1,0,.05,.7,.7,"black"),V(.15+ee/2-.3,.2,.78,.6,.03,.36,"black")],"DESK"),se("chair",[V(.15+ee/2-.25,.95,.4,.5,.5,.1,"fabric"),V(.15+ee/2-.25,1.4,.5,.5,.07,.5,"fabric"),V(.12+ee/2,1.15,0,.06,.06,.4,"black")],"CHAIR")}else if(N.type==="game"){let ee=Math.min(2.4,z-1.2),ye=Y/2-.65;se("billiard table",[V((z-ee)/2,ye,.55,ee,1.3,.25,"timber"),V((z-ee)/2+.1,ye+.1,.8,ee-.2,1.1,.01,"felt"),V((z-ee)/2+.1,ye+.15,0,.14,1,.55,"timber"),V((z+ee)/2-.24,ye+.15,0,.14,1,.55,"timber")],"TABLE")}else if(N.type==="theater"){let ee=Math.min(3,z-.8);S("IfcAudioVisualAppliance","Theater screen",$,[V((z-ee)/2,.02,.8,ee,.05,Math.min(1.5,ee*.5625),"black")],{pre:"DISPLAY"});let ye=[];for(let Se=0;Se<Math.floor(ee/.8);Se++){let Fe=(z-ee)/2+Se*.8+.1;ye.push(V(Fe,Y-1.75,0,.65,.65,.42,"fabric"),V(Fe,Y-1.15,0,.65,.15,.95,"fabric"))}se("seating",ye,"CHAIR")}}{let N=ge,H=N.z+.012,$=N.x1-N.x0,z=N.st,Y=(L,oe,W,te,me,ne,fe)=>Pe(N.x0+L,N.front?N.y0+oe:N.y1-oe-me,H+W,te,me,ne,fe),xe=(L,oe,W,te,me,ne)=>Fi(N.x0+L,N.front?N.y0+oe:N.y1-oe,H+te,W,me,ne),V=i.electrical,se={100:.6,150:.75,200:.9,400:1.1}[V];S("IfcElectricDistributionBoard",`${V} A electrical panel`,z,[Y(0,1.6,1.75-se,.11,V===400?.6:.37,se,"grey")],{pre:"DISTRIBUTIONBOARD",props:{RatedCurrentAmps:V,NominalVoltage:"120/240 V"}});let le=i.waterHeater,ce={tank:"Tank water heater",tankless:"Tankless water heater","heat-pump":"Heat pump water heater",solar:"Solar water heater tank"},ee=le==="tankless"?[Y(.15,0,1.1,.45,.25,.7,"trim")]:le==="heat-pump"?[xe(.4,.4,.29,0,1.25,"trim"),xe(.4,.4,.3,1.25,.4,"grey")]:[xe(.4,.4,.28,0,1.45,"trim"),xe(.4,.4,.05,1.45,.4,"steel")];S("IfcBoiler",ce[le],z,ee,{pre:"WATER",props:{WaterHeaterType:le}});let ye=i.hvac,Se=$-.75,Fe={central:"Gas furnace","heat-pump":"Air handler","mini-split":"Branch box",radiant:"Radiant boiler and manifold"}[ye];if(S("IfcUnitaryEquipment",Fe,z,[ye==="mini-split"||ye==="radiant"?Y(Se,0,.9,.6,.3,.8,"grey"):Y(Se,.1,0,.6,.7,1.4,"grey")],{pre:ye==="radiant"?"USERDEFINED":"AIRHANDLER",tag:Fe,props:{HVACSystem:ye}}),ye!=="radiant"&&S("IfcUnitaryEquipment",ye==="central"?"Condenser":"Outdoor heat pump unit",i.basement?1:0,[Pe(t+.5,n*(be?.82:.25),-.15,.85,.85,.08,"concrete"),Pe(t+.55,n*(be?.82:.25)+.05,-.07,.75,.75,.8,"grey")],{pre:"AIRCONDITIONINGUNIT",props:{HVACSystem:ye}}),ye==="mini-split")for(let L of g.filter(oe=>["living","primary","bed","office","loft"].includes(oe.type)))S("IfcUnitaryEquipment",`${L.name} wall unit`,L.st,[Pe(L.x0,(L.y0+L.y1)/2-.42,L.z+2,.22,.85,.28,"trim")],{pre:"SPLITSYSTEM"})}i.smartThermostat&&S("IfcController","Smart thermostat",d,[Pe(j+1.2>t-1?t/2:t*.6,w-.025,1.45,.1,.025,.1,"black")],{pre:"PROGRAMMABLE"}),i.security&&(S("IfcAudioVisualAppliance","Front security camera",d,[Pe(j+.75,-.16,2.35,.09,.16,.09,"black")],{pre:"CAMERA"}),S("IfcAudioVisualAppliance","Rear security camera",d,[Pe(Ee.x-.2,n,2.35,.09,.16,.09,"black")],{pre:"CAMERA"}),S("IfcController","Security keypad",d,[Pe(j-.8,Ce,1.35,.14,.025,.18,"black")],{pre:"PROGRAMMABLE"}));let we=i.basement?c[0].z:0,de=i.basement?Zt:.66,_e=(N,H,$,z,Y,xe,V)=>{let se=z>Y,le=.5,ce=se?$+Y/2:H+z/2;S("IfcWall",`${N} foundation wall`,i.basement&&xe<0?0:d,[Pe(H,$,xe-V,z,Y,V,"concrete")],{pre:"SOLIDWALL",mat:"concrete",foundation:!0,props:{IsExternal:!0}}),S("IfcFooting",`${N} strip footing`,i.basement&&xe<0?0:d,[se?Pe(H-.15,ce-le/2,xe-V-.25,z+.3,le,.25,"concrete"):Pe(ce-le/2,$+.15,xe-V-.25,le,Y-.3,.25,"concrete")],{pre:"STRIP_FOOTING",mat:"concrete"})};_e("Front",0,0,t,Ce,we,de),_e("Rear",0,y,t,Ce,we,de),_e("Left",0,Ce,Ce,n-2*Ce,we,de),_e("Right",t-Ce,Ce,Ce,n-2*Ce,we,de),S("IfcFooting","Hall bearing footing front",0,[Pe(Ce,m+dn/2-.25,we-Zt-.25,t-2*Ce,.5,.25,"concrete")],{pre:"STRIP_FOOTING",mat:"concrete"}),S("IfcFooting","Hall bearing footing rear",0,[Pe(Ce,w+dn/2-.25,we-Zt-.25,t-2*Ce,.5,.25,"concrete")],{pre:"STRIP_FOOTING",mat:"concrete"}),U&&(_e("Garage front",-U,0,U,Ce,0,.66),_e("Garage rear",-U,K-Ce,U,Ce,0,.66),_e("Garage left",-U,Ce,Ce,K-2*Ce,0,.66));let Ae=i.stories*s,ze=c.length,q=I||i.roof==="flat",Te="roof_"+i.roof;S("IfcSlab","Top ceiling",ze,[Pe(Ce,Ce,Ae-Zt,t-2*Ce,n-2*Ce,Zt,"drywall")],{pre:"ROOF",mat:"drywall"});let k=q?"flat":{ranch:"hip",mediterranean:"hip",colonial:"gable",craftsman:"gable"}[i.homeType],$e={ranch:.33,mediterranean:.36,colonial:.67,craftsman:.45}[i.homeType]||0,He={craftsman:.7,ranch:.6,mediterranean:.5}[i.homeType]??.35,Ye=Ae;if(k==="flat")S("IfcRoof","Flat roof",ze,[Pe(Ce,Ce,Ae,t-2*Ce,n-2*Ce,.12,Te)],{pre:"FLAT_ROOF"}),[["front",0,0,t,Ce],["rear",0,y,t,Ce],["left",0,Ce,Ce,n-2*Ce],["right",t-Ce,Ce,Ce,n-2*Ce]].forEach(([N,H,$,z,Y])=>S("IfcWall",`Parapet ${N}`,ze,[Pe(H,$,Ae,z,Y,.45,C),Pe(H-(N==="left"?.03:0),$-(N==="front"?.03:0),Ae+.45,z+(N==="left"||N==="right"?.03:0),Y+(N==="front"||N==="rear"?.03:0),.05,"grey")],{pre:"PARAPET",mat:C})),Ye=Ae+.5;else{let H=-He,$=t+He,z=-He,Y=n+He,xe=k==="gable"?(Y-z)/2:Math.min($-H,Y-z)/2,V=xe*$e,se=Ae+.16+V;Ye=se;let le,ce,ee=[[H,z,Ae],[$,z,Ae],[$,Y,Ae],[H,Y,Ae],[H,z,Ae+.16],[$,z,Ae+.16],[$,Y,Ae+.16],[H,Y,Ae+.16]],ye=[[3,2,1,0],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];if(k==="gable"){let Se=(z+Y)/2;le=[...ee,[H,Se,se],[$,Se,se]],ce=[...ye,[4,5,9,8],[6,7,8,9],[5,6,9],[7,4,8]]}else if($-H>=Y-z+.01){let Se=(z+Y)/2;le=[...ee,[H+xe,Se,se],[$-xe,Se,se]],ce=[...ye,[4,5,9,8],[6,7,8,9],[5,6,9],[7,4,8]]}else if(Y-z>=$-H+.01){let Se=(H+$)/2;le=[...ee,[Se,z+xe,se],[Se,Y-xe,se]],ce=[...ye,[4,5,8],[5,6,9,8],[6,7,9],[7,4,8,9]]}else le=[...ee,[(H+$)/2,(z+Y)/2,se]],ce=[...ye,[4,5,8],[5,6,8],[6,7,8],[7,4,8]];if(S("IfcRoof",k==="gable"?"Gable roof":"Hip roof",ze,[{s:"mesh",v:le,f:ce,m:Te}],{pre:k==="gable"?"GABLE_ROOF":"HIP_ROOF"}),k==="gable")for(let[Se,Fe,L]of[["left",H-.03,H],["right",$,$+.03]]){let oe=(z+Y)/2,W=xe-.45,te=Ae+.16+.04,me=te+W*$e,ne=fe=>[[fe,oe-W,te],[fe,oe+W,te],[fe,oe,me]];S("IfcCovering",`Gable end ${Se}`,ze,[{s:"mesh",v:[...ne(Fe),...ne(L)],f:[[0,2,1],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]],m:C}],{pre:"CLADDING",mat:C})}}if(i.waterHeater==="solar"){let N=Math.min(3,Math.max(1,Math.floor((t-3)/1.3)));for(let H=0;H<N;H++){let $=t/2-N*.6+H*1.2,z=$+1.1,Y=q?-.4:$e,xe=q?n/2:n+He-2.3,V=q?n/2+1.7:n+He-.7,se=ce=>q?Ae+.95+(ce-xe)*Y:Ae+.16+(n+He-ce)*Y+.06,le=ce=>[[$,xe,se(xe)+ce],[z,xe,se(xe)+ce],[z,V,se(V)+ce],[$,V,se(V)+ce]];S("IfcSolarDevice",`Solar thermal collector ${H+1}`,ze,[{s:"mesh",v:[...le(0),...le(.08)],f:[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],m:"solar"}],{pre:"SOLARCOLLECTOR"})}}if(i.dormers&&(k==="gable"||k==="hip"&&t>n+1)){let N=V=>Ae+.16+(V+He)*$e,$=N(.9),z=Math.min(1.25,N(n/2)-$-.55),Y=1.5,xe=k==="hip"?t-n*.8:t;if(z>.65&&xe>i.dormers*1.9)for(let V=0;V<i.dormers;V++){let se=t/2+(V-(i.dormers-1)/2)*xe/i.dormers,le=se-Y/2,ce=`Dormer ${V+1}`,ee=.15,ye=$+z+(Y/2+ee)*.6,Se=.9+(ye-$+.1)/$e;S("IfcWall",`${ce} walls`,ze,[Pe(le,.9,$-.25,Y,(z+.25)/$e,z+.25,C)],{pre:"SOLIDWALL",mat:C,props:{IsExternal:!0}});let Fe=pe=>{let ve=[[se+pe*(Y/2+ee),.9-ee,$+z],[se,.9-ee,ye],[se,Se,ye],[se+pe*(Y/2+ee),Se,$+z]];return Du(pe<0?ve:[ve[1],ve[0],ve[3],ve[2]],Te,.08)};S("IfcRoof",`${ce} roof`,ze,[Fe(-1),Fe(1)],{pre:"GABLE_ROOF"});let L=pe=>[[le,pe,$+z-.02],[le+Y,pe,$+z-.02],[se,pe,ye-.13]];S("IfcCovering",`${ce} gable`,ze,[{s:"mesh",v:[...L(.9),...L(.9+.3)],f:[[0,1,2],[5,4,3],[0,3,4,1],[1,4,5,2],[2,5,3,0]],m:C}],{pre:"CLADDING",mat:C});let oe=.8,W=z-.2,te=se-oe/2,me=.9-.05,ne=$+.12,fe=.06,ae=(pe,ve,Be,tt,nt,mt=0)=>Pe(te+pe,me-mt,ne+ve,Be,.05+mt,tt,nt);S("IfcWindow",`${ce} window`,ze,[ae(0,0,oe,fe,"trim",.02),ae(0,W-fe,oe,fe,"trim",.02),ae(0,fe,fe,W-2*fe,"trim",.02),ae(oe-fe,fe,fe,W-2*fe,"trim",.02),ae(fe,fe,oe-2*fe,W-2*fe,"glass"),ae(fe,W/2-.02,oe-2*fe,.04,"trim",.01),ae(oe/2-.012,fe,.024,W-2*fe,"trim",.01)],{pre:"WINDOW",size:[oe,W],props:{IsExternal:!0,WindowStyle:"dormer"}})}}if(i.trim&&/^(vinyl|wood|stucco)/.test(C)){let z=Ae,Y=[];for(let[xe,V]of[[-.03,-.03],[t-.12,-.03],[-.03,n],[t-.12,n]])Y.push(Pe(xe,V,0,.12+.03,.03,z,"trim"));for(let[xe,V]of[[-.03,0],[t,0],[-.03,n-.12],[t,n-.12]])Y.push(Pe(xe,V,0,.03,.12,z,"trim"));S("IfcCovering","Corner boards",d,Y,{pre:"MOLDING",mat:"trim"});for(let xe=1;xe<=i.stories;xe++){let V=xe*s-(xe===i.stories?.26:.14);S("IfcCovering",xe===i.stories?"Frieze board":`Band board ${xe}`,d+xe-1,[Pe(-.03,-.03,V,t+2*.03,.03,.2,"trim"),Pe(-.03,n,V,t+2*.03,.03,.2,"trim"),Pe(-.03,0,V,.03,n,.2,"trim"),Pe(t,0,V,.03,n,.2,"trim")],{pre:"MOLDING",mat:"trim"})}}let Ue=fy(i,re),je=Ue?Math.max(1,Ue.dist):6,ke=Math.min(6,je),D=[[0,0,t,n]],E=[];if(U){let N=-U,H=2.75;S("IfcSlab","Garage slab",d,[Pe(N,0,-.15,U,K,.15,"concrete")],{pre:"BASESLAB",mat:"concrete"});let $=A("Garage front wall",d,"x",N,0,U,0,H,-1,b(!0),v);A("Garage rear wall",d,"x",N,K-Ce,U,0,H,1,C);let z=A("Garage left wall",d,"y",N,Ce,K-2*Ce,0,H,-1,C);B(z,K/2-.5,1.1,1,.9,"Garage window");let Y=i.garage===1?[2.7]:i.garage===2?[4.9]:i.garage===3?[4.9,2.6]:[4.9,4.9],xe=(U-Y.reduce((se,le)=>se+le,0))/(Y.length+1),V=N+xe;Y.forEach((se,le)=>{Z($,V,0,se,2.15,`Garage door ${le+1}`,"garage"),V+=se+xe}),S("IfcRoof","Garage roof",d,[Pe(N-.3,-.3,H,U+.3,K+.6,.2,Te)],{pre:"FLAT_ROOF",garageRoof:!0}),S("IfcLightFixture","Garage light",d,[Fi(N+U/2,K/2,H-.07,.2,.07,"light")],{pre:"POINTSOURCE",props:{SmartControl:i.smartLighting}}),g.push({name:`${i.garage}-Car Garage`,type:"garage",st:d,x0:N+Ce,x1:0,y0:Ce,y1:K-Ce,z:0,h:H,area:(U-Ce)*(K-2*Ce)}),S("IfcSlab","Driveway",d,[Pe(N+.3,-je,-.17,U-.6,je,.06,"concrete")],{pre:"PAVING",mat:"concrete"}),D.push([N,0,U,K])}if(i.shutters&&i.shutters!=="none")for(let N of[...p]){if(N.c!=="IfcWall"||!N.outer||!N.box||i.shutterSides!=="all"&&!(N.axis==="x"&&N.outer<0))continue;let H=N.axis==="x",$=H?N.box.x:N.box.y,z=$+(H?N.box.w:N.box.d),Y=N.voids.map(le=>({v:le,a:H?le.x:le.y,b:H?le.x+le.w:le.y+le.d})).sort((le,ce)=>le.a-ce.a),xe=H?N.outer<0?N.box.y:N.box.y+Ce:N.outer<0?N.box.x:N.box.x+Ce,V=i.trim?.09:0,se=ht[`shutter_${i.shutterColor}`]?`shutter_${i.shutterColor}`:"shutter_black";Y.forEach(({v:le,a:ce,b:ee},ye)=>{if(le.kind!=="window")return;let Se=ye?(ce-Y[ye-1].b)/2:ce-$-.13,Fe=ye<Y.length-1?(Y[ye+1].a-ee)/2:z-ee-.13,L=Math.min((ee-ce)/2,.45,Se-V-.02,Fe-V-.02),oe=le.h;if(L<.16)return;let W=.04,te=(ne,fe,ae,pe,ve)=>{let Be=N.outer<0?xe-ve:xe;return H?Pe(ne,Be,le.z+fe,ae,ve,pe,se):Pe(Be,ne,le.z+fe,ve,ae,pe,se)},me=ne=>{let ae=[te(ne,0,L,oe,.02)];if(i.shutters==="board"){let pe=Math.max(2,Math.round(L/.13));for(let ve=0;ve<pe;ve++)ae.push(te(ne+ve*L/pe+.004,0,L/pe-.008,oe,.032));return ae.push(te(ne+.01,oe*.14,L-.02,.08,.055),te(ne+.01,oe*.86-.08,L-.02,.08,.055)),ae}ae.push(te(ne,0,.05,oe,W),te(ne+L-.05,0,.05,oe,W),te(ne+.05,0,L-2*.05,.05,W),te(ne+.05,oe-.05,L-2*.05,.05,W),te(ne+.05,oe/2-.05/2,L-2*.05,.05,W));for(let[pe,ve]of[[.05,oe/2-.05/2],[oe/2+.05/2,oe-.05]])if(i.shutters==="panel")ve-pe>.1&&L>.2&&ae.push(te(ne+.05+.025,pe+.025,L-2*.05-.05,ve-pe-.05,.034));else{let Be=Math.max(1,Math.floor((ve-pe)/.055));for(let tt=0;tt<Be;tt++)ae.push(te(ne+.05,pe+tt*(ve-pe)/Be+.008,L-2*.05,.026,.034))}return ae};S("IfcShadingDevice",`${le.fill.name} shutters`,N.st,[...me(ce-V-L-.01),...me(ee+V+.01)],{pre:"SHUTTER",mat:se,props:{ShutterStyle:i.shutters}})})}{let N=i.homeType,H=X==="front"||X==="wrap",$=re,z=H?t+be:2.6,Y=H?0:Math.max(0,Math.min(t-z,j-z/2)),xe=be?n*.62:0,V=[Pe(Y,-$,-.15,z,$,.15,"concrete")];be&&V.push(Pe(t,0,-.15,be,xe,.15,"concrete")),S("IfcSlab","Front porch",d,V,{pre:"LANDING",mat:"concrete"}),ke-$>.3&&S("IfcSlab","Front walk",d,[Pe(j-.6,-ke,-.17,1.2,ke-$,.06,"concrete")],{pre:"PAVING",mat:"concrete"});let se=Du,le=i.columns||(N==="craftsman"?"tapered":"round"),ce=ht[i.accentMat]&&_?i.accentMat:"stone",ee=2.4,ye=(ne,fe,ae)=>{if(S("IfcFooting",`${ne} pad footing`,d,[Pe(fe-.3,ae-.3,-.91,.6,.6,.25,"concrete"),Pe(fe-.15,ae-.15,-.66,.3,.3,.51,"concrete")],{pre:"PAD_FOOTING",mat:"concrete"}),le==="round"){S("IfcColumn",ne,d,[Fi(fe,ae,0,.1,ee,"trim")],{pre:"COLUMN"});return}if(le==="square"){S("IfcColumn",ne,d,[Pe(fe-.09,ae-.09,0,.18,.18,ee,"trim"),Pe(fe-.12,ae-.12,0,.24,.24,.15,"trim"),Pe(fe-.12,ae-.12,ee-.1,.24,.24,.1,"trim")],{pre:"COLUMN"});return}S("IfcColumn",`${ne} pier`,d,[Pe(fe-.22,ae-.22,0,.44,.44,.9,ce),Pe(fe-.25,ae-.25,.9,.5,.5,.07,"concrete")],{pre:"COLUMN"});let pe=(ve,Be)=>[[fe-ve,ae-ve,Be],[fe+ve,ae-ve,Be],[fe+ve,ae+ve,Be],[fe-ve,ae+ve,Be]];S("IfcColumn",ne,d,[{s:"mesh",v:[...pe(.08,ee),...pe(.14,.97)],f:[[0,1,2,3],[7,6,5,4],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],m:"trim"}],{pre:"COLUMN"})},Se=[],Fe=(ne,fe,ae,pe)=>{let ve=Math.abs(ae-ne)>Math.abs(pe-fe),Be=ve?ae-ne:pe-fe;if(Be<.4)return;let tt=(Mt,Xt,Ln,ut,Ct)=>ve?Pe(ne+Mt,fe-ut/2,Xt,Ln,ut,Ct,"trim"):Pe(ne-ut/2,fe+Mt,Xt,ut,Ln,Ct,"trim"),nt=[tt(0,.87,Be,.08,.05),tt(0,.1,Be,.05,.05)],mt=Math.round(Be/.13);for(let Mt=1;Mt<mt;Mt++)nt.push(tt(Mt*Be/mt-.015,.15,.03,.03,.72));Se.push(nt)},L=le==="tapered"?.27:.17,oe=(ne,fe,ae)=>{let pe=0;for(let[ve,Be]of fe)ye(`${ne} ${++pe}`,...ae(ve,Be))};if(X==="portico"){oe("Porch column",[[Y+L,0],[Y+z-L,0]],ae=>[ae,-$+L]);let ne=.2,fe=ee+.18;if(S("IfcBeam","Porch beam",d,[Pe(Y,-$,ee,z,.18,.18,"trim"),Pe(Y,-$+.18,ee,.18,$-.18,.18,"trim"),Pe(Y+z-.18,-$+.18,ee,.18,$-.18,.18,"trim")],{pre:"BEAM"}),!q&&i.stories>1){let ae=Y-ne,pe=Y+z+ne,ve=-$-ne,Be=Y+z/2,tt=fe+(pe-ae)/2*.5;S("IfcRoof","Porch roof",d,[se([[ae,ve,fe+.12],[Be,ve,tt+.12],[Be,0,tt+.12],[ae,0,fe+.12]],Te),se([[Be,ve,tt+.12],[pe,ve,fe+.12],[pe,0,fe+.12],[Be,0,tt+.12]],Te)],{pre:"GABLE_ROOF"});let nt=mt=>[[ae+.2,mt,fe],[pe-.2,mt,fe],[Be,mt,tt-.1]];S("IfcCovering","Porch pediment",d,[{s:"mesh",v:[...nt(-$),...nt(-$+.06)],f:[[0,1,2],[5,4,3],[0,3,4,1],[1,4,5,2],[2,5,3,0]],m:"trim"}],{pre:"CLADDING",mat:"trim"})}else S("IfcRoof","Porch roof",d,[se([[Y-ne,-$-ne,fe+.12],[Y+z+ne,-$-ne,fe+.12],[Y+z+ne,0,fe+.2],[Y-ne,0,fe+.2]],Te)],{pre:"SHED_ROOF"});E.push([Y-ne,-$-ne,z+2*ne,$+ne])}else if(H){let fe=ee+.3,ae=Math.min(3.05,s-.02),pe=z,ve=-$-.25,Be=t+be+(be?.25:0),tt=Math.max(2,Math.round((z-2*L)/2.7)),nt=[];for(let ut=0;ut<=tt;ut++)nt.push(L+ut*(z-2*L)/tt);let mt=nt.reduce((ut,Ct,Tt)=>Math.abs(Ct-j)<Math.abs(nt[ut]-j)?Tt:ut,0);Math.abs(nt[mt]-j)<.85&&mt>0&&mt<tt&&(nt[mt]=j+(nt[mt]<j?-.85:.85));let Mt=0;for(let ut of nt)ye(`Porch column ${++Mt}`,ut,-$+L);if(i.porchRail){for(let ut=0;ut<tt;ut++){let Ct=nt[ut]+L-.05,Tt=nt[ut+1]-L+.05;Ct<j+.6&&Tt>j-.6?(Fe(Ct,-$+L,j-.7,-$+L),Fe(j+.7,-$+L,Tt,-$+L)):Fe(Ct,-$+L,Tt,-$+L)}Fe(L-.05,-$+2*L,L-.05,-.02)}let Xt=[Pe(0,-$,ee,z,.18,.2,"trim")];if(be){let ut=Math.max(1,Math.round((xe+$-2*L)/2.7)),Ct=[];for(let Tt=1;Tt<=ut;Tt++)Ct.push(-$+L+Tt*(xe+$-2*L)/ut);Ct.forEach(Tt=>ye(`Porch column ${++Mt}`,z-L,Tt)),i.porchRail&&[-$+L,...Ct].slice(0,-1).forEach((Tt,Nn)=>Fe(z-L,Tt+L-.05,z-L,Ct[Nn]-L+.05)),Xt.push(Pe(z-.18,-$+.18,ee,.18,xe+$-.18,.2,"trim"))}else i.porchRail&&Fe(z-L+.05,-$+2*L,z-L+.05,-.02);S("IfcBeam","Porch beam",d,Xt,{pre:"BEAM"});let Ln=[se(be?[[0,ve,fe],[Be,ve,fe],[t,0,ae],[0,0,ae]]:[[0,ve,fe],[t,ve,fe],[t,0,ae],[0,0,ae]],Te)];be&&Ln.push(se([[t,0,ae],[Be,ve,fe],[Be,xe+.25,fe],[t,xe+.25,ae]],Te)),S("IfcRoof","Porch roof",d,Ln,{pre:"SHED_ROOF"}),E.push([0,ve,Be,$+.25]),be&&E.push([t,0,be+.25,xe+.25])}Se.length&&Se.forEach((ne,fe)=>S("IfcRailing",`Porch railing ${fe+1}`,d,ne,{pre:"GUARDRAIL"}));let W=n,te=Math.min(t,6),me=Math.max(0,Math.min(t-te,Ee.x+Ee.w/2-te/2));if(i.deck){let ne=[];for(let fe=0;fe<Math.round(3.6/.15);fe++)ne.push(Pe(me,W+fe*.15,-.04,te,.142,.03,"timber"));ne.push(Pe(me,W,-.15,te,.1,.11,"timber"),Pe(me,W+3.5,-.15,te,.1,.11,"timber")),S("IfcSlab","Deck",d,ne,{pre:"FLOOR",mat:"timber"}),W+=3.6}if(i.patio){S("IfcSlab","Patio",d,[Pe(me,W,-.15,te,3.6,i.deck?.05:.14,"stone")],{pre:"PAVING",mat:"stone"});let ne=i.deck?-.1:-.01,fe=me+te/2;S("IfcFurniture","Patio table",d,[Fi(fe,W+1.9,ne+.7,.6,.04,"timber"),Fi(fe,W+1.9,ne,.05,.7,"black")],{pre:"TABLE"}),S("IfcFurniture","Patio chairs",d,[[-1.05,1.7],[.65,1.7],[-.2,.75],[-.2,2.65]].map(([ae,pe])=>Pe(fe+ae,W+pe,ne,.42,.42,.44,"timber")),{pre:"CHAIR"}),W+=3.6}if(i.rearPorch){let fe=ee+.3,ae=Math.min(3.05,s-.02),pe=.25,ve=Math.max(2,Math.round(te/3));!i.deck&&!i.patio&&(S("IfcSlab","Rear porch",d,[Pe(me,n,-.15,te,3.6,.14,"concrete")],{pre:"PAVING",mat:"concrete"}),W+=3.6);for(let Be=0;Be<=ve;Be++)ye(`Rear porch column ${Be+1}`,me+L+Be*(te-2*L)/ve,n+3.6-L);S("IfcBeam","Rear porch beam",d,[Pe(me,n+3.6-.18,ee,te,.18,.2,"trim")],{pre:"BEAM"}),S("IfcRoof","Rear porch roof",d,[se([[me-pe,n,ae],[me+te+pe,n,ae],[me+te+pe,n+3.6+pe,fe],[me-pe,n+3.6+pe,fe]],Te)],{pre:"SHED_ROOF"}),E.push([me-pe,n,te+2*pe,3.6+pe])}if(i.pool){W+=1.2;let ne=8.5,fe=4.2,ae=t/2-ne/2,pe=.25,ve=1.5;S("IfcSlab","Pool deck",d,[Pe(ae-1.1,W-1.1,-.15,ne+2.2,1.1-pe,.06,"stone"),Pe(ae-1.1,W+fe+pe,-.15,ne+2.2,1.1-pe,.06,"stone"),Pe(ae-1.1,W-pe,-.15,1.1-pe,fe+2*pe,.06,"stone"),Pe(ae+ne+pe,W-pe,-.15,1.1-pe,fe+2*pe,.06,"stone")],{pre:"PAVING",mat:"stone"}),S("IfcBuildingElementProxy","Swimming pool shell",d,[Pe(ae-pe,W-pe,-ve-pe,ne+2*pe,fe+2*pe,pe,"concrete"),Pe(ae-pe,W-pe,-ve,ne+2*pe,pe,ve-.09,"concrete"),Pe(ae-pe,W+fe,-ve,ne+2*pe,pe,ve-.09,"concrete"),Pe(ae-pe,W,-ve,pe,fe,ve-.09,"concrete"),Pe(ae+ne,W,-ve,pe,fe,ve-.09,"concrete")],{pre:"USERDEFINED",tag:"Swimming pool"}),S("IfcBuildingElementProxy","Pool water",d,[Pe(ae,W,-ve,ne,fe,ve-.25,"water")],{pre:"USERDEFINED",tag:"Water"}),D.push([ae-pe,W-pe,ne+2*pe,fe+2*pe]),W+=fe+1.5}}let ie=[...c.map(N=>({name:N.name,z:N.z})),{name:"Roof",z:Ae}],Me={ok:!0,spec:i,els:p,spaces:g,levels:ie,holes:D,W:t,D:n,H:s,ceil:r,peak:Ye,garW:U,garD:U?K:0,groundLevel:d,entryX:j,form:k,pitch:$e,overhang:k==="flat"?0:He,porch:re,hall:[m,f,w,M],x0:-U,x1:t+be,garLeft:U>0&&!i.mirror,porchType:X,canopies:E,extMat:C,accent:_,hasStair:l,hallRange:e.hallRange,rows:c.map(N=>({i:N.i,front:N.front,rear:N.rear}))};for(let N of p)for(let H of N.voids)H.host=N,H.fill&&(H.fill.void=H);return i.mirror&&uy(Me),Ue&&(Me.lot=dy(Me,Ue)),Me}function uy(i){let e=i.W,t=new Set,n=s=>{!s||t.has(s)||(t.add(s),s.s==="mesh"?(s.v=s.v.map(([r,o,a])=>[e-r,o,a]),s.f=s.f.map(r=>[...r].reverse())):s.x=s.s==="cyl"?e-s.x:e-s.x-s.w)};for(let s of i.els){s.parts.forEach(n),n(s.box),s.axis==="y"&&s.outer&&(s.outer*=-1);for(let r of s.voids)n(r),s.axis==="x"?r.hinge="hi":r.side&&(r.side*=-1)}for(let s of i.spaces)[s.x0,s.x1]=[e-s.x1,e-s.x0];i.canopies=i.canopies.map(([s,r,o,a])=>[e-s-o,r,o,a]),i.holes=i.holes.map(([s,r,o,a])=>[e-s-o,r,o,a]),i.entryX=e-i.entryX,[i.x0,i.x1]=[e-i.x1,e-i.x0],i.mirrored=!0}var Ou=.3048;function fy(i,e){let t=i.lot;if(!t)return null;let n=s=>(t[s]||0)*Ou;return{w:n("w"),d:n("d"),front:n("front"),side:n("side"),rear:n("rear"),shift:n("shift"),dist:t.dist>0?n("dist"):n("front")+e,cover:t.cover||0}}function dy(i,e){let t=(i.x0+i.x1)/2-e.shift-e.w/2,n=-e.dist,s=i.spec,r=i.els.filter(f=>/porch$/.test(f.name)).flatMap(f=>f.parts),o={d:i.porch},a={front:e.dist,rear:e.d-e.dist-i.D,left:i.x0-t,right:t+e.w-i.x1},c=100*(i.W*i.D+i.garW*i.garD+r.reduce((f,w)=>f+w.w*w.d,0))/(e.w*e.d),l=[],h=[],u=f=>`${(f/Ou).toFixed(1)} ft`;for(let[f,w]of[["front",e.front],["rear",e.rear],["left",e.side],["right",e.side]]){let M=f==="left"||f==="right"?`${f} side`:f;a[f]<-.005?l.push(`The house crosses the ${M} property line by ${u(-a[f])}.`):a[f]<w-.005&&l.push(`The ${M} yard is ${u(a[f])}. The setback is ${u(w)}.`)}e.cover&&c>e.cover+.05&&l.push(`Buildings cover ${c.toFixed(1)}% of the lot. The limit is ${e.cover}%.`),a.front-o.d<e.front-.005&&a.front>=e.front&&h.push("The front porch reaches into the front setback. Some codes allow this.");let d=Math.max(i.D,...i.els.filter(f=>["Deck","Patio","Pool deck"].includes(f.name)).flatMap(f=>f.parts.map(w=>w.y+w.d))),p=e.d-e.dist,g=i.els.filter(f=>f.name==="Pool deck").flatMap(f=>f.parts),x=Math.min(...g.map(f=>f.x)),m=Math.max(...g.map(f=>f.x+f.w));return d>p+.005?l.push(`The ${s.pool?"pool":s.patio?"patio":"deck"} crosses the rear property line by ${u(d-p)}.`):d>p-e.rear+.005&&d>i.D&&h.push(`The ${s.pool?"pool":s.patio?"patio":"deck"} is inside the rear setback. Check the rules for accessory structures.`),g.length&&(x<t||m>t+e.w)&&l.push("The pool deck crosses a side property line."),{...e,x:t,y:n,yards:a,coverage:c,issues:l,notes:h}}var Oo={IfcPerson:"Identification FamilyName GivenName MiddleNames PrefixTitles SuffixTitles Roles Addresses",IfcOrganization:"Identification Name Description Roles Addresses",IfcPersonAndOrganization:"ThePerson TheOrganization Roles",IfcApplication:"ApplicationDeveloper Version ApplicationFullName ApplicationIdentifier",IfcOwnerHistory:"OwningUser OwningApplication State ChangeAction LastModifiedDate LastModifyingUser LastModifyingApplication CreationDate",IfcCartesianPoint:"Coordinates",IfcDirection:"DirectionRatios",IfcAxis2Placement3D:"Location Axis RefDirection",IfcAxis2Placement2D:"Location RefDirection",IfcLocalPlacement:"PlacementRelTo RelativePlacement",IfcSIUnit:"Dimensions UnitType Prefix Name",IfcUnitAssignment:"Units",IfcGeometricRepresentationContext:"ContextIdentifier ContextType CoordinateSpaceDimension Precision WorldCoordinateSystem TrueNorth",IfcGeometricRepresentationSubContext:"ContextIdentifier ContextType CoordinateSpaceDimension Precision WorldCoordinateSystem TrueNorth ParentContext TargetScale TargetView UserDefinedTargetView",IfcProject:"GlobalId OwnerHistory Name Description ObjectType LongName Phase RepresentationContexts UnitsInContext",IfcSite:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation LongName CompositionType RefLatitude RefLongitude RefElevation LandTitleNumber SiteAddress",IfcBuilding:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation LongName CompositionType ElevationOfRefHeight ElevationOfTerrain BuildingAddress",IfcBuildingStorey:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation LongName CompositionType Elevation",IfcSpace:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation LongName CompositionType PredefinedType ElevationWithFlooring",IfcRelAggregates:"GlobalId OwnerHistory Name Description RelatingObject RelatedObjects",IfcRelContainedInSpatialStructure:"GlobalId OwnerHistory Name Description RelatedElements RelatingStructure",IfcRelVoidsElement:"GlobalId OwnerHistory Name Description RelatingBuildingElement RelatedOpeningElement",IfcRelFillsElement:"GlobalId OwnerHistory Name Description RelatingOpeningElement RelatedBuildingElement",IfcRelDefinesByProperties:"GlobalId OwnerHistory Name Description RelatedObjects RelatingPropertyDefinition",IfcRelAssociatesMaterial:"GlobalId OwnerHistory Name Description RelatedObjects RelatingMaterial",IfcMaterial:"Name Description Category",IfcPropertySet:"GlobalId OwnerHistory Name Description HasProperties",IfcPropertySingleValue:"Name Description NominalValue Unit",IfcElementQuantity:"GlobalId OwnerHistory Name Description MethodOfMeasurement Quantities",IfcQuantityArea:"Name Description Unit AreaValue Formula",IfcQuantityLength:"Name Description Unit LengthValue Formula",IfcRectangleProfileDef:"ProfileType ProfileName Position XDim YDim",IfcCircleProfileDef:"ProfileType ProfileName Position Radius",IfcExtrudedAreaSolid:"SweptArea Position ExtrudedDirection Depth",IfcCartesianPointList3D:"CoordList",IfcPolygonalFaceSet:"Coordinates Closed Faces PnIndex",IfcIndexedPolygonalFace:"CoordIndex",IfcShapeRepresentation:"ContextOfItems RepresentationIdentifier RepresentationType Items",IfcProductDefinitionShape:"Name Description Representations",IfcStyledItem:"Item Styles Name",IfcSurfaceStyle:"Name Side Styles",IfcSurfaceStyleRendering:"SurfaceColour Transparency DiffuseColour TransmissionColour DiffuseTransmissionColour ReflectionColour SpecularColour SpecularHighlight ReflectanceMethod",IfcColourRgb:"Name Red Green Blue",IfcOpeningElement:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcAnnotation:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation",IfcWall:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcSlab:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcWindow:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag OverallHeight OverallWidth PredefinedType PartitioningType UserDefinedPartitioningType",IfcDoor:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag OverallHeight OverallWidth PredefinedType OperationType UserDefinedOperationType",IfcStair:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcRailing:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcCovering:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcRoof:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcColumn:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcFurniture:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcSanitaryTerminal:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcElectricAppliance:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcLightFixture:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcElectricDistributionBoard:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcBoiler:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcUnitaryEquipment:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcController:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcAudioVisualAppliance:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcSolarDevice:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcBuildingElementProxy:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcShadingDevice:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcBeam:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType",IfcFooting:"GlobalId OwnerHistory Name Description ObjectType ObjectPlacement Representation Tag PredefinedType"};var jt=i=>({enum:i}),Fo=i=>({int:i}),Bo=(i,e)=>({type:i,v:e}),py="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";function Fu(){let i=crypto.getRandomValues(new Uint8Array(16)),e=0n;i[6]=i[6]&15|64,i[8]=i[8]&63|128;for(let n of i)e=e<<8n|BigInt(n);let t="";for(let n=0;n<22;n++)t=py[Number(e&63n)]+t,e>>=6n;return t}var Tl=class{list=[];add(e,t){if(!Oo[e])throw new Error("Unknown IFC type "+e);let n=Oo[e].split(" ");for(let r in t)if(!n.includes(r))throw new Error(`${e} has no attribute ${r}`);n[0]==="GlobalId"&&(t={GlobalId:Fu(),...t});let s={id:this.list.length+1,type:e,a:t,names:n};return this.list.push(s),s}},my=i=>{let e=(Math.abs(i)<1e-9?0:+i.toFixed(6)).toString();return/[.e]/.test(e)?e:e+"."};function gy(i){let e="";for(let t of String(i)){let n=t.codePointAt(0);t==="'"?e+="''":t==="\\"?e+="\\\\":n>=32&&n<127?e+=t:e+="\\X2\\"+[...Array(t.length)].map((s,r)=>t.charCodeAt(r).toString(16).toUpperCase().padStart(4,"0")).join("")+"\\X0\\"}return`'${e}'`}function Al(i){return i==null?"$":Array.isArray(i)?"("+i.map(Al).join(",")+")":typeof i=="number"?my(i):typeof i=="boolean"?i?".T.":".F.":typeof i=="string"?gy(i):i.derived?"*":i.enum?`.${i.enum}.`:"int"in i?Array.isArray(i.int)?"("+i.int.join(",")+")":String(i.int):"v"in i?`${i.type.toUpperCase()}(${Al(i.v)})`:"#"+i.id}function Bu(i,e){let t=new Tl,n=(q,Te)=>t.add(q,Te),{spec:s}=i,r=n("IfcOrganization",{Name:"Dream Home Generator"}),o=n("IfcPersonAndOrganization",{ThePerson:n("IfcPerson",{FamilyName:"Homeowner"}),TheOrganization:r}),a=n("IfcApplication",{ApplicationDeveloper:r,Version:"2.0",ApplicationFullName:"Dream Home Generator",ApplicationIdentifier:"DreamHome"}),c=n("IfcOwnerHistory",{OwningUser:o,OwningApplication:a,ChangeAction:jt("NOTDEFINED"),CreationDate:Fo(Math.floor(Date.now()/1e3))}),l=(q,Te)=>n(q,{OwnerHistory:c,...Te}),h=(...q)=>n("IfcCartesianPoint",{Coordinates:q}),u=h(0,0,0),d=n("IfcDirection",{DirectionRatios:[0,0,1]}),p=(q,Te,k)=>n("IfcAxis2Placement3D",{Location:q||Te||k?h(q,Te,k):u}),g=(q,Te,k,$e)=>n("IfcLocalPlacement",{PlacementRelTo:q,RelativePlacement:p(Te,k,$e)}),x=(q,Te)=>n("IfcSIUnit",{Dimensions:{derived:!0},UnitType:jt(q),Name:jt(Te)}),m=n("IfcUnitAssignment",{Units:[x("LENGTHUNIT","METRE"),x("AREAUNIT","SQUARE_METRE"),x("VOLUMEUNIT","CUBIC_METRE"),x("PLANEANGLEUNIT","RADIAN")]}),f=n("IfcGeometricRepresentationContext",{ContextType:"Model",CoordinateSpaceDimension:Fo(3),Precision:1e-5,WorldCoordinateSystem:p(0,0,0)}),w={derived:!0},M=n("IfcGeometricRepresentationSubContext",{ContextIdentifier:"Body",ContextType:"Model",CoordinateSpaceDimension:w,Precision:w,WorldCoordinateSystem:w,TrueNorth:w,ParentContext:f,TargetView:jt("MODEL_VIEW")}),y=l("IfcProject",{Name:"Dream Home",RepresentationContexts:[f],UnitsInContext:m}),C=l("IfcSite",{Name:"Site",ObjectPlacement:g(null,0,0,0),CompositionType:jt("ELEMENT")}),P=l("IfcBuilding",{Name:"Dream Home",Description:`${s.homeType} style home`,ObjectPlacement:g(C.a.ObjectPlacement,0,0,0),CompositionType:jt("ELEMENT")}),S=(q,Te)=>l("IfcRelAggregates",{RelatingObject:q,RelatedObjects:Te}),I=i.levels.map(q=>l("IfcBuildingStorey",{Name:q.name,ObjectPlacement:g(P.a.ObjectPlacement,0,0,q.z),CompositionType:jt("ELEMENT"),Elevation:q.z}));S(y,[C]),S(C,[P]),S(P,I);let _=q=>typeof q=="boolean"?Bo("IfcBoolean",q):typeof q=="number"?Number.isInteger(q)?Bo("IfcInteger",Fo(q)):Bo("IfcReal",q):Bo("IfcLabel",q),b=(q,Te,k)=>{let $e=Object.entries(k).map(([He,Ye])=>n("IfcPropertySingleValue",{Name:He,NominalValue:_(Ye)}));$e.length&&l("IfcRelDefinesByProperties",{RelatedObjects:[q],RelatingPropertyDefinition:l("IfcPropertySet",{Name:Te,HasProperties:$e})})},{sqft:v,ceiling:A,adjust:R,lot:O,...F}=s;if(i.lot){let q=i.lot;b(C,"DreamHome_Lot",{WidthMetres:q.w,DepthMetres:q.d,FrontSetbackMetres:q.front,SideSetbackMetres:q.side,RearSetbackMetres:q.rear,LotCoveragePercent:q.coverage,Source:"Entered by owner, not surveyed"})}b(P,"DreamHome_Brief",{GrossAreaSquareFeet:v,CeilingHeightFeet:A,...F});let B={},Z={},U={},K=q=>B[q]??=(()=>{let Te=ht[q],k=[16,8,0].map($e=>(Te.color>>$e&255)/255);return n("IfcSurfaceStyle",{Name:Te.name,Side:jt("BOTH"),Styles:[n("IfcSurfaceStyleRendering",{SurfaceColour:n("IfcColourRgb",{Red:k[0],Green:k[1],Blue:k[2]}),Transparency:1-(Te.opacity??1),ReflectanceMethod:jt("NOTDEFINED")})]})})(),X=(q,Te,k,$e,He)=>n("IfcExtrudedAreaSolid",{SweptArea:He,Position:p(q,Te,k),ExtrudedDirection:d,Depth:$e}),re=(q,Te,k,$e)=>{let He;return q.s==="box"?He=X(q.x-Te+q.w/2,q.y-k+q.d/2,q.z-$e,q.h,n("IfcRectangleProfileDef",{ProfileType:jt("AREA"),XDim:q.w,YDim:q.d})):q.s==="cyl"?He=X(q.x-Te,q.y-k,q.z-$e,q.h,n("IfcCircleProfileDef",{ProfileType:jt("AREA"),Radius:q.r})):He=n("IfcPolygonalFaceSet",{Coordinates:n("IfcCartesianPointList3D",{CoordList:q.v.map(([Ye,Ue,je])=>[Ye-Te,Ue-k,je-$e])}),Closed:!0,Faces:q.f.map(Ye=>n("IfcIndexedPolygonalFace",{CoordIndex:Fo(Ye.map(Ue=>Ue+1))}))}),q.m&&n("IfcStyledItem",{Item:He,Styles:[K(q.m)]}),He},be=(q,Te)=>n("IfcProductDefinitionShape",{Representations:[n("IfcShapeRepresentation",{ContextOfItems:M,RepresentationIdentifier:"Body",RepresentationType:Te,Items:q})]}),Ee=q=>q[0].s==="mesh"?"Tessellation":"SweptSolid",j=q=>{let Te=q.box||q.parts[0];return Te.s==="mesh"?[0,0,i.levels[q.st].z]:[Te.x,Te.y,Te.z]},ge=i.levels.map(()=>[]),Re=new Map,we=new Map,de=(q,Te,k)=>{let[$e,He,Ye]=j(q),Ue=Oo[q.c].split(" "),je={Name:q.name,ObjectPlacement:g(Te,$e-k[0],He-k[1],Ye-k[2]),Representation:be(q.parts.map(ie=>re(ie,$e,He,Ye)),Ee(q.parts))};q.pre&&(je.PredefinedType=jt(q.pre)),q.pre==="USERDEFINED"&&(je.ObjectType=q.tag||q.name),q.size&&Ue.includes("OverallWidth")&&(je.OverallWidth=q.size[0],je.OverallHeight=q.size[1]);let ke=l(q.c,je);Re.set(q,ke),ge[q.st].push(ke);let{IsExternal:D,...E}=q.props;return D!==void 0&&b(ke,`Pset_${q.c.slice(3)}Common`,{IsExternal:D}),b(ke,"DreamHome_Properties",E),(U[q.mat||q.parts[0].m]??=[]).push(ke),[ke,[$e,He,Ye]]},_e=new Set(i.els.flatMap(q=>q.voids.map(Te=>Te.fill)).filter(Boolean));for(let q of i.els){if(_e.has(q))continue;let[Te,k]=de(q,I[q.st].a.ObjectPlacement,[0,0,i.levels[q.st].z]);q.voids.forEach(($e,He)=>{let Ue={...$e};q.axis==="x"?(Ue.y-=.05,Ue.d+=2*.05):q.axis==="y"?(Ue.x-=.05,Ue.w+=2*.05):(Ue.z-=.05,Ue.h+=2*.05);let je=l("IfcOpeningElement",{Name:`${q.name} opening ${He+1}`,ObjectPlacement:g(Te.a.ObjectPlacement,Ue.x-k[0],Ue.y-k[1],Ue.z-k[2]),Representation:be([re({s:"box",...Ue,x:0,y:0,z:0},0,0,0)],"SweptSolid"),PredefinedType:jt("OPENING")});if(l("IfcRelVoidsElement",{RelatingBuildingElement:Te,RelatedOpeningElement:je}),$e.fill){let[ke]=de($e.fill,je.a.ObjectPlacement,[Ue.x,Ue.y,Ue.z]);l("IfcRelFillsElement",{RelatingOpeningElement:je,RelatedBuildingElement:ke})}})}let Ae=i.levels.map(()=>[]);for(let q of i.spaces){let Te=q.x1-q.x0,k=q.y1-q.y0,$e=l("IfcSpace",{Name:q.name,LongName:q.name,ObjectPlacement:g(I[q.st].a.ObjectPlacement,q.x0,q.y0,q.z-i.levels[q.st].z),Representation:be([re({s:"box",x:0,y:0,z:0,w:Te,d:k,h:q.h},0,0,0)],"SweptSolid"),CompositionType:jt("ELEMENT"),PredefinedType:jt("INTERNAL")});Ae[q.st].push($e),l("IfcRelDefinesByProperties",{RelatedObjects:[$e],RelatingPropertyDefinition:l("IfcElementQuantity",{Name:"Qto_SpaceBaseQuantities",Quantities:[n("IfcQuantityArea",{Name:"NetFloorArea",AreaValue:q.area}),n("IfcQuantityLength",{Name:"Height",LengthValue:q.h})]})})}Ae.forEach((q,Te)=>q.length&&S(I[Te],q));let ze=i.groundLevel;e.forEach((q,Te)=>ge[ze].push(l("IfcAnnotation",{Name:`Note ${Te+1}`,Description:q.text,ObjectType:"Markup",ObjectPlacement:g(I[ze].a.ObjectPlacement,...q.at)}))),ge.forEach((q,Te)=>q.length&&l("IfcRelContainedInSpatialStructure",{RelatedElements:q,RelatingStructure:I[Te]}));for(let q in U)l("IfcRelAssociatesMaterial",{RelatedObjects:U[q],RelatingMaterial:Z[q]??=n("IfcMaterial",{Name:ht[q].name})});return t.list}function zu(i,e=[]){let t=new Date().toISOString().slice(0,19),n=Bu(i,e).map(s=>`#${s.id}=${s.type.toUpperCase()}(${s.names.map(r=>Al(s.a[r])).join(",")});`);return["ISO-10303-21;","HEADER;","FILE_DESCRIPTION(('ViewDefinition [DesignTransferView_V1.0]'),'2;1');",`FILE_NAME('dream-home.ifc','${t}',('Homeowner'),('Dream Home Generator'),'Dream Home Generator 2.0','Dream Home Generator 2.0','');`,"FILE_SCHEMA(('IFC4'));","ENDSEC;","DATA;",...n,"ENDSEC;","END-ISO-10303-21;",""].join(`
`)}function ku(i,e=[]){let t=Bu(i,e),n=new Map,s=h=>h[0].toLowerCase()+h.slice(1),r=h=>h&&h.names,o=h=>{Array.isArray(h)?h.forEach(o):r(h)&&n.set(h,(n.get(h)||0)+1)};t.forEach(h=>Object.values(h.a).forEach(o));let a=new Map;t.forEach(h=>{h.a.GlobalId?a.set(h,h.a.GlobalId):(n.get(h)||0)!==1&&a.set(h,Fu())});let c=h=>{if(Array.isArray(h))return h.map(c);if(h===null||typeof h!="object")return typeof h=="number"?+h.toFixed(6):h;if(!h.derived)return h.enum?h.enum:"int"in h?h.int:"v"in h?{type:h.type,value:c(h.v)}:a.has(h)?{type:h.type,ref:a.get(h)}:l(h)},l=h=>{let u={type:h.type};a.has(h)&&(u.globalId=a.get(h));for(let d of h.names){let p=h.a[d];if(d==="GlobalId"||p===void 0||p===null)continue;let g=c(p);g!==void 0&&(u[s(d)]=g)}return u};return JSON.stringify({type:"ifcJSON",version:"0.0.1",schemaIdentifier:"IFC4",originatingSystem:"Dream Home Generator 2.0",timeStamp:new Date().toISOString(),data:t.filter(h=>a.has(h)).map(l)},null,1)}var Hu={type:"change"},Cl={type:"start"},Gu={type:"end"},zo=new Ci,Vu=new on,xy=Math.cos(70*fi.DEG2RAD),Lt=new G,en=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rl=1e-6,ur=class extends Co{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:jn.ROTATE,MIDDLE:jn.DOLLY,RIGHT:jn.PAN},this.touches={ONE:Kn.ROTATE,TWO:Kn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new un,this._lastTargetPosition=new G,this._quat=new un().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ar,this._sphericalDelta=new ar,this._scale=1,this._panOffset=new G,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new G,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_y.bind(this),this._onPointerDown=yy.bind(this),this._onPointerUp=vy.bind(this),this._onContextMenu=Ay.bind(this),this._onMouseWheel=Sy.bind(this),this._onKeyDown=wy.bind(this),this._onTouchStart=Ey.bind(this),this._onTouchMove=Ty.bind(this),this._onMouseDown=My.bind(this),this._onMouseMove=by.bind(this),this._interceptControlDown=Ry.bind(this),this._interceptControlUp=Cy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hu),this.update(),this.state=dt.NONE}update(e=null){let t=this.object.position;Lt.copy(t).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=en:n>Math.PI&&(n-=en),s<-Math.PI?s+=en:s>Math.PI&&(s-=en),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Lt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zo.origin.copy(this.object.position),zo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zo.direction))<xy?this.object.lookAt(this.target):(Vu.setFromNormalAndCoplanarPoint(this.object.up,this.target),zo.intersectPlane(Vu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rl||this._lastTargetPosition.distanceToSquared(this.target)>Rl?(this.dispatchEvent(Hu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?en/60*this.autoRotateSpeed*e:en/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Lt.setFromMatrixColumn(t,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,t){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(t,1):(Lt.setFromMatrixColumn(t,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Lt.copy(s).sub(this.target);let r=Lt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(en*this._rotateDelta.x/t.clientHeight),this._rotateUp(en*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(en*this._rotateDelta.x/t.clientHeight),this._rotateUp(en*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function yy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function _y(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function vy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gu),this.state=dt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function My(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case jn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dt.DOLLY;break;case jn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}break;case jn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Cl)}function by(i){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Sy(i){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(i.preventDefault(),this.dispatchEvent(Cl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gu))}function wy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Ey(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Kn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=dt.TOUCH_ROTATE;break;case Kn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case Kn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dt.TOUCH_DOLLY_PAN;break;case Kn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Cl)}function Ty(i){switch(this._trackPointer(i),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dt.NONE}}function Ay(i){this.enabled!==!1&&i.preventDefault()}function Ry(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new It,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Wu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let g=Wu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Wu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new _t(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Iy={brick:.9,siding:.8,plank:1.6,tile:.9,shingle:1.2,seam:1,noise:1.5,stone:1.6},Py=(i,e)=>"#"+new Ze(i).multiplyScalar(e).getHexString();function Dy(i,e){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=7,o=()=>(r=r*16807%2147483647)/2147483647,a=(l,h,u,d,p)=>{s.fillStyle=Py(e,l),s.fillRect(h,u,d,p)};if(a(1,0,0,256,256),i==="brick"||i==="shingle"){let p=i==="brick"?3:1;a(i==="brick"?1.45:.6,0,0,256,256);for(let g=0;g<8;g++)for(let x=-1;x<4;x++){let m=.85+(g*7+(x+4)%4*13)%10/33;a(m,x*64+g%2*64/2,g*32,64-p,32-p)}}else if(i==="siding")for(let l=0;l<6;l++)a(.72,0,l*256/6,256,3),a(.93,0,l*256/6+3,256,5);else if(i==="seam")for(let l=0;l<2;l++)a(.65,l*256/2,0,4,256),a(1.25,l*256/2+4,0,4,256);else if(i==="plank")for(let l=0;l<8;l++){let h=l*256/8;a(.88+l*5%8/32,0,h,256,256/8),a(.6,0,h,256,1.5),a(.6,l*97%256,h,1.5,256/8);for(let u=0;u<5;u++)s.globalAlpha=.12,a(.6,0,h+o()*256/8,256,1),s.globalAlpha=1}else if(i==="tile")for(let l=0;l<3;l++)a(.75,0,l*256/3,256,2.5),a(.75,l*256/3,0,2.5,256);else if(i==="stone"){a(.7,0,0,256,256);for(let l=0;l<5;l++)for(let h=-1;h<3;h++)a(.88+(l*3+(h+3)%3*5)%7/25,h*256/3+l%2*256/6+1,l*256/5+1,256/3-4,256/5-4)}else for(let l=0;l<2600;l++)s.globalAlpha=.25,a(.8+o()*.4,o()*256,o()*256,2,2);s.globalAlpha=1;let c=new mo(n);return c.wrapS=c.wrapT=Ti,c.colorSpace=Ht,c.anisotropy=4,c.name=i,c}var Ly={};function $u(i){return Ly[i]??=(()=>{let e=ht[i],t=e.opacity??1,n=new or({name:e.name,color:e.tex?16777215:e.color,roughness:e.rough??.85,metalness:0,transparent:t<1,opacity:t,depthWrite:t===1,emissive:e.emissive??0});return e.tex&&(n.map=Dy(e.tex,e.color)),n.userData.scale=Iy[e.tex]||1,n})()}var Il=(i,e,t)=>[i,t,-e];function Yu(i){let e=[],t=[],n=new G,s=new G,r=new G;for(let[a,c]of i){let l=a.map(h=>new G(...Il(...h)));r.crossVectors(n.subVectors(l[1],l[0]),s.subVectors(l[2],l[0])).normalize(),c&&r.dot(new G(...Il(...c)))<0&&(l.reverse(),r.negate());for(let h=1;h<l.length-1;h++)for(let u of[l[0],l[h],l[h+1]])e.push(u.x,u.y,u.z),t.push(r.x,r.y,r.z)}let o=new It;return o.setAttribute("position",new St(e,3)),o.setAttribute("normal",new St(t,3)),o}function Ny(i,e=[],t="z"){let n=[i.x,i.y,i.z],s=[i.w,i.d,i.h],[r,o,a]={x:[0,2,1],y:[1,2,0],z:[0,1,2]}[t],c=e.map(f=>{let w=[f.x,f.y,f.z],M=[f.w,f.d,f.h];return[w[r],w[r]+M[r],w[o],w[o]+M[o]]}),l=(f,w,M)=>[...new Set([n[f],n[f]+s[f],...c.flatMap(y=>[y[w],y[M]])].map(y=>+y.toFixed(5)))].filter(y=>y>=n[f]-1e-4&&y<=n[f]+s[f]+1e-4).sort((y,C)=>y-C),h=l(r,0,1),u=l(o,2,3),d=(f,w)=>{if(f<0||w<0||f>=h.length-1||w>=u.length-1)return!1;let M=(h[f]+h[f+1])/2,y=(u[w]+u[w+1])/2;return!c.some(C=>M>C[0]&&M<C[1]&&y>C[2]&&y<C[3])},p=(f,w,M)=>{let y=[];return y[r]=f,y[o]=w,y[a]=M,y},g=n[a],x=n[a]+s[a],m=[];for(let f=0;f<h.length-1;f++)for(let w=0;w<u.length-1;w++){if(!d(f,w))continue;let[M,y,C,P]=[h[f],h[f+1],u[w],u[w+1]];m.push([[p(M,C,g),p(y,C,g),p(y,P,g),p(M,P,g)],p(0,0,-1)],[[p(M,C,x),p(y,C,x),p(y,P,x),p(M,P,x)],p(0,0,1)]),d(f-1,w)||m.push([[p(M,C,g),p(M,P,g),p(M,P,x),p(M,C,x)],p(-1,0,0)]),d(f+1,w)||m.push([[p(y,C,g),p(y,P,g),p(y,P,x),p(y,C,x)],p(1,0,0)]),d(f,w-1)||m.push([[p(M,C,g),p(y,C,g),p(y,C,x),p(M,C,x)],p(0,-1,0)]),d(f,w+1)||m.push([[p(M,P,g),p(y,P,g),p(y,P,x),p(M,P,x)],p(0,1,0)])}return Yu(m)}function Uy(i,e){let t;i.s==="box"?t=Ny(i,e.voids,e.axis):i.s==="mesh"?t=Yu(i.f.map(a=>[a.map(c=>i.v[c])])):(t=new vo(i.r,i.r,i.h,24).toNonIndexed(),t.translate(...Il(i.x,i.y,i.z+i.h/2)),t.deleteAttribute("uv"));let n=t.attributes.position,s=t.attributes.normal,r=new Float32Array(n.count*2),o=$u(i.m).userData.scale;for(let a=0;a<n.count;a++){let c=Math.abs(s.getX(a)),l=Math.abs(s.getY(a)),h=Math.abs(s.getZ(a)),u=n.getX(a),d=n.getY(a),p=n.getZ(a),[g,x]=l>.75&&l>=c&&l>=h?[u,-p]:c>h?[p,d]:[u,d];r[2*a]=g/o,r[2*a+1]=x/o}return t.setAttribute("uv",new _t(r,2)),t}function qu(i){let e=new ln;e.name="Dream Home";let t=i.levels.map(n=>{let s=new ln;return s.name=n.name,e.add(s),s});for(let n of i.els){let s={};for(let r of n.parts)(s[r.m]??=[]).push(Uy(r,n));for(let r in s){let o=new Vt(s[r].length>1?Xu(s[r]):s[r][0],$u(r));o.name=Object.keys(s).length>1?`${n.name} (${ht[r].name})`:n.name,o.userData={ifcClass:n.c,element:n.name},o.castShadow=r!=="glass"&&r!=="water",o.receiveShadow=!0,t[n.garageRoof?t.length-1:n.st].add(o)}}return{root:e,groups:t}}function Zu(i){let e=new nr([[-60,-60],[90,-60],[90,90],[-60,90]].map(h=>new Le(...h))),[t,...n]=i.holes,s=h=>new bs(h.map(u=>new Le(...u))),r=i.garW?n.shift():null,o=t[2],a=t[3];e.holes.push(s(r?r[0]<0?[[r[0],0],[o,0],[o,a],[0,a],[0,r[3]],[r[0],r[3]]]:[[0,0],[o+r[2],0],[o+r[2],r[3]],[o,r[3]],[o,a],[0,a]]:[[0,0],[o,0],[o,a],[0,a]]));for(let h of n)e.holes.push(s([[h[0],h[1]],[h[0]+h[2],h[1]],[h[0]+h[2],h[1]+h[3]],[h[0],h[1]+h[3]]]));let c=new Mo(e);c.rotateX(-Math.PI/2);let l=new Vt(c,new or({color:8823658,roughness:1,side:an}));return l.position.y=-.15,l.receiveShadow=!0,l.name="Lawn",l}var Ts=1.62,ju=.45,As=i=>{let e=Math.round(i/.0254);return`${Math.floor(e/12)}'-${e%12}"`},ko=class{constructor(e){this.el=e,this.mode="orbit",this.level=-1,this.keys={},this.move={f:0,s:0},this.onFrame=[],this.renderer=new lo({antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=qc,this.renderer.toneMapping=Zc,this.renderer.toneMappingExposure=1.15,this.canvas=this.renderer.domElement,this.canvas.setAttribute("aria-label","3D model of the home"),e.prepend(this.canvas),this.scene=new Ii,this.scene.background=new Ze(13623270),this.scene.fog=new ho(13623270,60,160),this.scene.add(new Eo(16777215,14209734,2.3)),this.sun=new To(16773596,2.6),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.normalBias=.05,this.scene.add(this.sun,this.sun.target),this.persp=new qt(50,1,.05,400),this.ortho=new vs(-1,1,1,-1,.1,400),this.camera=this.persp,this.orbit=new ur(this.persp,this.canvas),this.orbit.enableDamping=!0,this.orbit.maxPolarAngle=Math.PI*.495,this.plan=new ur(this.ortho,this.canvas),this.plan.enableRotate=!1,this.plan.screenSpacePanning=!0,this.plan.enabled=!1,this.plan.mouseButtons.LEFT=jn.PAN,this.plan.touches.ONE=Kn.PAN,this.ray=new Ro,this.clip=new on(new G(0,-1,0),0),this.clock=new Ao,new ResizeObserver(()=>this.resize()).observe(e),this.resize(),this.bindWalk(),this.renderer.setAnimationLoop(()=>this.tick())}load(e,t){let n=this.level,s=this.ortho.clone(),r=this.plan.target.clone();this.root&&(this.scene.remove(this.root,this.ground),this.root.traverse(h=>h.geometry?.dispose()),this.ground.geometry.dispose()),this.house=e;let o=qu(e);this.root=o.root,this.groups=o.groups,this.ground=Zu(e),this.scene.add(this.root,this.ground);let a=e.W/2,c=-e.D/2,l=Math.max(e.W+e.garW,e.D)+8;if(this.sun.position.set(a+18,34,c+30),this.sun.target.position.set(a,0,c),Object.assign(this.sun.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:1,far:110}),this.sun.shadow.camera.updateProjectionMatrix(),this.lotLines&&(this.scene.remove(this.lotLines),this.lotLines.traverse(h=>h.geometry?.dispose()),this.lotLines=null),e.lot){let h=e.lot,u=(d,p,g,x,m)=>new po(new It().setFromPoints([[d,p],[d+g,p],[d+g,p+x],[d,p+x]].map(([f,w])=>new G(f,-.1,-w))),new Pi({color:m}));this.lotLines=new ln,this.lotLines.add(u(h.x,h.y,h.w,h.d,2042412),u(h.x+h.side,h.y+h.front,h.w-2*h.side,h.d-h.front-h.rear,10692379)),this.scene.add(this.lotLines)}this.level=this.mode==="plan"&&n>=0&&n<e.levels.length-1?n:-1,this.setMode(this.mode==="plan"?"plan":"orbit"),t?(this.ortho.copy(s),this.plan.target.copy(r),this.plan.update()):this.home()}home(){let e=this.house;if(!e)return;let t=new G((e.x0+e.x1)/2,e.peak*.4,-e.D/2),s=Math.hypot(e.W+e.garW,e.D,e.peak)*.5/Math.sin(fi.degToRad(25))/Math.min(1,this.persp.aspect)*.92;this.orbit.target.copy(t),this.persp.position.copy(t).add(new G(.55,.42,1).normalize().multiplyScalar(s)),this.orbit.update(),this.fitPlan()}fitPlan(){let e=this.house;if(!e)return;let t=this.el.clientWidth/this.el.clientHeight,n=this.level,s=n<0||n===e.groundLevel,r=s?e.x0:0,o=s?e.x1:e.W,a=o-r+6,c=s?-e.porch-3.4:-3.4,l=e.D+2.6-c,h=Math.max(l,a/t)/2,u=(r+o)/2,d=(c+e.D+2.6)/2;Object.assign(this.ortho,{left:-h*t,right:h*t,top:h,bottom:-h,zoom:1}),this.ortho.up.set(0,0,-1),this.ortho.position.set(u,60,-d),this.plan.target.set(u,0,-d),this.ortho.updateProjectionMatrix(),this.plan.update()}setMode(e){let t=this.mode;this.mode=e,this.camera=e==="plan"?this.ortho:this.persp,this.orbit.enabled=e==="orbit",this.plan.enabled=e==="plan",this.persp.fov=e==="walk"?72:50,this.persp.updateProjectionMatrix(),e==="plan"&&this.level<0&&(this.level=this.house.groundLevel),this.setLevel(e==="walk"?-1:this.level),e==="plan"&&this.fitPlan(),e==="orbit"&&t!=="orbit"&&this.home(),e==="walk"&&this.enterFront(),this.resize()}setLevel(e){this.level=e;let t=this.house,n=this.mode==="plan";this.groups.forEach((s,r)=>{s.visible=e<0||(n?r===e:r<=e)}),this.ground.visible=!(e>=0&&t.levels[e].z<0),this.renderer.clippingPlanes=n?[this.clip]:[],n&&(this.clip.constant=t.levels[e].z+1.35),this.scene.background.set(n?2897977:13623270),n&&this.fitPlan()}resize(){let e=this.el.clientWidth,t=this.el.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.persp.aspect=e/t,this.persp.updateProjectionMatrix(),this.mode==="plan"&&this.fitPlan())}enterFront(){let e=this.house;this.persp.position.set(e.entryX,Ts,4.5),this.yaw=0,this.pitch=0}goTo(e){this.mode!=="walk"&&this.setMode("walk");let t=e.y0<this.house.hall[1]&&e.type!=="hall";if(e.type==="hall")this.persp.position.set(e.x1-.8,e.z+Ts,-(e.y0+e.y1)/2),this.yaw=Math.PI/2;else{let n=this.house.mirrored?-1:1;this.persp.position.set(n>0?e.x1-.55:e.x0+.55,e.z+Ts,-(t?e.y1-.5:e.y0+.5)),this.yaw=n*(t?Math.PI-.45:.45)}this.pitch=-.12}bindWalk(){let e=n=>/INPUT|SELECT|TEXTAREA/.test(n.target.tagName);addEventListener("keydown",n=>{this.mode==="walk"&&!e(n)&&(this.keys[n.code]=!0,/Arrow|Space/.test(n.code)&&n.preventDefault())}),addEventListener("keyup",n=>{this.keys[n.code]=!1}),addEventListener("blur",()=>{this.keys={}});let t=null;this.canvas.addEventListener("pointerdown",n=>{this.mode==="walk"&&(t=[n.clientX,n.clientY,n.pointerId],this.canvas.setPointerCapture(n.pointerId))}),this.canvas.addEventListener("pointermove",n=>{!t||t[2]!==n.pointerId||(this.yaw+=(n.clientX-t[0])*.0042,this.pitch=Math.max(-1.3,Math.min(1.3,this.pitch+(n.clientY-t[1])*.0042)),t=[n.clientX,n.clientY,t[2]])});for(let n of["pointerup","pointercancel"])this.canvas.addEventListener(n,()=>{t=null})}hit(e,t,n){return this.ray.set(e,t),this.ray.near=0,this.ray.far=n,this.ray.intersectObjects([this.root,this.ground],!0).find(s=>s.object.material.name!=="Water")}walk(e){let t=this.keys,n=this.persp,s=n.position;t.KeyQ&&(this.yaw+=1.6*e),t.KeyE&&(this.yaw-=1.6*e);let r=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0)+this.move.f,o=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0)+this.move.s,a=Math.hypot(r,o);if(a>.05){let l=Math.min(1,a)*(t.ShiftLeft?4.2:2.3)*e/a,h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=[(-h*r+u*o)*l,(-u*r-h*o)*l],p=s.y-Ts;for(let g of[0,1]){if(!d[g])continue;let x=new G(g?0:Math.sign(d[g]),0,g?Math.sign(d[g]):0),m=new G(x.z,0,x.x).multiplyScalar(.16);[ju,1.2].some(w=>[-1,1].some(M=>this.hit(new G(s.x,p+w,s.z).addScaledVector(m,M),x,.24+Math.abs(d[g]))))||s.setComponent(g?2:0,s.getComponent(g?2:0)+d[g])}}let c=this.hit(new G(s.x,s.y-Ts+ju+.05,s.z),new G(0,-1,0),8);if(c){let l=c.point.y+Ts;s.y+=(l-s.y)*Math.min(1,e*12)}n.rotation.set(this.pitch,this.yaw,0,"YXZ")}tick(){let e=Math.min(.05,this.clock.getDelta());!this.house||this.paused||(this.mode==="walk"?this.walk(e):(this.mode==="plan"?this.plan:this.orbit).update(),this.renderer.render(this.scene,this.camera),this.onFrame.forEach(t=>t()))}project(e){let t=e.clone().project(this.camera),n=this.el.clientWidth,s=this.el.clientHeight;return{x:(t.x+1)/2*n,y:(1-t.y)/2*s,on:t.z<1&&t.z>-1}}pick(e){let t=this.canvas.getBoundingClientRect(),n=new Le((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2);this.ray.near=0,this.ray.far=1e3,this.ray.setFromCamera(n,this.camera);let s=r=>{for(;r;r=r.parent)if(!r.visible)return!1;return!0};return this.ray.intersectObjects([this.root,this.ground],!0).find(r=>s(r.object)&&(this.mode!=="plan"||r.point.y<=this.clip.constant))}};var Ho=class{constructor(e,t,n,s){Object.assign(this,{viewer:e,layer:t,list:n,onChange:s,tool:null,measures:[],notes:[],start:null}),this.group=new ln,e.scene.add(this.group);let r=e.canvas,o=null;r.addEventListener("pointerdown",a=>{o=[a.clientX,a.clientY]}),r.addEventListener("pointerup",a=>{o&&Math.hypot(a.clientX-o[0],a.clientY-o[1])<6&&this.tap(a),o=null}),e.onFrame.push(()=>this.position()),this.render()}set(e){return this.tool=this.tool===e?null:e,this.cancel(),this.viewer.canvas.style.cursor=this.tool?"crosshair":"",this.tool}cancel(){this.start&&(this.group.remove(this.start.dot),this.start=null)}clear(){this.cancel(),this.group.clear(),this.measures.forEach(e=>e.el.remove()),this.notes.forEach(e=>e.el.remove()),this.measures=[],this.notes=[],this.render()}dot(e,t){let n=new Vt(new bo(.05,12,12),new ys({color:t,depthTest:!1}));return n.renderOrder=9,n.position.copy(e),this.group.add(n),n}label(e,t){let n=document.createElement("div");return n.className=e,n.textContent=t,this.layer.append(n),n}snap(e,t){let n=this.viewer.canvas.getBoundingClientRect(),s=e.object.geometry.attributes.position,r=e.point,o=14;if(e.object.name==="Lawn")return e.point.clone();for(let a=0;a<s.count;a++){let c=new G().fromBufferAttribute(s,a);if(c.distanceTo(e.point)>1.5)continue;let l=this.viewer.project(c),h=Math.hypot(l.x-t.clientX+n.left,l.y-t.clientY+n.top);h<o&&(o=h,r=c)}return r.clone()}tap(e){if(this.tool!=="measure"&&this.tool!=="note")return;let t=this.viewer.pick(e);if(!t)return;if(this.tool==="note"){let o=t.point.clone(),a={p:o,text:"",on:t.object.userData.element||"Lawn",dot:this.dot(o,12863275)};a.el=this.label("pin",""),this.notes.push(a),this.render(),this.list.querySelector(`[data-note="${this.notes.length-1}"]`)?.focus({preventScroll:!0});return}let n=this.snap(t,e);if(!this.start){this.start={p:n,dot:this.dot(n,1006691)};return}this.viewer.mode==="plan"&&(n.y=this.start.p.y);let s=this.start,r=new er(new It().setFromPoints([s.p,n]),new Pi({color:1006691,depthTest:!1}));r.renderOrder=9,this.group.add(r),this.measures.push({a:s.p,b:n,length:s.p.distanceTo(n),objs:[s.dot,this.dot(n,1006691),r],el:this.label("dim",As(s.p.distanceTo(n)))}),this.start=null,this.render()}position(){let e=(t,n)=>{let s=this.viewer.project(n);t.style.display=s.on?"":"none",t.style.transform=`translate(${s.x}px,${s.y}px) translate(-50%,-50%)`};for(let t of this.measures)e(t.el,t.a.clone().lerp(t.b,.5));for(let t of this.notes)e(t.el,t.p)}render(){this.list.replaceChildren();let e=(...n)=>{let s=document.createElement("li");s.append(...n),this.list.append(s)},t=(n,s)=>{let r=document.createElement("button");return r.type="button",r.className="btn btn-sm btn-link",r.textContent="Remove",r.setAttribute("aria-label",`Remove ${n}`),r.onclick=()=>{s(),this.render()},r};this.measures.forEach((n,s)=>{let r=document.createElement("span");r.textContent=`${As(n.length)} (${n.length.toFixed(2)} m)`,e(r,t("measurement",()=>{this.group.remove(...n.objs),n.el.remove(),this.measures.splice(s,1)}))}),this.notes.forEach((n,s)=>{n.el.textContent=s+1;let r=document.createElement("input");r.className="form-control form-control-sm",r.value=n.text,r.placeholder=`Note on ${n.on}`,r.setAttribute("aria-label",`Note ${s+1}`),r.dataset.note=s,r.oninput=()=>{n.text=r.value};let o=document.createElement("b");o.textContent=s+1,e(o,r,t(`note ${s+1}`,()=>{this.group.remove(n.dot),n.el.remove(),this.notes.splice(s,1)}))}),this.onChange?.(this.measures.length+this.notes.length)}export(){return this.notes.map(e=>({text:e.text||`Note on ${e.on}`,at:[e.p.x,-e.p.z,e.p.y]}))}};var mi=class{c=[];poly(e,t={}){this.c.push({k:"p",pts:e,w:.012,s:"#111",...t})}line(e,t,n,s,r){this.poly([[e,t],[n,s]],r)}rect(e,t,n,s,r){this.poly([[e,t],[e+n,t],[e+n,t+s],[e,t+s]],{close:!0,...r})}circ(e,t,n,s){this.c.push({k:"c",x:e,y:t,r:n,w:.012,s:"#111",...s})}text(e,t,n,s){this.c.push({k:"t",x:e,y:t,t:String(n),h:.1,s:"#111",a:"middle",...s})}},Oy=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;"),En=i=>+i.toFixed(4);function fr(i,e){let t=n=>`fill="${n.f||"none"}" ${n.w?`stroke="${n.s}" stroke-width="${e?En(n.w*90):n.w}"${e?' vector-effect="non-scaling-stroke"':""}${n.d?` stroke-dasharray="${n.d.map(s=>e?s*60:s).join(" ")}"`:""}`:""}`;return i.map(n=>n.k==="p"?`<path d="M${n.pts.map(s=>En(s[0])+" "+En(s[1])).join("L")}${n.close?"Z":""}" ${t(n)}/>`:n.k==="c"?`<circle cx="${En(n.x)}" cy="${En(n.y)}" r="${En(n.r)}" ${t(n)}/>`:`<text x="${En(n.x)}" y="${En(n.y)}" font-size="${En(n.h*1.35)}" text-anchor="${n.a}" fill="${n.s}"${n.b?' font-weight="700"':""}${n.r?` transform="rotate(${n.r} ${En(n.x)} ${En(n.y)})"`:""}>${Oy(n.t)}</text>`).join("")}async function Ku(i,e=36,t=24,n="Drawings"){let s=[],r=M=>s.push(M),o=M=>Uint8Array.from(M,y=>y.charCodeAt(0)&255),a=document.createElement("canvas").getContext("2d"),c=(M,y,C)=>(a.font=`${C?700:400} 100px Helvetica, Arial, "Liberation Sans"`,a.measureText(M).width/100*y),l=M=>(M*72).toFixed(2),h=M=>{let y=M.length===4?M.replace(/[0-9a-f]/gi,"$&$&"):M;return[1,3,5].map(C=>(parseInt(y.slice(C,C+2),16)/255).toFixed(3)).join(" ")},u=M=>M.replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/[^\x20-\xff]/g,"?"),d=M=>"("+M.replace(/[\\()]/g,"\\$&")+")",p=M=>M.map(y=>{let C=I=>l(t-I);if(y.k==="t"){let I=u(y.t),_=y.h*1.35,b=c(I,_,y.b),v=y.a==="middle"?b/2:y.a==="end"?b:0,A=-(y.r||0)*Math.PI/180,R=Math.cos(A),O=Math.sin(A);return`BT /${y.b?"B":"F"} ${l(_)} Tf ${h(y.s)} rg ${R.toFixed(4)} ${O.toFixed(4)} ${(-O).toFixed(4)} ${R.toFixed(4)} ${l(y.x-v*R)} ${C(y.y+v*O)} Tm ${d(I)} Tj ET`}let P=y.w?y.f?"B":"S":"f",S=`${y.w?`${l(y.w)} w ${h(y.s)} RG [${(y.d||[]).map(l).join(" ")}] 0 d `:""}${y.f?h(y.f)+" rg ":""}`;if(y.k==="c"){let I=.5523*y.r,{x:_,y:b,r:v}=y;return`${S}${l(_+v)} ${C(b)} m ${l(_+v)} ${C(b-I)} ${l(_+I)} ${C(b-v)} ${l(_)} ${C(b-v)} c ${l(_-I)} ${C(b-v)} ${l(_-v)} ${C(b-I)} ${l(_-v)} ${C(b)} c ${l(_-v)} ${C(b+I)} ${l(_-I)} ${C(b+v)} ${l(_)} ${C(b+v)} c ${l(_+I)} ${C(b+v)} ${l(_+v)} ${C(b+I)} ${l(_+v)} ${C(b)} c h ${P}`}return S+y.pts.map((I,_)=>`${l(I[0])} ${C(I[1])} ${_?"l":"m"}`).join(" ")+(y.close?" h ":" ")+P}).join(`
`);r("<< /Type /Catalog /Pages 2 0 R /PageMode /UseOutlines /Outlines 5 0 R >>"),r(`<< /Type /Pages /Count ${i.length} /Kids [${i.map((M,y)=>`${6+y*3} 0 R`).join(" ")}] /MediaBox [0 0 ${e*72} ${t*72}] /Resources << /Font << /F 3 0 R /B 4 0 R >> >> >>`);for(let M of["Helvetica","Helvetica-Bold"])r(`<< /Type /Font /Subtype /Type1 /BaseFont /${M} /Encoding /WinAnsiEncoding >>`);r(`<< /Type /Outlines /Count ${i.length} /First 8 0 R /Last ${5+i.length*3} 0 R >>`);for(let M=0;M<i.length;M++){let y=o(p(i[M].pen.c)),C=new Uint8Array(await new Response(new Blob([y]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()),P=6+M*3;r(`<< /Type /Page /Parent 2 0 R /Contents ${P+1} 0 R >>`),r([`<< /Length ${C.length} /Filter /FlateDecode >>
stream
`,C,`
endstream`]),r(`<< /Title ${d(u(`${i[M].no} ${i[M].title}`))} /Parent 5 0 R /Dest [${P} 0 R /Fit]${M?` /Prev ${P-1} 0 R`:""}${M<i.length-1?` /Next ${P+5} 0 R`:""} >>`)}r(`<< /Title ${d(u(n))} /Creator (Dream Home Generator) >>`);let g=[],x=[],m=0,f=M=>{let y=typeof M=="string"?o(M):M;g.push(y),m+=y.length};f(`%PDF-1.5
%\xE2\xE3\xCF\xD3
`),s.forEach((M,y)=>{x.push(m),f(`${y+1} 0 obj
`),[].concat(M).forEach(f),f(`
endobj
`)});let w=m;return f(`xref
0 ${s.length+1}
0000000000 65535 f 
${x.map(M=>String(M).padStart(10,"0")+` 00000 n 
`).join("")}trailer << /Size ${s.length+1} /Root 1 0 R /Info ${s.length} 0 R >>
startxref
${w}
%%EOF`),new Blob(g,{type:"application/pdf"})}var vt=i=>{let e=Math.round(i/.0254);return`${Math.floor(e/12)}'-${e%12}"`},dr=i=>`${Math.round(i*10.7639)} SF`,Pl=3.28084,Fy=i=>i.box,By=(i,e)=>i.box&&i.box.z<=e&&i.box.z+i.box.h>=e;function ef(i){if(i.marks)return i.marks;let e=[],t=[],n={},s={};for(let r of i.els)for(let o of r.voids){let a=r.axis==="x"?o.w:o.d;if(o.kind==="window"||o.kind==="bay"){let c=`${o.kind}|${a.toFixed(2)}|${o.h.toFixed(2)}`,l=n[c];l||e.push(l=n[c]={mark:"W"+(e.length+1),w:a,h:o.h,n:0,type:o.kind==="bay"?"Bay":i.spec.windows,sill:o.z-i.levels[r.st].z}),l.n++,o.mark=l.mark}else if(o.kind&&o.kind!=="opening"){let c=r.st-i.groundLevel+1,l=c<1?"B":c;s[l]=(s[l]||0)+1,o.mark=`${l}${String(s[l]).padStart(2,"0")}`,t.push({mark:o.mark,name:o.fill.name.replace(/ door$/i,""),level:i.levels[r.st].name,w:a,h:o.h,type:{int:"Interior swing",entry:"Entry, insulated",slider:"Sliding glass",garage:"Overhead sectional"}[o.kind]})}}return i.marks={win:e,doors:t}}function pr(i,e,t,n,s={}){ef(t);let{s:r,ox:o,oy:a}=e,c=_=>o+_*r,l=_=>a-_*r,h=s.t??.09,u=s.layer||"arch",d=u==="arch",p=t.levels[n].z,g=p+1.2,x=n===t.groundLevel,m=d?"#111":"#9a9a9a",f=d?"#666":"#c4c4c4",w=(_,b)=>i.rect(c(_.x),l(_.y+_.d),_.w*r,_.d*r,b),M=(_,b,v,A,R)=>i.line(c(_),l(b),c(v),l(A),R),y=(_,b,v,A)=>i.text(c(_),l(b)+h*.45,v,{h,...A}),C=(_,b,v=1.6)=>{for(let A of _.parts)A.s==="mesh"||A.z>p+v||(A.s==="cyl"?i.circ(c(A.x),l(A.y),A.r*r,b):w(A,b))};if(x&&d&&!s.simple)for(let _ of t.els){if((["Patio","Front porch","Rear porch"].includes(_.name)||!s.sheet&&["Driveway","Front walk"].includes(_.name))&&C(_,{w:.006,s:f}),_.name==="Deck"){let b=_.parts[0];w({x:b.x,y:t.D,w:b.w,d:3.6},{w:.006,s:f})}/^(Rear p|P)orch column|^Patio (table|chairs)/.test(_.name)&&C(_,{w:.006,s:m})}if(x&&d&&!s.simple)for(let[_,b,v,A]of t.canopies)i.rect(c(_),l(b+A),v*r,A*r,{w:.006,s:"#888",d:[.12,.08]});if(s.color)for(let _ of t.spaces)_.st===n&&w({x:_.x0,y:_.y0,w:_.x1-_.x0,d:_.y1-_.y0},{w:0,f:{bath:"#dbe9ec",half:"#dbe9ec",utility:"#e4e4e0",garage:"#ecebe7",hall:"#f3ede2",stair:"#f3ede2",entry:"#f3ede2",bed:"#e3e8d8",primary:"#d8e2c8",kitchen:"#f3dfc2",dining:"#f6e8d2",living:"#f6e8d2"}[_.type]||"#e8e1ee"});if(!s.simple)for(let _ of t.els)_.st===n&&_.parts[0].y<t.D+.1&&!/^Patio/.test(_.name)&&(["IfcSanitaryTerminal","IfcElectricAppliance","IfcBoiler","IfcUnitaryEquipment"].includes(_.c)?C(_,{w:.008,s:d?"#333":f}):_.c==="IfcFurniture"&&(d||/cabinet|island|countertop/.test(_.name))&&!/wall cabinets/.test(_.name)&&C(_,{w:.005,s:f}));let P=(_,b)=>{for(let Z of _.parts)w(Z,{w:.007,s:m});let v=_.parts[0],A=(_.parts.length-1)/2,R=b==="UP"?v:_.parts[2*A],O=R.x+R.w/2,F=R.y,B=R.y+A*R.d*.8;M(O,F+.1,O,B,{w:.008,s:m}),i.poly([[c(O-.08),l(B-.15)],[c(O),l(B)],[c(O+.08),l(B-.15)]],{w:.008,s:m}),s.simple||y(O,F-.2,b,{s:m})},S=t.els.find(_=>_.c==="IfcStair"&&_.st===n),I=t.els.find(_=>_.c==="IfcStair"&&_.st===n-1);if(S){if(P(S,"UP"),I&&!s.simple){let _=I.parts[I.parts.length-1];y(_.x+_.w/2,_.y-.2,"DN",{s:m})}}else I&&P(I,"DN");for(let _ of t.els){if(_.c!=="IfcWall"||_.st!==n||_.foundation||!By(_,g)||u==="frame"&&_.name.startsWith("Garage"))continue;let b=Fy(_),v=_.axis==="x",A=v?b.x:b.y,R=A+(v?b.w:b.d),O=(Z,U)=>v?{x:Z,y:b.y,w:U-Z,d:b.d}:{x:b.x,y:Z,w:b.w,d:U-Z},F=_.voids.map(Z=>[v?Z.x:Z.y,v?Z.x+Z.w:Z.y+Z.d,Z]).sort((Z,U)=>Z[0]-U[0]),B=A;for(let Z of[...F,[R,R]])Z[0]-B>.001&&w(O(B,Z[0]),{w:.004,s:d?"#111":"#b5b5b5",f:d?"#2b2b2b":"#c9c9c9"}),B=Z[1];for(let[Z,U,K]of F){let X=O(Z,U),re=v?X.y+X.d/2:X.x+X.w/2,be=(Re,we)=>v?M(Z,re+Re,U,re+Re,we):M(re+Re,Z,re+Re,U,we),Ee=(v?X.d:X.w)/2,j=(Z+U)/2,ge=(Re,we,de)=>{if(s.simple||!d||!K.mark)return;let[_e,Ae]=v?[j,re+Re]:[re+Re,j];de?i.poly([0,1,2,3,4,5].map(ze=>[c(_e)+we*Math.cos(ze*Math.PI/3),l(Ae)+we*Math.sin(ze*Math.PI/3)]),{close:!0,w:.007,f:"#fff"}):i.circ(c(_e),l(Ae),we,{w:.007,f:"#fff"}),i.text(c(_e),l(Ae)+h*.33,K.mark,{h:h*.72})};if(K.kind==="window"||K.kind==="bay"){if(w(X,{w:.007,s:m,f:"#fff"}),be(0,{w:.007,s:m}),K.kind==="bay"){let Re=_.outer*.5;v&&i.poly([[c(Z),l(re)],[c(Z),l(re+Re)],[c(U),l(re+Re)],[c(U),l(re)]],{w:.01,s:m})}ge((_.outer||1)*(Ee+.3+(K.kind==="bay"?.45:0)),h*1.25,!0)}else if(K.kind==="opening")be(Ee,{w:.005,s:f,d:[.05,.04]}),be(-Ee,{w:.005,s:f,d:[.05,.04]});else if(K.kind==="slider")w(X,{w:.007,s:m,f:"#fff"}),v&&(M(Z,re+.04,j+.05,re+.04,{w:.012,s:m}),M(j-.05,re-.04,U,re-.04,{w:.012,s:m})),ge(-(Ee+.35),h*1.15);else if(K.kind==="garage")be(Ee,{w:.007,s:m,d:[.08,.05]}),be(-Ee,{w:.007,s:m,d:[.08,.05]}),ge(Ee+.45,h*1.15);else{let Re=K.hinge==="hi",we=Re?U:Z,de=U-Z,_e=Re?-1:1,Ae=re+K.side*Ee,ze=[];for(let q=0;q<=12;q++){let Te=q/12*Math.PI/2,k=we+_e*de*Math.cos(Te),$e=Ae+K.side*de*Math.sin(Te);ze.push(v?[c(k),l($e)]:[c($e),l(k)])}i.poly(ze,{w:.005,s:f}),v?M(we,Ae,we,Ae+K.side*de,{w:.014,s:m}):M(Ae,we,Ae+K.side*de,we,{w:.014,s:m}),ge(K.side*(Ee+.42),h*1.15)}}}for(let _ of t.els)_.c==="IfcRailing"&&_.st===n&&w(_.parts[0],{w:.007,s:m});if(!s.simple)for(let _ of t.spaces){if(_.st!==n)continue;let b=(_.x1-_.x0)*r,v=(_.x0+_.x1)/2,A=(_.y0+_.y1)/2,R=d?_.name.replace(/^(Level \d|Basement) Hall/,"Hall").toUpperCase():_.name.replace(/^(Level \d|Basement) Hall/,"Hall");if(!d&&(u==="fnd"||u==="frame")||_.type==="stair")continue;let O=Math.max(4,Math.floor(b/(h*.98))),F=[];for(let X of R.split(" ")){let re=F[F.length-1];re&&(re+" "+X).length<=O?F[F.length-1]=re+" "+X:F.push(X)}let B=_.type==="hall",Z=d&&!B?[`${vt(_.x1-_.x0)} x ${vt(_.y1-_.y0)}`,dr(_.area)]:[],U=F.length+Z.length,K=l(A)-(U-1)*h*.85+h*.4+(d?0:h*5);[...F,...Z].forEach((X,re)=>{let be=re<F.length,Ee=h*(be?1:.78);d&&i.rect(c(v)-X.length*Ee*.5,K+re*h*1.7-Ee*1.15,X.length*Ee,Ee*1.5,{w:0,f:s.color?"#ffffffcc":"#fff"}),i.text(c(v),K+re*h*1.7,X,{h:Ee,b:d&&be,s:d?"#111":"#888"})})}s.dims&&tf(i,{X:c,Y:l,L:M,t:h},t,n)}function Rt(i,e,t,n,s,r){let{X:o,Y:a,t:c}=e;if(t=[...new Set(t.map(p=>+p.toFixed(3)))].sort((p,g)=>p-g),t.length<2)return;let l={w:.006,s:"#333"},h=p=>s==="x"?[o(p),a(n)]:[o(n),a(p)],u=h(t[0]),d=h(t[t.length-1]);i.poly([u,d],l),t.forEach((p,g)=>{let[x,m]=h(p),f=c*.45;if(i.line(x-f,m+f,x+f,m-f,{w:.013}),r!==void 0){let w=s==="x"?[x,a(r)]:[o(r),m],M=Math.sign(s==="x"?m-w[1]:x-w[0]);s==="x"?i.line(x,w[1]+M*c,x,m+M*f,{w:.004,s:"#777"}):i.line(w[0]+M*c,m,x+M*f,m,{w:.004,s:"#777"})}if(g){let w=t[g-1],M=h((p+w)/2),y=vt(p-w),C=Math.hypot(h(p)[0]-h(w)[0],h(p)[1]-h(w)[1]),P=Math.min(c,C/(y.length*.72));if(P<c*.45)return;s==="x"?i.text(M[0],M[1]-c*.45,y,{h:P}):i.text(M[0]-c*.45,M[1],y,{h:P,r:-90})}})}function tf(i,e,t,n){let s=n===t.groundLevel,r=t.spaces.filter(g=>g.st===n&&!["hall","garage"].includes(g.type)),o=g=>{let x=r.filter(m=>m.y0<t.hall[1]===g).sort((m,f)=>m.x0-f.x0);return[0,...x.slice(1).map((m,f)=>(m.x0+x[f].x1)/2),t.W]},a=g=>[0,...t.els.find(m=>m.c==="IfcWall"&&m.st===n&&m.axis==="x"&&!m.foundation&&m.box&&Math.abs(m.box.y-g)<.01&&m.box.w>t.W-.1).voids.map(m=>m.x+m.w/2),t.W],c=s?-t.porch-.7:-.9,l=s?t.x0:0,h=s?t.x1:t.W,u=Math.max(.55,e.t*2.3/Math.abs(e.X(1)-e.X(0)));n>=t.groundLevel&&(Rt(i,e,a(0),c,"x",0),Rt(i,e,a(t.D-.2),t.D+.8,"x",t.D)),Rt(i,e,o(!0),c-u,"x",0),Rt(i,e,s?[t.x0,0,t.W,t.x1]:[0,t.W],c-2*u,"x",0),Rt(i,e,o(!1),t.D+.8+u,"x",t.D);let d=[0,t.hall[0]+.06,t.hall[2]+.06,t.D],p=t.garLeft;Rt(i,e,d,p?h+.8:l-.8,"y",p?t.W:0),Rt(i,e,[0,t.D],p?h+.8+u:l-.8-u,"y",p?t.W:0),s&&t.garW&&Rt(i,e,[0,t.garD],p?t.x0-.8:t.x1+.8,"y",p?t.x0:t.x1)}function Ju(i,e,t,n,s=.09){let{s:r,ox:o,oy:a}=e,c=-.15,l={front:[(S,I)=>S,(S,I)=>I,[0,-1]],rear:[S=>-S,(S,I)=>-I,[0,1]],left:[(S,I)=>-I,S=>S,[-1,0]],right:[(S,I)=>I,S=>-S,[1,0]]}[n],[h,u,d]=l,p=S=>o+S*r,g=S=>a-S*r,x=[],m=[],f=(S,I,_,b,v,A,R)=>{if(_<c){if(m.push([S,I,_,Math.min(b,c)]),b<=c)return;_=c}x.push({dep:v,m:R,e:A,pts:[[S,_],[I,_],[I,b],[S,b]]})};for(let S of t.els)if(S.foundation||S.c==="IfcFooting"||S.c==="IfcWall"&&(S.props.IsExternal||S.pre==="PARAPET")||S.c==="IfcWindow"||S.c==="IfcDoor"&&S.void.kind!=="int"||S.c==="IfcRoof"||S.pre==="CLADDING"||S.c==="IfcColumn"||S.c==="IfcSolarDevice"||S.c==="IfcShadingDevice"||S.c==="IfcBeam"||S.pre==="MOLDING"||S.name.startsWith("Porch railing")||["Condenser","Outdoor heat pump unit","Deck","Patio","Front porch","Rear porch","Garage slab"].includes(S.name)){if(S.c==="IfcDoor"){let _=S.void,b=h(_.x,_.y),v=h(_.x+_.w,_.y+_.d),A=Math.min(b,v),R=Math.max(b,v),O=Math.min(u(_.x,_.y),u(_.x+_.w,_.y+_.d))-.01;if(R-A<.5)continue;f(A,R,_.z,_.z+_.h,O,S,"trim");let F=R-A,B=_.kind==="garage"?4:0;for(let Z=1;Z<B;Z++)x.push({dep:O-.001,line:!0,pts:[[A,_.z+Z*_.h/B],[R,_.z+Z*_.h/B]]});if(_.kind==="slider"&&x.push({dep:O-.001,line:!0,pts:[[A+F/2,_.z],[A+F/2,_.z+_.h]]}),_.kind==="entry")for(let[Z,U,K,X]of[[.15,.45,.1,.42],[.55,.85,.1,.42],[.15,.45,.5,.92],[.55,.85,.5,.92]])f(A+Z*F,A+U*F,_.z+K*_.h,_.z+X*_.h,O-.002,S,"trim");continue}for(let _ of S.parts){if(_.s==="mesh"){for(let U of _.f){let K=U.map(de=>_.v[de]),X=K[0],re=K[1],be=K[2],Ee=re.map((de,_e)=>de-X[_e]),j=be.map((de,_e)=>de-X[_e]),ge=Ee[1]*j[2]-Ee[2]*j[1],Re=Ee[2]*j[0]-Ee[0]*j[2],we=Math.hypot(ge,Re,Ee[0]*j[1]-Ee[1]*j[0]);(ge*d[0]+Re*d[1])/we<.05||x.push({dep:K.reduce((de,_e)=>de+u(_e[0],_e[1]),0)/K.length-(S.c==="IfcSolarDevice"?1:0),m:_.m,e:S,pts:K.map(de=>[h(de[0],de[1]),de[2]])})}continue}let[b,v,A,R]=_.s==="cyl"?[_.x-_.r,_.y-_.r,_.x+_.r,_.y+_.r]:[_.x,_.y,_.x+_.w,_.y+_.d],O=h(b,v),F=h(A,R),B=S.void,Z=S.c==="IfcWindow"&&S.void&&Math.abs(S.void.host.axis==="x"?d[1]:d[0])?.25:0;S.c==="IfcWindow"&&S.void&&!Z||f(Math.min(O,F),Math.max(O,F),_.z,_.z+_.h,Math.min(u(b,v),u(A,R))-Z,S,_.m)}}for(let[S,I,_,b]of m)i.rect(p(S),g(b),(I-S)*r,(b-_)*r,{w:.005,s:"#999",d:[.08,.06]});x.sort((S,I)=>I.dep-S.dep);let w={siding:.15,shingle:.18,brick:.12,seam:0,stone:.3};for(let S of x){let I=S.pts.map(([O,F])=>[p(O),g(F)]);if(S.line){i.poly(I,{w:.006,s:"#444"});continue}let _=S.e.c==="IfcShadingDevice"||S.e.c==="IfcRailing";i.poly(I,{close:!0,w:_?.003:.011,s:_?"#555":"#111",f:S.m==="glass"?"#e3ebee":"#fff"});let b=w[ht[S.m]?.tex];if(!b||!(S.e.c==="IfcWall"||S.e.c==="IfcRoof"||S.e.pre==="CLADDING"))continue;let v=S.pts.map(O=>O[1]),A=Math.min(...v),R=Math.max(...v);if(!(R-A<.35))for(let O=A+b;O<R-.01;O+=b){let F=[];S.pts.forEach((B,Z)=>{let U=S.pts[(Z+1)%S.pts.length];(B[1]-O)*(U[1]-O)<0&&F.push(B[0]+(O-B[1])/(U[1]-B[1])*(U[0]-B[0]))}),F.length===2&&i.line(p(F[0]),g(O),p(F[1]),g(O),{w:.003,s:"#b0b0b0"})}}let M=x.flatMap(S=>S.pts.map(I=>I[0])),y=Math.min(...M),C=Math.max(...M);i.line(p(y-1.2),g(c),p(C+1.2),g(c),{w:.03}),i.text(p(y-1.2),g(c)+s*1.8,"GRADE",{h:s*.9,a:"start"});let P=[...t.levels.filter(S=>S.z>=0).map(S=>[S.name==="Roof"?"TOP OF WALL":`${S.name.toUpperCase()} FLOOR`,S.z]),["ROOF PEAK",t.peak]];for(let[S,I]of P)i.line(p(C+.3),g(I),p(C+3),g(I),{w:.006,d:[.12,.05,.03,.05]}),i.text(p(C+.6),g(I)-s*.5,`${S}  +${vt(I)}`,{h:s*.85,a:"start"});return[y,C]}function zy(i,e,t,n=.09){let s=t.spaces.find(x=>x.type==="stair")||t.spaces.find(x=>x.type==="living"),r=t.mirrored?s.x1-.5:s.x0+.5,{s:o,ox:a,oy:c}=e,l=x=>a+x*o,h=x=>c-x*o;i.poly([[l(-1.8),h(-.15)],[l(0),h(-.15)]],{w:.03}),i.poly([[l(t.D),h(-.15)],[l(t.D+1.8),h(-.15)]],{w:.03});let u={IfcWall:"#3a3a3a",IfcSlab:"#8b8b8b",IfcFooting:"#b9b9b9"};for(let x of t.els)for(let m of x.parts){if(m.s==="mesh"){if(x.c!=="IfcRoof")continue;let y=[];for(let I of m.f)I.forEach((_,b)=>{let v=m.v[_],A=m.v[I[(b+1)%I.length]];if((v[0]-r)*(A[0]-r)<0){let R=(r-v[0])/(A[0]-v[0]);y.push([v[1]+R*(A[1]-v[1]),v[2]+R*(A[2]-v[2])])}});if(y.length<3)continue;let C=y.reduce((I,_)=>I+_[0],0)/y.length,P=y.reduce((I,_)=>I+_[1],0)/y.length;y.sort((I,_)=>Math.atan2(I[1]-P,I[0]-C)-Math.atan2(_[1]-P,_[0]-C));let S=y.filter((I,_)=>!_||Math.hypot(I[0]-y[_-1][0],I[1]-y[_-1][1])>.001);i.poly(S.map(([I,_])=>[l(I),h(_)]),{close:!0,w:.022,f:"#fff"}),/^(Gable|Hip) roof$/.test(x.name)&&i.text(l(C),h(t.levels.at(-1).z)-n*2.2,"ROOF FRAMING AND ATTIC INSULATION BY ENGINEER / LOCAL CODE",{h:n*.85});continue}if(m.s==="cyl"||!(m.x<r&&m.x+m.w>r)||["IfcCovering","IfcLightFixture","IfcController","IfcBuildingElementProxy","IfcWindow","IfcDoor","IfcFurniture","IfcRailing"].includes(x.c)||m.y>t.D+4||x.c==="IfcWall"&&m.m==="drywall"&&x.parts.length>1)continue;let f=[[m.z,m.z+m.h]];if(x.axis==="x")for(let y of x.voids)y.x<r&&y.x+y.w>r&&(f=f.flatMap(([C,P])=>[[C,Math.min(P,y.z)],[Math.max(C,y.z+y.h),P]]).filter(([C,P])=>P-C>.001));let w=[[m.y,m.y+m.d]];if(x.axis==="z")for(let y of x.voids)y.x<r&&y.x+y.w>r&&(w=w.flatMap(([C,P])=>[[C,Math.min(P,y.y)],[Math.max(C,y.y+y.d),P]]).filter(([C,P])=>P-C>.001));let M=u[x.c];for(let[y,C]of f)for(let[P,S]of w)x.c==="IfcWall"&&S-P>1||i.rect(l(P),h(C),(S-P)*o,(C-y)*o,{w:M?.012:.006,s:M?"#111":"#666",f:M||"#fff"})}for(let x of t.spaces)x.x0<r&&x.x1>r&&x.type!=="stair"&&i.text(l((x.y0+x.y1)/2),h(x.z+x.h-.35),x.name.toUpperCase(),{h:n*.85});let d=t.D+2.2,p={X:l,Y:h,t:n},g=Math.min(...t.els.filter(x=>x.c==="IfcFooting").map(x=>x.parts[0].z));for(let x of[...t.levels.map(m=>[m.name==="Roof"?"TOP OF WALL":`${m.name.toUpperCase()} FLOOR`,m.z]),["ROOF PEAK",t.peak],["BOTTOM OF FOOTING",g]])i.line(l(t.D+.9),h(x[1]),l(d+3.4),h(x[1]),{w:.006,d:[.12,.05,.03,.05]}),i.text(l(d+.7),h(x[1])-n*.5,`${x[0]}  ${x[1]<0?"-":"+"}${vt(Math.abs(x[1]))}`,{h:n*.85,a:"start"});return Rt(i,p,[g,...t.levels.map(x=>x.z),t.peak],d,"y"),Rt(i,p,[0,t.hall[0]+.06,t.hall[2]+.06,t.D],g-.7,"x",g),r}function Dl(i){let e=i.lot,t=Math.max(i.D+2,...i.holes.map(n=>n[1]+n[3]+1.5));return e?[Math.min(e.x,i.x0)-3.5,Math.max(e.x+e.w,i.x1)+1.5,Math.min(e.y,-i.porch)-4.5,Math.max(e.y+e.d,t)+1.5]:[i.x0-4,i.x1+4,-9,t+2]}function Ll(i,e,t,n){let{s,ox:r,oy:o}=e,a=x=>r+x*s,c=x=>o-x*s,l=(x,m,f,w,M)=>i.rect(a(x),c(m+w),f*s,w*s,M),h=(x,m,f,w)=>i.text(a(x),c(m)+n*.4,f,{h:n,...w}),u=t.lot,d={X:a,Y:c,t:n};u&&l(u.x,u.y,u.w,u.d,{w:0,f:"#f6f8f3"});for(let x of t.els){let m=x.parts[0];["Driveway","Front walk","Front porch","Rear porch","Patio"].includes(x.name)?(x.parts.forEach(f=>l(f.x,f.y,f.w,f.d,{w:.008,s:"#555",f:"#ececea"})),m.w>2&&m.d>1.4&&h(m.x+m.w/2,m.y+m.d/2,x.name.toUpperCase().replace("FRONT ",""),{h:Math.min(n,m.w*s/9)})):x.name==="Deck"?(l(m.x,t.D,m.w,3.6,{w:.008,s:"#555",f:"#efe6da"}),h(m.x+m.w/2,t.D+1.8,"DECK")):x.name==="Pool deck"?x.parts.forEach(f=>l(f.x,f.y,f.w,f.d,{w:.005,s:"#777"})):x.name==="Pool water"&&(l(m.x,m.y,m.w,m.d,{w:.014,f:"#d6e8ee"}),h(m.x+m.w/2,m.y+m.d/2,"POOL"))}if(l(0,0,t.W,t.D,{w:.025,f:"#d8d8d6"}),h(t.W/2,t.D/2,`${t.spec.stories}-STORY HOME`,{h:Math.min(n*1.3,t.W*s/13),b:!0}),t.garW){let x=t.garLeft?t.x0:t.W;l(x,0,t.garW,t.garD,{w:.025,f:"#e6e6e4"}),h(x+t.garW/2,t.garD/2,"GARAGE",{h:Math.min(n,t.garW*s/8)})}if(t.overhang&&l(-t.overhang,-t.overhang,t.W+2*t.overhang,t.D+2*t.overhang,{w:.006,s:"#555",d:[.1,.06]}),!u){Rt(i,d,[t.x0,0,t.W,t.x1],-7.2,"x",-6.1),Rt(i,d,[0,t.D],t.garLeft?t.W+2.6:-2.6,"y",t.garLeft?t.W:0),h((t.x0+t.x1)/2,-8.4,"STREET",{h:n*1.8});return}let p=u.w-2*u.side,g=u.d-u.front-u.rear;p>0&&g>0&&(l(u.x+u.side,u.y+u.front,p,g,{w:.012,s:"#a3271b",d:[.14,.08]}),i.text(a(u.x+u.side)+n,c(u.y+u.d-u.rear)+n*1.6,"SETBACK LINE",{h:n*.8,a:"start",s:"#a3271b"})),l(u.x,u.y,u.w,u.d,{w:.03,d:[.4,.08,.08,.08]}),i.text(a(u.x)+n,c(u.y+u.d)+n*1.6,"PROPERTY LINE",{h:n*.8,a:"start"}),Rt(i,d,[u.x,t.x0,t.x1,u.x+u.w],u.y-1.2,"x",u.y),Rt(i,d,[u.x,u.x+u.w],u.y-2.4,"x",u.y),Rt(i,d,[u.y,0,t.D,u.y+u.d],u.x-1.2,"y",u.x),Rt(i,d,[u.y,u.y+u.d],u.x-2.4,"y",u.x),h(u.x+u.w/2,u.y-3.8,"STREET",{h:n*1.6})}var Qu=[[.5,"1/2"],[.375,"3/8"],[.25,"1/4"],[.1875,"3/16"],[.125,"1/8"],[.09375,"3/32"],[.0625,"1/16"],[.03125,"1/32"]],zi={x:.6,y:.6,w:30.9,h:22.8};function nf(i,e){let t=[],n=i.spec,s=new Date().toLocaleDateString("en-US"),r=i.groundLevel,o=i.levels.slice(0,-1),a=i.levels.length-1,c=i.levels[a].z,l=(v,A,R)=>{let O=new mi,F="AS NOTED";O.setScale=B=>{F=B},O.rect(.35,.35,35.3,23.3,{w:.04}),R(O),h(O,v,A,F),t.push({no:v,title:A,pen:O})},h=(v,A,R,O)=>{v.line(32,.35,32,23.65,{w:.03});let Z=32+3.65/2,U=be=>v.line(32,be,32+3.65,be,{w:.012}),K=(be,Ee,j,ge={})=>v.text(Z,Ee,be,{h:Math.min(j,3.3/Math.max(1,be.length)/.72),...ge});K((e.name||"Dream Home").toUpperCase(),1.3,.24,{b:!0}),K(e.address||"Site address to be confirmed",1.8,.12),U(2.3),K("PRELIMINARY",3,.24,{b:!0,s:"#b3261e"}),K("NOT FOR CONSTRUCTION",3.4,.16,{b:!0,s:"#b3261e"}),K("Requires review, engineering and seal by",3.85,.1),K("licensed professionals before permit or use",4.05,.1),U(4.4),v.text(32+.15,4.7,"PROFESSIONAL SEAL",{h:.09,a:"start",s:"#666"}),U(8.6),v.text(32+.15,8.9,"REVISIONS",{h:.09,a:"start",s:"#666"}),v.text(32+.15,9.3,`${e.rev||1}   ${s}   Issued for review`,{h:.1,a:"start"}),U(13),[["DATE",s],["SCALE",O],["DRAWN BY","Dream Home Generator"],["LIVING AREA",`${n.sqft.toLocaleString("en-US")} SF`]].forEach(([be,Ee],j)=>{v.text(32+.15,13.4+j*.75,be,{h:.085,a:"start",s:"#666"}),v.text(32+.15,13.7+j*.75,Ee,{h:.12,a:"start"})}),U(18.6);let X=R.toUpperCase().split(" "),re=[];for(let be of X)re.length&&(re.at(-1)+" "+be).length<19?re[re.length-1]+=" "+be:re.push(be);re.forEach((be,Ee)=>K(be,19.2+Ee*.36,.19,{b:!0})),U(21.2),K(A,22.8,.62,{b:!0})},u=(v,A,[R,O,F,B],Z,U)=>{let K=Qu.find(([j])=>(O-R)*Pl*j<=A.w&&(B-F)*Pl*j<=A.h-.9)||Qu.at(-1),X=K[0]*Pl;v.setScale(`${K[1]}" = 1'-0"`);let re={s:X,ox:A.x+A.w/2-(R+O)/2*X,oy:A.y+(A.h-.9)/2+(F+B)/2*X},be=Math.min(A.y+A.h-.25,A.y+(A.h-.9)/2+(B-F)/2*X+.65),Ee=A.x+.4;return v.circ(Ee,be,.22,{w:.015}),v.text(Ee,be+.06,U||1,{h:.14,b:!0}),v.text(Ee+.4,be-.02,Z.toUpperCase(),{h:.16,b:!0,a:"start"}),v.text(Ee+.4,be+.22,`SCALE: ${K[1]}" = 1'-0"`,{h:.1,a:"start"}),v.line(Ee+.4,be+.05,Ee+5.5,be+.05,{w:.02}),re},d=(v,A,R,O,F,B=60)=>(v.text(A,R,O,{h:.14,b:!0,a:"start"}),R+=.32,F.forEach((Z,U)=>{let K=[""];for(let X of Z.split(" "))(K.at(-1)+X).length>B?K.push(X):K[K.length-1]+=(K.at(-1)?" ":"")+X;v.text(A,R,`${U+1}.`,{h:.105,a:"start"}),K.forEach(X=>{v.text(A+.3,R,X,{h:.105,a:"start"}),R+=.2}),R+=.05}),R),p=(v,A,R)=>{v.circ(A,R,.35,{w:.012}),v.poly([[A,R-.35],[A-.12,R+.2],[A,R+.1],[A+.12,R+.2]],{close:!0,f:"#111"}),v.text(A,R-.45,"PLAN N",{h:.1})},g=v=>v===r?[i.x0-2.2,i.x1+2.2,-i.porch-2.6,i.D+(n.deck||n.patio?(n.deck?3.7:0)+(n.patio?3.7:0):n.rearPorch?4:2.2)]:[-2.6,i.W+1.2,-2.8,i.D+2.4],x=(v,A,R,O,F=o.map((B,Z)=>Z))=>F.forEach((B,Z)=>l(`${v}${Z+1}`,`${o[B].name} ${A}`,U=>{let K=u(U,zi,g(B),`${o[B].name} ${A}`);pr(U,K,i,B,{layer:R,sheet:!0,dims:R==="arch"||R==="fnd"}),O?.(U,K,B)})),{win:m,doors:f}=ef(i),w=(v,A,R,O,F,B)=>{let Z=F.reduce((X,re)=>X+re[1],0),U=Math.min(.26,21/(B.length+2));v.text(A,R,O,{h:.15,b:!0,a:"start"}),R+=.2;let K=(X,re,be)=>{let Ee=A;v.rect(A,R+re*U,Z,U,{w:.006,f:be?"#e6e6e6":void 0}),F.forEach(([,j],ge)=>{v.text(Ee+.07,R+re*U+U*.68,X[ge],{h:Math.min(U*.4,(j-.1)/Math.max(1,String(X[ge]).length)/.72),a:"start",b:be}),Ee+=j,ge<F.length-1&&v.line(Ee,R+re*U,Ee,R+(re+1)*U,{w:.004})})};return K(F.map(X=>X[0]),0,!0),B.forEach((X,re)=>K(X,re+1)),R+(B.length+1)*U};l("G0.0","Cover sheet",v=>{v.text(1,2,(e.name||"Dream Home").toUpperCase(),{h:Math.min(.7,18/(e.name||"Dream Home").length),b:!0,a:"start"}),v.text(1,2.6,`${n.homeType[0].toUpperCase()+n.homeType.slice(1)} home, ${n.stories} ${n.stories>1?"stories":"story"}${n.basement?" with basement":""}`,{h:.2,a:"start"});let[A,R]=[i.x0-1.5,i.x1+3.5],O=u(v,{x:1,y:3.4,w:19,h:10},[A,R,-1,i.peak+.5],"Front elevation");Ju(v,O,i,"front",.08);let F=w(v,21.5,1.6,"PROJECT DATA",[["Item",4.2],["Value",5.6]],[["Living area",`${n.sqft.toLocaleString("en-US")} SF`],["Footprint",`${vt(i.W)} x ${vt(i.D)}`],["Basement",n.basement?dr(i.W*i.D):"None"],["Garage",i.garW?`${n.garage}-car, ${dr(i.garW*i.garD)}`:"None"],["Bedrooms / bathrooms",`${n.bedrooms} / ${n.bathrooms}`],["Ceiling height",`${n.ceiling}'-0"`],["Height above main floor",vt(i.peak)],["Exterior / roof",`${ht[i.extMat].name}${i.accent?` with ${ht[n.accentMat].name.toLowerCase()} ${{base:"base",first:"first floor",front:"front"}[i.accent]}`:""} / ${ht["roof_"+n.roof].name}`],["Electrical service",`${n.electrical} A`],["Water heater",n.waterHeater],["HVAC",n.hvac]]);v.index=F,d(v,1,15.2,"GENERAL NOTES",["These drawings are a preliminary design set generated from a concept model. They are not permit or construction documents.","An architect or engineer licensed where the home will be built must verify, complete and seal the documents as the local building department requires.","Structural sizes, soil bearing, frost depth, snow, wind and seismic loads, energy compliance and mechanical, electrical and plumbing design are by others.","Verify every dimension on site. Do not scale the drawings. Dimensions run to outside wall faces and partition centres.","Zoning, setbacks, easements, utilities and flood zone have not been checked.","Confirm adopted codes and local amendments with the building department before design is completed."],105)}),l("C1.0","Site plan",v=>{let A=i.lot,R=u(v,{...zi,x:8.2,w:23.2},Dl(i),"Site plan");Ll(v,R,i,.1),p(v,30.7,1.4);let O=d(v,.9,1.2,"SITE NOTES",[A?"Lot lines and setbacks are drawn as a plain rectangle from values entered by the owner. They are not from a survey.":"Property lines, setbacks, easements and topography are not shown. Add them from a survey.","Slope finished grade away from the house on all sides.","Locate water, sewer or septic, gas and electric services before work starts.",n.pool?"Provide a pool barrier, alarms and equipment as local code requires.":"Confirm tree, erosion and drainage rules."],60);if(A){let F=K=>`${(K/.3048).toFixed(1)} ft`,B=A.yards,Z=(K,X)=>K>=X-.005?"OK":"NO",U=w(v,.9,O+.5,"ZONING CHECK (VALUES AS ENTERED)",[["Item",2.5],["Required",1.7],["Drawn",1.7],["Check",1]],[["Front yard",F(A.front),F(B.front),Z(B.front,A.front)],["Rear yard",F(A.rear),F(B.rear),Z(B.rear,A.rear)],["Left side yard",F(A.side),F(B.left),Z(B.left,A.side)],["Right side yard",F(A.side),F(B.right),Z(B.right,A.side)],["Lot coverage",A.cover?`${A.cover}% max`:"Not entered",`${A.coverage.toFixed(1)}%`,A.cover?A.coverage<=A.cover+.05?"OK":"NO":"-"],["Lot area","-",dr(A.w*A.d),"-"]]);A.issues.length+A.notes.length&&d(v,.9,U+.5,"TO RESOLVE",[...A.issues,...A.notes],60)}}),l("S1.0","Foundation plan",v=>{let A=u(v,zi,[i.x0-2.4,i.x1+2.4,-i.porch-2.4,i.D+(n.rearPorch?4.4:2.6)],"Foundation plan"),R=F=>A.ox+F*A.s,O=F=>A.oy-F*A.s;for(let F of i.els)if(F.c==="IfcFooting"){let B=F.parts[0];v.rect(R(B.x),O(B.y+B.d),B.w*A.s,B.d*A.s,{w:.008,s:"#555",d:[.09,.05]})}for(let F of i.els)if(F.foundation){let B=F.parts[0];v.rect(R(B.x),O(B.y+B.d),B.w*A.s,B.d*A.s,{w:.02,f:"#cfcfcf"})}v.text(R(i.W/2),O(i.hall[0]-1.4),n.basement?"BASEMENT SLAB ON GRADE":"SLAB ON GRADE",{h:.15,b:!0}),v.text(R(i.W/2),O(i.hall[0]-1.4)+.25,"THICKNESS, REINFORCING, VAPOR BARRIER BY ENGINEER",{h:.1}),i.garW&&v.text(R(i.garLeft?i.x0/2:i.W+i.garW/2),O(i.garD/2),"GARAGE SLAB, SLOPE TO DOOR",{h:.11}),tf(v,{X:R,Y:O,t:.09},i,r),d(v,1,1.1,"FOUNDATION NOTES",['Shown: 7 7/8" concrete walls on 20" x 10" strip footings. Sizes are placeholders for the engineer to confirm.',n.basement?`Bottom of footing about ${vt(-(i.levels[0].z-.55))} below main floor.`:`Bottom of footing is drawn 3'-0" below main floor. Set the real depth from local frost and soil conditions.`,"Interior footings support the bearing walls along the hall.","Obtain a soils report or confirm the presumptive bearing value."],60)});let M=(v,A,R,O)=>l(v,A,F=>{let B=O?i.overhang:0,Z=u(F,zi,[-2.6,i.W+2,-2.4,i.D+2.4],A),U=j=>Z.ox+j*Z.s,K=j=>Z.oy-j*Z.s,X=O?.6096:.4064,re=i.spaces.find(j=>j.type==="stair"&&j.st===R);pr(F,Z,i,R-1,{layer:"frame",simple:!0});let be=(j,ge,Re)=>F.line(U(j),K(ge),U(j),K(Re),{w:.007,s:"#1f4e79"});for(let j=.2;j<i.W-.1;j+=X)O?be(j,-B,i.D+B):(be(j,0,i.hall[0]+.06),be(j,i.hall[0]+.06,i.hall[2]+.06),re&&j>re.x0&&j<re.x1||be(j,i.hall[2]+.06,i.D));re&&!O&&(F.rect(U(re.x0),K(re.y1),(re.x1-re.x0)*Z.s,(re.y1-re.y0)*Z.s,{w:.02,f:"#fff"}),F.text(U((re.x0+re.x1)/2),K((re.y0+re.y1)/2),"STAIR OPENING",{h:.1}));let Ee=(j,ge)=>{F.rect(U(i.W/2)-3.1,K(j)-.18,6.2,.36,{w:.008,f:"#fff"}),F.text(U(i.W/2),K(j)+.05,ge,{h:.11})};O?Ee(i.D/2,i.form==="flat"?'ROOF JOISTS OR TRUSSES @ 24" O.C., SLOPE TO DRAIN':`ROOF TRUSSES @ 24" O.C., SPAN ${vt(i.D)}, PITCH ${(i.pitch*12).toFixed(0)}:12`):(Ee(i.hall[0]/2,`FLOOR JOISTS @ 16" O.C., CLEAR SPAN ${vt(i.hall[0]-.2)}`),Ee((i.hall[2]+i.D)/2,`FLOOR JOISTS @ 16" O.C., CLEAR SPAN ${vt(i.D-i.hall[2]-.32)}`)),Rt(F,{X:U,Y:K,t:.09},[0,i.W],-1.5,"x",0),Rt(F,{X:U,Y:K,t:.09},O?[0,i.D]:[0,i.hall[0]+.06,i.hall[2]+.06,i.D],-1.4,"y",0),d(F,1,1.1,"FRAMING NOTES",["Layout and spans only. Member sizes, headers, connections and lateral bracing are by the engineer or truss manufacturer.",O?i.form==="hip"?"Hip ends need girder and jack trusses, not shown.":"Provide uplift connections as the wind design requires.":"Double joists and headers around the stair opening."],70)}),y=2;for(let v=1;v<o.length;v++)M(`S${y++}.0`,`${o[v].name} floor framing plan`,v);M(`S${y}.0`,"Roof framing plan",a,!0),x("A1.","floor plan","arch",v=>p(v,30.7,1.3)),l("A2.0","Roof plan",v=>{let A=i.overhang,R=u(v,zi,[i.x0-2.4,i.x1+2.4,-4,i.D+(n.rearPorch?4.6:2.6)],"Roof plan"),O=U=>R.ox+U*R.s,F=U=>R.oy-U*R.s;if(i.garW){let U=i.els.find(K=>K.name==="Garage roof").parts[0];v.rect(O(U.x),F(U.y+U.d),U.w*R.s,U.d*R.s,{w:.02,f:"#fff"}),v.text(O(i.garLeft?i.x0/2:i.W+i.garW/2),F(i.garD/2),"LOW-SLOPE GARAGE ROOF",{h:.11})}let B=i.els.find(U=>["Gable roof","Hip roof","Flat roof"].includes(U.name)),Z=B.parts[0];Z.s==="mesh"?Z.f.slice(5).forEach(U=>v.poly(U.map(K=>[O(Z.v[K][0]),F(Z.v[K][1])]),{close:!0,w:.025,f:"#fff"})):v.rect(O(0),F(i.D),i.W*R.s,i.D*R.s,{w:.03,f:"#fff"}),v.rect(O(0),F(i.D),i.W*R.s,i.D*R.s,{w:.008,d:[.1,.06]});for(let U of i.els)U.c==="IfcSolarDevice"&&v.poly([4,5,6,7].map(K=>[O(U.parts[0].v[K][0]),F(U.parts[0].v[K][1])]),{close:!0,w:.014,f:"#e3ebee"});for(let[U,K,X,re]of i.canopies)v.rect(O(U),F(K+re),X*R.s,re*R.s,{w:.018,f:"#fff"});if(Z.s==="mesh"&&Z.f.slice(5).forEach(U=>v.poly(U.map(K=>[O(Z.v[K][0]),F(Z.v[K][1])]),{close:!0,w:.025})),i.canopies.length){let[U,K,X]=i.canopies[0];v.text(O(U+X/2),F(K)-.18,"PORCH ROOF",{h:.1})}for(let U of i.els)if(/^Dormer \d+ roof/.test(U.name))for(let K of U.parts)v.poly(K.v.slice(0,4).map(([X,re])=>[O(X),F(re)]),{close:!0,w:.014,f:"#fff"});v.text(O(i.W/2),F(i.D*.72),i.form==="flat"?'SLOPE 1/4" PER FOOT TO DRAINS':`SLOPE ${(i.pitch*12).toFixed(0)}:12`,{h:.14,b:!0}),v.text(O(i.W/2),F(i.D*.72)+.25,ht["roof_"+n.roof].name.toUpperCase(),{h:.11}),Rt(v,{X:O,Y:F,t:.09},[-A,0,i.W,i.W+A],i.canopies.length?-i.porch-.9:-2.2,"x",-A),Rt(v,{X:O,Y:F,t:.09},[-A,0,i.D,i.D+A],i.garLeft?i.W+A+.9:-A-.9,"y",i.garLeft?i.W+A:-A)});let C=`EXTERIOR: ${[ht[i.extMat].name,i.accent&&`${ht[n.accentMat].name} accent`,ht["roof_"+n.roof].name,n.shutters&&n.shutters!=="none"&&`${n.shutters==="board"?"board and batten":n.shutters} shutters`,{stoop:"open stoop",portico:"portico",front:"full front porch",wrap:"wraparound porch"}[i.porchType],n.rearPorch&&"covered rear porch"].filter(Boolean).join(" / ")}`.toUpperCase(),P=(v,A,R)=>l(v,`${A[0].toUpperCase()+A.slice(1)} and ${R} elevations`,O=>[A,R].forEach((F,B)=>{let Z=F==="left"||F==="right",U=Z?[Math.min(-i.porch-.4,-i.overhang),i.D+1+(n.rearPorch&&!n.deck&&!n.patio?3.6:0)+(n.deck?3.6:0)+(n.patio?3.6:0)]:[i.x0-.5,i.x1+.5],K=F==="rear"||F==="left"?[-U[1],-U[0]]:U,X=u(O,{...zi,y:.6+B*11.4,h:11.4},[K[0]-1.5,K[1]+3.6,n.basement?i.levels[0].z-.7:-1.1,i.peak+.4],`${F} elevation`,B+1);Ju(O,X,i,F),B||O.text(31.2,23.15,C,{h:.1,a:"end"})}));P("A3.0","front","rear"),P("A3.1","left","right"),l("A4.0","Building section",v=>{let A=u(v,zi,[-2.2,i.D+6.2,(n.basement?i.levels[0].z:0)-2,i.peak+.4],i.hasStair?"Section through stair":"Building section");zy(v,A,i,.1),d(v,1,1.1,"ASSEMBLY NOTES",[`Exterior wall: ${ht[i.extMat].name.toLowerCase()}, weather barrier, sheathing, studs with insulation, drywall. Drawn 7 7/8" overall.`,'Interior walls: studs with drywall each side. Drawn 4 3/4" overall.',"Insulation R-values follow the adopted energy code and climate zone.",n.stories>1||n.basement?`Stair: ${i.els.find(R=>R.c==="IfcStair").props.NumberOfRiser} risers at ${(i.els.find(R=>R.c==="IfcStair").props.RiserHeight/.0254).toFixed(2)}", 10" treads. Provide handrails and check headroom.`:"Single-storey construction."],60)}),l("A5.0","Schedules",v=>{w(v,.9,1.1,"DOOR SCHEDULE",[["Mark",.8],["Location",3.6],["Level",1.3],["Width x height",1.9],["Type",2]],f.map(R=>[R.mark,R.name,R.level,`${vt(R.w)} x ${vt(R.h)}`,R.type]));let A=w(v,11.1,1.1,"WINDOW SCHEDULE",[["Mark",.8],["Qty",.7],["Width x height",1.9],["Sill height",1.4],["Style",1.7]],m.map(R=>[R.mark,R.n,`${vt(R.w)} x ${vt(R.h)}`,vt(R.sill),R.type]));d(v,11.1,A+.6,"SCHEDULE NOTES",["Sizes are nominal openings. Confirm rough openings with the manufacturer.","Bedroom windows must meet emergency escape requirements. Confirm clear opening size and sill height.","Confirm safety glazing near doors, stairs, tubs and showers.","Garage-to-house doors need the fire and self-closing rating local code requires."],52),w(v,18.2,1.1,"ROOM FINISH SCHEDULE",[["Room",3.6],["Level",1.3],["Size",2.5],["Area",1.2],["Floor",2.2],["Ceiling",1.1]],i.spaces.map(R=>[R.name,i.levels[R.st].name,`${vt(R.x1-R.x0)} x ${vt(R.y1-R.y0)}`,dr(R.area),["garage","utility"].includes(R.type)?"Concrete":["bath","half"].includes(R.type)?"Tile":ht["floor_"+n.flooring].name,vt(R.h)]))});let S=(v,A,R)=>{v.rect(.8,.8,5.2,.45+R.length*.3,{w:.01,f:"#fff"}),v.text(.95,1.08,A,{h:.12,b:!0,a:"start"}),R.forEach(([O,F],B)=>{O(1.2,1.38+B*.3),v.text(1.6,1.42+B*.3,F,{h:.1,a:"start"})})},I="#a3271b",_=v=>({rec:(A,R,O)=>{v.circ(A,R,.07,{w:.011,s:I,f:"#fff"}),v.line(A-.03,R-.1,A-.03,R+.1,{w:.011,s:I}),v.line(A+.03,R-.1,A+.03,R+.1,{w:.011,s:I}),O&&v.text(A+.12,R+.12,O,{h:.06,a:"start",s:I})},light:(A,R)=>{v.circ(A,R,.1,{w:.011,s:I,f:"#fff"}),v.line(A-.07,R-.07,A+.07,R+.07,{w:.009,s:I}),v.line(A-.07,R+.07,A+.07,R-.07,{w:.009,s:I})},sw:(A,R)=>v.text(A,R+.05,"S",{h:.13,b:!0,s:I}),sd:(A,R)=>{v.circ(A,R,.12,{w:.011,s:I,f:"#fff"}),v.text(A,R+.035,"SD",{h:.075,s:I})},panel:(A,R)=>v.rect(A-.06,R-.14,.12,.28,{w:.014,s:I,f:I})});x("E1.","electrical plan","elec",(v,A,R)=>{let O=X=>A.ox+X*A.s,F=X=>A.oy-X*A.s,B=_(v),Z=i.els.filter(X=>X.st===R&&X.c==="IfcWall").flatMap(X=>X.voids.filter(re=>re.z<i.levels[R].z+.3)),U=(X,re)=>!Z.some(be=>X>be.x-.3&&X<be.x+be.w+.3&&re>be.y-.3&&re<be.y+be.d+.3);for(let X of i.els)X.c==="IfcLightFixture"&&X.st===R&&B.light(O(X.parts[0].x),F(X.parts[0].y));for(let X of i.spaces){if(X.st!==R||X.type==="stair")continue;let re={bath:"GFCI",half:"GFCI",kitchen:"GFCI",garage:"GFCI",utility:"GFCI"}[X.type],be=X.type==="half",Ee=.12,j=[[X.x0,X.y0+Ee,X.x1,X.y0+Ee],[X.x0,X.y1-Ee,X.x1,X.y1-Ee],[X.x0+Ee,X.y0,X.x0+Ee,X.y1],[X.x1-Ee,X.y0,X.x1-Ee,X.y1]],ge=0;for(let[Re,we,de,_e]of X.type==="hall"?j.slice(2):j){let Ae=Math.hypot(de-Re,_e-we),ze=Math.max(1,Math.ceil(Ae/3.2));for(let q=0;q<ze;q++){let Te=(q+.5)/ze,k=Re+(de-Re)*Te,$e=we+(_e-we)*Te;!U(k,$e)||be&&ge||(B.rec(O(k),F($e),re),ge++)}}["bed","primary","hall"].includes(X.type)&&B.sd(O((X.x0+X.x1)/2+.75),F((X.y0+X.y1)/2))}for(let X of i.els)if(X.st===R&&X.c==="IfcWall"){for(let re of X.voids)if(["int","opening","entry"].includes(re.kind)){let be=X.axis==="x",Ee=re.hinge!=="hi",j=X.outer?-X.outer:X.box.y<i.hall[1]?-1:1;be?B.sw(O(Ee?re.x-.2:re.x+re.w+.2),F(re.y+re.d/2+j*.25)):B.sw(O(re.x+re.w/2-(X.outer||1)*.25),F(re.y-.2))}}let K=i.els.find(X=>X.c==="IfcElectricDistributionBoard");if(K.st===R){let X=K.parts[0];B.panel(O(X.x+X.w/2),F(X.y+X.d/2)),v.text(O(X.x)+(i.mirrored?-.2:.25),F(X.y)+.05,`${n.electrical} A PANEL`,{h:.09,s:I,a:i.mirrored?"end":"start"})}S(v,"ELECTRICAL LEGEND",[[(X,re)=>B.rec(X,re),"Duplex receptacle (GFCI where tagged)"],[B.light,"Ceiling light"],[(X,re)=>B.sw(X,re),"Switch"],[B.sd,"Smoke / carbon monoxide alarm"],[B.panel,"Service panel"]]),v.text(9.5,23,"Schematic layout. Circuits, load calculation, AFCI/GFCI protection and final locations by a licensed electrician or engineer.",{h:.1,a:"start"})}),x("P1.","plumbing and mechanical plan","mech",(v,A,R)=>{let O=de=>A.ox+de*A.s,F=de=>A.oy-de*A.s,B=(i.hall[1]+i.hall[2])/2,Z=i.spaces.find(de=>de.type==="utility"),U=(Z.x0+Z.x1)/2,K=["central","heat-pump"].includes(n.hvac),X="#1f4e79",re="#a3271b",be="#3d6b35",Ee=i.spaces.filter(de=>de.st===R&&!["hall","stair","entry","garage"].includes(de.type)),j=Ee.filter(de=>["bath","half","kitchen","utility"].includes(de.type)),ge=Z.st===R?null:[U,B],Re=(de,_e)=>v.poly(de.map(([Ae,ze])=>[O(Ae),F(ze)]),_e),we=de=>[...de.map(_e=>(_e.x0+_e.x1)/2),U];if(j.length){let de=we(j);[[.1,X,void 0],[-.02,re,[.12,.05]],[-.16,be,[.2,.06,.04,.06]]].forEach(([_e,Ae,ze])=>{Re([[Math.min(...de),B+_e],[Math.max(...de),B+_e]],{w:.016,s:Ae,d:ze});for(let q of j){let Te=(q.x0+q.x1)/2+_e*.8,k=q.y0<i.hall[1];Re([[Te,B+_e],[Te,k?q.y0+1:q.y1-1]],{w:.016,s:Ae,d:ze})}})}if(K){let de=we(Ee),_e=B+.32;Re([[Math.min(...de),_e],[Math.max(...de),_e]],{w:.05,s:"#777"});for(let Ae of Ee){let ze=Ae.x0+(Ae.x1-Ae.x0)*.72,q=Ae.y0<i.hall[1],Te=q?Ae.y0+.35:Ae.y1-.35;Re([[ze,_e],[ze,Te]],{w:.022,s:"#777"}),v.rect(O(ze)-.13,F(Te)-.06,.26,.12,{w:.012,f:"#fff"}),v.line(O(ze)-.13,F(Te)-.06,O(ze)+.13,F(Te)+.06,{w:.008})}}if(n.hvac==="radiant")for(let de of Ee){let _e=[],Ae=Math.floor((de.y1-de.y0-.6)/.35);for(let ze=0;ze<=Ae;ze++){let q=de.y0+.3+ze*.35;_e.push(...ze%2?[[de.x1-.3,q],[de.x0+.3,q]]:[[de.x0+.3,q],[de.x1-.3,q]])}Re(_e,{w:.008,s:"#c77"})}ge&&(v.circ(O(ge[0]),F(ge[1]),.16,{w:.016,f:"#fff"}),v.text(O(ge[0]),F(ge[1])+.04,"R",{h:.12,b:!0}));for(let de of i.els)if(de.st===R&&["IfcBoiler","IfcUnitaryEquipment"].includes(de.c)){let _e=de.parts[0],Ae=_e.s==="cyl"?_e.x:_e.x+_e.w/2,ze=_e.s==="cyl"?_e.y:_e.y+_e.d/2;v.circ(O(Ae),F(ze),.13,{w:.012,f:"#fff"}),v.text(O(Ae),F(ze)+.035,de.c==="IfcBoiler"?"WH":"M",{h:.08})}S(v,"PLUMBING AND MECHANICAL LEGEND",[[(de,_e)=>v.line(de-.25,_e,de+.25,_e,{w:.016,s:X}),"Cold water"],[(de,_e)=>v.line(de-.25,_e,de+.25,_e,{w:.016,s:re,d:[.12,.05]}),"Hot water"],[(de,_e)=>v.line(de-.25,_e,de+.25,_e,{w:.016,s:be,d:[.2,.06,.04,.06]}),"Drain and vent"],...K?[[(de,_e)=>v.line(de-.25,_e,de+.25,_e,{w:.05,s:"#777"}),"Supply duct and register"]]:[],[(de,_e)=>{v.circ(de,_e,.13,{w:.012}),v.text(de,_e+.035,"WH",{h:.08})},`Water heater (${n.waterHeater})`],[(de,_e)=>{v.circ(de,_e,.13,{w:.012}),v.text(de,_e+.035,"M",{h:.08})},`HVAC equipment (${n.hvac})`],[(de,_e)=>{v.circ(de,_e,.13,{w:.012}),v.text(de,_e+.04,"R",{h:.1})},"Riser between levels"]]),v.text(9.5,23,"Schematic routing. Pipe and duct sizes, venting, returns, gas and heating/cooling loads by licensed trades or engineer.",{h:.1,a:"start"})});let b=t[0].pen;return w(b,21.5,b.index+.6,"SHEET INDEX",[["Sheet",1.4],["Title",8.4]],t.map(v=>[v.no,v.title])),t}var ky=10.7639,Hy=["Site and permits","Foundation","Framing","Exterior","Mechanical, electrical, plumbing","Interior","Outdoor and extras"],Vo={permits:[0,"Permits, design and fees","sf",5.5],site:[0,"Site prep and utility connections","ls",19e3],slab:[1,"Footings, stem walls and slab","sf",28],garSlab:[1,"Garage foundation and slab","sf",15],basement:[1,"Basement excavation, walls and slab","sf",45],extFrame:[2,"Exterior wall framing and sheathing","sf",11],intFrame:[2,"Interior wall framing","sf",5],floorFrame:[2,"Floor framing","sf",11],roofFrame:[2,"Roof framing","sf",11],stairs:[2,"Stairs","ea",4200],ext_vinyl:[3,"Vinyl siding","sf",7],ext_wood:[3,"Wood siding","sf",13],ext_stucco:[3,"Stucco","sf",11.5],ext_brick:[3,"Brick veneer","sf",18],ext_stone:[3,"Stone veneer","sf",32],roof_asphalt:[3,"Asphalt shingle roofing","sf",5.5],roof_metal:[3,"Metal roofing","sf",13],roof_tile:[3,"Tile roofing","sf",16],roof_slate:[3,"Slate roofing","sf",28],roof_flat:[3,"Membrane roofing","sf",11],windows:[3,"Windows","sf",68,"finish"],bay:[3,"Bay window premium","ea",2800],extDoors:[3,"Exterior and patio doors","ea",2800,"finish"],garDoors:[3,"Garage doors with openers","ea",2300],stoop:[3,"Front stoop","sf",22],porch:[3,"Covered front porch","sf",62],rearPorch:[3,"Covered rear porch roof","sf",44],porchRail:[3,"Porch railing","lf",58],shutters:[3,"Shutters, per window","pair",270],dormers:[3,"Dormers","ea",6500],extTrim:[3,"Exterior trim boards and casings","sf",1.3],paint:[3,"Custom siding colour","sf",1.1],plumb:[4,"Plumbing rough-in, per fixture group","ea",6200],electric:[4,"Wiring, devices and lighting","sf",9.5],amp_100:[4,"100 A service","ls",2200],amp_150:[4,"150 A service","ls",2800],amp_200:[4,"200 A service","ls",3500],amp_400:[4,"400 A service","ls",8500],wh_tank:[4,"Tank water heater","ls",1900],wh_tankless:[4,"Tankless water heater","ls",3800],"wh_heat-pump":[4,"Heat pump water heater","ls",4e3],wh_solar:[4,"Solar water heating","ls",9500],hvac_central:[4,"Central air and furnace","sf",8.5],"hvac_heat-pump":[4,"Ducted heat pump","sf",9.5],"hvac_mini-split":[4,"Mini-splits","sf",9],hvac_radiant:[4,"Radiant floor heating (no cooling)","sf",14],insul:[5,"Insulation","sf",3.2],drywall:[5,"Drywall and paint","sf",3.3,"finish"],trim:[5,"Trim","sf",3.6,"finish"],intDoors:[5,"Interior doors","ea",480,"finish"],floor_hardwood:[5,"Hardwood flooring","sf",13,"finish"],floor_tile:[5,"Tile flooring","sf",15,"finish"],floor_carpet:[5,"Carpet","sf",5,"finish"],floor_laminate:[5,"Laminate flooring","sf",7,"finish"],floor_vinyl:[5,"Vinyl plank flooring","sf",7.5,"finish"],wetFloor:[5,"Bathroom tile floors","sf",17,"finish"],kitchen:[5,"Cabinets and appliances","ls",23e3,"finish"],top_granite:[5,"Granite countertops","sf",75,"finish"],top_quartz:[5,"Quartz countertops","sf",85,"finish"],top_marble:[5,"Marble countertops","sf",115,"finish"],"top_butcher-block":[5,"Butcher block countertops","sf",55,"finish"],top_concrete:[5,"Concrete countertops","sf",95,"finish"],bath:[5,"Full bathroom fixtures and tile","ea",7800,"finish"],half:[5,"Powder room fixtures","ea",2800,"finish"],bsmtFinish:[5,"Basement finishing","sf",24,"finish"],drive:[6,"Driveway and front walk","sf",10],landscape:[6,"Basic landscaping","ls",8500],patio:[6,"Stone patio","sf",24],deck:[6,"Wood deck","sf",40],pool:[6,"In-ground concrete pool","sf",190],office:[6,"Office built-ins","ls",2500,"finish"],game:[6,"Game room table and lighting","ls",4500],theater:[6,"Theater screen, sound and seating","ls",14e3],thermostat:[6,"Smart thermostat","ls",350],lighting:[6,"Smart lighting, per fixture","ea",110],security:[6,"Security system","ls",2400]},Vy={value:.8,standard:1,premium:1.45};function Gy(i){let e={},t=i.spec,n=(f,w)=>{w&&(e[f]=(e[f]||0)+w)},s=f=>f*ky,r=f=>(f.axis==="x"?f.box.w:f.box.d)*f.box.h-f.voids.reduce((w,M)=>w+(f.axis==="x"?M.w:M.d)*M.h,0),o=i.W*i.D,a=o*t.stories,c=Math.sqrt(1+i.pitch**2),l=(i.W+2*i.overhang)*(i.D+2*i.overhang)*c+(i.garW?i.garW*i.garD:0);n("permits",s(a)),n("site",1),n("slab",s(o)),n("garSlab",s(i.garW*i.garD)),t.basement&&(n("basement",s(o)),n("bsmtFinish",s(o)));let h=i.els.filter(f=>f.c==="IfcStair").length;n("stairs",h),n("floorFrame",s(o*(t.stories-1+(t.basement?1:0)))),n("roofFrame",s(l));let u=0;for(let f of i.els){if(f.c==="IfcWall"&&f.box){let w=s(r(f)),M=i.levels[f.st].z<0;if(f.props.IsExternal){if(!M){n("extFrame",w);{let y=i.accent&&ht[t.accentMat]&&f.mat===t.accentMat,C=f.low?w*f.low/f.box.h:0;y?n("ext_"+t.accentMat,w):(n("ext_"+t.exterior,w-C),C&&n("ext_"+t.accentMat,C),i.extMat!==t.exterior&&n("paint",w-C)),t.trim&&n("extTrim",w)}n("insul",w),u+=w}}else M||(n("intFrame",w),u+=2*w)}for(let w of f.voids){let M=f.axis==="x"?w.w:w.d;(w.kind==="window"||w.kind==="bay")&&(n("windows",s(M*w.h)),w.kind==="bay"&&n("bay",1)),(w.kind==="entry"||w.kind==="slider")&&n("extDoors",1),w.kind==="garage"&&n("garDoors",M>4?1.35:.8),w.kind==="int"&&n("intDoors",1)}if(f.name==="Front porch"&&n(i.porchType==="stoop"?"stoop":"porch",s(f.parts.reduce((w,M)=>w+M.w*M.d,0))),f.name==="Rear porch"&&n("stoop",s(f.parts[0].w*f.parts[0].d)),f.name==="Rear porch roof"&&n("rearPorch",s(6*3.6)),f.name.startsWith("Porch railing")&&n("porchRail",Math.max(f.parts[0].w,f.parts[0].d)*3.28084),f.c==="IfcShadingDevice"&&n("shutters",1),/^Dormer \d+ roof/.test(f.name)&&n("dormers",1),(f.name==="Driveway"||f.name==="Front walk")&&n("drive",s(f.parts[0].w*f.parts[0].d)),f.name==="Patio"&&n("patio",s(f.parts[0].w*f.parts[0].d)),f.name==="Deck"&&n("deck",s(f.parts[0].w*3.6)),f.name==="Pool water"&&n("pool",s(f.parts[0].w*f.parts[0].d)),/countertop|island/.test(f.name)){let w=f.parts[f.parts.length-1];n("top_"+t.countertops,s(w.w*w.d))}}n("roof_"+t.roof,s(l)),n("insul",s(o)),n("drywall",u+s(a)),n("trim",s(a));let d=i.spaces.filter(f=>f.type==="bath"||f.type==="half"),p=d.reduce((f,w)=>f+w.area,0);n("wetFloor",s(p)),n("floor_"+t.flooring,s(i.spaces.filter(f=>i.levels[f.st].z>=0&&!["bath","half","garage","stair","utility"].includes(f.type)).reduce((f,w)=>f+w.area,0)));let g=Math.floor(t.bathrooms),x=t.bathrooms%1?1:0;n("bath",g),n("half",x),n("plumb",g+x*.5+2),n("kitchen",1);let m=s(a+(t.basement?o:0));return n("electric",m),n("amp_"+t.electrical,1),n("wh_"+t.waterHeater,1),n("hvac_"+t.hvac,m),n("landscape",1),t.office&&n("office",1),t.gameRoom&&n("game",1),t.theater&&n("theater",1),t.smartThermostat&&n("thermostat",1),t.smartLighting&&n("lighting",i.els.filter(f=>f.c==="IfcLightFixture").length),t.security&&n("security",1),e}function mr(i,e={}){let t=Gy(i),n=Vy[e.grade]??1,s=(e.region??100)/100,r=[];for(let l in Vo){if(!t[l])continue;let[h,u,d,p,g]=Vo[l],x=e.rates?.[l]??p;r.push({id:l,stage:h,label:u,unit:d,qty:t[l],rate:x,cost:t[l]*x*(g?n:1)*s})}let o=r.reduce((l,h)=>l+h.cost,0),a=o*(e.profit??18)/100,c=(o+a)*(e.contingency??10)/100;return{lines:r,stages:Hy.map((l,h)=>({name:l,cost:r.filter(u=>u.stage===h).reduce((u,d)=>u+d.cost,0)})),direct:o,profit:a,cont:c,total:o+a+c}}var Go={basement:"Finished basement",garage:"Garage",pool:"Swimming pool",deck:"Deck",patio:"Patio",rearPorch:"Covered rear porch",theater:"Home theater",gameRoom:"Game room",office:"Home office",smartLighting:"Smart lighting",security:"Security system",smartThermostat:"Smart thermostat"};function Nl(i,e,t){let n=pi({...i,[e]:e==="garage"?i.garage||2:!0}),s=pi({...i,[e]:e==="garage"?0:!1});return n.ok?s.ok?{cost:mr(n,t).total-mr(s,t).total}:{need:s.needSqft}:{need:n.needSqft,on:!0}}var Ne=i=>document.querySelector(i),Dn=i=>[...document.querySelectorAll(i)],Et=Ne("#brief"),lf="dream-home-2",Wy=["sqft","stories","bedrooms","bathrooms","ceiling","electrical","garage","dormers"],hf=["target","region","profit","contingency","grade"],sf={lotW:"w",lotD:"d",setF:"front",setR:"rear",setS:"side",cover:"cover",dist:"dist",shift:"shift"},uf=["pname","paddr"],Xo=i=>"$"+Math.round(i).toLocaleString("en-US"),Jn=i=>{let e=i>1e5?1e3:100;return Xo(Math.round(i/e)*e)},Ol=()=>[...Et.elements].filter(i=>i.name),Ft=0,Rs={},yn=null,rf=0,_n={rows:{},hall:0},et,rt,Bt;function ff(){let i={};for(let e of Ol())i[e.name]=e.type==="checkbox"?e.checked:Wy.includes(e.name)?Number(e.value):e.value;return i}var qo=()=>{let i=ff(),e={};for(let t in sf)e[sf[t]]=Number(i[t])||0,delete i[t];for(let t of[...hf,...uf])delete i[t];return{...i,adjust:_n,lot:e.w>0&&e.d>0?e:null}},Zo=()=>{let i=(e,t)=>Et[e].value===""?t:Number(Et[e].value);return{grade:Et.grade.value,region:i("region",100),profit:i("profit",18),contingency:i("contingency",10),rates:Rs}},Cs=()=>{try{localStorage.setItem(lf,JSON.stringify({f:ff(),rates:Rs,adjust:_n}))}catch{}};try{let i=JSON.parse(localStorage.getItem(lf));if(i){Rs=i.rates||{},_n=i.adjust||_n;for(let e of Ol())e.name in i.f&&(e.type==="checkbox"?e.checked=i.f[e.name]:e.value=i.f[e.name],e.tagName==="SELECT"&&e.selectedIndex<0&&(e.selectedIndex=0))}}catch{}try{et=new ko(Ne("#viewer"))}catch{throw Ne("#problem").hidden=!1,Ne("#problem").textContent="This browser could not start 3D graphics (WebGL). Try another browser or turn on hardware acceleration.",new Error("WebGL unavailable")}var Wt=new Ho(et,Ne("#overlay"),Ne("#marks"),i=>{Ne("#marks-empty").hidden=i>0,Ne("#clear").hidden=!i,Ne("#mark-n").textContent=i?`(${i})`:"",i&&(Ne("#markbox").open=!0)});function Tn(i){let e=qo(),t=Ne("#problem");if(!(e.sqft>=500&&e.sqft<=12e3))return t.hidden=!1,t.textContent="Enter a square footage between 500 and 12,000.",!1;let n=pi(e);if(!n.ok){if(t.hidden=!1,t.replaceChildren(`Those rooms need about ${n.needSqft.toLocaleString()} sq ft on ${e.stories} ${e.stories>1?"stories":"story"}. The model still shows the last home that fit. `),n.needSqft<=12e3){let o=document.createElement("button");o.type="button",o.className="btn btn-sm btn-dark mt-2 d-block",o.textContent=`Use ${n.needSqft.toLocaleString()} sq ft`,o.onclick=()=>{Et.sqft.value=n.needSqft,Tn()},t.append(o)}return!1}t.hidden=!0,rt=n,Wt.clear(),et.load(n,i===!0),Cs(),Zy(),pf(n),Ne("#walls-reset").hidden=!_n.hall&&!Object.keys(_n.rows).length;let s=(o,a)=>new Option(a,o),r=n.levels.slice(0,-1);return Ne("#level").replaceChildren(s(-1,"Whole house"),...r.map((o,a)=>s(a,o.name))),Ne("#room").replaceChildren(s("","Go to a room"),...r.map((o,a)=>{let c=document.createElement("optgroup");return c.label=o.name,n.spaces.forEach((l,h)=>l.st===a&&c.append(s(h,l.name))),c})),Ne("#summary").textContent=`${e.sqft.toLocaleString()} sq ft, ${As(n.W)} \xD7 ${As(n.D)}`,xr="",$o="",yr(),Ft===2&&df(),_r(),!0}function yr(){Bt=mr(rt,Zo());let i=rt.spec;Ne("#total").innerHTML=`<b>${Jn(Bt.total)}</b><small>${Xo(Bt.total/i.sqft)} per sq ft</small>`,(Ft===1||Ft===4)&&Xy(),Ft===6&&$y()}function Xy(){let i=rt.spec,e=Zo();if(rt.amen!==JSON.stringify(e)){rt.amen=JSON.stringify(e);for(let t in Go){let n=Nl(i,t,e),s=Ne(`[data-cost="${t}"]`);s.textContent="need"in n?n.on?`needs ${n.need.toLocaleString()} sq ft`:`without it: ${n.need.toLocaleString()} sq ft`:t==="garage"&&!i.garage?`2 cars +${Jn(n.cost)}`:`+${Jn(n.cost)}`}}}function $y(){let i=Number(Et.target.value),e=Ne("#verdict"),t=i-Bt.total;if(e.replaceChildren(Object.assign(document.createElement("b"),{textContent:Jn(Bt.total)})),e.append(i?t>=0?`${Jn(t)} under your target.`:`${Jn(-t)} over your target. `:"Set a target to see where you stand."),i&&t<0){let r=Object.keys(Go).filter(o=>rt.spec[o]).map(o=>[o,Nl(rt.spec,o,Zo()).cost]).filter(o=>o[1]>0).sort((o,a)=>a[1]-o[1]).slice(0,3);if(r.length){let o=document.createElement("div");o.className="mt-2",o.append("Ways to cut: "),r.forEach(([a,c])=>{let l=document.createElement("button");l.type="button",l.disabled=!!yn,l.className="btn btn-sm btn-outline-dark me-1 mb-1",l.textContent=`Drop ${Go[a].toLowerCase()} (${Jn(c)})`,l.onclick=()=>{Et[a].type==="checkbox"?Et[a].checked=!1:Et[a].value=0,Tn()},o.append(l)}),e.append(o)}}let n=[...Bt.stages,{name:"Builder overhead and profit",cost:Bt.profit},{name:"Contingency",cost:Bt.cont}],s=Math.max(...n.map(r=>r.cost));Ne("#stages").innerHTML=n.map(r=>`<div class="stagebar"><span>${r.name}</span><span>${Jn(r.cost)}</span><i style="--w:${100*r.cost/s}%"></i></div>`).join(""),Ne("#lines").contains(document.activeElement)||Ne("#lines").replaceChildren(...Bt.lines.map(r=>{let o=document.createElement("tr"),a=Object.assign(document.createElement("input"),{type:"number",min:0,step:"any",value:r.rate,className:"form-control form-control-sm",disabled:!!yn});a.setAttribute("aria-label",`Rate for ${r.label}`);let c=document.createElement("td");c.textContent=Xo(r.cost),a.oninput=h=>{h.stopPropagation();let u=Number(a.value);u===Vo[r.id][3]||a.value===""?delete Rs[r.id]:Rs[r.id]=u,yr(),c.textContent=Xo(Bt.lines.find(d=>d.id===r.id)?.cost||0),Cs()};let l=document.createElement("td");return l.append(a),o.append(Object.assign(document.createElement("td"),{textContent:r.label}),Object.assign(document.createElement("td"),{textContent:`${Math.round(r.qty*10)/10>=20?Math.round(r.qty).toLocaleString():Math.round(r.qty*10)/10} ${r.unit}`}),l,c),o}))}var Yy={classic:["Classic","Separate living and dining rooms, kitchen at the back."],open:["Open plan","Kitchen, dining and living share one great room at the back."],main:["Main-floor suite","Primary bedroom and bath on the main floor."]},qy=(i,e)=>{let t=new mi;pr(t,{s:1,ox:0,oy:0},i,e,{simple:!0,color:!0,t:.3});let n=e===i.groundLevel,s=n?i.x0:0,r=(n?i.x1:i.W)-s;return`<svg viewBox="${s-.6} ${-i.D-.6} ${r+1.2} ${i.D+1.2}">${fr(t.c,!0).replace(/stroke-width="[\d.]+"/g,'stroke-width=".6"')}</svg>`};function df(){let i=qo();Ne("#layouts").replaceChildren(...Object.entries(Yy).map(([e,[t,n]])=>{let s=document.createElement("button"),r=pi({...i,layout:e});s.type="button",s.className="plan-card",s.setAttribute("role","radio"),s.setAttribute("aria-checked",Et.layout.value===e),s.disabled=!!yn;let o=e==="main"&&i.stories===1?"Split bedrooms":t,a=e==="main"&&i.stories===1?"Primary suite at one end, other bedrooms at the other.":n;return s.innerHTML=`<strong>${o}</strong><small>${a}</small>`+(r.ok?`<div class="thumbs">${r.levels.slice(0,-1).map((c,l)=>c.z>=0?qy(r,l):"").join("")}</div><small>${r.ok?Jn(mr(r,Zo()).total):""}</small>`:`<small>Needs about ${r.needSqft.toLocaleString()} sq ft</small>`),s.onclick=()=>{Et.layout.value=e,Tn()},s}))}var xr="",$o="",of=(i,e,t=rt)=>{let n=new mi;return pr(n,{s:1,ox:0,oy:0},t,i,e),fr(n.c,!0)};et.onFrame.push(()=>{if(!rt)return;let i=et,e=Ne("#plan2d");if(i.mode==="plan"){let o=i.ortho,a=(o.right-o.left)/o.zoom,c=(o.top-o.bottom)/o.zoom;e.setAttribute("viewBox",`${o.position.x-a/2} ${o.position.z-c/2} ${a} ${c}`),xr!==String(i.level)&&(xr=String(i.level),e.innerHTML=of(i.level,{dims:!0,color:!0,t:.2},Yo||rt));return}let t=i.persp.position.y-1.6,n=i.mode==="walk"?rt.levels.slice(0,-1).reduce((o,a,c)=>a.z<=t+.6?c:o,0):i.level<0?rt.groundLevel:i.level,s=Ne("#mini svg");if($o!==String(n)){$o=String(n);let o=n===rt.groundLevel,a=o?rt.x0:0,c=(o?rt.x1:rt.W)-a;s.setAttribute("viewBox",`${a-.8} ${-rt.D-.8} ${c+1.6} ${rt.D+1.6}`),s.innerHTML=of(n,{simple:!0,color:!0,t:.3}).replace(/stroke-width="[\d.]+"/g,'stroke-width=".7"')+'<path id="you" d="M0-.75L.5.5L0 .25L-.5.5Z" fill="#c4472b" stroke="#fff" stroke-width=".1"/>'}let r=s.querySelector("#you");r.style.display=i.mode==="walk"?"":"none",i.mode==="walk"&&r.setAttribute("transform",`translate(${i.persp.position.x} ${i.persp.position.z}) rotate(${-i.yaw*180/Math.PI})`)});var Wo=[],Yo=null,af=i=>({rows:{...i.rows},hall:i.hall});function Zy(){let i=document.activeElement?.dataset?.wall;Wo.forEach(t=>t.el.remove()),Wo=[];let e=(t,n,s,r,o,a)=>{let c=document.createElement("button");c.type="button",c.className="wall"+(s==="y"?" y":""),c.dataset.wall=t,c.setAttribute("aria-label",`${r}. Drag, or use the arrow keys.`);let l={el:c,st:n,axis:s,at:o,set:a};Ne("#overlay").append(c),Wo.push(l),jy(l),t===i&&c.focus({preventScroll:!0})};rt.rows.forEach((t,n)=>{for(let s of[!0,!1]){let r=s?t.front:t.rear,o=Uo(t.i,s,r),a=r.reduce((c,l)=>c+l.w,0);r.slice(1).forEach((c,l)=>{let h=r[l];h.type==="stair"||c.type==="stair"||e(`${o}#${l}`,n,"x",`Wall between ${h.name} and ${c.name}`,u=>{let d=(s?u.rows[n].front:u.rows[n].rear)[l],p=d.x1+.06,g=s?.2+(u.hall[0]-.2)*.72:u.hall[3]+(u.D-.2-u.hall[3])*.28;return[u.mirrored?u.W-p:p,g]},u=>{u=Math.max(h.min-h.w,Math.min(c.w-c.min,cf(h.w+(rt.mirrored?-u:u))-h.w));let d=af(_n);return d.rows[o]=r.map((p,g)=>(p.w+(g===l?u:g===l+1?-u:0))/a),d})})}e(`hall${n}`,n,"y","Hall position",s=>[s.W*.5,(s.hall[1]+s.hall[2])/2],s=>{let r=af(_n),[o,a]=rt.hallRange,c=Math.max(o,Math.min(a,_n.hall));return r.hall=Math.max(o,Math.min(a,cf(c+s))),r})})}var cf=i=>Math.round(i/.0254)*.0254;function jy(i){let e=null,t=null,n=()=>(et.ortho.top-et.ortho.bottom)/et.ortho.zoom/et.el.clientHeight,s=o=>{t=i.set(o);let a=pi({...qo(),adjust:t});if(!a.ok){t=null;return}Yo=a,xr=""},r=()=>{e=null,Yo=null,xr="",t&&(_n=t,t=null,Tn(!0))};i.el.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),i.el.setPointerCapture(o.pointerId),e=[o.clientX,o.clientY]}),i.el.addEventListener("pointermove",o=>{e&&s(i.axis==="x"?(o.clientX-e[0])*n():(e[1]-o.clientY)*n())}),i.el.addEventListener("pointerup",()=>e&&r()),i.el.addEventListener("pointercancel",()=>{e&&(t=null,r())}),i.el.addEventListener("keydown",o=>{let a={ArrowRight:1,ArrowLeft:-1,ArrowUp:1,ArrowDown:-1}[o.key];!a||i.axis==="x"!==/Left|Right/.test(o.key)||(o.preventDefault(),s(a*.0762),r())})}et.onFrame.push(()=>{let i=et.mode==="plan"&&Wt.tool==="walls"&&!tn;for(let e of Wo){if(e.el.hidden=!i||e.st!==et.level,e.el.hidden)continue;let[t,n]=e.at(Yo||rt),s=et.ortho,r=et.el.clientHeight/(s.top-s.bottom)*s.zoom;e.el.style.transform=`translate(${et.el.clientWidth/2+(t-s.position.x)*r-20}px,${et.el.clientHeight/2+(-n-s.position.z)*r-20}px)`}});function pf(i){let e=i.lot;if(Ne("#sitebox").hidden=!e,!e)return;let[t,n,s,r]=Dl(i),o=new mi,a=Ne("#site");Ll(o,{s:1,ox:0,oy:0},i,Math.max(n-t,r-s)/45),a.setAttribute("viewBox",`${t} ${-r} ${n-t} ${r-s}`),a.innerHTML=fr(o.c,!0).replace(/stroke-width="([\d.]+)"/g,(h,u)=>`stroke-width="${Math.min(2,u)}"`);let c=Ne("#zoning"),l=(h,u,d)=>{if(!d.length)return;let p=document.createElement("strong");p.textContent=h,p.className=u;let g=document.createElement("ul");g.append(...d.map(x=>Object.assign(document.createElement("li"),{textContent:x}))),c.append(p,g)};c.replaceChildren(),e.issues.length?l("Does not fit the numbers you entered","bad",e.issues):c.append(Object.assign(document.createElement("strong"),{textContent:"Fits the numbers you entered."})),l("Also check","",e.notes),c.append(Object.assign(document.createElement("p"),{className:"small text-secondary",textContent:`Yards: front ${vt(Math.max(0,e.yards.front))}, rear ${vt(Math.max(0,e.yards.rear))}, left ${vt(Math.max(0,e.yards.left))}, right ${vt(Math.max(0,e.yards.right))}. Lot coverage ${e.coverage.toFixed(1)}%.`}))}{let i=Ne("#site"),e=null;i.addEventListener("pointerdown",t=>{if(yn||!rt.lot)return;t.preventDefault(),i.setPointerCapture(t.pointerId);let n=i.viewBox.baseVal;e={x:t.clientX,y:t.clientY,k:Math.max(n.width/i.clientWidth,n.height/i.clientHeight)/.3048,dist:rt.lot.dist/.3048,shift:rt.lot.shift/.3048}}),i.addEventListener("pointermove",t=>{if(!e)return;let n=r=>Math.round(r*2)/2;Et.shift.value=n(e.shift+(t.clientX-e.x)*e.k),Et.dist.value=Math.max(1,n(e.dist-(t.clientY-e.y)*e.k)),e.moved=!0;let s=pi(qo());s.ok&&pf(s)});for(let t of["pointerup","pointercancel"])i.addEventListener(t,()=>{e?.moved&&Tn(),e=null})}var gr=null,Fl=0,tn=!1;function _r(){let i=tn?"sheets":et.mode;Dn("[data-mode]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.mode===i)),Dn("[data-tool]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.tool===Wt.tool)),Ne("#level").value=et.level,Ne("#level").hidden=i==="walk"||tn,Ne("#level").options[0].disabled=i==="plan";for(let n of["#tools","#room","#reset"])Ne(n).hidden=tn;Ne("#pad").hidden=i!=="walk",Ne('[data-tool="walls"]').hidden=i!=="plan"||!!yn,(i!=="plan"||yn)&&Wt.tool==="walls"&&(Wt.set("walls"),Dn("[data-tool]").forEach(n=>n.setAttribute("aria-pressed",!1))),Ne("#plan2d").toggleAttribute("hidden",i!=="plan"),Ne("#mini").hidden=i==="plan"||tn,Ne("#sheetview").hidden=!tn,Ne("#overlay").hidden=tn,et.paused=tn;let e=matchMedia("(pointer: coarse)").matches,t=e?"pinch to zoom":"scroll to zoom";Ne("#hint").textContent=tn?`Drag to pan, ${t}.`:Wt.tool==="measure"?"Tap two points. Corners snap.":Wt.tool==="walls"?"Drag a handle to move that wall.":Wt.tool==="note"?"Tap to pin a note, then type it in the list.":i==="walk"?e?"Drag to look. Hold the arrows to walk.":"Drag to look. W A S D or arrows to walk, Shift to hurry.":i==="plan"?`Drag to pan, ${t}.`:`Drag to turn, ${t}.`}function Qn(i){tn=i==="sheets",tn?mf(Fl):(i==="orbit"&&(et.level=-1),et.setMode(i)),_r()}function mf(i){Fl=i;let e=Ne("#sheetview svg");e.innerHTML='<rect width="36" height="24" fill="#fff"/>'+fr(gr[i].pen.c),Ot=[0,0,36,24],e.setAttribute("viewBox",Ot.join(" ")),Dn("#sheets button").forEach((t,n)=>t.toggleAttribute("aria-current",n===i))}var Ot=[0,0,36,24];{let i=Ne("#sheetview svg"),e=new Map,t=()=>i.setAttribute("viewBox",Ot.join(" ")),n=()=>Math.max(Ot[2]/i.clientWidth,Ot[3]/i.clientHeight),s=(r,o,a)=>{let c=i.getBoundingClientRect(),l=n(),h=Ot[0]+Ot[2]/2+(o-c.left-c.width/2)*l,u=Ot[1]+Ot[3]/2+(a-c.top-c.height/2)*l,d=Math.min(40,Math.max(2,Ot[2]*r)),p=d/Ot[2];Ot=[h-(h-Ot[0])*p,u-(u-Ot[1])*p,d,Ot[3]*p],t()};i.addEventListener("wheel",r=>{r.preventDefault(),s(Math.exp(r.deltaY*.0015),r.clientX,r.clientY)},{passive:!1}),i.addEventListener("pointerdown",r=>{i.setPointerCapture(r.pointerId),e.set(r.pointerId,[r.clientX,r.clientY])}),i.addEventListener("pointermove",r=>{let o=e.get(r.pointerId);if(!o)return;let a=[r.clientX,r.clientY];if(e.size===1)Ot[0]-=(a[0]-o[0])*n(),Ot[1]-=(a[1]-o[1])*n(),t();else{let c=[...e].find(([h])=>h!==r.pointerId)[1],l=h=>Math.hypot(h[0]-c[0],h[1]-c[1]);s(l(o)/Math.max(1,l(a)),(a[0]+c[0])/2,(a[1]+c[1])/2)}e.set(r.pointerId,a)});for(let r of["pointerup","pointercancel"])i.addEventListener(r,o=>e.delete(o.pointerId))}function ki(i,e=!0){Ft=Math.max(0,Math.min(7,i)),Dn("[data-step]").forEach(t=>{t.hidden=Number(t.dataset.step)!==Ft}),Dn("[data-go]").forEach((t,n)=>{t.classList.toggle("done",n<Ft),n===Ft?t.setAttribute("aria-current","step"):t.removeAttribute("aria-current")}),Ne("#back").style.visibility=Ft?"":"hidden",Ne("#next").style.visibility=Ft<7?"":"hidden",rt&&(Ft===4&&!tn&&et.mode==="plan"&&Qn("orbit"),Ft===2&&(df(),!tn&&et.mode==="orbit"&&Qn("plan")),yr()),e&&(Ne(".panel .body").scrollTop=0,Ne(`[data-step="${Ft}"] h2`).focus({preventScroll:!0}),matchMedia("(max-width: 800px)").matches&&Ne(".panel").scrollIntoView())}Dn("[data-go]").forEach(i=>{i.onclick=()=>ki(Number(i.dataset.go))});Ne("#back").onclick=()=>ki(Ft-1);Ne("#next").onclick=()=>ki(Ft+1);var Ul;Et.addEventListener("input",i=>{let e=i.target.name;if(!(!e||yn)){if(uf.includes(e))return Cs();clearTimeout(Ul),Ul=setTimeout(()=>{hf.includes(e)?(rt.amen="",yr(),Cs()):Tn()},250)}});Et.addEventListener("submit",i=>{i.preventDefault(),Ft<7&&ki(Ft+1)});Ne("#resize").onclick=()=>{Qn("plan"),Wt.tool!=="walls"&&Wt.set("walls"),_r(),matchMedia("(max-width: 800px)").matches&&scrollTo({top:0})};Ne("#walls-reset").onclick=()=>{_n={rows:{},hall:0},Tn()};var Ky={"Classic shutters":{exterior:"brick",sidingColor:"default",accent:"none",shutters:"panel",shutterColor:"black",shutterSides:"front",porch:"portico",columns:"round",porchRail:!1,dormers:3,trim:!0,doorColor:"red",roof:"asphalt",windows:"double-hung"},Farmhouse:{exterior:"vinyl",sidingColor:"white",accent:"none",shutters:"board",shutterColor:"black",shutterSides:"front",porch:"wrap",columns:"square",porchRail:!0,dormers:0,trim:!0,doorColor:"black",roof:"metal",windows:"double-hung"},Craftsman:{exterior:"wood",sidingColor:"sage",accent:"base",accentMat:"stone",shutters:"none",porch:"front",columns:"tapered",porchRail:!0,dormers:2,trim:!0,doorColor:"natural",roof:"asphalt",windows:"double-hung"},Coastal:{exterior:"vinyl",sidingColor:"blue",accent:"none",shutters:"louver",shutterColor:"white",shutterSides:"all",porch:"front",columns:"square",porchRail:!0,dormers:2,trim:!0,doorColor:"navy",roof:"metal",windows:"double-hung"},"Modern mix":{exterior:"stucco",sidingColor:"white",accent:"first",accentMat:"wood",shutters:"none",porch:"stoop",columns:"square",porchRail:!1,dormers:0,trim:!1,doorColor:"charcoal",roof:"metal",windows:"picture"}};Ne("#looks").append(...Object.entries(Ky).map(([i,e])=>{let t=document.createElement("button");return t.type="button",t.className="btn btn-sm btn-outline-dark",t.textContent=i,t.onclick=()=>{for(let n in e)Et[n].type==="checkbox"?Et[n].checked=e[n]:Et[n].value=e[n];Tn(),et.mode!=="orbit"&&!tn&&Qn("orbit")},t}));Ne("#rates-reset").onclick=()=>{Rs={},yr(),Cs()};Dn("[data-mode]").forEach(i=>{i.onclick=()=>Qn(i.dataset.mode)});Ne("#mini").onclick=()=>{let i=et.mode==="walk"?Number($o):et.level;et.level=i,Qn("plan")};Dn("[data-tool]").forEach(i=>{i.onclick=()=>{Wt.set(i.dataset.tool),_r()}});Ne("#level").onchange=i=>{Wt.cancel(),et.setLevel(Number(i.target.value))};Ne("#room").onchange=i=>{i.target.value!==""&&(et.goTo(rt.spaces[i.target.value]),_r()),i.target.value="",i.target.blur()};Ne("#reset").onclick=()=>{et.mode==="walk"?et.enterFront():et.home()};Ne("#clear").onclick=()=>Wt.clear();document.querySelectorAll("#pad button").forEach(i=>{let[e,t]=i.dataset.move.split(":"),n=()=>{et.move[e]=0};i.addEventListener("pointerdown",s=>{s.preventDefault(),i.setPointerCapture(s.pointerId),et.move[e]=Number(t)});for(let s of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(s,n);i.addEventListener("contextmenu",s=>s.preventDefault())});function gf(i){for(let e of Ol())e.disabled=i;Dn("#looks button").forEach(e=>{e.disabled=i}),Ne("#rates-reset").disabled=Ne("#resize").disabled=Ne("#walls-reset").disabled=i,Ne("#draft").hidden=i,Ne("#final").hidden=!i,Ne('[data-mode="sheets"]').hidden=!i}Ne("#finalize").onclick=()=>{if(clearTimeout(Ul),!Tn()){ki(0);return}yn={name:Et.pname.value.trim()||"Dream Home",address:Et.paddr.value.trim(),rev:++rf},Cs(),gr=nf(rt,yn),Fl=0,gf(!0),Ne("#issued").textContent=`${yn.name}: revision ${rf}, ${gr.length} sheets`,Ne("#sheets").replaceChildren(...gr.map((i,e)=>{let t=document.createElement("button");return t.type="button",t.append(Object.assign(document.createElement("b"),{textContent:i.no}),i.title),t.onclick=()=>{Qn("sheets"),mf(e),matchMedia("(max-width: 800px)").matches&&scrollTo({top:0})},t})),Qn("sheets"),matchMedia("(max-width: 800px)").matches&&scrollTo({top:0})};Ne("#unlock").onclick=()=>{yn=null,gf(!1),Qn("orbit"),ki(0)};function vr(i,e,t){let n=document.createElement("a");n.href=URL.createObjectURL(i instanceof Blob?i:new Blob([i],{type:t})),n.download=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),1e4),Ne("#saved").textContent=`${e} created.`}var Mr=i=>async()=>{try{await i()}catch(e){console.error(e),Ne("#saved").textContent=`Export failed: ${e.message}`}};Ne("#x-pdf").onclick=Mr(async()=>vr(await Ku(gr,36,24,yn.name),"dream-home-drawings.pdf"));Ne("#x-csv").onclick=Mr(()=>{let i=t=>`"${String(t).replace(/"/g,'""')}"`,e=[["Stage","Item","Quantity","Unit","Unit rate","Cost"],...Bt.lines.map(t=>[Bt.stages[t.stage].name,t.label,t.qty.toFixed(1),t.unit,t.rate,t.cost.toFixed(0)]),["","Direct cost","","","",Bt.direct.toFixed(0)],["","Builder overhead and profit","","","",Bt.profit.toFixed(0)],["","Contingency","","","",Bt.cont.toFixed(0)],["","Total","","","",Bt.total.toFixed(0)]];vr(e.map(t=>t.map(i).join(",")).join(`\r
`),"dream-home-budget.csv","text/csv")});Ne("#x-ifc").onclick=Mr(()=>vr(zu(rt,Wt.export()),"dream-home.ifc","application/x-step"));Ne("#x-json").onclick=Mr(()=>vr(ku(rt,Wt.export()),"dream-home.ifc.json","application/json"));Ne("#x-glb").onclick=Mr(async()=>{let i=et.groups.map(e=>e.visible);et.groups.forEach(e=>{e.visible=!0});try{vr(await new Oi().parseAsync(et.root,{binary:!0}),"dream-home.glb","model/gltf-binary")}finally{et.groups.forEach((e,t)=>{e.visible=i[t]})}});Tn()||(Et.reset(),_n={rows:{},hall:0},Tn());ki(0,!1);window.dreamHome={viewer:et,tools:Wt,get house(){return rt},get cost(){return Bt}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
