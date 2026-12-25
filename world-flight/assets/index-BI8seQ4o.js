var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,ee=1027,O=1028,k=1029,A=1030,te=1031,j=1033,M=33776,N=33777,P=33778,ne=33779,re=35840,ie=35841,F=35842,ae=35843,oe=36196,se=37492,ce=37496,I=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,L=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,R=36286,je=2300,Me=2301,Ne=2302,z=2303,Pe=2400,B=2401,Fe=2402,Ie=3200,Le=`srgb`,Re=`srgb-linear`,ze=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=35048,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Qe(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,Qe(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function dt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var H=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Qe(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pt.copy(this).projectOnVector(e),this.sub(pt)}reflect(e){return this.sub(pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pt=new U,mt=new ft,ht=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gt.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gt.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gt=new ht,_t=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vt=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yt(){let e={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=xt(e.r),e.g=xt(e.g),e.b=xt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=St(e.r),e.g=St(e.g),e.b=St(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ze:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return $e(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return $e(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Re]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:_t,fromXYZ:vt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:_t,fromXYZ:vt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var bt=yt();function xt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function St(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ct,wt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ct===void 0&&(Ct=qe(`canvas`)),Ct.width=e.width,Ct.height=e.height;let t=Ct.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ct}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xt(t[e]/255)*255):t[e]=xt(t[e]);return{data:t,width:e.width,height:e.height}}return Qe(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tt=0,Et=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Dt(r[t].image)):e.push(Dt(r[t]))}else e=Dt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Dt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Qe(`Texture: Unable to serialize Texture.`),{})}var Ot=0,kt=new U,At=class e extends nt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ot++}),this.uuid=ot(),this.name=``,this.source=new Et(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(kt).x}get height(){return this.source.getSize(kt).y}get depth(){return this.source.getSize(kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null,At.DEFAULT_MAPPING=300,At.DEFAULT_ANISOTROPY=1;var jt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let r=new At({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Et(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Nt=class extends Mt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pt=class extends At{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ft=class extends At{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},It=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Lt.setFromMatrixColumn(e,0).length(),i=1/Lt.setFromMatrixColumn(e,1).length(),a=1/Lt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zt,e,Bt)}lookAt(e,t,n){let r=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Vt.crossVectors(n,Ut),Vt.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Vt.crossVectors(n,Ut)),Vt.normalize(),Ht.crossVectors(Ut,Vt),r[0]=Vt.x,r[4]=Ht.x,r[8]=Ut.x,r[1]=Vt.y,r[5]=Ht.y,r[9]=Ut.y,r[2]=Vt.z,r[6]=Ht.z,r[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*ee+s*te+c*P,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*ee+d*te+f*P,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*ee+h*te+g*P,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*ee+y*te+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Lt.set(r[0],r[1],r[2]).length(),o=Lt.set(r[4],r[5],r[6]).length(),s=Lt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Rt.copy(this);let c=1/a,l=1/o,u=1/s;return Rt.elements[0]*=c,Rt.elements[1]*=c,Rt.elements[2]*=c,Rt.elements[4]*=l,Rt.elements[5]*=l,Rt.elements[6]*=l,Rt.elements[8]*=u,Rt.elements[9]*=u,Rt.elements[10]*=u,t.setFromRotationMatrix(Rt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lt=new U,Rt=new It,zt=new U(0,0,0),Bt=new U(1,1,1),Vt=new U,Ht=new U,Ut=new U,Wt=new It,Gt=new ft,Kt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Qe(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gt.setFromEuler(this),this.setFromQuaternion(Gt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER=`XYZ`;var qt=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},Jt=0,Yt=new U,Xt=new ft,Zt=new It,Qt=new U,$t=new U,en=new U,tn=new ft,nn=new U(1,0,0),rn=new U(0,1,0),an=new U(0,0,1),on={type:`added`},sn={type:`removed`},cn={type:`childadded`,child:null},ln={type:`childremoved`,child:null},un=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Kt,r=new ft,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new ht}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xt.setFromAxisAngle(e,t),this.quaternion.multiply(Xt),this}rotateOnWorldAxis(e,t){return Xt.setFromAxisAngle(e,t),this.quaternion.premultiply(Xt),this}rotateX(e){return this.rotateOnAxis(nn,e)}rotateY(e){return this.rotateOnAxis(rn,e)}rotateZ(e){return this.rotateOnAxis(an,e)}translateOnAxis(e,t){return Yt.copy(e).applyQuaternion(this.quaternion),this.position.add(Yt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nn,e)}translateY(e){return this.translateOnAxis(rn,e)}translateZ(e){return this.translateOnAxis(an,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qt.copy(e):Qt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),$t.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zt.lookAt($t,Qt,this.up):Zt.lookAt(Qt,$t,this.up),this.quaternion.setFromRotationMatrix(Zt),r&&(Zt.extractRotation(r.matrixWorld),Xt.setFromRotationMatrix(Zt),this.quaternion.premultiply(Xt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($t,e,en),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($t,tn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};un.DEFAULT_UP=new U(0,1,0),un.DEFAULT_MATRIX_AUTO_UPDATE=!0,un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends un{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fn={type:`move`},pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},gn={h:0,s:0,l:0};function _n(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bt.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_n(i,r,e+1/3),this.g=_n(i,r,e),this.b=_n(i,r,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&Qe(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Qe(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Qe(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=mn[e.toLowerCase()];return n===void 0?Qe(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xt(e.r),this.g=xt(e.g),this.b=xt(e.b),this}copyLinearToSRGB(e){return this.r=St(e.r),this.g=St(e.g),this.b=St(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return bt.workingToColorSpace(vn.copy(this),e),Math.round(st(vn.r*255,0,255))*65536+Math.round(st(vn.g*255,0,255))*256+Math.round(st(vn.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(vn.copy(this),t);let n=vn.r,r=vn.g,i=vn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Le){bt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,r=vn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(gn);let n=lt(hn.h,gn.h,t),r=lt(hn.s,gn.s,t),i=lt(hn.l,gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new W;W.NAMES=mn;var yn=class extends un{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new U,xn=new U,Sn=new U,Cn=new U,wn=new U,Tn=new U,En=new U,Dn=new U,On=new U,kn=new U,An=new jt,jn=new jt,Mn=new jt,Nn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bn.subVectors(e,t),r.cross(bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bn.subVectors(r,t),xn.subVectors(n,t),Sn.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(xn),s=bn.dot(Sn),c=xn.dot(xn),l=xn.dot(Sn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cn)!==null&&Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cn.x),s.addScaledVector(a,Cn.y),s.addScaledVector(o,Cn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return An.setScalar(0),jn.setScalar(0),Mn.setScalar(0),An.fromBufferAttribute(e,t),jn.fromBufferAttribute(e,n),Mn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(An,i.x),a.addScaledVector(jn,i.y),a.addScaledVector(Mn,i.z),a}static isFrontFacing(e,t,n,r){return bn.subVectors(n,t),xn.subVectors(e,t),bn.cross(xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),bn.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wn.subVectors(r,n),Tn.subVectors(i,n),Dn.subVectors(e,n);let s=wn.dot(Dn),c=Tn.dot(Dn);if(s<=0&&c<=0)return t.copy(n);On.subVectors(e,r);let l=wn.dot(On),u=Tn.dot(On);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(wn,a);kn.subVectors(e,i);let f=wn.dot(kn),p=Tn.dot(kn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return En.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(En,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wn,a).addScaledVector(Tn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,In):In.fromBufferAttribute(r,t),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ln.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ln.copy(e.boundingBox)),Ln.applyMatrix4(e.matrixWorld),this.union(Ln)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wn),Gn.subVectors(this.max,Wn),Rn.subVectors(e.a,Wn),zn.subVectors(e.b,Wn),Bn.subVectors(e.c,Wn),Vn.subVectors(zn,Rn),Hn.subVectors(Bn,zn),Un.subVectors(Rn,Bn);let t=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-Un.z,Un.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,Un.z,0,-Un.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-Un.y,Un.x,0];return!Jn(t,Rn,zn,Bn,Gn)||(t=[1,0,0,0,1,0,0,0,1],!Jn(t,Rn,zn,Bn,Gn))?!1:(Kn.crossVectors(Vn,Hn),t=[Kn.x,Kn.y,Kn.z],Jn(t,Rn,zn,Bn,Gn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new U,new U,new U,new U,new U,new U,new U,new U],In=new U,Ln=new Pn,Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U,Kn=new U,qn=new U;function Jn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){qn.fromArray(e,a);let o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),s=t.dot(qn),c=n.dot(qn),l=r.dot(qn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Yn=new U,Xn=new H,Zn=0,Qn=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=_,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix3(e),this.setXY(t,Xn.x,Xn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ut(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ut(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ut(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ut(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ut(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},$n=class extends Qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},er=class extends Qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tr=class extends Qn{constructor(e,t,n){super(new Float32Array(e),t,n)}},nr=new Pn,rr=new U,ir=new U,ar=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ir.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(ir)),this.expandByPoint(rr.copy(e.center).sub(ir))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},or=0,sr=new It,cr=new un,lr=new U,ur=new Pn,dr=new Pn,fr=new U,pr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?er:$n)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ht().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sr.makeRotationFromQuaternion(e),this.applyMatrix4(sr),this}rotateX(e){return sr.makeRotationX(e),this.applyMatrix4(sr),this}rotateY(e){return sr.makeRotationY(e),this.applyMatrix4(sr),this}rotateZ(e){return sr.makeRotationZ(e),this.applyMatrix4(sr),this}translate(e,t,n){return sr.makeTranslation(e,t,n),this.applyMatrix4(sr),this}scale(e,t,n){return sr.makeScale(e,t,n),this.applyMatrix4(sr),this}lookAt(e){return cr.lookAt(e),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new tr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Qe(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ur.setFromBufferAttribute(n),this.morphTargetsRelative?(fr.addVectors(this.boundingBox.min,ur.min),this.boundingBox.expandByPoint(fr),fr.addVectors(this.boundingBox.max,ur.max),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(ur.min),this.boundingBox.expandByPoint(ur.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ur.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dr.setFromBufferAttribute(n),this.morphTargetsRelative?(fr.addVectors(ur.min,dr.min),ur.expandByPoint(fr),fr.addVectors(ur.max,dr.max),ur.expandByPoint(fr)):(ur.expandByPoint(dr.min),ur.expandByPoint(dr.max))}ur.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fr.fromBufferAttribute(a,t),o&&(lr.fromBufferAttribute(e,t),fr.add(lr)),r=Math.max(r,n.distanceToSquared(fr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Qn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Qn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fr.fromBufferAttribute(e,t),fr.normalize(),e.setXYZ(t,fr.x,fr.y,fr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Qn(a,r,i)}if(this.index===null)return Qe(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=He,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ot()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ot()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},hr=new U,gr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix4(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyNormalMatrix(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.transformDirection(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ut(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ut(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ut(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ut(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ut(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Qn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_r=new U,vr=new U,yr=new ht,br=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_r.subVectors(n,t).cross(vr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_r),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yr.getNormalMatrix(e),r=this.coplanarPoint(_r).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xr=0,Sr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new br().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cr=new U,wr=new U,Tr=new U,Er=new U,Dr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cr.copy(this.origin).addScaledVector(this.direction,t),Cr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wr.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(wr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Tr),o=Er.dot(this.direction),s=-Er.dot(Tr),c=Er.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wr).addScaledVector(Tr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Cr.subVectors(e.center,this.origin);let n=Cr.dot(this.direction),r=Cr.dot(Cr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,N=C/w,P=1/w,ne=T-M*D,re=E-N*D,ie=ee-M*k,F=O-N*k,ae=A-M*j,oe=te-N*j,se=ae*F-oe*ie,ce=ne*oe-re*ae,I=ie*re-F*ne;if(r){if(se<0||ce<0||I<0)return null}else if((se<0||ce<0||I<0)&&(se>0||ce>0||I>0))return null;let le=se+ce+I;if(le===0)return null;let ue=P*(se*D+ce*k+I*j);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Or=class extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kr=new It,Ar=new Dr,jr=new ar,Mr=new U,Nr=new U,Pr=new U,Fr=new U,Ir=new U,Lr=new U,Rr=new U,zr=new U,Br=class extends un{constructor(e=new pr,t=new Or){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Lr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ir.fromBufferAttribute(s,e),a?Lr.addScaledVector(Ir,r):Lr.addScaledVector(Ir.sub(t),r))}t.add(Lr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),Ar.copy(e.ray).recast(e.near),!(jr.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(jr,Mr)===null||Ar.origin.distanceToSquared(Mr)>(e.far-e.near)**2))&&(kr.copy(i).invert(),Ar.copy(e.ray).applyMatrix4(kr),(n.boundingBox===null||Ar.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Hr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Hr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Hr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Hr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Vr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;zr.copy(s),zr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(zr);return l<n.near||l>n.far?null:{distance:l,point:zr.clone(),object:e}}function Hr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Nr),e.getVertexPosition(c,Pr),e.getVertexPosition(l,Fr);let u=Vr(e,t,n,r,Nr,Pr,Fr,Rr);if(u){let e=new U;Nn.getBarycoord(Rr,Nr,Pr,Fr,e),i&&(u.uv=Nn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Nn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Nn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Nn.getNormal(Nr,Pr,Fr,t.normal),u.face=t,u.barycoord=e}return u}var Ur=class extends At{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wr=class extends Qn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new ar,Kr=new H(.5,.5),qr=new U,Jr=class{constructor(e=new br,t=new br,n=new br,r=new br,i=new br,a=new br){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476+Kr.distanceTo(e.center),Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(qr.x=r.normal.x>0?e.max.x:e.min.x,qr.y=r.normal.y>0?e.max.y:e.min.y,qr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yr=class extends Sr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xr=new It,Zr=new Dr,Qr=new ar,$r=new U,ei=class extends un{constructor(e=new pr,t=new Yr){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Qr.radius+=i,e.ray.intersectsSphere(Qr)===!1)return;Xr.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(Xr);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);$r.fromBufferAttribute(l,n),ti($r,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)$r.fromBufferAttribute(l,a),ti($r,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ti(e,t,n,r,i,a,o){let s=Zr.distanceSqToPoint(e);if(s<n){let n=new U;Zr.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ni=class extends At{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ri=class extends At{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ii=class extends At{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Et(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ai=class extends ii{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oi=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},si=class e extends pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new tr(c,3)),this.setAttribute(`normal`,new tr(l,3)),this.setAttribute(`uv`,new tr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ci=class e extends pr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new tr(a,3)),this.setAttribute(`normal`,new tr(o,3)),this.setAttribute(`uv`,new tr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class e extends pr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new tr(u,3)),this.setAttribute(`normal`,new tr(d,3)),this.setAttribute(`uv`,new tr(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ui=class e extends li{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},di=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new It;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(st(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(st(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fi=class extends di{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pi=class extends fi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function mi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hi=new U,gi=new U,_i=new mi,vi=new mi,yi=new mi,bi=class extends di{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(gi.subVectors(r[0],r[1]).add(r[0]),c=gi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(hi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=hi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_i.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),vi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),yi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(_i.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),vi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),yi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(_i.calc(s),vi.calc(s),yi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Si(e,t){let n=1-e;return n*n*t}function Ci(e,t){return 2*(1-e)*e*t}function wi(e,t){return e*e*t}function Ti(e,t,n,r){return Si(e,t)+Ci(e,n)+wi(e,r)}function Ei(e,t){let n=1-e;return n*n*n*t}function Di(e,t){let n=1-e;return 3*n*n*e*t}function Oi(e,t){return 3*(1-e)*e*e*t}function ki(e,t){return e*e*e*t}function Ai(e,t,n,r,i){return Ei(e,t)+Di(e,n)+Oi(e,r)+ki(e,i)}var ji=class extends di{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ai(e,r.x,i.x,a.x,o.x),Ai(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mi=class extends di{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ai(e,r.x,i.x,a.x,o.x),Ai(e,r.y,i.y,a.y,o.y),Ai(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ni=class extends di{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pi=class extends di{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fi=class extends di{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ti(e,r.x,i.x,a.x),Ti(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ii=class extends di{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ti(e,r.x,i.x,a.x),Ti(e,r.y,i.y,a.y),Ti(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Li=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(xi(o,s.x,c.x,l.x,u.x),xi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Ri=Object.freeze({__proto__:null,ArcCurve:pi,CatmullRomCurve3:bi,CubicBezierCurve:ji,CubicBezierCurve3:Mi,EllipseCurve:fi,LineCurve:Ni,LineCurve3:Pi,QuadraticBezierCurve:Fi,QuadraticBezierCurve3:Ii,SplineCurve:Li}),zi=class extends di{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ri[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ri[n.type]().fromJSON(n))}return this}},Bi=class extends zi{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ni(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Fi(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ji(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Li([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class extends Bi{constructor(e){super(e),this.uuid=ot(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Bi().fromJSON(n))}return this}};function Hi(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ui(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Xi(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Gi(a,o,n,s,c,l,0),o}function Ui(e,t,n,r,i){let a;if(i===ba(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_a(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_a(i/r|0,e[i],e[i+1],a);return a&&la(a,a.next)&&(va(a),a=a.next),a}function Wi(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(la(n,n.next)||ca(n.prev,n,n.next)===0)){if(va(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Gi(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ta(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?qi(e,r,i,a):Ki(e)){t.push(c.i,e.i,l.i),va(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=Ji(Wi(e),t),Gi(e,t,n,r,i,a,2)):o===2&&Yi(e,t,n,r,i,a):Gi(Wi(e),t,n,r,i,a,1);break}}}function Ki(e){let t=e.prev,n=e,r=e.next;if(ca(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&oa(i,s,a,c,o,l,m.x,m.y)&&ca(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qi(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ca(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ra(p,m,t,n,r),v=ra(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&oa(s,u,c,d,l,f,y.x,y.y)&&ca(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&oa(s,u,c,d,l,f,b.x,b.y)&&ca(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&oa(s,u,c,d,l,f,y.x,y.y)&&ca(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&oa(s,u,c,d,l,f,b.x,b.y)&&ca(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ji(e,t){let n=e;do{let r=n.prev,i=n.next.next;!la(r,i)&&ua(r,n,n.next,i)&&ma(r,i)&&ma(i,r)&&(t.push(r.i,n.i,i.i),va(n),va(n.next),n=e=i),n=n.next}while(n!==e);return Wi(n)}function Yi(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&sa(o,e)){let s=ga(o,e);o=Wi(o,o.next),s=Wi(s,s.next),Gi(o,t,n,r,i,a,0),Gi(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Xi(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ui(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ia(o))}i.sort(Zi);for(let e=0;e<i.length;e++)n=Qi(i[e],n);return n}function Zi(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Qi(e,t){let n=$i(e,t);if(!n)return t;let r=ga(n,e);return Wi(r,r.next),Wi(n,n.next)}function $i(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(la(e,n))return n;do{if(la(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&aa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ma(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ea(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ea(e,t){return ca(e.prev,e,t.prev)<0&&ca(t.next,e,e.next)<0}function ta(e,t,n,r){let i=e;do i.z===0&&(i.z=ra(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,na(i)}function na(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ra(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ia(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function aa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function oa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&aa(e,t,n,r,i,a,o,s)}function sa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!pa(e,t)&&(ma(e,t)&&ma(t,e)&&ha(e,t)&&(ca(e.prev,e,t.prev)||ca(e,t.prev,t))||la(e,t)&&ca(e.prev,e,e.next)>0&&ca(t.prev,t,t.next)>0)}function ca(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function la(e,t){return e.x===t.x&&e.y===t.y}function ua(e,t,n,r){let i=fa(ca(e,t,n)),a=fa(ca(e,t,r)),o=fa(ca(n,r,e)),s=fa(ca(n,r,t));return!!(i!==a&&o!==s||i===0&&da(e,n,t)||a===0&&da(e,r,t)||o===0&&da(n,e,r)||s===0&&da(n,t,r))}function da(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fa(e){return e>0?1:e<0?-1:0}function pa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ua(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ma(e,t){return ca(e.prev,e,e.next)<0?ca(e,t,e.next)>=0&&ca(e,e.prev,t)>=0:ca(e,t,e.prev)<0||ca(e,e.next,t)<0}function ha(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ga(e,t){let n=ya(e.i,e.x,e.y),r=ya(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _a(e,t,n,r){let i=ya(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function va(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ya(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ba(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xa=class{static triangulate(e,t,n=2){return Hi(e,t,n)}},Sa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ca(e),wa(n,e);let a=e.length;t.forEach(Ca);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wa(n,t[e]);let o=xa.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ca(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wa(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ta=class e extends pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new tr(p,3)),this.setAttribute(`normal`,new tr(m,3)),this.setAttribute(`uv`,new tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ea=class e extends pr{constructor(e=new Vi([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new tr(r,3)),this.setAttribute(`normal`,new tr(i,3)),this.setAttribute(`uv`,new tr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Sa.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Sa.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Sa.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Da(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Da(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}function Oa(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Aa(i))i.isRenderTargetTexture?(Qe(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Aa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ka(e){let t={};for(let n=0;n<e.length;n++){let r=Oa(e[n]);for(let e in r)t[e]=r[e]}return t}function Aa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ja(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ma(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bt.workingColorSpace}var Na={clone:Oa,merge:ka},Pa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ia=class extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pa,this.fragmentShader=Fa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oa(e.uniforms),this.uniformsGroups=ja(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ht().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new It().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends Ia{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ra=class extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ba(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Va(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ha=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ua=class extends Ha{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pe,endingEnd:Pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case B:i=e,o=2*t-n;break;case Fe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case B:a=e,s=2*n-t;break;case Fe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Wa=class extends Ha{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ga=class extends Ha{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ka=class extends Ha{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ya(n,t,g,y,r);i[p]=qa(x,o,_,b,m)}return i}};function qa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ja(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ya(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=qa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ja(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Xa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Va(e.settings)&&(n.settings={inTangents:Ba(e.settings.inTangents,Array),outTangents:Ba(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case Ne:t=this.InterpolantFactoryMethodSmooth;break;case z:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Qe(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return Ne;case this.InterpolantFactoryMethodBezier:return z}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Va(this.settings)&&(Za(this.settings.inTangents,e),Za(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ne,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Va(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Za(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Xa.prototype.ValueTypeName=``,Xa.prototype.TimeBufferType=Float32Array,Xa.prototype.ValueBufferType=Float32Array,Xa.prototype.DefaultInterpolation=Me;var Qa=class extends Xa{constructor(e,t,n){super(e,t,n)}};Qa.prototype.ValueTypeName=`bool`,Qa.prototype.ValueBufferType=Array,Qa.prototype.DefaultInterpolation=je,Qa.prototype.InterpolantFactoryMethodLinear=void 0,Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Xa{constructor(e,t,n,r){super(e,t,n,r)}};$a.prototype.ValueTypeName=`color`;var eo=class extends Xa{constructor(e,t,n,r){super(e,t,n,r)}};eo.prototype.ValueTypeName=`number`;var to=class extends Ha{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},no=class extends Xa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName=`quaternion`,no.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Xa{constructor(e,t,n){super(e,t,n)}};ro.prototype.ValueTypeName=`string`,ro.prototype.ValueBufferType=Array,ro.prototype.DefaultInterpolation=je,ro.prototype.InterpolantFactoryMethodLinear=void 0,ro.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Xa{constructor(e,t,n,r){super(e,t,n,r)}};io.prototype.ValueTypeName=`vector`;var ao=new U,oo=new ft,so=new U,co=class extends un{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ao,oo,so),so.x===1&&so.y===1&&so.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,so.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ao,oo,so),so.x===1&&so.y===1&&so.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,so.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lo=new U,uo=new H,fo=new H,po=class extends co{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lo.x,lo.y).multiplyScalar(-e/lo.z),lo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lo.x,lo.y).multiplyScalar(-e/lo.z)}getViewSize(e,t){return this.getViewBounds(e,uo,fo),t.subVectors(fo,uo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mo=class extends co{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ho=class extends pr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},go=-90,_o=1,vo=class extends un{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new po(go,_o,e,t);r.layers=this.layers,this.add(r);let i=new po(go,_o,e,t);i.layers=this.layers,this.add(i);let a=new po(go,_o,e,t);a.layers=this.layers,this.add(a);let o=new po(go,_o,e,t);o.layers=this.layers,this.add(o);let s=new po(go,_o,e,t);s.layers=this.layers,this.add(s);let c=new po(go,_o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yo=class extends po{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},bo=`\\[\\]\\.:\\/`,xo=RegExp(`[\\[\\]\\.:\\/]`,`g`),So=`[^\\[\\]\\.:\\/]`,Co=`[^`+bo.replace(`\\.`,``)+`]`,wo=`((?:WC+[\\/:])*)`.replace(`WC`,So),To=`(WCOD+)?`.replace(`WCOD`,Co),Eo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,So),Do=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,So),Oo=RegExp(`^`+wo+To+Eo+Do+`$`),ko=[`material`,`materials`,`bones`,`map`],Ao=class{constructor(e,t,n){let r=n||jo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xo,``)}static parseTrackName(e){let t=Oo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ko.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qe(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;V(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jo.Composite=Ao,jo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},jo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},jo.prototype.GetterByBindingType=[jo.prototype._getValue_direct,jo.prototype._getValue_array,jo.prototype._getValue_arrayElement,jo.prototype._getValue_toArray],jo.prototype.SetterByBindingTypeAndVersioning=[[jo.prototype._setValue_direct,jo.prototype._setValue_direct_setNeedsUpdate,jo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jo.prototype._setValue_array,jo.prototype._setValue_array_setNeedsUpdate,jo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jo.prototype._setValue_arrayElement,jo.prototype._setValue_arrayElement_setNeedsUpdate,jo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jo.prototype._setValue_fromArray,jo.prototype._setValue_fromArray_setNeedsUpdate,jo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Mo(e,t,n,r){let i=No(r);switch(n){case w:return e*t;case O:return e*t/i.components*i.byteLength;case k:return e*t/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:return e*t*4/i.components*i.byteLength;case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case F:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case I:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case L:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case R:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function No(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?Qe(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Po(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Fo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Io={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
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
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Lo={basic:{uniforms:ka([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Io.meshbasic_vert,fragmentShader:Io.meshbasic_frag},lambert:{uniforms:ka([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:Io.meshlambert_vert,fragmentShader:Io.meshlambert_frag},phong:{uniforms:ka([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Io.meshphong_vert,fragmentShader:Io.meshphong_frag},standard:{uniforms:ka([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Io.meshphysical_vert,fragmentShader:Io.meshphysical_frag},toon:{uniforms:ka([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new W(0)}}]),vertexShader:Io.meshtoon_vert,fragmentShader:Io.meshtoon_frag},matcap:{uniforms:ka([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Io.meshmatcap_vert,fragmentShader:Io.meshmatcap_frag},points:{uniforms:ka([G.points,G.fog]),vertexShader:Io.points_vert,fragmentShader:Io.points_frag},dashed:{uniforms:ka([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Io.linedashed_vert,fragmentShader:Io.linedashed_frag},depth:{uniforms:ka([G.common,G.displacementmap]),vertexShader:Io.depth_vert,fragmentShader:Io.depth_frag},normal:{uniforms:ka([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Io.meshnormal_vert,fragmentShader:Io.meshnormal_frag},sprite:{uniforms:ka([G.sprite,G.fog]),vertexShader:Io.sprite_vert,fragmentShader:Io.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Io.background_vert,fragmentShader:Io.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:Io.backgroundCube_vert,fragmentShader:Io.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Io.cube_vert,fragmentShader:Io.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Io.equirect_vert,fragmentShader:Io.equirect_frag},distance:{uniforms:ka([G.common,G.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Io.distance_vert,fragmentShader:Io.distance_frag},shadow:{uniforms:ka([G.lights,G.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:Io.shadow_vert,fragmentShader:Io.shadow_frag}};Lo.physical={uniforms:ka([Lo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:Io.meshphysical_vert,fragmentShader:Io.meshphysical_frag};var Ro={r:0,b:0,g:0},zo=new It,Bo=new ht;Bo.set(-1,0,0,0,1,0,0,0,1);function Vo(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Br(new si(1,1,1),new Ia({name:`BackgroundCubeMaterial`,uniforms:Oa(Lo.backgroundCube.uniforms),vertexShader:Lo.backgroundCube.vertexShader,fragmentShader:Lo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bo),l.material.toneMapped=bt.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Br(new Ta(2,2),new Ia({name:`BackgroundMaterial`,uniforms:Oa(Lo.background.uniforms),vertexShader:Lo.background.vertexShader,fragmentShader:Lo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bt.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ro,Ma(e)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ho(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Uo(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Wo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Qe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&Qe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Go(e){let t=this,n=null,r=0,i=!1,a=!1,o=new br,s=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ko=4,qo=6,Jo=20,Yo=256,Xo=new mo,Zo=new W,Qo=null,$o=0,es=0,ts=!1,ns=new U,rs=new U,is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ns}=i;Qo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),es=this._renderer.getActiveMipmapLevel(),ts=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ds(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=us(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Qo,$o,es),this._renderer.xr.enabled=ts,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),es=this._renderer.getActiveMipmapLevel(),ts=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:c,minFilter:c,generateMipmaps:!1,type:v,format:E,colorSpace:Re,depthBuffer:!1},r=os(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=os(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=as(r)),this._blurMaterial=ls(r,e,t),this._ggxMaterial=cs(r,e,t)}return r}_compileMaterial(e){let t=new Br(new pr,e);this._renderer.compile(t,Xo)}_sceneToCubeUV(e,t,n,r,i){let a=new po(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Zo),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Br(new si,new Or({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Zo),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;ss(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ds()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=us());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;ss(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Xo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Ko?n-d+Ko:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,ss(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Xo),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,ss(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Xo)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];ss(t,3*l*(r>this._lodMax-Ko?r-this._lodMax+Ko:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Xo)}};function as(e){let t=[],n=[],r=e,i=e-Ko+1+qo;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?rs.set(1,r,n):e===1?rs.set(-n,1,-r):e===2?rs.set(-n,r,1):e===3?rs.set(-1,r,-n):e===4?rs.set(-n,-1,r):rs.set(n,r,-1),rs.toArray(l,(e*6+t)*3)}}let u=new pr;u.setAttribute(`position`,new Qn(c,3)),u.setAttribute(`outputDirection`,new Qn(l,3)),n.push(new Br(u,null)),r>Ko&&r--}return{lodMeshes:n,sizeLods:t}}function os(e,t,n){let r=new Nt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function ss(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function cs(e,t,n){return new Ia({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Yo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ls(e,t,n){return new Ia({name:`SphericalGaussianBlur`,defines:{SAMPLES:Jo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:fs(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function us(){return new Ia({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:fs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ds(){return new Ia({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fs(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ps=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ni(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new si(5,5,5),i=new Ia({name:`CubemapFromEquirect`,uniforms:Oa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Br(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function ms(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new ps(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new is(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new is(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function hs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gs(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?er:$n)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function _s(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function vs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ys(e,t,n){let r=new WeakMap,i=new jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Pt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function bs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var xs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ss(e,t,n,r,i,a){let o=new Nt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new pr;l.setAttribute(`position`,new tr([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new tr([0,2,0,0,2,0],2));let u=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Br(l,u),f=new mo(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Nt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Nt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},bt.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=xs[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Cs=new At,ws=new ii(1,1),Ts=new Pt,Es=new Ft,Ds=new ni,Os=[],ks=[],As=new Float32Array(16),js=new Float32Array(9),Ms=new Float32Array(4);function Ns(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Os[i];if(a===void 0&&(a=new Float32Array(i),Os[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ps(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Fs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Is(e,t){let n=ks[t];n===void 0&&(n=new Int32Array(t),ks[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ls(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ps(n,t))return;e.uniform2fv(this.addr,t),Fs(n,t)}}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ps(n,t))return;e.uniform3fv(this.addr,t),Fs(n,t)}}function Bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ps(n,t))return;e.uniform4fv(this.addr,t),Fs(n,t)}}function Vs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ps(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Fs(n,t)}else{if(Ps(n,r))return;Ms.set(r),e.uniformMatrix2fv(this.addr,!1,Ms),Fs(n,r)}}function Hs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ps(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Fs(n,t)}else{if(Ps(n,r))return;js.set(r),e.uniformMatrix3fv(this.addr,!1,js),Fs(n,r)}}function Us(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ps(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Fs(n,t)}else{if(Ps(n,r))return;As.set(r),e.uniformMatrix4fv(this.addr,!1,As),Fs(n,r)}}function Ws(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ps(n,t))return;e.uniform2iv(this.addr,t),Fs(n,t)}}function Ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ps(n,t))return;e.uniform3iv(this.addr,t),Fs(n,t)}}function qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ps(n,t))return;e.uniform4iv(this.addr,t),Fs(n,t)}}function Js(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ps(n,t))return;e.uniform2uiv(this.addr,t),Fs(n,t)}}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ps(n,t))return;e.uniform3uiv(this.addr,t),Fs(n,t)}}function Zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ps(n,t))return;e.uniform4uiv(this.addr,t),Fs(n,t)}}function Qs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(ws.compareFunction=n.isReversedDepthBuffer()?518:515,a=ws):a=Cs,n.setTexture2D(t||a,i)}function $s(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Es,i)}function ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ds,i)}function tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ts,i)}function nc(e){switch(e){case 5126:return Ls;case 35664:return Rs;case 35665:return zs;case 35666:return Bs;case 35674:return Vs;case 35675:return Hs;case 35676:return Us;case 5124:case 35670:return Ws;case 35667:case 35671:return Gs;case 35668:case 35672:return Ks;case 35669:case 35673:return qs;case 5125:return Js;case 36294:return Ys;case 36295:return Xs;case 36296:return Zs;case 35678:case 36198:case 36298:case 36306:case 35682:return Qs;case 35679:case 36299:case 36307:return $s;case 35680:case 36300:case 36308:case 36293:return ec;case 36289:case 36303:case 36311:case 36292:return tc}}function rc(e,t){e.uniform1fv(this.addr,t)}function ic(e,t){let n=Ns(t,this.size,2);e.uniform2fv(this.addr,n)}function ac(e,t){let n=Ns(t,this.size,3);e.uniform3fv(this.addr,n)}function oc(e,t){let n=Ns(t,this.size,4);e.uniform4fv(this.addr,n)}function sc(e,t){let n=Ns(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cc(e,t){let n=Ns(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lc(e,t){let n=Ns(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uc(e,t){e.uniform1iv(this.addr,t)}function dc(e,t){e.uniform2iv(this.addr,t)}function fc(e,t){e.uniform3iv(this.addr,t)}function pc(e,t){e.uniform4iv(this.addr,t)}function mc(e,t){e.uniform1uiv(this.addr,t)}function hc(e,t){e.uniform2uiv(this.addr,t)}function gc(e,t){e.uniform3uiv(this.addr,t)}function _c(e,t){e.uniform4uiv(this.addr,t)}function vc(e,t,n){let r=this.cache,i=t.length,a=Is(n,i);Ps(r,a)||(e.uniform1iv(this.addr,a),Fs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ws:Cs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function yc(e,t,n){let r=this.cache,i=t.length,a=Is(n,i);Ps(r,a)||(e.uniform1iv(this.addr,a),Fs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Es,a[e])}function bc(e,t,n){let r=this.cache,i=t.length,a=Is(n,i);Ps(r,a)||(e.uniform1iv(this.addr,a),Fs(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ds,a[e])}function xc(e,t,n){let r=this.cache,i=t.length,a=Is(n,i);Ps(r,a)||(e.uniform1iv(this.addr,a),Fs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ts,a[e])}function Sc(e){switch(e){case 5126:return rc;case 35664:return ic;case 35665:return ac;case 35666:return oc;case 35674:return sc;case 35675:return cc;case 35676:return lc;case 5124:case 35670:return uc;case 35667:case 35671:return dc;case 35668:case 35672:return fc;case 35669:case 35673:return pc;case 5125:return mc;case 36294:return hc;case 36295:return gc;case 36296:return _c;case 35678:case 36198:case 36298:case 36306:case 35682:return vc;case 35679:case 36299:case 36307:return yc;case 35680:case 36300:case 36308:case 36293:return bc;case 36289:case 36303:case 36311:case 36292:return xc}}var Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nc(t.type)}},wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sc(t.type)}},Tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Dc(e,t){e.seq.push(t),e.map[t.id]=t}function Oc(e,t,n){let r=e.name,i=r.length;for(Ec.lastIndex=0;;){let a=Ec.exec(r),o=Ec.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Dc(n,l===void 0?new Cc(s,e,t):new wc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Tc(s),Dc(n,e)),n=e}}}var kc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Oc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ac(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var jc=37297,Mc=0;function Nc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Pc=new ht;function Fc(e){bt._getMatrix(Pc,bt.workingColorSpace,e);let t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(bt.getTransfer(e)){case ze:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return Qe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ic(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Nc(e.getShaderSource(t),r)}return i}function Lc(e,t){let n=Fc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Rc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function zc(e,t){let n=Rc[t];return n===void 0?(Qe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Bc=new U;function Vc(){return bt.getLuminanceCoefficients(Bc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Bc.x.toFixed(4)}, ${Bc.y.toFixed(4)}, ${Bc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Hc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Gc).join(`
`)}function Uc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Wc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Gc(e){return e!==``}function Kc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(e){return e.replace(Jc,Zc)}var Xc=new Map;function Zc(e,t){let n=Io[t];if(n===void 0){let e=Xc.get(t);if(e!==void 0)n=Io[e],Qe(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Yc(n)}var Qc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(e){return e.replace(Qc,el)}function el(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function tl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var nl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function rl(e){return nl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var il={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function al(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:il[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var ol={302:`ENVMAP_MODE_REFRACTION`};function sl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ol[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var cl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ll(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:cl[e.combine]||`ENVMAP_BLENDING_NONE`}function ul(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function dl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=rl(n),l=al(n),u=sl(n),d=ll(n),f=ul(n),p=Hc(n),m=Uc(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Gc).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Gc).join(`
`),_.length>0&&(_+=`
`)):(g=[tl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Gc).join(`
`),_=[tl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Io.tonemapping_pars_fragment,n.toneMapping===0?``:zc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Io.colorspace_pars_fragment,Lc(`linearToOutputTexel`,n.outputColorSpace),Vc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Gc).join(`
`)),o=Yc(o),o=Kc(o,n),o=qc(o,n),s=Yc(s),s=Kc(s,n),s=qc(s,n),o=$c(o),s=$c(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Ac(i,i.VERTEX_SHADER,y),S=Ac(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Ic(i,x,`vertex`),n=Ic(i,S,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Qe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new kc(i,h),T=Wc(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,jc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Mc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var fl=0,pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ml(e),t.set(e,n)),n}},ml=class{constructor(e){this.id=fl++,this.code=e,this.usedTimes=0}};function hl(e){return e===1030||e===37490||e===36285}function gl(e,t,n,r,i,a){let o=new qt,s=new pl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&Qe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,ee,O,k;if(C){let e=Lo[C];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=h.isInstancedMesh===!0,M=h.isBatchedMesh===!0,N=!!i.map,P=!!i.matcap,ne=!!x,re=!!i.aoMap,ie=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,I=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,L=le&&!!i.anisotropyMap,ge=ue&&!!i.clearcoatMap,_e=ue&&!!i.clearcoatNormalMap,ve=ue&&!!i.clearcoatRoughnessMap,ye=pe&&!!i.iridescenceMap,be=pe&&!!i.iridescenceThicknessMap,xe=me&&!!i.sheenColorMap,Se=me&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=he&&!!i.transmissionMap,De=he&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,R=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:M,batchingColor:M&&h._colorsTexture!==null,instancing:j,instancingColor:j&&h.instanceColor!==null,instancingMorph:j&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapCubeUVHeight:S,aoMap:re,lightMap:ie,bumpMap:F,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&hl(i.normalMap.format),metalnessMap:ce,roughnessMap:I,anisotropy:le,anisotropyMap:L,clearcoat:ue,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:me,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:he,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:R,combine:i.combine,mapUv:N&&m(i.map.channel),aoMapUv:re&&m(i.aoMap.channel),lightMapUv:ie&&m(i.lightMap.channel),bumpMapUv:F&&m(i.bumpMap.channel),normalMapUv:ae&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:I&&m(i.roughnessMap.channel),anisotropyMapUv:L&&m(i.anisotropyMap.channel),clearcoatMapUv:ge&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&m(i.sheenRoughnessMap.channel),specularMapUv:Ce&&m(i.specularMap.channel),specularColorMapUv:we&&m(i.specularColorMap.channel),specularIntensityMapUv:Te&&m(i.specularIntensityMap.channel),transmissionMapUv:Ee&&m(i.transmissionMap.channel),thicknessMapUv:De&&m(i.thicknessMap.channel),alphaMapUv:ke&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(N||ke),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&bt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&bt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Lo[t];n=Na.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new dl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function _l(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function vl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||vl),r.length>1&&r.sort(t||yl),i.length>1&&i.sort(t||yl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function xl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new bl,e.set(t,[i])):n>=r.length?(i=new bl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Sl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Cl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var wl=0;function Tl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function El(e){let t=new Sl,n=Cl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new It,o=new It;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Tl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=wl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Dl(e){let t=new El(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Ol(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Dl(e),t.set(n,[a])):r>=i.length?(a=new Dl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var kl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Al=`uniform sampler2D shadow_pass;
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
}`,jl=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ml=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Nl=new It,Pl=new U,Fl=new U;function Il(e,t,n){let r=new Jr,i=new H,o=new H,s=new jt,l=new Ra,u=new za,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Ia({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:kl,fragmentShader:Al}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new pr;y.setAttribute(`position`,new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Br(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Qe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Qe(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Qe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Nt(i.x,i.y,{format:A,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ii(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new ps(i.x),p.map.depthTexture=new ai(i.x,g)):(p.map=new Nt(i.x,i.y),p.map.depthTexture=new ii(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Pl.setFromMatrixPosition(d.matrixWorld),e.position.copy(Pl),Fl.copy(e.position),Fl.add(jl[t]),e.up.copy(Ml[t]),e.lookAt(Fl),e.updateMatrixWorld(),n.makeTranslation(-Pl.x,-Pl.y,-Pl.z),Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Nl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Nt(i.x,i.y,{format:A,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ll(e,t){function n(){let t=!1,n=new jt,r=null,i=new jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,A=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),F=new jt().fromArray(re),ae=new jt().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),L(!1),ge(1),ce(e.CULL_FACE),me(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function I(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(I(e.BLEND),g=!1);return}if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?I(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),L(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)}function L(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?I(e.CULL_FACE):(ce(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function _e(t){t!==O&&(j&&e.lineWidth(t),O=t)}function ve(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):I(e.POLYGON_OFFSET_FILL)}function ye(t){t?ce(e.SCISSOR_TEST):I(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+te-1),P!==t&&(e.activeTexture(t),P=t)}function xe(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+te-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Se(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function R(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function z(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function Pe(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Fe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,A=null,F.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:I,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:L,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:R,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:B,uniformBlockBinding:Fe,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:z,viewport:Pe,reset:Ie}}function Rl(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):qe(`canvas`)}function T(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Qe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Qe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Qe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Qe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ze:bt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Qe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function te(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),N(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),ne(t)}function N(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&P(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function P(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ne(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let re=0;function ie(){re=0}function F(){return re}function ae(e){re=e}function oe(){let e=re;return e>=p.maxTextures&&Qe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),re+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,n){let r=f.get(t);if(t.isVideoTexture&&R(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)Qe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Qe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function I(t,n){let r=f.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version){_e(r,t,n);return}t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)}function le(t,n){let r=f.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version){_e(r,t,n);return}d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ue(t,n){let r=f.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&r.__version!==t.version){ve(r,t,n);return}d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let de={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},fe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&Qe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=L(r.start,n.width,4),c=L(t.start,n.width,4);r.start<=i+1&&s===c&&L(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function _e(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=he(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=bt.getPrimaries(bt.workingColorSpace),r=n.colorSpace===``?null:bt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,p.maxTextureSize);t=je(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=k(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);me(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=te(n,t);if(n.isDepthTexture)u=A(n.format===ee,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ge(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Mo(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Mo(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Me(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Me(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);E(n)&&D(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ve(t,n,r){if(n.image.length!==6)return;let i=he(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=bt.getPrimaries(bt.workingColorSpace),s=n.colorSpace===``?null:bt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=T(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=je(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=k(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=te(n,h);me(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Me(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}E(n)&&D(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ye(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=k(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,ke(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ae(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);Ae(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);if(a.__renderTarget=n,(!a.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),i){if(a.__webglInit===void 0&&(a.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,j)),a.__webglTexture===void 0){a.__webglTexture=e.createTexture(),d.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),me(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=m.convert(n.depthTexture.format),r=m.convert(n.depthTexture.type),i;n.depthTexture.format===1026?i=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(i=e.DEPTH24_STENCIL8);for(let a=0;a<6;a++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,i,n.width,n.height,0,t,r,null)}}else ce(n.depthTexture,0);let o=a.__webglTexture,s=ke(n),c=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,l=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else if(n.depthTexture.format===1027)Ae(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)xe(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?xe(n.__webglFramebuffer[0],t,0):xe(n.__webglFramebuffer,t,0)}}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),be(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),be(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){let i=f.get(t);n!==void 0&&ye(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Se(t)}function we(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,M);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ae(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=k(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=ke(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),be(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),me(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ye(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ye(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);E(n)&&D(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),me(s,i),ye(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),E(i)&&D(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),me(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ye(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else ye(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)&&D(a),d.unbindTexture()}t.depthBuffer&&Se(t)}function Te(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)){let t=O(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),D(t),d.unbindTexture()}}}let Ee=[],De=[];function Oe(t){if(t.samples>0){if(Ae(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Ee.length=0,De.length=0,Ee.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(Ee.push(o),De.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,De)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function ke(e){return Math.min(p.maxSamples,e.samples)}function Ae(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function R(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Qe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=oe,this.resetTextureUnits=ie,this.getTextureUnits=F,this.setTextureUnits=ae,this.setTexture2D=ce,this.setTexture2DArray=I,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=Ce,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function zl(e,t){function n(n,r=``){let i,a=bt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Bl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vl=`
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

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ia({vertexShader:Bl,fragmentShader:Vl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Br(new Ta(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new Hl,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new H,O=null,k=null,A=new po;A.viewport=new jt;let te=new po;te.viewport=new jt;let j=[A,te],M=new yo,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getHandSpace()};function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(T.width,T.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ee:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Nt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new ii(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Nt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let F=new U,ae=new U;function oe(e,t,n){F.setFromMatrixPosition(t.matrixWorld),ae.setFromMatrixPosition(n.matrixWorld);let r=F.distanceTo(ae),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;se(M,i);for(let e=0;e<a.length;e++)se(a[e],i);a.length===2?oe(M,A,te):M.projectionMatrix.copy(A.projectionMatrix),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,M,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let I=null;function le(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new po,o.layers.enable(n),o.viewport=new jt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new oi,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ue=new Po;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Wl=new It,Gl=new ht;Gl.set(-1,0,0,0,1,0,0,0,1);function Kl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ma(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Wl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Gl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ql(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return V(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Qe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):Qe(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Jl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yl=null;function Xl(){return Yl===null&&(Yl=new Ur(Jl,16,16,A,v),Yl.name=`DFG_LUT`,Yl.minFilter=c,Yl.magFilter=c,Yl.wrapS=r,Yl.wrapT=r,Yl.generateMipmaps=!1,Yl.needsUpdate=!0),Yl}var Zl=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([j,te,k]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D=new U,ee=null,O=null,A=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,F=null,ae=null;this._outputColorSpace=Le;let oe=0,se=0,ce=null,I=-1,le=null,ue=new jt,de=new jt,fe=null,pe=new W(0),me=0,he=t.width,L=t.height,ge=1,_e=null,ve=null,ye=new jt(0,0,he,L),be=new jt(0,0,he,L),xe=!1,Se=new Jr,Ce=!1,we=!1,Te=new It,Ee=new U,De=new jt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return ce===null?ge:1}let R=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,z,Pe,B,Fe,Ie,Re,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,$e,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),R===null){let t=`webgl2`;if(R=je(t,e),R===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),V(`WebGLRenderer: `+e.message),e}function at(){Me=new hs(R),Me.init(),nt=new zl(R,Me),Ne=new Wo(R,Me,e,nt),z=new Ll(R,Me),Ne.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),F=R.createFramebuffer(),ae=R.createFramebuffer(),Pe=new vs(R),B=new _l,Fe=new Rl(R,Me,z,B,Ne,nt,Pe),Ie=new ms(P),Re=new Fo(R),rt=new Ho(R,Re),ze=new gs(R,Re,Pe,rt),Be=new bs(R,ze,Re,rt,Pe),Ze=new ys(R,Ne,Fe),Ke=new Go(B),Ve=new gl(P,Ie,Me,Ne,rt,Ke),He=new Kl(P,B),Ue=new xl,Ge=new Ol(Me),Ye=new Vo(P,Ie,z,Be,_,s),qe=new Il(P,Be,Ne),it=new ql(R,Pe,Ne,z),$e=new Uo(R,Me,Pe),tt=new _s(R,Me,Pe),Pe.programs=Ve.programs,P.capabilities=Ne,P.extensions=Me,P.properties=B,P.renderLists=Ue,P.shadowMap=qe,P.state=z,P.info=Pe}S!==1009&&(N=new Ss(S,t.width,t.height,o,r,i));let ot=new Ul(P,R);this.xr=ot,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(he,L,!1))},this.getSize=function(e){return e.set(he,L)},this.setSize=function(e,n,r=!0){if(ot.isPresenting){Qe(`WebGLRenderer: Can't change size while VR device is presenting.`);return}he=e,L=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(he*ge,L*ge).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,L=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Qe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(ue.copy(ye).multiplyScalar(ge).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(de.copy(be).multiplyScalar(ge).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Ye.dispose(),Ue.dispose(),Ge.dispose(),B.dispose(),Ie.dispose(),Be.dispose(),rt.dispose(),it.dispose(),Ve.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,ht),ot.removeEventListener(`sessionend`,gt),_t.stop()};function st(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),ne=!0}function ct(){Xe(`WebGLRenderer: Context Restored.`),ne=!1;let e=Pe.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;at(),Pe.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function lt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){H(e),B.remove(e)}function H(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Re.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Ce===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),O=Ge.get(n),O.init(t),M.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),re!==null&&re.updateLights(O.state.lightsArray),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),Ce===!0&&Ke.setGlobalState(this.clippingPlanes,t),re!==null&&qe.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),O=M.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new Po;_t.setAnimationLoop(mt),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){pt=e,ot.setAnimationLoop(e),e===null?_t.stop():_t.start()},ot.addEventListener(`sessionstart`,ht),ot.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=N!==null&&(ce===null||n)&&N.begin(P,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,ce),O=Ge.get(e,M.length),O.init(t),O.state.textureUnits=Fe.getTextureUnits(),M.push(O),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Se.setFromProjectionMatrix(Te,We,t.reversedDepth),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),ee=Ue.get(e,A.length),ee.init(),A.push(ee),ot.enabled===!0&&ot.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,P.sortObjects)}vt(e,t,0,P.sortObjects),ee.finish(),re!==null&&re.updateLights(O.state.lightsArray),P.sortObjects===!0&&ee.sort(_e,ve),ke=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ke&&Ye.addToRenderList(ee,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Ke.beginShadows();let i=O.state.shadowsArray;if(qe.render(i,e,t),Ce===!0&&Ke.endShadows(),(r&&N.hasRenderPass())===!1){let n=ee.opaque,r=ee.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}ke&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(ee,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),ke&&Ye.render(e),yt(ee,e,t)}ce!==null&&se===0&&(Fe.updateMultisampleRenderTarget(ce),Fe.updateRenderTargetMipmap(ce)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),rt.resetDefaultState(),I=-1,le=null,M.pop(),M.length>0?(O=M[M.length-1],Fe.setTextureUnits(O.state.textureUnits),Ce===!0&&Ke.setGlobalState(P.clippingPlanes,O.state.camera)):O=null,A.pop(),ee=A.length>0?A[A.length-1]:null,re!==null&&re.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)O.pushLightProbeGrid(e);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Se)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Be.update(e),a=e.material;a.visible&&ee.push(e,i,a,n,De.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Se))){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ee.push(e,i,c,n,De.z,s,t)}}else a.visible&&ee.push(e,i,a,n,De.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),Ce===!0&&Ke.setGlobalState(P.clippingPlanes,n),r&&z.viewport(ue.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new Nt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(pe),me=P.getClearAlpha(),me<1&&P.setClearColor(16777215,.5),P.clear(),ke&&Ye.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),Ce===!0&&Ke.setGlobalState(P.clippingPlanes,r),St(e,n,r),Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(pe,me),p!==void 0&&(r.viewport=p),P.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function wt(e,t,n){t.isScene!==!0&&(t=Oe);let r=B.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Ve.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Et(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=O.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=kc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Fe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?P.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:bt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=O.state.lights;if(Ce===!0&&(we===!0||e!==le)){let t=e===le&&r.id===I;Ke.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=O.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=wt(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(z.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==I&&(I=r.id,C=!0),v.needsLights){let e=Dt(O.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||le!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(R,`projectionMatrix`,e.projectionMatrix),T.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(R,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&T.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(R,`sunShadowMap`,y.state.sunShadowMap,Fe),y.state.directionalShadowMap.length>0&&T.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,Fe),y.state.spotShadowMap.length>0&&T.setValue(R,`spotShadowMap`,y.state.spotShadowMap,Fe),y.state.pointShadowMap.length>0&&T.setValue(R,`pointShadowMap`,y.state.pointShadowMap,Fe)),i.isSkinnedMesh){T.setOptional(R,i,`bindMatrix`),T.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(R,`boneTexture`,e.boneTexture,Fe))}i.isBatchedMesh&&(T.setOptional(R,i,`batchingTexture`),T.setValue(R,`batchingTexture`,i._matricesTexture,Fe),T.setOptional(R,i,`batchingIdTexture`),T.setValue(R,`batchingIdTexture`,i._indirectTexture,Fe),T.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(R,`batchingColorTexture`,i._colorsTexture,Fe));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Ze.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=Xl()),C){if(T.setValue(R,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&kt(E,w),a&&r.fog===!0&&He.refreshFogUniforms(E,a),He.refreshMaterialUniforms(E,r,ge,L,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}kc.upload(R,Tt(v),E,Fe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(kc.upload(R,Tt(v),E,Fe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(R,`center`,i.center),T.setValue(R,`modelViewMatrix`,i.modelViewMatrix),T.setValue(R,`normalMatrix`,i.normalMatrix),T.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,x),it.bind(n,x)}}return x}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,z.viewport(ue),z.scissor(de),z.setScissorTest(fe),I=-1;return}if(o.__webglFramebuffer===void 0)Fe.setupRenderTarget(e);else if(o.__hasExternalTextures)Fe.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Fe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Fe.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(ye).multiplyScalar(ge).floor(),de.copy(be).multiplyScalar(ge).floor(),fe=xe;if(n!==0&&(r=ie),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ue),z.scissor(de),z.setScissorTest(fe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}I=-1};function Mt(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=ce===null?null:B.get(ce).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=ce===null?null:B.get(ce).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await et(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Fe.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Fe.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Fe.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Fe.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,F),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Fe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Fe.setTextureCube(e,0):e.isData3DTexture?Fe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Fe.setTexture2DArray(e,0):Fe.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function Ql(e){let t=null,n=!1,r=[],i=n=>{if(t)try{n(t)}catch{}else e&&r.length<50&&r.push(n)};return{start(a){e&&!n&&(n=!0,e().then(e=>{if(!e.st.start(a)){r.length=0;return}t=e.st,r.splice(0).forEach(e=>i(e))}).catch(()=>{r.length=0}))},screen:e=>i(t=>t.screen(e)),event:(e,t)=>i(n=>n.event(e,t)),set:e=>i(t=>t.set(e)),error:e=>i(t=>{typeof t.error==`function`&&t.error(e)}),play:e=>i(t=>{typeof t.play==`function`&&t.play(e)}),measure:(e,t)=>i(n=>{typeof n.measure==`function`&&n.measure(e,t)}),nudge:()=>{t&&typeof t.nudge==`function`&&i(e=>e.nudge())},client:()=>t}}var $l=`0.5.0`,eu=`modulepreload`,tu=function(e,t){return new URL(e,t).href},nu={},ru=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=tu(t,n),t=s(t),t in nu)return;nu[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:eu,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},iu=`world-flight`,au=Ql(null);function ou(e,t){au.start({game:iu,version:$l,portal:e,lang:t,sid:su()?.sid||void 0}),uu()}function su(){try{let e=window.__boot;return e&&typeof e.step==`function`&&typeof e.done==`function`?e:null}catch{return null}}function cu(e){let t=su();t&&t.state!==`done`&&(t.step(e),au.screen(`boot:${t.state}`),au.nudge())}function lu(){let e=su();if(e&&e.state!==`done`){e.done();try{sessionStorage.removeItem(`wf.retry`)}catch{}au.measure(`boot_ms`,Math.round(e.doneAt))}}function uu(){let e=su()?.prev;e&&(au.event(`prev_boot_unfinished`),e.h||au.event(`prev_boot_nohide`),/^[a-z0-9_]{1,20}$/.test(e.s)&&au.event(`prev_boot_at_${e.s}`))}var K=Math.PI/180,du=6371e3,fu=6378137,pu=.00669437999014;function mu(e,t,n){let r=e*K,i=t*K,a=Math.sin(r),o=Math.cos(r),s=fu/Math.sqrt(1-pu*a*a);return[(s+n)*o*Math.cos(i),(s+n)*o*Math.sin(i),(s*.99330562000986+n)*a]}function hu(e,t){let n=e*K,r=t*K,i=Math.sin(n),a=Math.cos(n),o=Math.sin(r),s=Math.cos(r);return[-o,s,0,a*s,a*o,i,i*s,i*o,-a]}function gu(e){let t=Math.sin(e*K),n=1-pu*t*t,r=fu/Math.sqrt(n);return[r*.99330562000986/n*K,r*Math.cos(e*K)*K]}var _u=(e,t)=>e/2**t*360-180,vu=(e,t)=>Math.atan(Math.sinh(Math.PI*(1-2*e/2**t)))/K,yu=(e,t)=>(e+180)/360*2**t,bu=(e,t)=>(1-Math.asinh(Math.tan(e*K))/Math.PI)/2*2**t;function xu(e,t,n,r){let i=e*K,a=n*K,o=(r-t)*K,s=Math.sin((a-i)/2)**2+Math.cos(i)*Math.cos(a)*Math.sin(o/2)**2,c=Math.sin(o)*Math.cos(a),l=Math.cos(i)*Math.sin(a)-Math.sin(i)*Math.cos(a)*Math.cos(o);return{d:2*du*Math.asin(Math.min(1,Math.sqrt(s))),b:(Math.atan2(c,l)/K+360)%360}}function Su(e,t,n,r,i){let a=xu(e,t,n,r).d/du;if(a<1e-6)return[e,t];let o=e*K,s=t*K,c=n*K,l=r*K,u=Math.sin((1-i)*a)/Math.sin(a),d=Math.sin(i*a)/Math.sin(a),f=u*Math.cos(o)*Math.cos(s)+d*Math.cos(c)*Math.cos(l),p=u*Math.cos(o)*Math.sin(s)+d*Math.cos(c)*Math.sin(l),m=u*Math.sin(o)+d*Math.sin(c);return[Math.atan2(m,Math.hypot(f,p))/K,Math.atan2(p,f)/K]}function Cu(e,t,n,r){let[i,a]=gu(e);return[e+r/i,t+n/a]}var q=(e,t,n)=>e<t?t:e>n?n:e,wu=(e,t,n)=>e+(t-e)*n,Tu=(e,t,n)=>{let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)},Eu=(e,t)=>((t-e)%360+540)%360-180,Du=(e,t,n)=>e<=5?`b.bin`:e<=8?`6/${t>>e-6}_${n>>e-6}.bin`:e===9?`7/${t>>2}_${n>>2}.bin`:`8/${t>>e-8}_${n>>e-8}.bin`,Ou=globalThis.__early??{},ku=()=>Object.keys(Ou).filter(e=>e.endsWith(`.bin`)&&e!==`i.bin`);async function Au(e){let t=Ou[e];return delete Ou[e],t?await t:null}async function ju(e,t,n=6){let r=await Au(t);if(r)return r;for(let r=0;;r++)try{let n=await fetch(e+t);if(!n.ok)throw Error(`${t} ${n.status}`);return await n.arrayBuffer()}catch(e){if(r>=n-1)throw e;await new Promise(e=>setTimeout(e,400*(r+1)**2))}}var Mu=0;async function Nu(e,t=6){let n=/[`'"](\.\/[^`'"]+\.js)[`'"]/.exec(String(e))?.[1];for(let r=0;;r++)try{return await(r&&n?ru(()=>import(`${new URL(n,import.meta.url).href}?${++Mu}`),[],import.meta.url):e())}catch(e){if(r>=t-1)throw e;await new Promise(e=>setTimeout(e,400*(r+1)**2))}}async function Pu(e,t,n=6){return JSON.parse(new TextDecoder().decode(await ju(e,t,n)))}var Fu=[],J=new Map,Iu=[],Lu=[],Ru=[],zu=new Set;async function Bu(e){for(let t of await Pu(e,`a.json`)){let e={id:t[0],iata:t[1],name:t[2],city:t[3],cc:t[4],la:t[5],lo:t[6],e:t[7],size:t[8],plan:!!t[9],mhz:t[11]??[0,0,0,0],rw:t[10].map(e=>{let[t,n,r,i,a,o,s,,c,l,u]=e,[d,f]=gu((r+a)/2),p=(o-i)*f,m=(a-r)*d;return{a:t,b:n,la1:r,lo1:i,la2:a,lo2:o,w:s,soft:!!c,len:Math.hypot(p,m),hdg:(Math.atan2(p,m)/K+360)%360,way1:l,way2:u}})};Fu.push(e),J.set(e.id,e)}}async function Vu(e){let t=await Pu(e,`m.json`);for(let e of t.lines){let t=new Float32Array(e.length);for(let n=0,r=0,i=0;n<e.length;n+=2)t[n]=(r+=e[n])/1e3,t[n+1]=(i+=e[n+1])/1e3;Ru.push(t)}for(let e of t.dash)zu.add(e);for(let e of t.lands)Lu.push({cc:e[0],la:e[1],lo:e[2],rank:e[3]});for(let e of t.towns)Iu.push({n:e[0],tr:e[1]||e[0],la:e[2],lo:e[3],cap:!!e[4],pop:e[5]})}function Hu(){return Fu.map(e=>{let[t,n]=gu(e.la),r=[],i=0;for(let a of e.rw){let o=[(a.lo1-e.lo)*n,(a.la1-e.la)*t,(a.lo2-e.lo)*n,(a.la2-e.la)*t];r.push(...o),i=Math.max(i,Math.hypot(o[0],o[1]),Math.hypot(o[2],o[3]))}let a=e.plan?950:330,o=e.plan?2300:1150;return{la:e.la,lo:e.lo,e:e.e,r0:a,r1:o,reach:i+o,s:r}})}function Uu(e){return e.rw.flatMap(t=>[{ap:e,rw:t,name:t.a,la:t.la1,lo:t.lo1,hdg:t.hdg,len:t.len,way:t.way1},{ap:e,rw:t,name:t.b,la:t.la2,lo:t.lo2,hdg:(t.hdg+180)%360,len:t.len,way:t.way2}])}function Wu(e,t){let n=q(e.len*.01,6,15),r=Math.max(0,n+t*.0524);if(!e.way||t<=0)return r;let i=t/500,a=Math.min(41,Math.floor(i)),o=a?e.way[a-1]:n,s=e.way[a];return Math.max(r,o+(s-o)*Math.min(1,i-a))}var Gu="(function(){let e=Math.PI/180,t=6378137,n=.00669437999014;function r(r,i,a){let o=r*e,s=i*e,c=Math.sin(o),l=Math.cos(o),u=t/Math.sqrt(1-n*c*c);return[(u+a)*l*Math.cos(s),(u+a)*l*Math.sin(s),(u*.99330562000986+a)*c]}function i(t,n){let r=t*e,i=n*e,a=Math.sin(r),o=Math.cos(r),s=Math.sin(i),c=Math.cos(i);return[-s,c,0,o*c,o*s,a,a*c,a*s,-o]}function a(r){let i=Math.sin(r*e),a=1-n*i*i,o=t/Math.sqrt(a);return[o*.99330562000986/a*e,o*Math.cos(r*e)*e]}let o=(e,t)=>e/2**t*360-180,s=(t,n)=>Math.atan(Math.sinh(Math.PI*(1-2*t/2**n)))/e,c=(e,t,n)=>e<t?t:e>n?n:e,l=(e,t,n)=>{let r=c((n-e)/(t-e),0,1);return r*r*(3-2*r)},u=(e,t,n)=>e<=5?`b.bin`:e<=8?`6/${t>>e-6}_${n>>e-6}.bin`:e===9?`7/${t>>2}_${n>>2}.bin`:`8/${t>>e-8}_${n>>e-8}.bin`,d=self,f=``,p=[],m=40,h=new Map,g=(e,t,n,r)=>((e*4+t)*4096+n)*4096+r,_=new Map,v={going:0,since:0,came:0,rate:0};async function y(e){let t=await fetch(f+e);if(!t.ok)throw Error(String(t.status));v.going++||(v.since=performance.now(),v.came=0);try{let e=await t.arrayBuffer(),n=performance.now()-v.since;return v.came+=e.byteLength,n>150?(v.rate=v.came/n,v.since=performance.now(),v.came=0):v.rate=Math.max(v.rate,v.came/Math.max(60,n)),e}finally{v.going--}}async function b(e){for(let t=0;t<4;t++)try{let t=await _.get(e)?.wait??null;_.delete(e),t??=await y(e);let n=new DataView(t),r=new Map;for(let e=0,t=n.getUint16(4,!0);e<t;e++){let t=8+e*24;r.set(g(n.getUint8(t),n.getUint8(t+1),n.getUint16(t+2,!0),n.getUint16(t+4,!0)),{off:n.getUint32(t+8,!0),size:n.getUint32(t+12,!0),lo:n.getFloat32(t+16,!0),hi:n.getFloat32(t+20,!0)})}return d.postMessage({t:`bytes`,n:t.byteLength,rate:v.rate}),{buf:t,at:r}}catch{await new Promise(e=>setTimeout(e,500*(t+1)**2))}throw h.delete(e),Error(`pack `+e)}function x(e){let t=h.get(e);if(t)h.delete(e);else if(t=b(e),t.catch(()=>void 0),h.size>m){for(let e of h.keys())if(e!==`b.bin`){h.delete(e);break}}return h.set(e,t),t}async function S(e,t,n,r){let i=await x(u(e,n,r)),a=i.at.get(g(e,t,n,r));return a?{e:a,bytes:new Uint8Array(i.buf,a.off,a.size)}:null}let C=e=>createImageBitmap(new Blob([e],{type:`image/avif`}),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),w=new Map,T=null,E=new Map,D=0;function O(e){if(typeof OffscreenCanvas>`u`)return new Promise(t=>{E.set(++D,t),d.postMessage({t:`read`,id:D,bmp:e},[e])});T??=new OffscreenCanvas(257,257);let t=T.getContext(`2d`,{willReadFrequently:!0});return t.drawImage(e,0,0),e.close(),t.getImageData(0,0,257,257).data}async function k(e,t,n){let r=await S(e,1,t,n);if(!r)return null;let i=new Float32Array(66049);if(!r.e.size)return i.fill(r.e.hi>.5?r.e.hi:0);let a=await O(await C(r.bytes)),o=new Float32Array(66049);for(let e=0;e<o.length;e++){let t=a[e*4+1]/255;o[e]=r.e.lo+t*t*(r.e.hi-r.e.lo)}for(let e=0;e<257;e++)for(let t=0;t<257;t++){let n=e*257+t;if(!t||!e||t===256||e===256){i[n]=o[n];continue}i[n]=o[n]*.25+(o[n-1]+o[n+1]+o[n-257]+o[n+257])*.125+(o[n-257-1]+o[n-257+1]+o[n+257-1]+o[n+257+1])*.0625,o[n]<.5&&(i[n]=Math.min(i[n],1.5))}return i}function A(e,t,n){let r=g(e,1,t,n),i=w.get(r);return i?w.delete(r):(i=k(e,t,n),i.catch(()=>w.delete(r)),w.size>48&&w.delete(w.keys().next().value)),w.set(r,i),i}async function j(e){let{L:t,x:n,y:u,n:d,hL:f}=e,[m,h]=await Promise.all([e.tex?S(t,0,n,u).then(e=>e?C(e.bytes):void 0):void 0,f?A(f,n>>t-f,u>>t-f):null]),g=d+1,_=2**(t-f),v=n/_-(n>>t-f),y=u/_-(u>>t-f),b=d+3,x=new Float32Array(b*b);if(h)for(let e=0;e<b;e++){let t=c((y+(e-1)/d/_)*256,0,256),n=Math.min(255,t|0),r=t-n;for(let t=0;t<b;t++){let i=c((v+(t-1)/d/_)*256,0,256),a=Math.min(255,i|0),o=i-a,s=n*257+a;x[e*b+t]=(h[s]*(1-o)+h[s+1]*o)*(1-r)+(h[s+257]*(1-o)+h[s+257+1]*o)*r}}let w=new Float64Array(b),T=new Float64Array(b);for(let e=0;e<b;e++)T[e]=o(n+(e-1)/d,t),w[e]=s(u+(e-1)/d,t);for(let e of p){let[t,n]=a(e.la);if(!(w[0]<e.la-e.reach/t||w[b-1]>e.la+e.reach/t||T[b-1]<e.lo-e.reach/n||T[0]>e.lo+e.reach/n))for(let r=0;r<b;r++){let i=(w[r]-e.la)*t;for(let t=0;t<b;t++){let a=(T[t]-e.lo)*n,o=1e9;for(let t=0;t<e.s.length;t+=4){let n=e.s[t],r=e.s[t+1],s=e.s[t+2]-n,l=e.s[t+3]-r,u=c(((a-n)*s+(i-r)*l)/(s*s+l*l),0,1);o=Math.min(o,Math.hypot(a-n-s*u,i-r-l*u))}o<e.r1&&(x[r*b+t]+=(e.e-.4-x[r*b+t])*(1-l(e.r0,e.r1,o)))}}}let E=s(u+.5,t),D=o(n+.5,t),O=r(E,D,0),k=i(E,D),[j]=a(E),M=(w[0]-w[b-1])*j/(b-1),N=g*g+g*4,P=new Float32Array(N*3),F=new Int8Array(N*4),I=new Float32Array(g*g),L=1e9,R=-1e9,z=(e,t,n,i)=>{let a=r(w[n],T[t],i),o=a[0]-O[0],s=a[1]-O[1],c=a[2]-O[2];P[e*3]=k[0]*o+k[1]*s+k[2]*c,P[e*3+1]=k[3]*o+k[4]*s+k[5]*c,P[e*3+2]=k[6]*o+k[7]*s+k[8]*c;let l=n*b+t,u=(x[l+1]-x[l-1])/(2*M),d=(x[l+b]-x[l-b])/(2*M),f=127/Math.hypot(u,1,d);F[e*4]=-u*f,F[e*4+1]=f,F[e*4+2]=-d*f};for(let e=0,t=0;e<g;e++)for(let n=0;n<g;n++,t++){let r=x[(e+1)*b+n+1];I[t]=r,r<L&&(L=r),r>R&&(R=r),z(t,n+1,e+1,r)}let B=M*.3+25+(R-L)*.6;for(let e=0,t=g*g;e<g;e++,t++)z(t,e+1,1,x[b+e+1]-B),z(t+g,e+1,g,x[g*b+e+1]-B),z(t+2*g,1,e+1,x[(e+1)*b+1]-B),z(t+3*g,g,e+1,x[(e+1)*b+g]-B);let V=[P.buffer,F.buffer,I.buffer];return m&&V.push(m),[{t:`tile`,id:e.id,ok:!0,bmp:m,pos:P,nor:F,grid:I,lo:L,hi:R},V]}async function M(e){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`deflate-raw`));return new Uint8Array(await new Response(t).arrayBuffer())}d.onmessage=async e=>{let t=e.data;if(t.t===`init`){f=t.base,m=t.keep;for(let e of t.given){let t=()=>void 0;_.set(e,{wait:new Promise(e=>{t=e}),put:t})}x(`b.bin`).then(async e=>{let t=[...e.at].find(([e,t])=>t.size>0&&Math.floor(e/4096**2)%4==0)[1],n=await C(new Uint8Array(e.buf,t.off,t.size)).then(e=>(e.close(),!1),()=>!0);d.postMessage({t:`base`,ok:!0,old:n})}).catch(()=>d.postMessage({t:`base`,ok:!1}))}else if(t.t===`read`)E.get(t.id)?.(t.px),E.delete(t.id);else if(t.t===`given`)_.get(t.p)?.put(t.buf);else if(t.t===`warm`)for(let[e,n,r]of t.list)x(u(e,n,r)).catch(()=>void 0);else if(t.t===`flats`)p=t.flats;else if(t.t===`tile`)try{let[e,n]=await j(t);d.postMessage(e,n)}catch{d.postMessage({t:`tile`,id:t.id,ok:!1})}else if(t.t===`image`)try{let e=await S(t.L,0,t.x,t.y),n=e?await C(e.bytes):null;d.postMessage({t:`image`,id:t.id,bmp:n},n?[n]:[])}catch{d.postMessage({t:`image`,id:t.id,bmp:null})}else if(t.t===`classes`)try{let e=await S(t.L,2,t.x,t.y);d.postMessage({t:`classes`,id:t.id,cells:e&&e.e.size?await M(e.bytes):null})}catch{d.postMessage({t:`classes`,id:t.id,cells:null})}}})();",Ku=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,Gu],{type:`text/javascript;charset=utf-8`});function qu(e){let t;try{if(t=Ku&&(self.URL||self.webkitURL).createObjectURL(Ku),!t)throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(Gu),{name:e?.name})}}var Y={sun:{value:new U(.36,.66,.66).normalize()},haze:{value:new jt(.71,.795,.875,0)},top:{value:new jt(.2,.42,.74,175e-7)},eye:{value:new U(0,100,0)},time:{value:0},noise:{value:null}},Ju=`
  uniform vec3 eye; uniform vec4 haze; uniform vec4 top;
  vec3 skyColour(vec3 v) {
    float e = max(0.0, v.y + haze.w);
    vec3 c = mix(haze.rgb, top.rgb, 1.0 - exp(-e * 4.6));
    float s = max(0.0, dot(v, sun));
    return c + vec3(0.30, 0.23, 0.13) * pow(s, 7.0) * (1.0 - 0.5 * e);
  }
  float airPath(float a, float b, float d, float h) {
    float k = (b - a) / h;
    return d * (abs(k) < 0.001 ? exp(-a / h) : (exp(-a / h) - exp(-b / h)) / k);
  }
  /* rgb: what is left of a surface's own colour at p (frame: y = height over the sea at the plane) */
  vec3 airLeft(vec3 p) {
    vec3 v = p - eye; float d = length(v);
    float b = p.y + dot(p.xz, p.xz) / 12742000.0, a = max(0.0, eye.y);
    float dust = airPath(a, b, d, 1900.0), blue = airPath(a, b, d, 7800.0);
    return exp(-(dust * vec3(top.w) + blue * vec3(4.2e-6, 8.6e-6, 1.75e-5)));
  }
  vec3 airAdd(vec3 p, vec3 left) {
    vec3 v = normalize(p - eye);
    float s = max(0.0, dot(v, sun));
    return (haze.rgb + vec3(0.30, 0.23, 0.13) * pow(s, 7.0) * 0.8) * (1.0 - left);
  }`;function Yu(){let e=new Uint8Array(262144),t=7,r=()=>((t=t*16807%2147483647)-1)/2147483646;for(let t=0;t<4;t++){let n=new Float32Array(65536),i=1,a=0;for(let e of[8,16,32,64,128]){let o=Float32Array.from({length:e*e},r),s=256/e;for(let t=0;t<256;t++){let r=t/s,a=r|0,c=(a+1)%e,l=r-a,u=l*l*(3-2*l);for(let r=0;r<256;r++){let l=r/s,d=l|0,f=(d+1)%e,p=l-d,m=p*p*(3-2*p),h=o[a*e+d],g=o[c*e+d],_=h+(o[a*e+f]-h)*m,v=g+(o[c*e+f]-g)*m;n[t*256+r]+=(_+(v-_)*u)*i}}a+=i,i*=t===2?.9:.62}let o=1e9,s=-1e9;for(let e=0;e<n.length;e++)o=Math.min(o,n[e]),s=Math.max(s,n[e]);for(let r=0;r<n.length;r++)e[r*4+t]=(n[r]-o)/(s-o)*255}let i=new Ur(e,256,256);return i.wrapS=i.wrapT=n,i.magFilter=c,i.minFilter=u,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Xu(){let e=new pr;e.setAttribute(`position`,new Qn(new Float32Array([-1,-1,1,3,-1,1,-1,3,1]),3));let t=new Br(e,new Ia({uniforms:{sun:Y.sun,haze:Y.haze,top:Y.top,eye:Y.eye,inv:{value:new It},cam:{value:new It}},depthWrite:!1,depthFunc:3,vertexShader:`
      uniform mat4 inv; uniform mat4 cam; varying vec3 vD;
      void main() {
        vec4 q = inv * vec4(position.xy, 1.0, 1.0);
        vD = mat3(cam) * (q.xyz / q.w);
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }`,fragmentShader:`
      precision highp float; varying vec3 vD; uniform vec3 sun; ${Ju}
      void main() {
        vec3 v = normalize(vD), c = skyColour(v);
        float s = max(0.0, dot(v, sun));
        c += vec3(1.0, 0.95, 0.82) * (smoothstep(0.99985, 0.99994, s) + pow(s, 900.0) * 0.5);
        c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
        gl_FragColor = vec4(c, 1.0);
      }`}));return t.frustumCulled=!1,t.renderOrder=50,t.onBeforeRender=(e,n,r)=>{let i=t.material.uniforms;i.inv.value.copy(r.projectionMatrixInverse),i.cam.value.copy(r.matrixWorld)},t}var Zu=class{count;span;mesh;at=[];get near(){return this.at}pos;look;order=[];g;per=9;constructor(e,t=42e3){this.count=e,this.span=t;let n=this.g=new ho;n.setAttribute(`position`,new Qn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.pos=new Float32Array(e*this.per*4),this.look=new Float32Array(e*this.per*4),n.setAttribute(`at`,new Wr(this.pos,4).setUsage(Ue)),n.setAttribute(`look`,new Wr(this.look,4).setUsage(Ue)),n.instanceCount=0,this.mesh=new Br(n,new Ia({uniforms:{sun:Y.sun,haze:Y.haze,top:Y.top,eye:Y.eye,noise:Y.noise},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
        attribute vec4 at; attribute vec4 look;
        uniform vec3 sun; ${Ju}
        varying vec2 vQ; varying vec4 vL; varying vec3 vT; varying vec3 vA;
        void main() {
          vec4 c = viewMatrix * vec4(at.xyz, 1.0);
          float d = -c.z;
          c.xy += position.xy * vec2(at.w, at.w * look.y);
          vQ = position.xy; vL = look;
          vT = airLeft(at.xyz); vA = airAdd(at.xyz, vT);
          vL.w = smoothstep(60.0, 700.0, d) * (1.0 - smoothstep(30000.0, 41000.0, d)) * look.w;
          gl_Position = projectionMatrix * c;
        }`,fragmentShader:`
        precision highp float; uniform sampler2D noise; varying vec2 vQ; varying vec4 vL; varying vec3 vT; varying vec3 vA;
        void main() {
          float r = dot(vQ, vQ);
          if (r > 1.0) discard;
          vec2 q = vQ * 0.21 + vL.xz;
          float n = texture2D(noise, q).r * 0.62 + texture2D(noise, q * 2.7).g * 0.38;
          float a = smoothstep(0.30, 0.72, n * 1.05 + 0.42 - r * 0.86) * vL.w;
          float light = clamp(0.62 + 0.30 * vQ.y + 0.26 * (n - 0.45), 0.0, 1.0);
          vec3 c = mix(vec3(0.60, 0.66, 0.74), vec3(1.0, 0.995, 0.98), light);
          gl_FragColor = vec4(c * vT + vA, a);
          if (a < 0.004) discard;
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=60}spawn(e,t,n,r,i){let a=i?Math.sqrt(Math.random())*this.span:this.span*(.86+.13*Math.random()),o=i?Math.random()*6.283:r+(Math.random()-.5)*3.4,[s,c]=Cu(e,t,Math.sin(o)*a,Math.cos(o)*a),l=Math.max(0,n)+1700+Math.random()*900,u=330+Math.random()**2*900,d=[];for(let e=0;e<this.per;e++){let t=e/(this.per-1)*2-1,n=1-t*t*.7;d.push(t*u*1.25+(Math.random()-.5)*u*.4,(Math.random()*.42*n-.05)*u,(Math.random()-.5)*u*.9,u*(.42+.5*n*(.7+.3*Math.random())),Math.random(),Math.random())}return{c:mu(s,c,l),la:s,lo:c,size:u,puffs:d}}update(e,t,n,r,i,a,o){if(!this.at.length)for(let e=0;e<this.count;e++)this.at.push(this.spawn(n,r,i,0,!0));this.order.length!==this.at.length&&(this.order=this.at.map((e,t)=>({i:t,d:0,x:0,y:0,z:0})));for(let s of this.order){let c=this.at[s.i],l=c.c[0]-e[0],u=c.c[1]-e[1],d=c.c[2]-e[2];l*l+u*u+d*d>(this.span*1.02)**2+17e7&&(c=this.at[s.i]=this.spawn(n,r,i,a*Math.PI/180,!1),l=c.c[0]-e[0],u=c.c[1]-e[1],d=c.c[2]-e[2]),s.x=t[0]*l+t[1]*u+t[2]*d,s.y=t[3]*l+t[4]*u+t[5]*d,s.z=t[6]*l+t[7]*u+t[8]*d,s.d=(s.x-o.x)**2+(s.y-o.y)**2+(s.z-o.z)**2}this.order.sort((e,t)=>t.d-e.d);let s=0;for(let e of this.order){let t=this.at[e.i].puffs;for(let n=0;n<t.length;n+=6,s+=4)this.pos[s]=e.x+t[n],this.pos[s+1]=e.y+t[n+1],this.pos[s+2]=e.z+t[n+2],this.pos[s+3]=t[n+3],this.look[s]=t[n+4],this.look[s+1]=.62,this.look[s+2]=t[n+5],this.look[s+3]=.92}this.g.attributes.at.needsUpdate=!0,this.g.attributes.look.needsUpdate=!0,this.g.instanceCount=s/4}reset(){this.at.length=0}};function Qu(e,t=0){let n=Math.max(0,e.y),r=Math.min(1,n/12e3),i=t*Math.exp(-n/2600),a=(e,t)=>e+(t-e)*i;Y.eye.value.copy(e),Y.haze.value.set(.71-.06*t,.795-.09*t,.875-.12*t,Math.sqrt(2*n/6371e3)),Y.top.value.set(a(.2-.12*r,.55),a(.42-.17*r,.61),a(.74-.18*r,.67),175e-7+65e-5*t*t)}var $u=4,ed=[6,10],td=[3,6],nd=6,rd=[9,6,4],id=(e,t,n)=>(n*16384+t)*16+e,ad=class{gl;o;lowMem;group=new dn;drawn=0;pending=0;bytes=0;ready=!1;has=[];roots=[];nodes=new Map;last=null;asked=new Map;queue=[];uploads=[];worker;id=0;frame=0;geoIndex;geoUv;base;frustum=new Jr;sphere=new ar;both=new It;images=new Map;cells=new Map;blank;reader=null;busy=0;live=0;rate=globalThis.__slow?200:0;get slow(){return this.rate>0&&this.rate<900}onBase=()=>void 0;constructor(e,t,n,r){this.gl=e,this.o=n,this.lowMem=r,this.worker=new qu,this.worker.onmessage=e=>this.message(e.data);let i=ku();this.worker.postMessage({t:`init`,base:new URL(t,location.href).href,keep:r?14:36,given:i});for(let e of i)Au(e).then(t=>this.worker.postMessage({t:`given`,p:e,buf:t},t?[t]:[]));let a=n.grid+1,o=new Float32Array((a*a+a*4)*2);for(let e=0;e<a*a;e++)o[e*2]=e%a/n.grid,o[e*2+1]=(e/a|0)/n.grid;for(let e=0,t=a*a;e<a;e++,t++){let r=e/n.grid;o.set([r,0],t*2),o.set([r,1],(t+a)*2),o.set([0,r],(t+2*a)*2),o.set([1,r],(t+3*a)*2)}this.geoUv=new Qn(o,2);let s=[];for(let e=0;e<n.grid;e++)for(let t=0;t<n.grid;t++){let n=e*a+t;t+e&1?s.push(n,n+a,n+1,n+1,n+a,n+a+1):s.push(n,n+a,n+a+1,n,n+a+1,n+1)}let c=a*a;for(let e=0;e<n.grid;e++){let t=e,n=c+e;s.push(t,t+1,n,t+1,n+1,n),t=(a-1)*a+e,n=c+a+e,s.push(t,n,t+1,t+1,n,n+1),t=e*a,n=c+2*a+e,s.push(t,n,t+a,t+a,n,n+1),t=e*a+a-1,n=c+3*a+e,s.push(t,t+a,n,t+a,n+1,n)}this.geoIndex=new Qn(new Uint16Array(s),1),this.blank=new Ur(new Uint8Array([17,50,80,255]),1,1),this.blank.needsUpdate=!0,this.base=od(n.detail);for(let e=td[0];e<=td[1];e++)for(let t=ed[0];t<=ed[1];t++)this.roots.push(this.node($u,t,e,null))}async index(e){let t=new Uint8Array(await ju(e,`i.bin`)),n=0;for(let e=6;e<=12;e++){let r=t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24,i=new Set;n+=4;for(let e=0,a=-1;e<r;e++){let e=0,r=0,o;do o=t[n++],e+=(o&127)*2**r,r+=7;while(o&128);a+=e+1,i.add(a)}this.has[e]=i}this.ready=!0}setFlats(e){this.worker.postMessage({t:`flats`,flats:e})}warm(e,t){let n=[8,9,10].map(n=>[n,Math.floor(yu(t,n)),Math.floor(bu(e,n))]).filter(([e,t,n])=>this.exists(e,t,n));this.worker.postMessage({t:`warm`,list:n})}packs(){let e=new Map;for(let t of this.nodes.values()){if(t.L<nd||t.state!==2||t.used<this.frame-1)continue;let n=Math.hypot(t.px,t.pz)-t.size*.7;for(let r of[Math.min(t.L,12),t.hL]){let i=t.x>>t.L-r,a=t.y>>t.L-r,o=Du(r,i,a);this.exists(r,i,a)&&e.set(o,Math.min(e.get(o)??0xe8d4a51000,n))}}return e.delete(`b.bin`),[...e].sort((e,t)=>e[1]-t[1]).map(([e])=>e)}exists(e,t,n){return e<nd||!!this.has[e]?.has(n*2**e+t)}image(e,t,n){return new Promise(r=>{this.images.set(++this.id,r),this.worker.postMessage({t:`image`,id:this.id,L:e,x:t,y:n})})}classes(e,t,n){return new Promise(r=>{this.cells.set(++this.id,r),this.worker.postMessage({t:`classes`,id:this.id,L:e,x:t,y:n})})}node(e,t,n,r){let i=id(e,t,n),a=this.nodes.get(i);if(a)return a;let o=vu(n+.5,e),s=_u(t+.5,e),c=hu(o,s),l=mu(o,s,0),[u,d]=gu(o),f=360/2**e*d,p=(vu(n,e)-vu(n+1,e))*u,m=this.exists(e,t,n),h=0;if(e>9)h=r.hL;else for(let r of rd)if(r<=e&&(r===4||this.exists(r,t>>e-r,n>>e-r))){h=r;break}let g=r?.lo??0,_=r?.hi??0,v=Math.hypot(f,p)/2+f*f/5e7;return a={k:i,L:e,x:t,y:n,c:l,b:c,wide:v,rad:v+Math.max(0,_)*.6,size:Math.max(f,p),state:0,tex:null,own:m,hL:h,mesh:null,grid:null,lo:g,hi:_,used:0,kids:null,up:r,want:0,px:0,py:0,pz:0,bmp:null,fails:0,retry:0,ex:null,ey:null,et:null,es:0,eAt:0},this.nodes.set(i,a),a}message(e){if(e.t===`bytes`){this.bytes+=e.n,this.rate=e.rate||this.rate;return}if(e.t===`base`){this.onBase(e.ok,e.old);return}if(e.t===`read`){this.reader??=Object.assign(document.createElement(`canvas`),{width:257,height:257}).getContext(`2d`,{willReadFrequently:!0}),this.reader.drawImage(e.bmp,0,0),e.bmp.close();let t=this.reader.getImageData(0,0,257,257).data;this.worker.postMessage({t:`read`,id:e.id,px:t},[t.buffer]);return}if(e.t===`image`){this.images.get(e.id)?.(e.bmp),this.images.delete(e.id);return}if(e.t===`classes`){this.cells.get(e.id)?.(e.cells),this.cells.delete(e.id);return}let t=e,n=this.asked.get(t.id);if(!n){t.bmp?.close();return}if(this.asked.delete(t.id),this.busy--,!t.ok){n.state=0,n.fails++,n.retry=performance.now()+Math.min(8e3,600*2**n.fails);return}let r=new pr;r.setAttribute(`position`,new Qn(t.pos,3)),r.setAttribute(`normal`,new Qn(t.nor,4,!0)),r.setAttribute(`uv`,this.geoUv),r.setIndex(this.geoIndex),n.grid=t.grid,n.lo=t.lo,n.hi=t.hi,n.rad=n.wide+Math.max(0,n.hi)*.6;let i=this.base.clone();i.uniforms.sun=Y.sun,i.uniforms.haze=Y.haze,i.uniforms.top=Y.top,i.uniforms.eye=Y.eye,i.uniforms.time=Y.time,i.uniforms.noise=Y.noise;let a=2**(n.L-14);i.uniforms.wave.value.set(n.L<=14?2**(14-n.L):1/a,n.L<=14?0:n.x%a/a,n.L<=14?0:n.y%a/a);let o=new Br(r,i);o.matrixAutoUpdate=!1,o.frustumCulled=!1,n.mesh=o,this.live++,n.bmp=t.bmp??null,n.bmp?this.uploads.push(n):n.state=2}upload(e){for(;e-->0&&this.uploads.length;){let e=0;for(let t=1;t<this.uploads.length;t++)this.uploads[t].want>this.uploads[e].want&&(e=t);let t=this.uploads.splice(e,1)[0];if(!t.mesh||!t.bmp)continue;let n=new At(t.bmp);n.flipY=!1,n.format=this.lowMem?T:E,this.lowMem&&(n.internalFormat=`RGB565`,n.type=d),n.generateMipmaps=!0,n.minFilter=u,n.magFilter=c,n.anisotropy=this.o.aniso,n.needsUpdate=!0,this.gl.initTexture(n),t.bmp.close(),t.bmp=null,t.tex=n,t.state=2}}ask(e,t){e.want=Math.max(e.want,t),e.state===0&&performance.now()>e.retry&&this.queue.push(e)}update(e,t,n,r,i,a=!1){this.frame++,this.queue.length=0,this.frustum.setFromProjectionMatrix(this.both.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let o=n.position,s=i/(2*Math.tan(n.fov*Math.PI/360)),c=Math.sqrt(12742e3*Math.max(3,r))+3e4;this.group.children.length=0,this.drawn=0;let l=n=>{let r=n.c[0]-e[0],i=n.c[1]-e[1],a=n.c[2]-e[2];n.px=t[0]*r+t[1]*i+t[2]*a,n.py=t[3]*r+t[4]*i+t[5]*a,n.pz=t[6]*r+t[7]*i+t[8]*a},u=e=>{l(e),this.sphere.center.set(e.px,e.py+(e.lo+e.hi)*.5,e.pz),this.sphere.radius=e.rad;let t=e.px-o.x,n=e.py-o.y,r=e.pz-o.z;return Math.sqrt(t*t+n*n+r*r)-e.rad<c+Math.sqrt(12742e3*Math.max(0,e.hi))&&this.frustum.intersectsSphere(this.sphere)},d=(e,n)=>{e.used=this.frame,e.tex&&(n=e);let r=Math.max(20,this.distance(e,o)),i=e.size/512*s/r;if(e.L<this.o.maxL&&i>this.o.err){let t=e.kids??=[0,1,2,3].map(t=>this.node(e.L+1,e.x*2+(t&1),e.y*2+(t>>1),e)),r=!0,a=0;for(let e=0;e<4;e++){let n=t[e],s=u(n),c=s||!this.lowMem||(n.px-o.x)**2+(n.pz-o.z)**2<(n.size*1.2)**2;c&&(n.used=this.frame),n.state!==2&&(c||this.live+this.asked.size<this.o.tiles*.8)&&this.ask(n,s?i*10:i),s&&(n.state!==2&&(r=!1),a|=1<<e)}if(r){for(let e=0;e<4;e++)a>>e&1&&d(t[e],n);return}}this.show(e,n,t,i)};for(let e of this.roots){let t=u(e);e.state===2?t&&d(e,null):this.ask(e,t?1e6:1e5)}this.pending=this.queue.length+this.asked.size+this.uploads.length,this.queue.sort((e,t)=>t.want-e.want);let f=!this.rate||this.rate>900?7:this.rate>300?4:2;for(let e of this.queue){if(this.busy>=f)break;e.state=1,this.busy++,this.asked.set(++this.id,e),this.worker.postMessage({t:`tile`,id:this.id,L:e.L,x:e.x,y:e.y,tex:e.own,hL:e.hL,n:this.o.grid})}for(let e of this.nodes.values())e.want=0;this.upload(a?8:this.lowMem?1:2),this.frame%30==0&&this.evict()}distance(e,t){let n=e.size/2,r=Math.max(0,Math.abs(t.x-e.px)-n),i=Math.max(0,Math.abs(t.z-e.pz)-n),a=((e.px-t.x)**2+(e.pz-t.z)**2)/12742e3,o=Math.max(0,t.y-(e.py+e.hi),e.lo-t.y+e.py-a);return Math.sqrt(r*r+i*i+o*o)}show(e,t,n,r){let i=e.mesh,a=i.material.uniforms,o=e.b,s=i.matrix.elements;for(let e=0;e<3;e++)for(let t=0;t<3;t++)s[e*4+t]=n[t*3]*o[e*3]+n[t*3+1]*o[e*3+1]+n[t*3+2]*o[e*3+2];if(s[12]=e.px,s[13]=e.py,s[14]=e.pz,i.matrixWorldNeedsUpdate=!0,a.map.value=t?.tex??this.blank,t){let n=2**(t.L-e.L);a.rect.value.set(n,e.x*n%1,e.y*n%1,512*t.size/512),a.dotSize.value=t.size/512}else a.rect.value.set(1,0,0,1);this.seams(e,t,a,r),this.group.children.push(i),this.drawn++}seams(e,t,n,r){let i=t?2**(e.L-t.L):0,a=n.seam.value;if(n.mapX.value=n.mapY.value=this.blank,!i||i===1&&r<2.5){a.set(0,0,0,0);return}let o=Math.min(1,i*30/512),s=e.x%i,c=e.y%i,l=i===1?e.px>0?-1:1:s===0?-1:+(s===i-1),u=i===1?e.pz>0?-1:1:c===0?-1:+(c===i-1),d=l*3+u;(e.et!==t||e.es!==d||this.frame-e.eAt>20||e.ex&&!e.ex.tex||e.ey&&!e.ey.tex)&&(e.et=t,e.es=d,e.eAt=this.frame-(e.x+e.y)%7,e.ex=l?this.picture(e.L,e.x+l,e.y):null,e.ey=u?this.picture(e.L,e.x,e.y+u):null);let f=e.ex,p=e.ey;if(a.set(f?l:0,p?u:0,o,0),f){let t=2**(f.L-e.L);f.used=this.frame,n.mapX.value=f.tex,n.rectX.value.set(t,(e.x+l)*t%1,e.y*t%1)}if(p){let t=2**(p.L-e.L);p.used=this.frame,n.mapY.value=p.tex,n.rectY.value.set(t,e.x*t%1,(e.y+u)*t%1)}}picture(e,t,n){for(let r=Math.min(e,12);r>=$u;r--){let i=this.nodes.get(id(r,t>>e-r,n>>e-r));if(i?.tex)return i}return null}evict(){let e=0;for(let t of this.nodes.values())t.mesh&&e++;if(this.live=e,e<=this.o.tiles&&this.nodes.size<4e3)return;let t=[...this.nodes.values()].filter(e=>e.used<this.frame-60&&e.L>$u&&e.state!==1).sort((e,t)=>e.used-t.used||t.L-e.L);for(let n of t){if(e<=this.o.tiles&&this.nodes.size<3e3)break;if([0,1,2,3].some(e=>this.nodes.has(id(n.L+1,n.x*2+(e&1),n.y*2+(e>>1)))))continue;n.mesh&&(e--,n.mesh.geometry.setIndex(null).deleteAttribute(`uv`).dispose(),n.mesh.material.dispose()),n.tex?.dispose(),n.tex=null,n.mesh=null,n.grid=null,n.state=0,n.bmp?.close();let t=this.uploads.indexOf(n);t>=0&&this.uploads.splice(t,1),this.nodes.delete(n.k),n.up?.kids&&(n.up.kids=null)}this.live=e}height(e,t){let n=this.last;if(n?.grid&&n.L===this.o.maxL){let r=yu(t,n.L)-n.x,i=bu(e,n.L)-n.y;if(r>=0&&r<1&&i>=0&&i<1)return this.on(n.grid,r,i)}for(let n=this.o.maxL;n>=$u;n--){let r=yu(t,n),i=bu(e,n),a=Math.floor(r),o=Math.floor(i),s=this.nodes.get(id(n,a,o));if(s?.grid)return this.last=s,this.on(s.grid,r-a,i-o)}return 0}on(e,t,n){let r=this.o.grid,i=r+1,a=q(t*r,0,r-1e-6),o=q(n*r,0,r-1e-6),s=a|0,c=o|0,l=a-s,u=o-c,d=c*i+s;return(e[d]*(1-l)+e[d+1]*l)*(1-u)+(e[d+i]*(1-l)+e[d+i+1]*l)*u}level(e,t){for(let n=this.o.maxL;n>=$u;n--)if(this.nodes.get(id(n,Math.floor(yu(t,n)),Math.floor(bu(e,n))))?.grid)return n;return 0}get memory(){return`${this.nodes.size} nodes, ${[...this.nodes.values()].filter(e=>e.mesh).length} meshes`}};function od(e){return new Ia({defines:e?{DETAIL:1}:{},uniforms:{map:{value:null},rect:{value:new jt(1,0,0,1)},dotSize:{value:1},seam:{value:new jt(0,0,0,0)},mapX:{value:null},mapY:{value:null},rectX:{value:new U(1,0,0)},rectY:{value:new U(1,0,0)},wave:{value:new U(1,0,0)},noise:Y.noise,sun:Y.sun,haze:Y.haze,top:Y.top,eye:Y.eye,time:Y.time},vertexShader:`
      uniform vec4 rect; uniform vec3 wave; uniform vec3 sun; ${Ju}
      varying vec2 vUv; varying vec2 vO; varying vec2 vW; varying vec3 vN; varying vec3 vP; varying vec3 vT; varying vec3 vA;
      void main() {
        vO = uv;
        vUv = uv * rect.x + rect.yz;
        vW = uv * wave.x + wave.yz;
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz;
        vN = mat3(modelMatrix) * normal;
        vT = airLeft(vP); vA = airAdd(vP, vT);
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      precision highp float;
      uniform sampler2D map; uniform sampler2D noise;
      uniform float dotSize; uniform float time; uniform vec3 sun;
      uniform sampler2D mapX; uniform sampler2D mapY; uniform vec3 rectX; uniform vec3 rectY; uniform vec4 seam;
      varying vec2 vUv; varying vec2 vO; varying vec2 vW; varying vec3 vN; varying vec3 vP; varying vec3 vT; varying vec3 vA;
      ${Ju}
      void main() {
        vec3 c = texture2D(map, vUv).rgb;
        #ifdef DETAIL
          // near the edge of a picture the one next door comes in, mirrored: half and half on the line itself, from both sides
          if (seam.x != 0.0) {
            float t = seam.x > 0.0 ? 1.0 - vO.x : vO.x;
            c = mix(c, texture2D(mapX, vec2(1.0 - vO.x, vO.y) * rectX.x + rectX.yz).rgb, 0.5 - 0.5 * smoothstep(0.0, seam.z, t));
          }
          if (seam.y != 0.0) {
            float t = seam.y > 0.0 ? 1.0 - vO.y : vO.y;
            c = mix(c, texture2D(mapY, vec2(vO.x, 1.0 - vO.y) * rectY.x + rectY.yz).rgb, 0.5 - 0.5 * smoothstep(0.0, seam.z, t));
          }
        #endif
        vec3 v = vP - eye; float d = length(v); v /= d;
        vec3 n = normalize(vN);
        float water = smoothstep(0.05, 0.13, c.b - c.r) * step(c.r, 0.36) * smoothstep(0.985, 0.999, n.y);
        c = c * (1.26 - 0.26 * c) + 0.012;
        #ifdef DETAIL
          // the satellite's dots get soft up close: grain at three sizes brings the ground back
          float near = (1.0 - smoothstep(1500.0, 13000.0, d)) * (1.0 - water);
          if (near > 0.0) {
            float close = 1.0 - smoothstep(250.0, 2200.0, d), feet = 1.0 - smoothstep(60.0, 420.0, d);
            float g = (texture2D(noise, vW * 5.0).r - 0.5) * 0.20 + (texture2D(noise, vW * 19.0 + 0.3).g - 0.5) * 0.34
              + (texture2D(noise, vW * 67.0).b - 0.5) * 0.46 * close + (texture2D(noise, vW * 310.0).r - 0.5) * 0.40 * feet;
            c *= 1.0 + g * near * clamp(dotSize / 26.0, 0.5, 1.0);
            c += vec3(0.05, 0.02, -0.03) * g * near;
          }
        #endif
        c *= mix(0.56 + 0.62 * max(0.0, dot(n, sun)), 1.0, water);
        if (water > 0.0) {
          vec2 w = texture2D(noise, vW * 7.0 + time * vec2(0.013, 0.008)).rg + texture2D(noise, vW * 23.0 - time * vec2(0.021, 0.017)).rg - 1.0;
          float calm = 1.0 - smoothstep(500.0, 9000.0, d);
          vec3 wn = normalize(vec3(w.x * 0.16 * calm, 1.0, w.y * 0.16 * calm));
          vec3 r = reflect(v, wn); r.y = abs(r.y);
          float f = 0.03 + 0.75 * pow(1.0 - max(0.0, -v.y), 5.0);
          vec3 s = mix(c * (0.92 + 0.25 * w.x * calm), skyColour(r), f * 0.8);
          float q = max(0.0, dot(r, sun));
          s += vec3(1.0, 0.92, 0.76) * (pow(q, 220.0) * 0.9 * calm + pow(q, 38.0) * 0.30 * (1.0 - calm) + pow(q, 14.0) * 0.07);
          c = mix(c, s, water);
        }
        gl_FragColor = vec4(c * vT + vA, 1.0);
      }`})}function sd(e,t,n){let r=1;for(;r<e.length-1&&t(e[r].p)<n;)r++;let i=e[r-1],a=e[r],o=(n-t(i.p))/(t(a.p)-t(i.p));return{p:i.p.clone().lerp(a.p,o),c:i.c+(a.c-i.c)*o,t:i.t+(a.t-i.t)*o,up:i.up.clone().lerp(a.up,o).normalize()}}var cd=class e{pos=[];nor=[];uv=[];col=[];ix=[];rings(e,t,n,r=0,i=!1,a=0,o=1){let s=this.pos.length/3,c=e[0][0],l=e[e.length-1][0];e.forEach(([i,s,u,d],f)=>{let p=e[Math.max(0,f-1)],m=e[Math.min(e.length-1,f+1)],h=(m[2]+m[3]-p[2]-p[3])/2/Math.max(1e-6,m[0]-p[0]);for(let e=0;e<=t;e++){let f=e/t*Math.PI*2,p=Math.sin(f),m=Math.cos(f);this.pos.push(r+p*u,s+m*d,i);let g=new U(p,m,-h).normalize();this.nor.push(g.x,g.y,g.z),this.uv.push(a+(i-c)/(l-c)*(o-a),e/t);let _=n??ld;this.col.push(_.r,_.g,_.b)}});for(let n=0;n<e.length-1;n++)for(let e=0;e<t;e++){let r=s+n*(t+1)+e,i=r+t+1;this.ix.push(r,i,r+1,r+1,i,i+1)}if(i)for(let[i,a]of[[0,-1],[e.length-1,1]]){let o=this.pos.length/3,s=n??ld;this.pos.push(r,e[i][1],e[i][0]),this.nor.push(0,0,a),this.uv.push(0,0),this.col.push(s.r,s.g,s.b);for(let n=0;n<=t;n++){let o=n/t*Math.PI*2;this.pos.push(r+Math.sin(o)*e[i][2],e[i][1]+Math.cos(o)*e[i][3],e[i][0]),this.nor.push(0,0,a),this.uv.push(0,0),this.col.push(s.r,s.g,s.b)}for(let e=0;e<t;e++)a<0?this.ix.push(o,o+e+1,o+e+2):this.ix.push(o,o+e+2,o+e+1)}}wing(e,t,n=t){let r=this.pos.length/3,i=[];for(let e=0;e<=9;e++){let t=1-(e/9)**1;i.push([t,ud(t)])}for(let e=1;e<=9;e++){let t=(e/9)**1;i.push([t,-ud(t)*.62])}let a=i.length;e.forEach((r,o)=>{let s=o>e.length-3?n:t;for(let e=0;e<a;e++){let[t,n]=i[e],o=r.p.clone().addScaledVector(r.up,n*r.t*r.c);this.pos.push(o.x,o.y,o.z+t*r.c);let c=i[Math.max(0,e-1)],l=i[Math.min(a-1,e+1)],u=r.up.clone().multiplyScalar(-(l[0]-c[0])).add(new U(0,0,(l[1]-c[1])*r.t));e<=9&&u.multiplyScalar(1),u.normalize(),this.nor.push(u.x,u.y,u.z),this.uv.push(0,0),this.col.push(s.r,s.g,s.b)}});for(let t=0;t<e.length-1;t++)for(let e=0;e<a-1;e++){let n=r+t*a+e,i=n+a;this.ix.push(n,n+1,i,i,n+1,i+1)}let o=r+(e.length-1)*a;for(let e=1;e<a-2;e++)this.ix.push(o,o+e,o+e+1)}static hinged(t,n,r,i,a,o=!1){let s=e=>ud(r)*e.t*e.c,c=(e,t,n=0)=>e.p.clone().add(new U(0,0,t*e.c)).addScaledVector(e.up,n),l=.014+t.c*.0012,u=c(t,r,o?s(t):0),d=c(n,r,o?s(n):0).clone().sub(u),f=new U(0,0,1).cross(d.normalize()).normalize(),p=d.clone().cross(f),m=new ft().setFromRotationMatrix(new It().makeBasis(d,f,p)),h=m.clone().invert(),g=new e,_=(e,t,n)=>c(e,t,n).sub(u).applyQuaternion(h),v=(e,t)=>o?[_(e,r,s(e)+l),_(e,i,ud(i)*e.t*e.c+l),_(e,i,ud(i)*e.t*e.c),_(e,r,s(e))]:[_(e,r,s(e)+l),_(e,i+l*.4,l),_(e,i+l*.4,-l),_(e,r,-s(e)*.62-l)].map(e=>(e.x+=t*.02,e)),y=v(t,1),b=v(n,-1),x=(...e)=>{let t=g.pos.length/3,n=e[1].clone().sub(e[0]).cross(e[2].clone().sub(e[0])).normalize();for(let t of e)g.pos.push(t.x,t.y,t.z),g.nor.push(n.x,n.y,n.z),g.uv.push(0,0),g.col.push(a.r,a.g,a.b);g.ix.push(t,t+1,t+2,t,t+2,t+3)};return x(y[0],y[1],b[1],b[0]),x(y[3],b[3],b[2],y[2]),x(y[1],y[2],b[2],b[1]),x(y[0],b[0],b[3],y[3]),x(y[0],y[3],y[2],y[1]),x(b[0],b[1],b[2],b[3]),{frame:m,at:u,g:g.geometry(),deep:(i-r)*(t.c+n.c)/2}}geometry(){let e=new pr;return e.setAttribute(`position`,new tr(this.pos,3)),e.setAttribute(`normal`,new tr(this.nor,3)),e.setAttribute(`uv`,new tr(this.uv,2)),e.setAttribute(`color`,new tr(this.col,3)),e.setIndex(this.ix),e}},ld=new W(1,1,1),ud=e=>2.5*(.2969*Math.sqrt(e)-.126*e-.3516*e*e+.2843*e**3-.1015*e**4)*2;function dd(e,t,n=!1){return new Ia({uniforms:{sun:Y.sun,haze:Y.haze,top:Y.top,eye:Y.eye,map:{value:e},gloss:{value:t}},defines:e?{MAP:1}:{},side:n?2:0,vertexColors:!0,vertexShader:`
      varying vec3 vN; varying vec3 vP; varying vec2 vUv; varying vec3 vC;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz; vN = mat3(modelMatrix) * normal; vUv = uv; vC = color;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      precision highp float; uniform sampler2D map; uniform float gloss; uniform vec3 sun;
      varying vec3 vN; varying vec3 vP; varying vec2 vUv; varying vec3 vC; ${Ju}
      void main() {
        vec3 c = vC;
        #ifdef MAP
          c *= texture2D(map, vUv).rgb;
        #endif
        vec3 n = normalize(vN), v = normalize(vP - eye);
        if (dot(n, v) > 0.25) n = -n;
        float l = max(0.0, dot(n, sun));
        vec3 light = mix(vec3(0.40, 0.42, 0.44), vec3(0.62, 0.70, 0.80), n.y * 0.5 + 0.5) + vec3(0.62, 0.57, 0.48) * l;
        vec3 r = reflect(v, n);
        float f = 0.05 + 0.5 * pow(1.0 - max(0.0, -dot(n, v)), 4.0);
        vec3 s = r.y > 0.0 ? skyColour(r) : vec3(0.34, 0.36, 0.36);
        float q = max(0.0, dot(r, sun));
        vec3 o = mix(c * light, s, f * gloss) + vec3(1.0, 0.95, 0.85) * (pow(q, 90.0) * 0.8 + pow(q, 12.0) * 0.10) * gloss;
        // white paint in the sun keeps its shape: the brightest part is rolled off instead of cut
        o = mix(o, 1.0 - 0.32 * exp((0.68 - o) / 0.32), step(0.68, o));
        vec3 t = airLeft(vP);
        gl_FragColor = vec4(o * t + airAdd(vP, t), 1.0);
      }`})}function fd(e,t,n){let r=e.pos.length/3,i=t.attributes.position,a=t.attributes.normal,o=t.index;for(let t=0;t<i.count;t++)e.pos.push(i.getX(t),i.getY(t),i.getZ(t)),e.nor.push(a.getX(t),a.getY(t),a.getZ(t)),e.uv.push(0,0),e.col.push(n.r,n.g,n.b);for(let t=0;t<o.count;t++)e.ix.push(r+o.getX(t))}function pd(){let e=new cd,t=new ui(.3,.6,14),n=new W(`#2f3742`),r=new W(`#76828f`);t.rotateX(-Math.PI/2),fd(e,t,r);for(let t=0;t<18;t++){let i=t/18*Math.PI*2,a=e.pos.length/3;for(let[t,a]of[[.22,.1],[1,.19]])for(let o of[-1,1]){let s=i+o*a/t/1.6;e.pos.push(Math.cos(s)*t,Math.sin(s)*t,o*.1),e.nor.push(.2*o,0,-1),e.uv.push(0,0);let c=o<0?r:n;e.col.push(c.r,c.g,c.b)}e.ix.push(a,a+1,a+2,a+2,a+1,a+3)}let i=new ci(1.04,24);return i.translate(0,0,.16),fd(e,i,new W(`#141920`)),e.geometry()}var md=null;function hd(){if(md)return md;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(255,255,255,.75)`),n.addColorStop(.45,`rgba(255,255,255,.16)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),md=new ri(e)}var gd={j180:{len:37.6,half:17.9,y:3.75,r:1.98,oval:1.04,nose:{z:-17.6,bow:.4,cone:4.4,drop:.52,round:.62},mid:[-8,-2,4,8.2],tail:{up:1.28,end:.12,slim:1.55},fairing:[[-6.6,-1.35,.3,.2],[-5,-1.42,1.7,.85],[-1,-1.42,1.98,.98],[3.6,-1.42,1.9,.9],[6.4,-1.3,.3,.2]],pods:[],wing:[[.9,-1.18,-5.4,7.3,.135],[1.95,-1.1,-4.75,6.75,.13],[6.3,-.72,-2.25,4.15,.115],[11.5,-.26,.45,2.85,.105],[16.6,.22,3.15,1.62,.1]],tip:[[17.15,.36,3.55,1.42,.095,22.4],[17.55,.78,4,1.22,.09,55.7],[17.86,2.61,5.35,.55,.08,83.1]],tailplane:[[.35,1.02,13.2,3.5,.1],[6.2,1.62,16.55,1.35,.09]],fin:[[0,1.35,10.9,5.9,.09],[0,2.25,12.2,4.7,.09],[0,5.6,14.95,3.2,.09],[0,8,16.9,2.05,.085]],engine:{x:5.75,y:-2,z:0,size:1,prop:0},flaps:[[2.05,5.9,.76],[6.35,12.1,.74]],ail:[12.4,16.2,.76],spoil:[5.6,11.2,.6],elev:[.9,5.95,.7],rud:[2.4,7.75,.68],legs:[[0,-10.3,.38,.24,1.7,0],[3.8,2.4,.58,.44,1.7,0]],lamps:[[-17.5,.6,4.1,1.5],[17.5,.6,4.1,1.5],[0,1.35,20.4,1.4],[0,2.18,-1,2.6],[0,-2.5,0,2.6],[-1.9,-1,-4.9,2.6],[1.9,-1,-4.9,2.6]],paint:{windows:[268,1660,21.5,117,9,14],gaps:[[610,16],[948,12]],doors:[[218,122,27,54],[1700,122,27,54],[936,116,22,30]],cockpit:[[72,104,4,40,10,12],[80,112,45,74,8,12],[92,122,79,100,4,12]]},look:[`#0d3b78`,`#19a0a8`],size:1,front:[0,5,-15.4],side:[-2.6,5.35,-7.2]},w330:{len:62,half:30.1,y:5.35,r:2.82,oval:1.01,nose:{z:-30,bow:.6,cone:6.4,drop:.78,round:.6},mid:[-14,-3,6,12.5],tail:{up:1.95,end:.1,slim:1.6},fairing:[[-11,-1.95,.4,.3],[-8.4,-2,2.45,1.2],[-1.5,-2.02,2.86,1.42],[6.4,-2,2.7,1.28],[10.6,-1.85,.4,.3]],pods:[],wing:[[1.3,-1.72,-9.7,12.3,.135],[2.75,-1.6,-8.8,11.3,.13],[9.4,-.98,-4.6,7.3,.115],[18.5,0,1,4.7,.105],[26.6,1.12,6,2.6,.1]],tip:[[28.2,1.42,7.1,1.95,.095,12],[29.3,1.86,8.05,1.3,.09,26],[30.05,2.4,9,.55,.08,38]],tailplane:[[.5,1.45,21.4,6.1,.1],[9.7,2.45,27.3,2.2,.09]],fin:[[0,2,17.8,10,.09],[0,3.2,19.7,8,.09],[0,8,24.1,5.3,.09],[0,11.2,27,3.4,.085]],engine:{x:9.4,y:-2.72,z:-1.1,size:1.38,prop:0},flaps:[[2.9,8.9,.78],[9.6,18.6,.74]],ail:[19.2,25.8,.76],spoil:[8.2,17.4,.6],elev:[1.6,9.3,.7],rud:[3.3,10.9,.68],legs:[[0,-22.4,.52,.36,2.3,0],[5.3,3.4,.69,.5,2.5,.95]],lamps:[[-29.6,2,8.7,2],[29.6,2,8.7,2],[0,2.05,32.6,1.8],[0,3,-3,3.4],[0,-3.6,0,3.4],[-2.8,-1.5,-9,3.4],[2.8,-1.5,-9,3.4]],paint:{windows:[186,1716,17.6,119,8,13],gaps:[[592,26],[1024,26]],doors:[[142,124,34,58],[576,124,34,58],[1008,124,34,58],[1736,122,34,56]],cockpit:[[58,86,4,34,8,9],[64,92,38,62,6,9],[74,100,66,84,3,9]]},look:[`#241f57`,`#e2a336`],size:1.6,front:[0,7.1,-26.6],side:[-3.7,7.5,-13.5]},r50:{len:22.7,half:12.3,y:2.2,r:1.42,oval:1,nose:{z:-10.6,bow:.5,cone:3,drop:.34,round:.66},mid:[-5,-1.5,1.5,3.2],tail:{up:1.02,end:.12,slim:1.5},fairing:[[-3,1.2,.2,.1],[-1.9,1.3,.9,.3],[.2,1.34,1.02,.36],[1.7,1.3,.95,.3],[3.4,1.18,.2,.1]],pods:[[1.24,[[-2.1,-1,.08,.08],[-1.1,-1.06,.46,.4],[.7,-1.08,.54,.46],[2.1,-1.04,.44,.38],[3.3,-.92,.08,.08]]]],wing:[[0,1.6,-1.35,2.6,.17],[4.6,1.6,-1.35,2.6,.17],[8.6,1.76,-1.1,2,.155],[12,1.9,-.86,1.45,.14]],tip:[[12,1.9,-.86,1.45,.14],[12.3,1.93,-.6,.9,.12]],tailplane:[[0,5.02,9.35,2.2,.1],[3.65,5.05,9.95,1.3,.09]],fin:[[0,1.2,4.9,6,.08],[0,1.95,6.9,4.3,.09],[0,3.6,8.2,3.33,.095],[0,5,9.3,2.5,.1]],engine:{x:4.1,y:1.2,z:-4.05,size:1,prop:1.95,nacelle:[[-4,0,.3,.3],[-3.85,-.02,.44,.46],[-3.1,-.05,.55,.66],[-1.4,-.04,.56,.68],[.5,.02,.48,.56],[2.2,.14,.26,.3],[3.1,.2,.06,.06]],intake:[[-3.99,-.47,.24,.1],[-3.5,-.52,.3,.15],[-2.4,-.5,.22,.12]]},flaps:[[1.3,3.5,.72],[4.7,8.4,.72]],ail:[8.7,11.8,.74],spoil:[5.4,8,.56],elev:[.3,3.55,.7],rud:[2.1,4.75,.68],legs:[[0,-8,.24,.17,.75,0],[2.05,.8,.43,.24,.62,0]],lamps:[[-12.3,1.95,-.4,1.2],[12.3,1.95,-.4,1.2],[0,1.1,12.3,1.1],[0,1.85,-.5,2],[0,-1.6,0,2],[-1.5,-.85,-2.2,2],[1.5,-.85,-2.2,2]],paint:{windows:[470,1395,71,108,25,38],gaps:[],doors:[[330,116,66,104],[1450,116,62,108]],cockpit:[[92,142,4,45,14,18],[100,152,51,86,10,18],[116,162,92,115,5,16]]},look:[`#0b6a63`,`#35c9a0`],size:.72,front:[0,3.05,-9],side:[.2,5.2,-8.4]}};function _d(e){let t=document.createElement(`canvas`);t.width=2048,t.height=512;let r=t.getContext(`2d`),i=e.paint;r.fillStyle=`#f3f5f8`,r.fillRect(0,0,2048,512);let a=r.createLinearGradient(0,168,0,256);a.addColorStop(0,`rgba(150,164,182,0)`),a.addColorStop(1,`rgba(142,156,176,1)`),r.fillStyle=a,r.fillRect(0,168,2048,344);for(let t of[1,-1]){let n=e=>t>0?e:512-e;for(let[t,i]of[[e.look[0],0],[e.look[1],13]])r.fillStyle=t,r.beginPath(),r.moveTo(150,n(150+i*.3)),r.bezierCurveTo(700,n(166+i*.8),1250,n(166+i),1660,n(96+i*1.6)),r.lineTo(1960,n(0+i*2)),r.lineTo(2048,n(0+i*2)),r.lineTo(2048,n(150)),r.bezierCurveTo(1700,n(176+i*.4),1e3,n(184+i*.5),150,n(152+i*.4)),r.fill();let[a,o,s,c,l,u]=i.windows;for(let e=a;e<o;e+=s)i.gaps.some(([t,n])=>Math.abs(e-t)<n)||(r.fillStyle=`#27313f`,r.beginPath(),r.roundRect(e,n(c)-u/2,l,u,l*.45),r.fill());r.strokeStyle=`rgba(70,84,104,.75)`,r.lineWidth=2;for(let[e,t,a,o]of i.doors)r.beginPath(),r.roundRect(e,n(t)-o/2,a,o,6),r.stroke()}r.fillStyle=`#161e2a`;for(let e of[1,-1]){let t=t=>e>0?t:512-t;for(let[e,n,a,o,s,c]of i.cockpit)r.beginPath(),r.moveTo(e,t(a)),r.lineTo(n+s,t(a)),r.lineTo(n,t(o)),r.lineTo(e+c,t(o)),r.closePath(),r.fill()}let o=new ri(t);return o.anisotropy=4,o.wrapT=n,o.flipY=!1,o}var vd=new W(`#c9d0d9`),yd=new W(`#2b323c`),bd=new W(`#9aa5b3`),xd=new W(`#20242a`),Sd=class{id;root=new dn;d;axle;gear=[];flaps=[];spoil=[];ail=[];elev=[];rud;fans=[];discs=[];glows;gearDown=1;flap=0;constructor(e,t=gd[e].look){this.id=e;let n=this.d={...gd[e],look:t},{y:r,r:i}=n,a=n.nose.z+n.len,o=new W(n.look[0]),s=new W(n.look[1]);this.axle=n.legs[1][1];let c=[];for(let e=0;e<=12;e++){let t=e/12,a=Math.sin(t*Math.PI/2)**+n.nose.round||.01;c.push([n.nose.z+t*t*n.nose.bow+t*n.nose.cone,r-n.nose.drop*(1-t)**1.7,i*a,i*n.oval*a])}for(let e of n.mid)c.push([e,r,i,i*n.oval]);for(let e=1;e<=9;e++){let t=e/9,o=1-(1-n.tail.end)*t**n.tail.slim;c.push([wu(n.mid[n.mid.length-1],a,t),r+n.tail.up*t**1.5,i*o,i*n.oval*o])}let l=new cd,u=new cd;l.rings(c,28,null,0,!1),this.root.add(new Br(l.geometry(),dd(_d(n),.55)));let d=(e,t=r)=>e.map(([e,n,r,i])=>[e,n+t,r,i]);u.rings([[a-.02,r+n.tail.up,i*.121,i*.126],[a+i*.177,r+n.tail.up+.02,i*.091,i*.091]],12,yd,0,!0),u.rings(d(n.fairing),18,vd,0,!0);let f=n.engine,p=(e,t)=>e.map(([e,n,i,a,o,s=0])=>({p:new U(e*t,r+n,i),c:a,t:o,up:new U(-Math.sin(s*K)*t,Math.cos(s*K),0)}));for(let e of[1,-1]){for(let[t,r]of n.pods)u.rings(d(r),14,vd,t*e,!0);u.wing(p([...n.wing,n.tip[0]],e),vd),u.wing(p(n.tip,e),o,s),u.wing(p(n.tailplane,e),f.prop?o:vd);let t=f.x*e,i=r+f.y;if(f.prop){u.rings(d(f.nacelle,i),16,ld,t),u.rings(d(f.intake,i),12,yd,t,!0);let e=new Br(wd(f.prop),dd(null,.35,!0));e.position.set(t,i,f.z);let n=new Br(new ci(f.prop,40),new Or({map:Ed(),transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,opacity:.4}));n.position.set(t,i,f.z-.03),n.renderOrder=30,this.root.add(e,n),this.fans.push(e),this.discs.push(n);continue}let a=f.size,c=e=>e.map(([e,t,n,r])=>[f.z+e*a,i+t*a,n*a,r*a]);u.rings(c([[-6.2,0,1.06,1.08],[-6.32,0,1.12,1.14],[-6.05,0,1.22,1.24],[-5,0,1.3,1.32],[-3.2,0,1.22,1.24],[-1.9,0,1,1.02]]),24,ld,t),u.rings(c([[-6.2,0,1.06,1.08],[-5.5,0,.98,1]]),24,bd,t),u.rings(c([[-1.9,0,.98,1],[-1.95,0,.66,.66],[-.9,.05,.42,.42],[-.3,.08,.1,.1]]),18,yd,t);let l=new si(.34*a,.62*a,4.6*a),m=l.attributes.position;for(let e=0;e<m.count;e++)m.getZ(e)<0&&(m.setX(e,m.getX(e)*.2),m.getY(e)>0&&m.setY(e,.06*a));l.computeVertexNormals(),l.translate(t,i+a,f.z-1.7*a),fd(u,l,vd);let h=new Br(pd(),dd(null,.3,!0));h.position.set(t,i,f.z-5.6*a),h.scale.setScalar(a),this.root.add(h),this.fans.push(h)}if(u.wing(n.fin.map(([e,t,n,i,a])=>({p:new U(e,r+t,n),c:i,t:a,up:new U(1,0,0)})),o,s),f.prop){let[,e,t,i]=n.tailplane[0];u.rings([[t-.5,r+e,.03,.03],[t+.1,r+e,.15,.15],[t+i*.7,r+e,.15,.15],[t+i+.5,r+e,.03,.03]],10,o,0,!0)}this.root.add(new Br(u.geometry(),dd(null,.45,!0)));let m=(e,t,[n,r,i],a,o,s=!1)=>{let c=sd(e,t,o?r:n),l=sd(e,t,o?n:r),u=cd.hinged(c,l,i,s?i+.14:1,a,s),d=new dn,f=new Br(u.g,dd(null,.4));return d.position.copy(u.at),d.quaternion.copy(u.frame),f.userData.deep=u.deep,d.add(f),this.root.add(d),f};for(let e of[1,-1]){let t=t=>t.x*e,r=p(n.wing,e),i=p(n.tailplane,e);for(let i of n.flaps)this.flaps.push(m(r,t,i,bd,e<0));this.ail.push(m(r,t,n.ail,bd,e<0)),this.spoil.push(m(r,t,n.spoil,vd,e<0,!0)),this.elev.push(m(i,t,n.elev,bd,e<0))}let h=n.fin.map(([e,t,n,i,a])=>({p:new U(e,r+t,n),c:i,t:a,up:new U(-1,0,0)}));this.rud=m(h,e=>e.y-r,n.rud,s,!1);let g=(e,t,n,r,i,a)=>{let o=new dn,s=new cd,c=new li(n*.24,n*.24,i,8);if(c.translate(0,n+i/2,0),fd(s,c,bd),a){let e=new si(n*.4,n*.4,a*2);e.translate(0,n,0),fd(s,e,bd)}for(let e of a?[-a,a]:[0])for(let t of[-1,1]){let i=new li(n,n,r,18),a=new li(n*.5,n*.5,r+.03,12);for(let[o,c]of[[i,xd],[a,bd]])o.rotateZ(Math.PI/2),o.translate(t*(r*.5+n*.24),n,e),fd(s,o,c)}o.add(new Br(s.geometry(),dd(null,.2))),o.position.set(e,0,t),this.root.add(o),this.gear.push(o)};g(...n.legs[0]),g(...n.legs[1]);let[_,...v]=n.legs[1];g(-_,...v);let y=n.lamps,b=y.map(([e,t,n,i],a)=>[e,r+t,n,i,[`#ff3020`,`#28ff60`,`#ffffff`,`#ff2a18`,`#ff2a18`,`#fff4d8`,`#fff4d8`][a],1]),[,x,S]=n.fin[1],[,C,w,T]=n.fin[n.fin.length-1],[E,D,ee]=y[6];for(let[e,t,n,i]of y.slice(0,3))b.push([e,r+t,n,i*2.6,`#ffffff`,1]);b.push([0,r+D-.35,n.legs[0][1]-.15,1.3,`#ffffff`,1]);for(let e of[-1,1])b.push([e*.4,r+(x+C)/2+.3,(S+w+T)/2+.4,(C-x)*1.1,`#ffffff`,.34]);for(let e of[-1,1])b.push([e*E,r+D+1.4,ee,.8,`#ffffff`,.8]);this.root.add((this.glows=new Cd(b)).mesh)}pose(e,t,n,r,i=1){this.gearDown=q(this.gearDown+Math.sign(t.gear-this.gearDown)*Math.min(Math.abs(t.gear-this.gearDown),e/3.2),0,1),this.flap=q(this.flap+Math.sign(t.flap-this.flap)*Math.min(Math.abs(t.flap-this.flap),e/4),0,1);let a=this.d.legs[1][4]+this.d.legs[1][2]*.35;this.gear.forEach((e,t)=>{e.visible=this.gearDown>.02;let n=1-this.gearDown;e.position.y=n*a,e.rotation.set(t?0:-n*1.5,0,t===1?n*1.45:t===2?-n*1.45:0)}),this.flaps.forEach(e=>{e.rotation.x=this.flap*.6,e.position.set(0,-this.flap*e.userData.deep*.08,this.flap*e.userData.deep*.35)}),this.ail.forEach((e,n)=>{e.rotation.x=q((n?1:-1)*t.ail*-.38+this.flap*.1,-.5,.5)}),this.spoil.forEach(e=>{e.rotation.x=-t.brake*.8}),this.elev.forEach(e=>{e.rotation.x=-t.elev*.36}),this.rud.rotation.x=t.rud*.4;for(let n of this.fans)n.rotation.z-=e*i*(this.discs.length?11+24*t.power:6+40*t.power);for(let e of this.discs)e.material.opacity=(.3+.35*t.power)*i;let o=this.gearDown>.5,s=n%1.35;this.glows.lit=(!r||r.nav?7:0)|(n%1.1<.09&&(!r||r.beacon)?24:0)|(o&&(!r||r.land)?96:0)|(r?(r.strobe&&(s<.05||s>.13&&s<.18)?896:0)|(o&&r.taxi?1024:0)|(r.logo?6144:0)|(r.wing?24576:0):0)}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{let t=e;if(!t.geometry)return;t.geometry.dispose();let n=t.material;(n.uniforms?.map?.value)?.dispose(),n.dispose()})}},Cd=class{all;mesh;size;was=-1;constructor(e){this.all=e;let t=new pr,n=e.length,r=new Float32Array(n*12),i=new Float32Array(n*8),a=new Float32Array(n*16),o=[],s=new W;e.forEach(([e,t,n,,c,l],u)=>{s.set(c);for(let o=0;o<4;o++)r.set([e,t,n],(u*4+o)*3),i.set([+(o===1||o===2),+(o>1)],(u*4+o)*2),a.set([s.r,s.g,s.b,l],(u*4+o)*4);o.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)}),t.setAttribute(`position`,new Qn(r,3)),t.setAttribute(`uv`,new Qn(i,2)),t.setAttribute(`color`,new Qn(a,4)),t.setAttribute(`size`,this.size=new Qn(new Float32Array(n*4),1)),t.setIndex(o);let c=new Or({map:hd(),vertexColors:!0,blending:2,depthWrite:!1,transparent:!0});c.onBeforeCompile=e=>{e.vertexShader=`attribute float size;
`+e.vertexShader.replace(`#include <project_vertex>`,`vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0); mvPosition.xy += (uv - 0.5) * size; gl_Position = projectionMatrix * mvPosition;`)},this.mesh=new Br(t,c),this.mesh.frustumCulled=!1}set lit(e){e!==this.was&&(this.was=e,this.mesh.visible=e>0,this.all.forEach((t,n)=>this.size.array.fill(e>>n&1?t[3]:0,n*4,n*4+4)),this.size.needsUpdate=!0)}};function wd(e){let t=new cd,n=new W(`#262c34`),r=new W(`#e9edf2`);t.rings([[-.62,0,.02,.02],[-.5,0,.13,.13],[-.28,0,.23,.23],[.06,0,.3,.3]],14,ld);for(let i=0;i<6;i++){let a=i/6*Math.PI*2,o=[Math.cos(a),Math.sin(a)],s=[-Math.sin(a),Math.cos(a)],c=t.pos.length/3;[[.24,.1,1.05],[e*.45,.17,.75],[e*.86,.15,.5],[e*.86,.15,.5],[e,.09,.42]].forEach(([e,i,a],c)=>{for(let l of[-1,1]){let u=l*i*Math.cos(a),d=l*i*Math.sin(a),f=c>2?r:n;t.pos.push(o[0]*e+s[0]*u,o[1]*e+s[1]*u,d),t.nor.push(s[0]*Math.sin(a),s[1]*Math.sin(a),-Math.cos(a)),t.uv.push(0,0),t.col.push(f.r,f.g,f.b)}});for(let e of[0,1,3]){let n=c+e*2;t.ix.push(n,n+1,n+2,n+2,n+1,n+3)}}return t.geometry()}var Td=null;function Ed(){if(Td)return Td;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,0,128,128,128);for(let[e,t]of[[0,`rgba(30,36,46,.5)`],[.5,`rgba(40,48,60,.3)`],[.86,`rgba(60,70,84,.2)`],[.88,`rgba(235,240,246,.42)`],[.985,`rgba(235,240,246,.34)`],[1,`rgba(235,240,246,0)`]])n.addColorStop(e,t);return t.fillStyle=n,t.beginPath(),t.arc(128,128,128,0,7),t.fill(),Td=new ri(e)}function Dd(e){let t=gd[e],n=Math.max(t.len,t.half*2)+4.4,r=document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`);i.filter=`blur(5px)`,i.fillStyle=`rgba(8,12,20,.85)`;let a=256/n,o=e=>128+e*a,s=e=>128+e*a;i.beginPath(),i.ellipse(128,s(t.nose.z+t.len/2-1),t.r*a,t.len/2*.99*a,0,0,7),i.fill();for(let e of[1,-1]){for(let n of[[...t.wing,...t.tip],t.tailplane]){i.beginPath();for(let[t,,r]of n)i.lineTo(o(t*e),s(r));for(let[t,,r,a]of[...n].reverse())i.lineTo(o(t*e),s(r+a));i.fill()}let n=t.engine;i.beginPath(),i.ellipse(o(n.x*e),s(n.prop?-1.5:n.z-4*n.size),(n.prop?.6:1.3*n.size)*a,(n.prop?3:2.4*n.size)*a,0,0,7),i.fill()}let c=new Br(new Ta(n,n),new Or({map:new ri(r),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-60}));return c.geometry.rotateX(-Math.PI/2),c.renderOrder=20,c}function Od(e,t,n,r,i){let a=new Sd(t,i),o=a.d,s=new yn,c=new po(16,n/r,5,2e3),l=new Nt(n,r,{samples:4});a.pose(0,{gear:1,flap:0,ail:0,elev:0,rud:0,brake:0,power:0},.5),s.add(a.root);let u=o.fin[o.fin.length-1],d=o.tip[o.tip.length-1],f=o.nose.z+o.len,p=[[0,o.y,o.nose.z],[0,o.y+o.tail.up,f],[0,o.y+u[1],u[2]],[0,o.y+u[1],u[2]+u[3]]];for(let e of[1,-1])p.push([d[0]*e,o.y+d[1],d[2]],[d[0]*e,o.y+d[1],d[2]+d[3]],[o.legs[1][0]*e,0,o.legs[1][1]],[o.tailplane[1][0]*e,o.y+o.tailplane[1][1],o.tailplane[1][2]]);p.push([0,0,o.legs[0][1]]);let m=new U(0,o.y,0),h=new U(-.72,.3,-.63).normalize(),g=new U,_=t===`r50`?.8:t===`j180`?.88:.97,v=o.len*4;for(let e=0;e<4;e++){c.position.copy(m).addScaledVector(h,v),c.lookAt(m),c.updateMatrixWorld(!0);let e=[9,-9,9,-9];for(let[t,n,r]of p)g.set(t,n,r).project(c),e[0]=Math.min(e[0],g.x),e[1]=Math.max(e[1],g.x),e[2]=Math.min(e[2],g.y),e[3]=Math.max(e[3],g.y);let t=v*Math.tan(8*K),n=new U().setFromMatrixColumn(c.matrixWorld,0),r=new U().setFromMatrixColumn(c.matrixWorld,1);m.addScaledVector(n,(e[0]+e[1])/2*t*c.aspect).addScaledVector(r,(e[2]+e[3])/2*t),v*=Math.max(e[1]-e[0],e[3]-e[2])/2/_}c.position.copy(m).addScaledVector(h,v),c.lookAt(m),c.updateMatrixWorld(!0);let y=Y.eye.value.clone(),b=Y.sun.value.clone(),x=e.getClearColor(new W),S=e.getClearAlpha(),C=new Uint8Array(n*r*4);Y.eye.value.copy(c.position),Y.sun.value.set(-.55,.62,-.3).normalize(),e.setRenderTarget(l),e.setClearColor(0,0),e.clear(),e.render(s,c),e.readRenderTargetPixels(l,0,0,n,r,C),e.setRenderTarget(null),e.setClearColor(x,S),Y.eye.value.copy(y),Y.sun.value.copy(b),a.dispose(),l.dispose();let w=document.createElement(`canvas`),T=(w.width=n,w.height=r,w.getContext(`2d`)),E=T.createImageData(n,r);for(let e=0;e<r;e++)for(let t=0,i=(r-1-e)*n*4,a=e*n*4;t<n*4;t+=4){let e=C[i+t+3],n=e?255/e:0;E.data[a+t]=C[i+t]*n,E.data[a+t+1]=C[i+t+1]*n,E.data[a+t+2]=C[i+t+2]*n,E.data[a+t+3]=e}return T.putImageData(E,0,0),w}var kd=[{id:`r50`,name:[`Gull 50`,`Martı 50`],k:.8,push:1.02,fade:.5,at:170,max:172,roll:1.15,lift:1.1,go:[105,98,84,70,57],top:7e3,tas:142,seats:50,tonnes:5,range:1e3,runway:1150},{id:`j180`,name:[`Hawk 180`,`Şahin 180`],k:1,push:1,fade:.25,at:260,max:252,roll:1,lift:1,go:[152,135,112,88,71],top:10600,tas:232,seats:180,tonnes:18,range:4500,runway:1700},{id:`w330`,name:[`Eagle 330`,`Kartal 330`],k:1.05,push:.94,fade:.25,at:270,max:262,roll:.72,lift:.8,go:[158,140,117,92,74.5],top:11400,tas:248,seats:330,tonnes:60,range:9e3,runway:2350}],Ad=e=>kd.find(t=>t.id===e)??kd[0],jd=kd[1],Md=1/12742e3,Nd=[.235,.245,.262],Pd=[.36,.37,.385],Fd=[.545,.55,.55],Id=[.94,.95,.95],Ld=[.86,.68,.16],Rd=`0123456789LCR`,zd=null;function Bd(){if(zd)return zd;let e=document.createElement(`canvas`);e.width=832,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.font=`bold 120px "Arial Narrow", Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<13;e++){let n=t.measureText(Rd[e]).width;t.save(),t.translate(e*64+32,70),t.scale(Math.min(1,52/n),1.12),t.fillText(Rd[e],0,0),t.restore()}return zd=new ri(e),zd.flipY=!1,zd.anisotropy=4,zd}var Vd=class{pos=[];col=[];uv=[];ix=[];vert(e,t,n,r=1,i=-1,a=0){return this.pos.push(e,-(e*e+t*t)*Md,t),this.col.push(n[0],n[1],n[2],r),this.uv.push(i,a),this.pos.length/3-1}strip(e,t,n,r,i,a,o=1,s=o){let c=n-e,l=r-t,u=Math.hypot(c,l);if(u<.05)return null;let d=-l/u*i*.5,f=c/u*i*.5,p=Math.max(1,Math.ceil(u/260)),m=this.vert(e+d,t+f,a,o),h=this.vert(e-d,t-f,a,o),g={a:m,b:h,c:m,d:h,x:c/u,z:l/u};for(let n=1;n<=p;n++){let r=n/p,i=e+c*r,u=t+l*r,g=o+(s-o)*r,_=this.vert(i+d,u+f,a,g),v=this.vert(i-d,u-f,a,g);this.ix.push(m,h,_,_,h,v),m=_,h=v}return g.c=m,g.d=h,g}bend(e,t,n,r,i,a){let o=r.x*i.z-r.z*i.x>0?-1:1,s=Math.acos(q(r.x*i.x+r.z*i.z,-1,1)),c=Math.ceil(s/.35);if(s<.004)return;let l=this.vert(e,t,a),u=Math.atan2(r.x*o,-r.z*o),d=o<0?i.b:i.a,f=o<0?r.d:r.c;for(let r=1;r<=c;r++){let i=u-o*s*r/c,p=r===c?d:this.vert(e+Math.cos(i)*n,t+Math.sin(i)*n,a);this.ix.push(l,f,p),f=p}}poly(e,t){let n=[];for(let t=0;t<e.length;t+=2)n.push(new H(e[t],e[t+1]));if(n.length<3)return;Sa.area(n)>0&&n.reverse();let r=this.pos.length/3;for(let e of n)this.vert(e.x,e.y,t);for(let e of Sa.triangulateShape(n,[]))this.ix.push(r+e[0],r+e[1],r+e[2])}};function Hd(){return new Ia({uniforms:{sun:Y.sun,haze:Y.haze,top:Y.top,eye:Y.eye,noise:Y.noise,glyph:{value:Bd()}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-40,vertexShader:`
      attribute vec4 tint; varying vec4 vC; varying vec2 vU; varying vec2 vG; varying vec3 vP; varying vec3 vT; varying vec3 vA; uniform vec3 sun; ${Ju}
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz; vC = tint; vU = uv; vG = position.xz;
        vT = airLeft(vP); vA = airAdd(vP, vT);
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      precision highp float; uniform sampler2D noise; uniform sampler2D glyph; uniform vec3 eye;
      varying vec4 vC; varying vec2 vU; varying vec2 vG; varying vec3 vP; varying vec3 vT; varying vec3 vA;
      void main() {
        float a = vC.a;
        if (vU.x >= 0.0) a *= smoothstep(0.35, 0.65, texture2D(glyph, vU).r);
        float d = distance(vP, eye), n = texture2D(noise, vG * 0.0045).r * 0.55 + texture2D(noise, vG * 0.041).g * 0.45;
        float near = 1.0 - smoothstep(60.0, 420.0, d);
        n = mix(n, n * 0.6 + texture2D(noise, vG * 0.43).b * 0.4, near);
        gl_FragColor = vec4(vC.rgb * (0.80 + 0.40 * n) * vT + vA, a);
      }`})}function Ud(){return new Ia({uniforms:{sun:Y.sun,haze:Y.haze,top:Y.top,eye:Y.eye},side:2,vertexShader:`
      attribute vec4 tint; varying vec4 vC; varying vec2 vU; varying vec3 vN; varying vec3 vP;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        vP = p.xyz; vC = tint; vU = uv; vN = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      precision highp float; uniform vec3 sun; ${Ju}
      varying vec4 vC; varying vec2 vU; varying vec3 vN; varying vec3 vP;
      void main() {
        vec3 n = normalize(vN), v = normalize(vP - eye), c = vC.rgb;
        float g = 0.0;
        if (vC.a > 0.5) { // a wall with glass bands
          vec2 f = fwidth(vU) + 0.0001;
          float fy = fract(vU.y / 4.4), fx = fract(vU.x / 3.2);
          float bandY = smoothstep(0.20 - f.y, 0.20 + f.y, fy) * (1.0 - smoothstep(0.93 - f.y, 0.93 + f.y, fy));
          float bandX = smoothstep(0.05 - f.x, 0.05 + f.x, fx) * (1.0 - smoothstep(0.95 - f.x, 0.95 + f.x, fx));
          g = mix(bandY * bandX, 0.62, clamp(max(f.x / 2.2, f.y / 3.0), 0.0, 1.0));
        }
        float l = max(0.0, dot(n, sun));
        vec3 light = mix(vec3(0.42, 0.43, 0.45), vec3(0.62, 0.68, 0.76), n.y * 0.5 + 0.5) + vec3(0.58, 0.54, 0.46) * l;
        vec3 r = reflect(v, n); r.y = abs(r.y);
        c = mix(c * light, mix(vec3(0.13, 0.20, 0.27), skyColour(r), 0.34), g);
        vec3 t = airLeft(vP);
        gl_FragColor = vec4(c * t + airAdd(vP, t), 1.0);
      }`})}function Wd(){return new Ia({uniforms:{map:{value:hd()},eye:Y.eye,k:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 tint; varying vec4 vC; uniform vec3 eye; uniform float k;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        float d = distance(p.xyz, eye);
        gl_Position = projectionMatrix * viewMatrix * p;
        gl_PointSize = clamp(tint.a * 1500.0 / d, 2.2, 11.0) * k;
        vC = vec4(tint.rgb, smoothstep(25.0, 140.0, d) * (1.0 - smoothstep(3500.0, 12000.0, d))); // (from further off they would run together into one white line)
      }`,fragmentShader:`
      precision mediump float; uniform sampler2D map; varying vec4 vC;
      void main() { gl_FragColor = vec4(vC.rgb, texture2D(map, gl_PointCoord).a * vC.a); }`})}var Gd=class{base;group=new dn;live=new Map;paint=Hd();block=Ud();lamp=Wd();plans=new Map;wait=new Set;tick=0;la=99;lo=0;tris=0;constructor(e,t){this.base=e,this.lamp.uniforms.k.value=t}first(){let e=new pr;return[new Br(e,this.paint),new Br(e,this.block),new ei(e,this.lamp)]}update(e,t,n,r,i){if(this.tick++%40==0||Math.abs(n-this.la)+Math.abs(r-this.lo)>.05){this.la=n,this.lo=r;for(let e of Fu){let t=Math.hypot((e.la-n)*111200,(e.lo-r)*111200*Math.cos(n*K)),i=this.live.has(e.id);!i&&t<45e3?this.open(e):i&&t>6e4&&this.close(e.id)}}let a=0;for(let n of this.live.values()){let r=n.c[0]-e[0],o=n.c[1]-e[1],s=n.c[2]-e[2],c=n.group.matrix.elements,l=n.b;for(let e=0;e<3;e++)for(let n=0;n<3;n++)c[e*4+n]=t[n*3]*l[e*3]+t[n*3+1]*l[e*3+1]+t[n*3+2]*l[e*3+2];if(c[12]=t[0]*r+t[1]*o+t[2]*s,c[13]=t[3]*r+t[4]*o+t[5]*s,c[14]=t[6]*r+t[7]*o+t[8]*s,n.group.matrixWorldNeedsUpdate=!0,this.tick%6==1){let e=Math.hypot(c[12],c[13],c[14])<12e3,[t,r,i]=n.cut,[o,,s]=n.group.children;o.geometry.setDrawRange(e?0:t,e?i:r-t),s&&(s.visible=e),a+=(e?i+(s?.geometry.index.count??0):r-t)/3}if(this.tick%6==0&&n.papi.length){let e=n.lamps.array;for(let t of n.papi){let n=i.x-c[12],r=i.z-c[14],a=i.y-c[13],o=Math.atan2(a,Math.hypot(n-t.x,r-t.z))/K;for(let n=0;n<4;n++){let r=o>3.5-n*.33,i=(t.i+n)*4;e[i]=1,e[i+1]=r?.98:.07,e[i+2]=r?.92:.04}}n.lamps.needsUpdate=!0}}this.tick%6==1&&(this.tris=a)}known(e,t){let n=.09/Math.cos(e*K);return!Fu.some(r=>Math.abs(r.la-e)<.09&&Math.abs(r.lo-t)<n&&(!this.live.has(r.id)||this.wait.has(r.id)))}close(e){let t=this.live.get(e);t&&(this.group.remove(t.group),t.group.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.live.delete(e))}open(e){if(!(this.live.has(e.id)||this.wait.has(e.id))){if(!e.plan||this.plans.has(e.id)){this.make(e,this.plans.get(e.id)??null);return}this.wait.add(e.id),this.make(e,null),Pu(this.base,`p/${e.id}.json`,5).then(t=>{this.wait.delete(e.id),this.plans.set(e.id,t),this.live.has(e.id)&&(this.close(e.id),this.make(e,t))},()=>this.wait.delete(e.id))}}make(e,t){let n=new Vd,[r,i]=gu(e.la),a=new Set,o=t=>(t-e.lo)*i,s=t=>-(t-e.la)*r,c=(e,t,n)=>{for(let r=Math.floor((e-n)/40);r<=Math.floor((e+n)/40);r++)for(let e=Math.floor((t-n)/40);e<=Math.floor((t+n)/40);e++)a.add((r+500)*1e3+e+500)};if(t){for(let e of t.aprons)n.poly(e,Fd);for(let e of t.taxi){let t=null;for(let r=0;r+3<e.p.length;r+=2){let i=e.p[r],a=e.p[r+1],o=e.p[r+2],s=e.p[r+3],l=n.strip(i,a,o,s,e.w,Pd);l&&(t&&n.bend(i,a,e.w/2,t,l,Pd),t=l);for(let e=0,t=Math.hypot(o-i,s-a);e<t;e+=40)c(i+(o-i)*e/t,a+(s-a)*e/t,45)}}for(let e of t.taxi)for(let t=0;t+3<e.p.length;t+=2)n.strip(e.p[t],e.p[t+1],e.p[t+2],e.p[t+3],.5,Ld,.9);for(let e of t.aprons)qd(e,c);for(let e of t.blocks)qd(e.p,c)}let l=[],u=[],d=[],f=[],p=[n.ix.length,0,0],m=(e,t,n,r,i)=>{l.push(e,t-(e*e+n*n)*Md,n),u.push(...r,i)};for(let t of e.rw){let e=o(t.lo1),r=s(t.la1),i=o(t.lo2),a=s(t.la2),l=t.soft?[.42,.45,.28]:Nd,u=Math.hypot(i-e,a-r),d=(i-e)/u,p=(a-r)/u;f.push([e,r,d,p,u]),t.soft||n.strip(e-d*60,r-p*60,i+d*60,a+p*60,t.w+15,[.33,.34,.35]),n.strip(e,r,i,a,t.w,l);for(let t=0;t<u;t+=40)c(e+d*t,r+p*t,130)}p[1]=n.ix.length;for(let t of e.rw){if(t.soft)continue;let r=o(t.lo1),i=s(t.la1),a=o(t.lo2),c=s(t.la2),l=Math.hypot(a-r,c-i),f=t.w,p=(a-r)/l,h=(c-i)/l,g=-h,_=p,v=(e,t)=>[r+p*e+g*t,i+h*e+_*t],y=(e,t,r,i,a=Id,o=.92,s=o)=>{let c=v(e,r),l=v(t,r);n.strip(c[0],c[1],l[0],l[1],i,a,o,s)};for(let e of[-1,1])y(0,l,e*(f/2-.9),.9);let b=l>1500,x=b?78:50;for(let e=x+30;e+30<l-x;e+=50)y(e,e+30,0,.9);for(let r of[0,1]){let i=r?-1:1,a=e=>r?l-e:e;for(let[e,t]of[[-4,2.4],[4,2.4],[0,13]])y(a(170),a(420),e,t,[.09,.09,.1],0,.34),y(a(420),a(900),e,t,[.09,.09,.1],.34,0);let o=Math.max(2,Math.round((f/2-4.5)/3.6));for(let e=0;e<o;e++)for(let t of[-1,1])y(a(6),a(36),t*(2.7+e*3.6),1.8);if(b){let e=l>2400?400:300;for(let t of[-1,1]){y(a(e),a(e+50),t*10.5,Math.min(9,f/5));for(let[n,r]of[[150,3],[e+150,2],[e+300,1]])if(n<l/2-100)for(let e=0;e<r;e++)y(a(n),a(n+22.5),t*(9+e*3),1.8)}}let s=r?t.b:t.a,c=/^(\d+)([LCR]?)/.exec(s);if(c){let e=(e,t,r)=>{let o=r*.52,s=e.length*o;for(let c=0;c<e.length;c++){let l=-s/2+c*o,u=Rd.indexOf(e[c]);if(u<0)continue;let d=(u*64+3)/832,f=(u*64+61)/832,p=[[t,l,d,1],[t,l+o,f,1],[t+r,l,d,0],[t+r,l+o,f,0]].map(([e,t,r,o])=>{let s=v(a(e),t*i);return n.vert(s[0],s[1],Id,.95,r,o)});n.ix.push(p[0],p[1],p[2],p[2],p[1],p[3])}},t=f>40?18:13;e(c[1].padStart(2,`0`),c[2]?48+t+5:48,t),c[2]&&e(c[2],46,t)}for(let e=-5;e<=5;e++){let t=v(a(-4),e/5*(f/2));m(t[0],.5,t[1],[.2,1,.4],1.5)}if(l>1700)for(let e=60;e<=780;e+=60)for(let t of e===300?[-12,-8,-4,0,4,8,12]:[-2,0,2]){let n=v(a(-e),t);m(n[0],1.2,n[1],[1,.95,.8],1.7)}let p=v(a(l>2400?410:310),0),h=Uu(e).find(e=>e.rw===t&&e.name===s);d.push({end:h,i:u.length/4,x:p[0],z:p[1]});for(let e=0;e<4;e++){let t=v(a(l>2400?410:310),-i*(f/2+15+(3-e)*9));m(t[0],1,t[1],[1,1,1],3.2)}}for(let e=0;e<=l;e+=60)for(let t of[-1,1]){let n=v(e,t*(f/2+1.5));m(n[0],.5,n[1],e<600||e>l-600?[1,.85,.45]:[1,.97,.88],1.1)}}let h=new dn;h.matrixAutoUpdate=!1;let g=new pr;g.setAttribute(`position`,new tr(n.pos,3)),g.setAttribute(`tint`,new tr(n.col,4)),g.setAttribute(`uv`,new tr(n.uv,2)),g.setIndex(n.ix),p[2]=n.ix.length;let _=new Br(g,this.paint);_.renderOrder=10,h.add(_);let v=new pr,y=new tr(u,4);v.setAttribute(`position`,new tr(l,3)),v.setAttribute(`tint`,y);let b=new ei(v,this.lamp);if(b.renderOrder=30,h.add(b),t){let e=this.blocks(t);e&&h.add(e)}this.group.add(h),t&&Kd(a,f),this.live.set(e.id,{cut:p,ap:e,c:mu(e.la,e.lo,e.e),b:hu(e.la,e.lo),group:h,papi:d,lamps:y,near:a,ways:f,stands:t?.stands??[]})}blocks(e){let t=[],n=[],r=[],i=[],a=[],o=(e,a,o,s,c,l,u,d)=>(t.push(e,a-(e*e+o*o)*Md,o),n.push(s[0],s[1],s[2]),r.push(c[0],c[1],c[2],l),i.push(u,d),t.length/3-1),s=(e,n,r,i,s,c)=>{let l=[];for(let t=0;t<e.length;t+=2)l.push(new H(e[t],e[t+1]));if(l.length<3)return;Sa.area(l)>0&&l.reverse();for(let e=0,t=0;e<l.length;e++){let c=l[e],u=l[(e+1)%l.length],d=c.distanceTo(u);if(d<.1)continue;let f=[-(u.y-c.y)/d,0,(u.x-c.x)/d],p=[o(c.x,n,c.y,f,i,s,t,0),o(u.x,n,u.y,f,i,s,t+d,0),o(c.x,r,c.y,f,i,s,t,r-n),o(u.x,r,u.y,f,i,s,t+d,r-n)];a.push(p[0],p[1],p[2],p[2],p[1],p[3]),t+=d}let u=t.length/3;for(let e of l)o(e.x,r,e.y,[0,1,0],c,0,0,0);for(let e of Sa.triangulateShape(l,[]))a.push(u+e[0],u+e[1],u+e[2])};for(let t of e.blocks)t.k===0?s(t.p,-1,t.h,[.82,.84,.86],1,[.8,.82,.84]):s(t.p,-1,t.h,[.7,.73,.76],0,[.62,.65,.68]);for(let[t,n,r]of e.towers){let e=(e,r=10)=>Array.from({length:r*2},(i,a)=>a&1?n+Math.sin((a>>1)/r*6.2832)*e:t+Math.cos((a>>1)/r*6.2832)*e);s(e(3.6),-1,r-9,[.86,.87,.88],0,[.6,.6,.6]),s(e(6.4),r-9,r-5.6,[.8,.82,.84],0,[.6,.6,.6]),s(e(7.2),r-5.6,r-1.4,[.7,.75,.8],1,[.6,.6,.6]),s(e(7.9),r-1.4,r,[.88,.89,.9],0,[.72,.74,.76])}if(!t.length)return null;let c=new pr;return c.setAttribute(`position`,new tr(t,3)),c.setAttribute(`normal`,new tr(n,3)),c.setAttribute(`tint`,new tr(r,4)),c.setAttribute(`uv`,new tr(i,2)),c.setIndex(a),new Br(c,this.block)}static room(e,t,n){let r=e.ap.size>1,i=r?480:e.ap.size?260:130,a=r?1100:e.ap.size?800:400,o=99;for(let r of e.ways){let e=t-r[0],s=n-r[1],c=e*r[2]+s*r[3],l=Math.abs(e*r[3]-s*r[2]),u=Math.max(-c,c-r[4],0);l<(u<60?i:150+.15*u)&&(o=Math.min(o,u<a?0:.02*u))}return o}static taken(e,t,n){return!!e.near?.has((Math.floor(t/40)+500)*1e3+Math.floor(n/40)+500)}};function Kd(e,t){let n=[];for(let t of e)n.push(Math.floor(t/1e3),t%1e3);for(let[e,r,i,a,o]of t)for(let t=0;t<=o;t+=40)n.push(Math.floor((e+i*t)/40)+500,Math.floor((r+a*t)/40)+500);let r=1e9,i=-1e9,a=1e9,o=-1e9;for(let e=0;e<n.length;e+=2)r=Math.min(r,n[e]),i=Math.max(i,n[e]),a=Math.min(a,n[e+1]),o=Math.max(o,n[e+1]);r-=8,a-=8;let s=i-r+7+2,c=o-a+7+2,l=new Uint8Array(s*c);if(s>900||c>900)return;for(let e=0;e<n.length;e+=2)l[(n[e+1]-a)*s+n[e]-r]=1;let u=e=>{let t=(e,t,n,r,i)=>{let a=new Uint8Array(s*c);for(let o=0;o<n;o++)for(let n=0,s=-1e9;n<t+7;n++){n<t&&e[o*i+n*r]&&(s=n);let c=n-7;c>=0&&s>=c-7&&(a[o*i+c*r]=1)}return a};return t(t(e,s,c,1,s),c,s,s,1)},d=u(l),f=new Uint8Array(s*c),p=[0];for(f[0]=1;p.length;){let e=p.pop(),t=e%s;for(let n of[t?e-1:-1,t<s-1?e+1:-1,e-s,e+s])n>=0&&n<s*c&&!f[n]&&!d[n]&&(f[n]=1,p.push(n))}let m=u(f);for(let t=0;t<c;t++)for(let n=0;n<s;n++)m[t*s+n]||e.add((n+r)*1e3+t+a)}function qd(e,t){let n=1e9,r=-1e9,i=1e9,a=-1e9;for(let t=0;t<e.length;t+=2)n=Math.min(n,e[t]),r=Math.max(r,e[t]),i=Math.min(i,e[t+1]),a=Math.max(a,e[t+1]);for(let e=n;e<=r+40;e+=40)for(let n=i;n<=a+40;n+=40)t(Math.min(e,r),Math.min(n,a),20)}var Jd=128,Yd=14,Xd=[new Float32Array(Yd*4096),new Float32Array(Yd*4096)],Zd=[0,0];function Qd(e,t,n,r,i,a,o,s,c,l,u,d=1,f=1,p=0){let m=Zd[e]++*Yd;if(m===Xd[e].length){let t=new Float32Array(m*2);t.set(Xd[e]),Xd[e]=t}let h=Xd[e];h[m]=t,h[m+1]=n,h[m+2]=r,h[m+3]=i,h[m+4]=a,h[m+5]=o,h[m+6]=s,h[m+7]=c,h[m+8]=(l[0]+p)*d,h[m+9]=l[1]*d,h[m+10]=l[2]*d,h[m+11]=(u[0]+p)*f,h[m+12]=u[1]*f,h[m+13]=u[2]*f}var $d=[.11,.165,.075],ef=[.25,.36,.155],tf=class{terrain;fields;reach;dense;limit;group=new dn;count=0;chunks=new Map;cells=new Map;house;tree;mat;tick=0;see={value:1};thin=1;spent=0;constructor(e,t,n,r,i){this.terrain=e,this.fields=t,this.reach=n,this.dense=r,this.limit=i,this.house=sf(),this.tree=cf(),this.mat=new Ia({uniforms:{sun:Y.sun,haze:Y.haze,top:Y.top,eye:Y.eye,reach:this.see},vertexShader:`
        attribute vec4 at; attribute vec4 dim; attribute vec3 wall; attribute vec3 roof; attribute float part;
        uniform float reach; uniform vec3 sun; ${Ju}
        varying vec3 vC; varying vec3 vT; varying vec3 vA; varying vec3 vW;
        void main() {
          float s = sin(at.w), c = cos(at.w);
          vec3 q = position * dim.xyz;
          q = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s);
          vec3 n = vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s);
          vec4 p = modelMatrix * vec4(at.xyz, 1.0);
          float d = distance(p.xyz, eye), grow = 1.0 - smoothstep(reach * 0.78, reach, d);
          p.xyz += mat3(modelMatrix) * (q * vec3(1.0, grow, 1.0));
          float l = max(0.0, dot(mat3(modelMatrix) * n, sun));
          vec3 light = mix(vec3(0.56, 0.57, 0.58), vec3(0.66, 0.70, 0.75), n.y * 0.5 + 0.5) + vec3(0.50, 0.46, 0.39) * l;
          vC = mix(wall, roof, part) * light;
          vW = vec3(dot(position.xz, vec2(1.0)) * (dim.x + dim.z) * 0.5, position.y * dim.y, (1.0 - part) * dim.w);
          vT = airLeft(p.xyz); vA = airAdd(p.xyz, vT);
          gl_Position = projectionMatrix * viewMatrix * p;
          if (grow <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,fragmentShader:`
        precision highp float; varying vec3 vC; varying vec3 vT; varying vec3 vA; varying vec3 vW;
        void main() {
          vec3 c = vC;
          vec2 f = fwidth(vW.xy);
          float k = clamp(1.0 - max(f.x, f.y) / 1.6, 0.0, 1.0) * vW.z;
          vec2 g = fract(vW.xy / vec2(3.4, 3.1));
          c *= 1.0 - 0.55 * k * step(0.28, g.x) * step(g.x, 0.72) * step(0.30, g.y) * step(g.y, 0.78);
          gl_FragColor = vec4(c * vT + vA, 1.0);
        }`})}first(){return new Br(this.house,this.mat)}grid(e,t,n){let r=`${e}/${t}/${n}`,i=this.cells.get(r);return i===void 0?this.terrain.exists(e,t,n)?(this.cells.set(r,`wait`),this.cells.size>60&&this.cells.delete(this.cells.keys().next().value),this.terrain.classes(e,t,n).then(e=>this.cells.set(r,e)),`wait`):(this.cells.set(r,null),null):i}wet(e,t){for(let n of[11,10]){let r=yu(t,n),i=bu(e,n),a=this.cells.get(`${n}/${Math.floor(r)}/${Math.floor(i)}`);if(!a||a===`wait`)continue;let o=Math.floor(r%1*Jd),s=a[Math.floor(i%1*Jd)*Jd+o>>1],c=o&1?s>>4:s&15;return c?c===3:null}return null}update(e,t,n,r,i){this.tick++;let a=yu(r,14),o=bu(n,14),s=360/2**14*gu(n)[1];if(this.see.value=Math.max(1,this.reach*(1-Tu(800,1700,i))),this.tick%5==0&&i<1500){let e=Math.ceil(this.reach/s+.5),t=0,n=[];for(let t=-e;t<=e;t++)for(let r=-e;r<=e;r++){let e=Math.floor(a)+r,i=Math.floor(o)+t,c=Math.hypot(e+.5-a,i+.5-o)*s;c<this.reach+s*.6&&n.push([c,e,i])}n.sort((e,t)=>e[0]-t[0]);for(let[,e,r]of n){let n=r*16384+e,i=this.chunks.get(n);if(!i){let t=vu(r+.5,14),a=_u(e+.5,14);this.chunks.set(n,i={x:e,y:r,c:mu(t,a,0),b:hu(t,a),group:null,state:0,used:0,n:0})}i.used=this.tick,i.state===0&&t<1&&this.fill(i)&&t++}}let c=this.tick%5==1,l=0,u=0;for(let[n,r]of this.chunks){if(this.tick-r.used>600||i>2600&&this.tick-r.used>60){if(this.count-=r.n,r.group){this.group.remove(r.group);for(let e of r.group.children){let t=e.geometry.setIndex(null);for(let e of[`position`,`normal`,`part`])t.deleteAttribute(e);t.dispose()}}this.chunks.delete(n);continue}if(!r.group)continue;let a=r.c[0]-e[0],o=r.c[1]-e[1],d=r.c[2]-e[2],f=r.group.matrix.elements,p=r.b;for(let e=0;e<3;e++)for(let n=0;n<3;n++)f[e*4+n]=t[n*3]*p[e*3]+t[n*3+1]*p[e*3+1]+t[n*3+2]*p[e*3+2];f[12]=t[0]*a+t[1]*o+t[2]*d,f[13]=t[3]*a+t[4]*o+t[5]*d,f[14]=t[6]*a+t[7]*o+t[8]*d,r.group.matrixWorldNeedsUpdate=!0;let m=Math.hypot(f[12],f[14]);if(r.group.visible=i<1700&&m<this.see.value+s*.72,c&&r.group.visible){let e=1-.62*Tu(1300,4200,m),t=1-(1-this.thin)*Tu(500,1500,m);for(let n of r.group.children){let r=n.userData.n*e;m<1e3?l+=r*n.userData.t:u+=r*n.userData.t,n.geometry.instanceCount=Math.ceil(r*t)}}}c&&l+u&&(this.thin+=(q((Math.max(this.limit*.25,this.limit-this.spent-1.2*this.fields.tris)-l)/Math.max(1,u),.12,1)-this.thin)*.2)}fill(e){let t=11,n=this.grid(11,e.x>>3,e.y>>3);if(n===`wait`||(n||=(t=10,this.grid(10,e.x>>4,e.y>>4)),n===`wait`))return!1;if(!n)return e.state=2,!1;let r=vu(e.y+.5,14),i=_u(e.x+.5,14),[a,o]=gu(r);if(this.terrain.level(r,i)<12||!this.fields.known(r,i))return!1;let s=2**(14-t),c=Jd/s,l=e.x%s*c,u=e.y%s*c,d=(e,t)=>{let r=Math.min(127,Math.max(0,e)),i=n[Math.min(127,Math.max(0,t))*Jd+r>>1];return r&1?i>>4:i&15},f=(e,t)=>{let n=Math.floor(e-.6),r=Math.floor(e+.6),i=Math.floor(t-.6),a=Math.floor(t+.6);return d(n,i)===3||d(n,a)===3||d(r,i)===3||d(r,a)===3},p=[...this.fields.live.values()].map(e=>({f:e,p:gu(e.ap.la)})).filter(({f:e,p:t})=>Math.hypot((i-e.ap.lo)*t[1],(r-e.ap.la)*t[0])<14e3),m=360/2**14*o,h=m/c;Zd[0]=Zd[1]=0;let g=e.x*73856093^e.y*19349663,_=()=>(g=Math.imul(g,1103515245)+12345&2147483647)/2147483647;for(let t=0;t<c;t++)for(let n=0;n<c;n++){let i=d(l+n,u+t);if(i!==1&&i!==2)continue;let o=0;if(i===2)for(let e=-2;e<=2;e++)for(let r=-2;r<=2;r++)d(l+n+e,u+t+r)===2&&o++;let s=(h/110)**2,g=Math.floor((i===2?o>14?6.5:4.2:7)*s*this.dense+_()),v=(e.x*31+e.y*17+(n>>2)*7+(t>>2)*13)%10*.157,y=Math.ceil(Math.sqrt(g));for(let s=0;s<g;s++){let d=i===1?1.5:.9,h=n+(s%y+.5+(_()-.5)*d)/y,g=t+((s/y|0)+.5+(_()-.5)*d)/y;if(f(l+h,u+g))continue;let b=(h/c-.5)*m,x=vu(e.y+g/c,14),S=_u(e.x+h/c,14),C=-(x-r)*a,w=99;for(let e=0;e<p.length;e++){let t=p[e].f,n=p[e].p,r=(S-t.ap.lo)*n[1],i=-(x-t.ap.la)*n[0];w=Math.min(w,Gd.taken(t,r,i)?0:Gd.room(t,r,i))}if(w<5)continue;let T=this.terrain.height(x,S);if(T<.6)continue;let E=T-(b*b+C*C)/12742e3-.8;if(i===2){let e=Math.min(w,o>20?9+_()**2*26:o>12?7+_()*9:5+_()*3.5),t=o>14?13+_()*13:9+_()*7,n=nf[_()*nf.length|0],r=e>13||_()<.25?af[_()*af.length|0]:rf[_()*rf.length|0];Qd(0,b,E,C,v+(_()<.5?0:1.5708),t,e,t*(.6+_()*.7),1,n,r)}else{let e=4.5+_()*5.5,t=.8+_()*.5,n=_()*.06;Qd(1,b,E,C,_()*6.28,e,Math.min(w,7+_()*9),e,0,$d,ef,t,t,n)}}}if(e.state=2,!Zd[0]&&!Zd[1])return!1;e.group=new dn,e.group.matrixAutoUpdate=!1;for(let t of[0,1]){let n=Zd[t],a=Xd[t],o=t?this.tree:this.house;if(!n)continue;let s=new Uint32Array(n);for(let e=0;e<n;e++)s[e]=e*Yd;for(let e=n-1;e>0;e--){let t=Math.floor(_()*(e+1)),n=s[e];s[e]=s[t],s[t]=n}let c=new Float32Array(n*4),l=new Float32Array(n*4),u=new Float32Array(n*3),d=new Float32Array(n*3);for(let e=0;e<n;e++){let t=s[e];for(let n=0;n<4;n++)c[e*4+n]=a[t+n],l[e*4+n]=a[t+4+n];for(let n=0;n<3;n++)u[e*3+n]=a[t+8+n],d[e*3+n]=a[t+11+n]}let f=new ho;f.index=o.index;for(let e of[`position`,`normal`,`part`])f.setAttribute(e,o.attributes[e]);f.setAttribute(`at`,new Wr(c,4)),f.setAttribute(`dim`,new Wr(l,4)),f.setAttribute(`wall`,new Wr(u,3)),f.setAttribute(`roof`,new Wr(d,3)),f.instanceCount=n,f.boundingSphere=new ar(new U(0,this.terrain.height(r,i),0),m*.75+300);let p=new Br(f,this.mat);p.userData.n=n,p.userData.t=o.index.count/3,p.renderOrder=12,e.group.add(p),this.count+=n,e.n+=n}return this.group.add(e.group),!0}},nf=[[.86,.83,.77],[.8,.76,.7],[.9,.88,.85],[.74,.7,.66],[.84,.78,.66],[.7,.71,.72]],rf=[[.56,.27,.19],[.62,.33,.23],[.5,.25,.2],[.58,.4,.31],[.42,.36,.34]],af=[[.6,.6,.6],[.7,.69,.67],[.5,.51,.53]];function of(e){let t=[],n=[],r=[],i=[];for(let a of e){let e=t.length/3;for(let e of a.p)t.push(...e),n.push(...a.n),r.push(a.part);for(let t=1;t<a.p.length-1;t++)i.push(e,e+t,e+t+1)}let a=new pr;return a.setAttribute(`position`,new tr(t,3)),a.setAttribute(`normal`,new tr(n,3)),a.setAttribute(`part`,new tr(r,1)),a.setIndex(i),a}function sf(){let e=.5,t=.86;return of([{p:[[-.5,0,e],[e,0,e],[e,t,e],[-.5,t,e]],n:[0,0,1],part:0},{p:[[e,0,-.5],[-.5,0,-.5],[-.5,t,-.5],[e,t,-.5]],n:[0,0,-1],part:0},{p:[[e,0,e],[e,0,-.5],[e,t,-.5],[e,1,0],[e,t,e]],n:[1,0,0],part:0},{p:[[-.5,0,-.5],[-.5,0,e],[-.5,t,e],[-.5,1,0],[-.5,t,-.5]],n:[-1,0,0],part:0},{p:[[-.5,t,e],[e,t,e],[e,1,0],[-.5,1,0]],n:[0,.94,.34],part:1},{p:[[e,t,-.5],[-.5,t,-.5],[-.5,1,0],[e,1,0]],n:[0,.94,-.34],part:1}])}function cf(){let e=[0,0,0],t=[0,-1,0],n=[0],r=[];for(let[r,i,a,o]of[[.27,.86,-.25,.12],[.68,.82,.5,.78]])for(let s=0;s<5;s++){let c=(s+(a>0?.5:0))/5*6.2832,l=Math.sqrt(1-a*a);e.push(Math.cos(c)*i,r,Math.sin(c)*i),t.push(Math.cos(c)*l,a,Math.sin(c)*l),n.push(o)}e.push(0,1,0),t.push(0,1,0),n.push(1);for(let e=0;e<5;e++){let t=1+e,n=1+(e+1)%5,i=6+e,a=6+(e+1)%5;r.push(0,t,n,t,i,n,n,i,a,i,11,a)}let i=new pr;return i.setAttribute(`position`,new tr(e,3)),i.setAttribute(`normal`,new tr(t,3)),i.setAttribute(`part`,new tr(n,1)),i.setIndex(r),i}var lf={push:1,drag:1,stall:1,yaw:0,bank:0,nose:0,brake:1,lock:0,auto:0,steer:1,free:1,pusher:!0,flaps:!0,wheels:!0,rev:1},uf=9.80665,df=class{look;la=0;lo=0;alt=0;v=0;gam=0;hdg=0;bank=0;pitch=0;thr=0;pow=0;ground=!0;gear=1;flap=.4;brake=0;spoil=0;agl=0;vs=0;n=1;slow=!1;stalled=!1;under={h:0,water:!1,ap:null,rw:null,cross:0,along:0};hold=0;stickX=0;stickY=0;yaw=0;dead=null;rolled=0;rev=0;onTouch=()=>void 0;S=jd;boost=1;load=1;help=lf;gearHand=null;flapHand=null;leaving=!0;lift=0;wheels=1;constructor(e){this.look=e}get sigma(){return Math.exp(-Math.max(0,this.alt)/9300)}get ias(){return this.v*Math.sqrt(this.sigma)}get stallAt(){return(71-17*this.flap)*this.S.k*this.help.stall}get flaps(){return this.flapHand??(this.leaving?Math.min(.5,this.flap):this.flap)}onRunway(e,t=Math.min(70,e.len*.04)){let[n,r]=gu(e.la),i=Math.cos(e.hdg*K),a=Math.sin(e.hdg*K);this.la=e.la+i*t/n,this.lo=e.lo+a*t/r,this.alt=e.ap.e,this.v=0,this.gam=0,this.hdg=e.hdg,this.bank=0,this.pitch=0,this.thr=this.pow=0,this.hold=0,this.ground=!0,this.gear=this.wheels=1,this.flap=.4,this.gearHand=this.flapHand=null,this.brake=0,this.spoil=0,this.rev=0,this.dead=null,this.rolled=0,this.lift=0,this.slow=this.stalled=!1,this.under=this.look(this.la,this.lo,this.hdg),this.agl=0,this.vs=0}onFinal(e,t){this.onRunway(e,-t),this.alt=e.ap.e+Wu(e,t),this.v=74*this.S.k,this.gam=-3*K,this.ground=this.leaving=!1,this.flap=1,this.gear=1,this.pow=this.thr=.36,this.hold=this.S.go[4],this.pitch=3*K,this.agl=this.alt-e.ap.e}onWay(e,t,n,r){this.la=e,this.lo=t,this.alt=n,this.hdg=r,this.gam=this.bank=this.vs=0,this.pitch=.03,this.hold=this.S.go[0],this.v=this.hold/Math.sqrt(this.sigma),this.pow=this.thr=.6,this.ground=this.leaving=!1,this.gear=this.wheels=this.flap=0,this.gearHand=this.flapHand=null,this.brake=this.spoil=this.rev=this.rolled=this.lift=0,this.dead=null,this.slow=this.stalled=!1,this.under=this.look(e,t,r),this.agl=n-this.under.h}step(e,t,n){if(this.dead)return;let r=this.S,i=this.help,a=this.sigma,o=Math.sqrt(a),s=this.v*o,c=s/r.k;if(this.under=this.look(this.la,this.lo,this.hdg),this.agl=this.alt-this.under.h,this.hold){let t=Math.max(.35,i.push),n=q(.34/t+(this.hold-s)/r.k*.085+Math.sin(this.gam)*3.1/(r.push*t),0,1);this.thr+=q(n-this.thr,-e*.7,e*.7)}this.pow+=q(this.thr-this.pow,-e/3.2,e/2.6),this.ground?this.wheels=1:this.agl>45&&this.gam>.01&&c>76?this.wheels=0:this.agl<620&&c<104&&this.gam<.005&&(this.wheels=1),(this.ground||this.gearHand===this.wheels||this.agl<170&&this.vs<0&&this.wheels)&&(this.gearHand=null),(i.wheels||(this.gearHand??this.wheels)>this.gear)&&(this.gear=this.gearHand??this.wheels);let l=this.ground&&this.v<60&&!this.rolled?.4:q((112-c)/36,0,1);(this.ground?i===lf||this.rolled>0&&this.v>20:this.flapHand!==null&&Math.abs(this.flapHand-l)<.12)&&(this.flapHand=null),this.ground?this.leaving=!this.rolled:(l<.02||this.agl<620&&c<104&&this.gam<-1.2*K)&&(this.leaving=!1),i.flaps&&(this.flap=this.flapHand===null?l:this.leaving?q(l,this.flapHand,this.flapHand+.4):this.flapHand);let u=Math.max(+!!t.brake,i.lock,i.auto);this.brake+=q(u-this.brake,-e*3,e*3),this.rev+=q((this.ground&&this.rolled&&this.brake>.4&&s>29*r.k?i.rev:0)-this.rev,-e/2.2,e/1.3);let d=this.ground?+!!this.rolled:Math.max(this.brake,this.hold&&this.thr<.06&&this.agl>25?q((s-this.hold-2)/9,0,1):0);this.spoil+=q(d-this.spoil,-e*.9,e*.9);let f=this.stallAt,p=(s/f)**2,m=231e-7*c*c*(1+.75*this.flap+.55*this.gear)*i.drag+1.05*this.spoil*Math.min(1.8,(c/95)**2),h=Math.max(0,c-176)*.09+Math.max(0,this.v-r.max*(.7+.3*this.boost))*.12,g=3.25*r.push*i.push*this.boost*this.load*a**.72*(this.pow*.98+.02)*(1-r.fade*Math.min(1,this.v/r.at));if(this.ground)this.rollOnGround(e,t,n,s,f,g-m);else{let a=t.y*i.free+i.nose,o=(n?n.bank:t.x*48*K)*i.free+i.bank,l=(n?14:26*r.roll)*K*q(c/75,.35,1);this.bank+=q((o-this.bank)*2.2,-l,l)*e;let u=Math.cos(this.bank),d=Math.cos(this.gam)/Math.max(.35,u),_=n?d+q((n.gam-this.gam)*this.v/uf/1.6,-.45,.45)*i.free:d+a*(a>0?.62:.55);!n&&Math.abs(a)<.03&&this.gam>14*K&&(_-=.12);let v=1.16;this.slow=s<f*1.12&&this.agl>12,i.pusher&&s<f*v&&this.gam>-7*K&&(_=Math.min(_,d-(v-s/f)*1.6)),this.stalled=_>p,_=q(_,-.4,Math.min(2.3,p)),this.n+=q(_-this.n,-e*2.2*r.lift,e*2.2*r.lift);let y=3388*this.n*this.n/Math.max(900,c*c);this.v=Math.max(20,this.v+(g-m-y-h-uf*Math.sin(this.gam))*e),this.gam+=uf/this.v*(this.n*u-Math.cos(this.gam))*e,this.gam=q(this.gam,-38*K,26*K);let b=uf*this.n*Math.sin(this.bank)/(this.v*Math.cos(this.gam));this.hdg=(this.hdg+b*e/K+i.yaw*e+360)%360;let x=(-1.2+12*this.n*(f/Math.max(40*r.k,s))**2*(1-.32*this.flap))*K;this.pitch+=(this.gam+q(x,-4*K,14*K)-this.pitch)*Math.min(1,e*2.6),this.vs=this.v*Math.sin(this.gam),this.alt+=this.vs*e,this.move(this.v*Math.cos(this.gam)*e),this.under=this.look(this.la,this.lo,this.hdg),this.agl=this.alt-this.under.h,this.agl<=0&&this.arrive()}this.stickX+=q((n?q((n.bank-this.bank)*3,-1,1):t.x)*i.free-this.stickX,-e*5,e*5),this.stickY+=q((n?q((n.gam-this.gam)*9,-1,1):t.y)*i.free-this.stickY,-e*5,e*5)}rollOnGround(e,t,n,r,i,a){let o=this.help,s=this.under,c=!!s.rw||!!(s.ap&&Math.abs(s.cross)<900),l=s.rw?.16:c?.55:1.5,u=s.rw?s.rw.len-s.along:0,d=this.rolled&&s.rw?q(this.v*this.v/(2*Math.max(20,u-45)),2.9,8):2.9;!this.rolled&&s.rw&&a>0&&(a*=s.rw.len<1400?q(944*this.S.k**2/Math.max(200,s.rw.len-380),1,4.2):1),!this.rolled&&a>0&&(a*=1.3);let f=a-(this.v>.1?l:0)-this.brake*(this.v>.1?d*o.brake:0)+(this.v<.3&&this.thr<.04?-1:0);this.brake>.5&&(f-=Math.max(0,a)*.9),this.v=Math.max(0,this.v+f*e);let p=n?q(n.bank/(20*K),-1,1):t.x,m=Math.min(16,95/Math.max(3,this.v))*Tu(.2,4,this.v);this.yaw+=(p*m*o.steer+o.yaw*Tu(4,30,this.v)-this.yaw)*Math.min(1,e*4),this.hdg=(this.hdg+this.yaw*e+360)%360,this.bank+=(0-this.bank)*Math.min(1,e*4);let h=(n?+(n.gam>.02):t.y)*o.free,g=Tu(i*.98,i*1.1,r),_=h>.05?11*K*h*g:h<-.05?-.5*K:(this.rolled,0);if(this.pitch+=q(_-this.pitch,-e*3.4*K,e*3.6*K),this.gam=0,this.vs=0,this.n=1,this.slow=!1,this.stalled=!1,this.alt=s.h,this.move(this.v*e),this.pitch>5.2*K&&r>i*1.03?this.lift+=e:this.lift=0,this.lift>.25){this.ground=!1,this.rolled=0,this.lift=0,this.gam=.9*K,this.n=1.08;return}let v=this.look(this.la,this.lo,this.hdg);v.water?this.dead=`water`:this.v>25&&!c&&v.h-s.h>this.v*e*.18&&(this.dead=`ground`),this.agl=0}move(e){let[t,n]=gu(this.la),r=e/(1+this.alt/6371e3);this.la+=Math.cos(this.hdg*K)*r/t,this.lo+=Math.sin(this.hdg*K)*r/n}arrive(){let e=this.under,t=this.vs;if(this.alt=e.h,e.water){this.dead=`water`;return}let n=!!e.ap;if(t<-5.6||Math.abs(this.bank)>17*K||!n&&(this.v>92*this.S.k||t<-3.5)){this.dead=t<-5.6&&n?`hard`:`ground`;return}let r=t<-2.6;if(this.onTouch({vs:t,cross:e.cross,along:e.along,onRunway:!!e.rw,bounce:r,ap:e.ap,rw:e.rw}),r){this.gam=.35*Math.abs(this.gam),this.vs=this.v*Math.sin(this.gam),this.alt+=.15,this.n=.9;return}this.ground=!0,this.rolled=1,this.gam=0,this.hold=0}};function ff(e,t,n=()=>null){let r=[],i=1e9,a=1e9;return(o,s,c)=>{(Math.abs(o-i)>.02||Math.abs(s-a)>.03)&&(r=e.filter(e=>Math.abs(e.la-o)<.11&&Math.abs(e.lo-s)<.17),i=o,a=s);let l=null,u=1e9;for(let e of r){let[t,n]=gu(e.la);for(let r of e.rw){let i=(s-r.lo1)*n,a=(o-r.la1)*t,d=r.hdg*K,f=i*Math.sin(d)+a*Math.cos(d),p=i*Math.cos(d)-a*Math.sin(d),m=Math.max(0,-f,f-r.len),h=Math.hypot(p,m);if(h<(e.plan?950:330)&&h<u){u=h;let t=Math.abs(Eu(c,r.hdg))>90,n=Math.abs(p)<r.w/2+4&&m<60;l={h:e.e,water:!1,ap:e,rw:n?r:null,cross:t?-p:p,along:t?r.len-f:f}}}}if(l)return l;let d=t(o,s);return{h:Math.max(0,d),water:n(o,s)??d<.35,ap:null,rw:null,cross:0,along:0}}}var pf=class e{f;height;on=!1;dest=null;end=null;left=0;cruise=3e3;brake=!1;phase=`climb`;course=0;goal=0;lat=`nav`;ver=`path`;set={hdg:0,alt:0,vs:0,ias:0,kt:0};held=0;byAlt=!1;join=!1;safe=!0;hdg=0;alt=0;leg=0;side=1;flare=null;seen={la:99,lo:0,hdg:0,far:0,top:0,by:0,need:-1};rim=0;rimOf=``;lean=0;constructor(e,t){this.f=e,this.height=t}setDest(e){if(this.dest=e,this.end=null,this.leg=0,this.plain(),e){let t=xu(this.f.la,this.f.lo,e.la,e.lo).d;this.left=t;let n=304.8,r=Math.min(t<6e4?6:t<13e4?12:t<26e4?20:t<45e4?29:39,Math.floor(this.f.S.top/n)),i=xu(this.f.la,this.f.lo,e.la,e.lo).b<180;this.cruise=Math.max(r-(i===(r%2==1)?0:1)+(r<7&&i?2:0),Math.ceil((e.e+1500)/n))*n,this.choose()}}plain(){this.lat=`nav`,this.ver=`path`,this.byAlt=this.join=!1,this.set.kt=0}engage(e=!1){this.on=!0,e||this.plain(),this.hdg=this.f.hdg,this.alt=Math.max(this.f.alt,this.f.under.h+700),this.leg=0,this.brake=!1,this.flare=null,this.seen.la=99,this.seen.by=0}static line(e,t,n){let[r,i]=gu((e.la+t)/2),a=(t-e.la)*r,o=(n-e.lo)*i,s=e.hdg*K;return{s:-(a*Math.cos(s)+o*Math.sin(s)),x:o*Math.cos(s)-a*Math.sin(s)}}static start(e,t){let n=Math.max(...e.rw.map(e=>e.len)),r=Uu(e).filter(e=>e.len>=n*.86),i=r[0],a=-1e9;for(let n of r){let[r,o]=gu(n.la),s=n.hdg*K,c=0;for(let i=n.len+900;i<16e3;i+=700)c=Math.max(c,t(n.la+Math.cos(s)*i/r,n.lo+Math.sin(s)*i/o)-e.e-(i-n.len)*.06);let l=-c+(e.id===`LTFM`?Math.cos((n.hdg-170)*K)*30:0)+n.len/500;l>a&&(a=l,i=n)}return i}choose(){let e=this.dest,t=xu(e.la,e.lo,this.f.la,this.f.lo).b,n=-1e9,r=Math.max(...e.rw.map(e=>e.len));for(let i of Uu(e)){if(i.len<Math.min(1500,r)||i.rw.soft&&e.rw.some(e=>!e.soft))continue;let a=-(i.way?i.way.reduce((e,t,n)=>Math.max(e,t-15-(n+1)*26.2),0)+Math.max(0,i.way[0]-60)*9:0)*.3+i.len/60-Math.abs(Eu(t,(i.hdg+180)%360))*.35;a>n&&(n=a,this.end=i)}this.end??=Uu(e)[0]}step(t){let n=this.f;if(this.brake=!1,this.lat===`hdg`&&this.join&&this.beam()&&(this.plain(),this.leg=2),this.lat===`hdg`||!this.dest||!this.end){let e=this.lat===`hdg`,r=e?this.set.hdg:this.hdg,i=n.ground||e&&!this.safe?0:this.look(r,2e4),a=this.dest;return a&&(this.left=xu(n.la,n.lo,a.la,a.lo).d),e&&(this.phase=this.ver===`alt`?`cruise`:`climb`),this.steer((r+i+360)%360,n.ground?this.alt:Math.max(this.alt,this.seen.top+450),a?this.pace(Math.max(13e3,this.left)):n.alt>3500?0:128*n.S.k,t)}let r=this.end,i=this.dest,{s:a,x:o}=e.line(r,n.la,n.lo),s=Math.hypot(a,o),[c,l]=gu(r.la),u=r.hdg*K,d=(e,t)=>[r.la-Math.cos(u)*e/c-Math.sin(u)*t/c,r.lo-Math.sin(u)*e/l+Math.cos(u)*t/l];if(this.leg===0&&s<6e4&&(this.side=o>=0?1:-1,this.leg=a>0&&Math.abs(o)<a*.14+150&&Math.abs(Eu(n.hdg,r.hdg))<35&&n.alt-i.e<Wu(r,a)+a*.02+260?3:1),this.leg===1){let e=d(21500,this.side*7500),i=xu(n.la,n.lo,e[0],e[1]),s=r.ap.id+r.name+this.side;if(this.rimOf!==s){this.rimOf=s,this.rim=0;for(let e=0;e<=12;e++)for(let t of[-900,0,900]){let n=d(23500-e*800,q(1.15-e/9,0,1)*this.side*7500+t);this.rim=Math.max(this.rim,this.height(n[0],n[1]))}}if((i.d<4e3||a>17e3&&Math.abs(o)<(a-16500)*.85+3500)&&(this.leg=2),this.left=Math.max(i.d+24500,24500),this.leg===1)return this.go(i.b,t,i.d+6e3,2e4,i.d-1500,(r.hdg-this.side*40+360)%360)}if(this.leg===2||this.leg===3){this.left=Math.max(0,a)+Math.min(6e3,Math.abs(o)*.7);let e=q(o/(this.leg===3?22:75),-48,48);if(Math.abs(o)<900&&(this.leg=3),!this.flare&&!n.ground&&a<1500&&a>-1500&&n.alt-i.e-Wu(r,a)>45+Math.max(0,a)*.05)return this.leg=1,this.left=3e4,this.steer(r.hdg,i.e+900,100*n.S.k,t);let s=this.leg===3&&Math.abs(o)<300?q(o/(n.agl<220?9:14),-12,12):e;return this.go((r.hdg-s+360)%360,t,a>20500?Math.min(26e3,a-19e3):this.leg===2?8e3:Math.abs(o)<200?0:5e3,a,Math.abs(o)/Math.max(.17,Math.abs(Math.sin(s*K))),r.hdg)}let f=d(2e4,0),p=xu(n.la,n.lo,f[0],f[1]);return this.left=p.d+2e4,this.go(p.b,t,Math.min(26e3,p.d+5e3))}beam(){let t=this.f,n=this.end;if(!this.dest||!n||t.ground)return!1;let{s:r,x:i}=e.line(n,t.la,t.lo),a=Math.abs(Eu(t.hdg,n.hdg));return r>2500&&r<32e3&&a<115&&Math.abs(i)<500+t.v*16*Math.sin(Math.min(90,a)*K)}pace(e){let t=this.f.S.go;return e>75e3?t[0]*(.7+.3*this.f.boost):e>42e3?t[1]:e>23e3?t[2]:e>12500?t[3]:t[4]}go(e,t,n,r=2e4,i=1e9,a=e){let o=this.f,s=this.dest,c=this.left,l=this.end,u=this.byAlt?this.set.alt:this.cruise;if(o.ground)return this.phase=`landed`,this.brake=o.rolled>0,o.thr=0,o.hold=0,{bank:q(Eu(o.hdg,e)*.12,-1,1)*20*K,gam:0};let d=Math.min(c,21e3),f=this.leg>=2?Math.min(d,r):d,p=s.e+Wu(l,f)+Math.max(0,c-Math.max(0,f))*.0524,m=f>200?(Wu(l,f)-Wu(l,f-200))/200:.0524,h=Math.min(u,p),g=e;if(n){let t=this.look(e,n,i,a);this.leg<2&&(g=(e+t+360)%360),h=Math.max(h,this.seen.top+(this.leg<2?650:this.leg===3&&r<20500?130:300)),(this.leg===2||this.leg===1&&n<17e3)&&(h=Math.max(h,this.rim+300))}let _=p<u+60&&c<26e4,v=this.pace(c);if(this.phase=c<16e3?`final`:_?`approach`:o.alt<u-250?`climb`:`cruise`,this.phase===`final`&&this.leg>=2&&this.ver===`path`){let n=o.alt-s.e,i=Math.max(.0524,-o.gam);if(!this.flare&&n<13*(i/.0524)**1.35*(o.v/72)&&r<1500&&(this.flare=[n,i]),this.flare){o.hold=0,o.thr=Math.max(0,o.thr-t*.5);let[r,i]=this.flare;return{bank:q(Eu(o.hdg,e)*.03,-.06,.06),gam:-q(.0095+(i-.0095)*n/r,.0095,i)}}return h>p?this.steer(e,h,v,t):this.steer(e,p,v,t,-m)}return this.steer(g,h,v,t,_&&h===p?-(this.leg>=2?m:.0524):0)}ground(e,t,n=1e9,r=e){let i=this.f,[a,o]=gu(i.la),s=700/Math.max(1200,i.v*i.v/4.6)/K,c=i.la,l=i.lo,u=i.hdg,d=this.height(c,l),f=-1;for(let p=700;p<=t;p+=700){u+=q(Eu(u,p>n?r:e),-s,s);let t=Math.cos(u*K),m=Math.sin(u*K);c+=t*700/a,l+=m*700/o;let h=Math.max(this.height(c,l),this.height(c-m*600/a,l+t*600/o),this.height(c+m*600/a,l-t*600/o));d=Math.max(d,h),f=Math.max(f,(h+q(p*.05,30,250)-i.alt)/p)}return[f,d]}look(e,t,n=1e9,r=e){let i=this.f,a=this.seen,[o,s]=gu(i.la);if(Math.hypot((i.la-a.la)*o,(i.lo-a.lo)*s)<250&&Math.abs(Eu(a.hdg,e))<3&&Math.abs(a.far-t)<1500)return a.by;let[c,l]=this.ground(e,t,n,r),u=0;if(c>(a.by?.05:.08)){let n=a.by<0?-1:1;for(let r of[25,50,75,100,130,165]){for(let i of[n,-n]){let n=this.ground((e+r*i+360)%360,t);n[0]<c-.01&&([c,l]=n,u=r*i)}if(c<.06)break}}return a.la=i.la,a.lo=i.lo,a.hdg=e,a.far=t,a.top=l,a.by=u,a.need=c,u}steer(e,t,n,r,i=0){let a=this.f,o=a.ias,s=Eu(a.hdg,e),c=this.set,l=a.S.k;if(this.phase===`final`&&(c.kt=0),c.kt&&(n=Math.max(c.kt/1.943844,a.stallAt*1.2)),this.ver===`path`||a.ground)this.goal=t;else{let n=this.safe?Math.max(this.seen.top,a.under.h)+300:a.under.h+150,u=Math.max(c.alt,n),d=Math.max(20,Math.abs(a.vs)*5),f=this.ver===`vs`,p=f?c.vs>0:u>a.alt;if(i=0,this.ver!==`alt`&&(Math.abs(u-a.alt)<d||!p&&a.alt<n+d||p&&a.alt>a.S.top+20)&&(f||(c.kt=Math.round(c.ias*1.943844)),this.ver=`alt`,this.held=Math.abs(u-a.alt)<d?u:a.alt),this.goal=u,this.ver===`alt`)t=this.goal=Math.max(this.held,n);else if(f)t=a.alt,i=c.vs/Math.max(40,a.v);else{let t=(o-c.ias)/l;return a.hold=0,a.thr+=q((p?.92:.1)-a.thr,-r*.4,r*.4),this.lean=q(this.lean+t*.0011*r,p?-.02:-.12,p?.2:.02),this.course=e,{bank:q(s*.1,-1,1)*27*K,gam:q(this.lean+t*.009,p?0:-.13,p?.2:0)}}}this.lean=a.gam,this.course=e,a.hold=n||Math.max(118*l,o);let u=i+q((t-a.alt)/Math.max(i?700:1200,a.v*(i?7:11)),i&&a.alt-t>120?-.17-i:i<-.07?-.05:-.06,.24),d=Math.max(a.stallAt*1.3,Math.min(n*.88,118*l)),f=t>a.alt+60?Math.max(1-Tu(200,800,a.agl),Tu(.03,.07,this.seen.need)):0,p=o-wu(d,Math.min(d,a.stallAt*1.24),f);return u=Math.min(u,q(.02+p/l*.011,-.03,.2)),a.agl<120&&i===0&&this.ver===`path`&&(u=Math.max(u,.05)),{bank:q(s*.1,-1,1)*(a.agl<150?15:27)*K,gam:u}}},mf=(new URLSearchParams(location.search).get(`lang`)||navigator.language||`en`).toLowerCase().startsWith(`tr`)?`tr`:`en`,hf={trial:[`TRIAL`,`DENEME`],speed:[`Speed`,`Hız`],alt:[`Altitude`,`Yükseklik`],power:[`Power`,`Güç`],brake:[`Brake`,`Fren`],map:[`Map`,`Harita`],view:[`View`,`Görüş`],time:[`Fast`,`Hızlı`],pilot:[`Autopilot`,`Otopilot`],menu:[`Settings`,`Ayarlar`],flyTo:[`Fly there`,`Buraya uç`],startAt:[`Take off here`,`Buradan kalk`],landAt:[`Practise landing`,`İniş dene`],close:[`Close`,`Kapat`],from:[`From`,`Kalkış`],to:[`To`,`Varış`],pickAirport:[`Tap an airport`,`Bir havaalanına dokun`],search:[`Search airport or city`,`Havaalanı ya da şehir ara`],hintPowerK:[`Hold E for full power`,`Tam güç için E tuşunu basılı tut`],hintHeld:[`Something still holds the plane. Press “Do it for me”`,`Uçağı tutan bir şey var. “Benim yerime yap”a bas`],hintDead:[`Both engines are off. Press “Do it for me”`,`İki motor da kapalı. “Benim yerime yap”a bas`],hintPowerT:[`Push the power lever all the way up`,`Güç kolunu sonuna kadar yukarı it`],hintRoll:[`Stay on the centre line`,`Pistin ortasında kal`],hintLiftK:[`Pull up now: S or ↓`,`Şimdi havalan: S ya da ↓`],hintLiftT:[`Pull the stick down to lift off`,`Kolu aşağı çek, havalan`],hintLiftUpK:[`Pull up now: W or ↑`,`Şimdi havalan: W ya da ↑`],hintLiftUpT:[`Push the stick up to lift off`,`Kolu yukarı it, havalan`],hintFlying:[`You are flying! Open the map to pick where to go`,`Uçuyorsun! Gideceğin yeri haritadan seç`],hintDest:[`Autopilot + Fast gets you there sooner`,`Otopilot'a, sonra Hızlı'ya bas, çabuk var`],hintGates:[`Fly through the gates down to the runway`,`Kapıların içinden geçerek piste in`],hintYoursK:[`Press an arrow key to land it yourself`,`Kendin indirmek için ok tuşuna bas`],hintYoursT:[`Touch the stick to land it yourself`,`Kendin indirmek için kola dokun`],hintFlare:[`Power off, nose up gently`,`Gücü kes, burnu hafifçe kaldır`],hintSink:[`Too high: power off, let it sink`,`Yüksektesin: gücü kes, yavaşça alçal`],hintAround:[`The runway is behind you: Autopilot comes round again`,`Pist geride kaldı: Otopilot'a bas, bir daha gelsin`],hintBrakeK:[`Hold Space to brake`,`Durmak için Boşluk tuşunu basılı tut`],hintBrakeT:[`Hold Brake to stop`,`Durmak için Fren'i basılı tut`],stall:[`TOO SLOW — nose down, add power`,`ÇOK YAVAŞ — burnu indir, güç ver`],pullUp:[`PULL UP`,`YÜKSEL`],apOn:[`Autopilot is flying`,`Otopilot uçuruyor`],apOff:[`Autopilot off`,`Otopilot kapalı`],apNeed:[`Pick where to go on the map first`,`Önce haritadan gideceğin yeri seç`],apAir:[`Take off first`,`Önce havalan`],fastAir:[`You can speed up after take-off`,`Kalkıştan sonra hızlandırabilirsin`],fastSoon:[`Time speeds up once you climb a bit`,`Biraz yükselince hızlanacak`],hintViewK:[`Press View (C) to sit in the cockpit`,`Kokpite oturmak için Görüş'e bas (C)`],hintViewT:[`Tap View to sit in the cockpit`,`Kokpite oturmak için Görüş'e dokun`],hintSeatK:[`Drag to look around, click a screen to lean closer`,`Çevrene bakmak için sürükle, yaklaşmak için bir ekrana tıkla`],hintSeatT:[`Drag to look around, tap a screen to lean closer`,`Çevrene bakmak için sürükle, yaklaşmak için bir ekrana dokun`],gearUp:[`Gear up`,`Tekerlekler toplanıyor`],gearDown:[`Gear down`,`Tekerlekler açılıyor`],flapsAt:[`Flaps {0}`,`Flaplar {0}`],athOn:[`The engines hold {0} knots`,`Motorlar hızı {0} knotta tutuyor`],athOff:[`The power lever is yours again`,`Güç kolu yine sende`],radio:[`Tower radio`,`Kule telsizi`],roger:[`Roger`,`Anlaşıldı`],you:[`You`,`Sen`],mate:[`Copilot`,`Yardımcı pilot`],keyRadio:[`T`,`T`],keyRadioT:[`Answer the tower`,`Kuleye cevap ver`],yourCalls:[`Calls you answered`,`Cevapladığın çağrılar`],crash:[`The plane hit the ground`,`Uçak yere çarptı`],crashWater:[`The plane hit the water`,`Uçak suya düştü`],crashHard:[`The landing was too hard`,`İniş çok sertti`],again:[`Try again`,`Yeniden dene`],againJob:[`Nothing is lost: you start this flight again.`,`Bir şey kaybetmedin: bu uçuşa yeniden başlarsın.`],againNear:[`You start again just before the runway. This landing brings no bonus.`,`Pistin hemen önünden yeniden başlarsın. Bu inişin ek parası yok.`],landed:[`Landed`,`İndin`],landedAt:[`Welcome to {0}`,`{0} — hoş geldin`],perfect:[`Butter-soft landing!`,`Pamuk gibi iniş!`],good:[`Good landing`,`Güzel iniş`],rough:[`Rough landing`,`Sert iniş`],touch:[`Touchdown speed`,`Yere değme hızı`],centre:[`Off the centre line`,`Pist ortasından uzaklık`],offRunway:[`Off the runway`,`Pist dışı`],next:[`Next flight`,`Sonraki uçuş`],stay:[`Stay here`,`Burada kal`],quality:[`Picture`,`Görüntü`],qAuto:[`Auto`,`Otomatik`],qHigh:[`High`,`Yüksek`],qMid:[`Medium`,`Orta`],qLow:[`Low`,`Düşük`],qMin:[`Very low`,`Çok düşük`],fps:[`Frame limit`,`FPS sınırı`],none:[`None`,`Yok`],sound:[`Sound`,`Ses`],on:[`On`,`Açık`],off:[`Off`,`Kapalı`],units:[`Units`,`Birim`],metric:[`km/h, metres`,`km/sa, metre`],aviation:[`knots, feet`,`knot, fit`],stick:[`Nose up`,`Burun yukarı`],stickReal:[`Pull (S / ↓)`,`Çekince (S / ↓)`],stickEasy:[`Push (W / ↑)`,`İtince (W / ↑)`],names:[`Place names`,`Yer adları`],keys:[`Keys`,`Tuşlar`],keyFly:[`W A S D / arrows`,`W A S D / oklar`],keyFlyT:[`fly`,`uçağı yönet`],keyPow:[`E / Q`,`E / Q`],keyPowT:[`power up / down`,`gücü artır / azalt`],keyBrk:[`Space`,`Boşluk`],keyBrkT:[`brake`,`fren`],keyMap:[`M`,`M`],keyView:[`C`,`C`],keyFast:[`F`,`F`],keyAp:[`P`,`P`],keyOffice:[`J`,`J`],keySkip:[`V`,`V`],credits:[`Credits`,`Kaynaklar`],crMap:[`Satellite map`,`Uydu haritası`],oldTitle:[`Please update your browser`,`Tarayıcınızı güncelleyin`],oldText:[`This browser is too old to show the map. Update it (on an iPhone: iOS 16 or later) and open the game again.`,`Bu tarayıcı haritayı gösteremeyecek kadar eski. Güncelleyin (iPhone'da iOS 16 ve üstü), sonra oyunu yeniden açın.`],crPlans:[`Airports`,`Havaalanları`],crHeight:[`Mountains`,`Dağlar`],crNames:[`Borders and towns`,`Sınırlar ve şehirler`],crSounds:[`Sounds and voices`,`Sesler ve konuşmalar`],passport:[`Passport`,`Pasaport`],level:[`Level {0}`,`Seviye {0}`],rank1:[`Trainee pilot`,`Aday pilot`],rank2:[`First officer`,`İkinci pilot`],rank3:[`Captain`,`Kaptan`],rank4:[`Senior captain`,`Kıdemli kaptan`],rank5:[`Fleet captain`,`Filo kaptanı`],rank6:[`Chief captain`,`Baş kaptan`],rank7:[`Legend`,`Efsane`],lands:[`Countries`,`Ülke`],fields:[`Airports`,`Havaalanı`],flightsN:[`Flights`,`Uçuş`],distance:[`Distance`,`Yol`],softest:[`Softest landing`,`En yumuşak iniş`],aces:[`Three-star landings`,`Üç yıldızlı iniş`],opensAt:[`Level {0} opens {1}`,`{0}. seviyede {1} açılır`],nQuick:[`urgent flights`,`acil uçuşlar`],nCargo:[`cargo flights`,`yük uçuşları`],nVip:[`delegations`,`özel heyetler`],office:[`Office`,`Ofis`],week:[`Week {0}`,`{0}. hafta`],cash:[`Cash`,`Kasa`],lastWeek:[`Last week`,`Geçen hafta`],fame:[`Fame`,`Ün`],fameWhat:[`The better your airline is known, the more people want to fly with it: 10 points more bring about {0} more a week. Punctual weeks, whole flights of your own, soft landings, new routes and new countries make it known. Late flights, far too dear tickets and a check put off cost fame.`,`Şirketin ne kadar tanınırsa o kadar çok kişi seninle uçmak ister: 10 puan fazlası haftada yaklaşık {0} fazla getirir. Zamanında uçulan haftalar, baştan sona kendi uçtuğun uçuşlar, yumuşak inişler, yeni hatlar ve yeni ülkeler ün kazandırır. Geciken uçuşlar, çok pahalı biletler ve ertelenen bakım ün kaybettirir.`],tPlan:[`Plan`,`Plan`],tPlanes:[`Planes`,`Uçaklar`],tAccount:[`Account`,`Hesap`],ok:[`OK`,`Tamam`],planOf:[`Plan for week {0}`,`{0}. haftanın planı`],tipPrice:[`Move the price: too high and seats stay empty, too low and you earn little. Nobody knows exactly how many people will come; the more you fly somewhere, the better you know it.`,`Fiyatı kaydır: pahalı olursa koltuk boş kalır, ucuz olursa az kazanırsın. Kaç kişinin geleceğini kimse tam bilemez; bir yere uçtukça orayı tanırsın.`],auto:[`Set it for me`,`Benim yerime ayarla`],autoOn:[`Automatic ✓`,`Otomatik ✓`],autoWhat:[`A safe, ordinary plan, made anew every week. It does not read the news.`,`Güvenli, sıradan bir plan; her hafta yenilenir. Haberlere bakmaz.`],tightPlan:[`Tight: some flights will be late, and that costs money and fame.`,`Plan sıkışık: bazı uçuşlar gecikir, bu hem para hem ün kaybettirir.`],news:[`News`,`Haberler`],moreNews:[`{0} more`,`{0} haber daha`],lessNews:[`Show less`,`Daha az göster`],sFair:[`trade fair`,`fuar`],sFeast:[`festival`,`festival`],sMatch:[`big match`,`büyük maç`],sMeet:[`congress`,`kongre`],sHoliday:[`school holidays`,`okul tatili`],sStrike:[`strike at the airport`,`havaalanında grev`],sWorks:[`runway works`,`pist onarımı`],sCut:[`a rival sells cheaply`,`rakip fiyat kırıyor`],sGone:[`one rival fewer`,`bir rakip eksik`],sComes:[`a new rival`,`yeni rakip`],sTip:[`more passengers than you would think`,`yolcu sanılandan çok`],sDearer:[`Fuel gets dearer`,`Yakıt pahalanıyor`],sCheaper:[`Fuel gets cheaper`,`Yakıt ucuzluyor`],yours:[`your route`,`senin hattın`],moreFly:[`{0}% more people want to fly`,`Uçmak isteyen %{0} fazla`],fewerFly:[`{0}% fewer people want to fly`,`Uçmak isteyen %{0} az`],faresFall:[`People expect to pay {0}% less there`,`Yolcu orada %{0} ucuz bilet bekliyor`],toRival:[`About {0}% of the passengers go with it; cheap tickets drive it away`,`Yolcunun %{0} kadarı ona gider; ucuz bilet onu kaçırır`],worthTry:[`Nobody serves it well: worth a route`,`İyi uçan yok: hat açmaya değer`],worthMore:[`You fly there: more flights or a higher price may pay`,`Sen uçuyorsun: seferi ya da fiyatı artırabilirsin`],byAbout:[`By about {0}%`,`Yaklaşık %{0}`],buyAhead:[`By about {0}%. You can buy ahead under Account`,`Yaklaşık %{0}. Hesap sayfasından şimdiden alabilirsin`],waitFuel:[`By about {0}%. Better not to buy ahead now`,`Yaklaşık %{0}. Şimdiden alma, bekle`],thisWeek:[`this week`,`bu hafta`],nextWeek:[`next week`,`gelecek hafta`],inWeeks:[`in {0} weeks`,`{0} hafta sonra`],moreWeeks:[`{0} more weeks`,`{0} hafta daha`],forWeeks:[`for {0} weeks`,`{0} hafta boyunca`],chooseFlight:[`Choose your flight`,`Uçuşunu seç`],startWeek:[`Start the week`,`Haftayı başlat`],crewH:[`Crews`,`Ekip`],planeH:[`Plane`,`Uçak`],ofHours:[`{0} of {1} h`,`{0} / {1} saat`],checkWeek:[`{0} is at its check for two days this week.`,`{0} bu hafta iki gün bakımda.`],addRoute:[`Add a route`,`Hat ekle`],orMap:[`Or tap an airport on the map`,`Ya da haritada bir havaalanına dokun`],fewRivals:[`few rivals`,`rakip az`],someRivals:[`some rivals`,`rakip orta`],manyRivals:[`many rivals`,`rakip çok`],perFlight:[`left per flight`,`uçuş başına kalan`],ticket:[`Ticket price`,`Bilet fiyatı`],usual:[`usual {0}`,`alışılmış {0}`],aboard:[`{0} passengers on {1} seats`,`{1} koltuğa {0} yolcu`],leaving:[`a flight leaves {0} to {1}`,`uçuş başına {0} ile {1} arası kalır`],losing:[`a flight loses {0} to {1}`,`uçuş başına {0} ile {1} arası zarar`],aboardFull:[`Full. {0} more people would like to come.`,`Uçak dolar. {0} kişi yer bulamaz.`],newHere:[`You do not know this route yet: fly it for a week or two and this gets more exact.`,`Bu hattı henüz tanımıyorsun: bir iki hafta uçunca tahmin daralır.`],rivalSoon:[`So dear that a rival will come if it stays like this.`,`Çok pahalı: böyle kalırsa bu hatta rakip girer.`],trips:[`times there and back`,`kez gidiş dönüş`],fewer:[`Fewer`,`Azalt`],more:[`More`,`Artır`],closeRoute:[`Close route`,`Hattı kapat`],openRoute:[`Open route`,`Hat aç`],threeRoutes:[`It has three routes already`,`Zaten üç hattı var`],tooNear:[`Too near: people take the car`,`Çok yakın: insanlar arabayla gider`],tooFar:[`Too far: the {0} flies {1} km`,`Çok uzak: {0} en çok {1} km gider`],tooShort:[`Runway too short: the {0} needs {1} m`,`Pist kısa: {0} için {1} m gerekir`],nobody:[`Hardly anybody would fly there from here`,`Buradan oraya uçmak isteyen çok az`],adviser:[`Adviser`,`Danışman`],aIdle:[`{0} has {1} hours to spare, and rent and pay go on all the same. Add flights, or leave the plan to me.`,`{0} için {1} saat boş kalıyor; kira ve maaş yine de ödeniyor. Sefer ekle ya da planı bana bırak.`],aTight:[`The plan of {0} is tight: one late flight makes the next one late, and people talk about it.`,`{0} için plan çok sıkışık: bir uçuş gecikince sıradaki de gecikir, ünün düşer.`],aHot:[`Your ticket to {0} is so dear that a rival is getting interested.`,`{0} bileti çok pahalı: böyle kalırsa bu hatta rakip girer.`],aDear:[`The ticket to {0} looks dear: too many seats will stay empty.`,`{0} bileti pahalı görünüyor: çok koltuk boş kalır.`],aCheap:[`The ticket to {0} looks cheap: people would pay more.`,`{0} bileti ucuz görünüyor: daha fazlasını ödeyecek yolcu var.`],aPoor:[`The route to {0} does not even pay for itself.`,`{0} hattı kendi masrafını çıkarmıyor.`],aCrew:[`Next: crew {1} for {0}. The same plane flies more, its rent stays the same.`,`Sıradaki adım {0} için {1}. ekip: aynı uçak daha çok uçar, kirası değişmez.`],aPlane:[`All your planes are busy. Next: plane {0}, a {1}.`,`Uçakların dolu dolu uçuyor. Sıradaki adım {0}. uçak: {1}.`],aBase:[`Your base is full. Enlarged, it holds {0} planes.`,`Üssün dolu. Büyütünce {0} uçak sığar.`],aLock:[`Fuel is {0}% cheaper than usual. Buy it now at this price for the next {1} weeks.`,`Yakıt alışılmıştan %{0} ucuz. Gelecek {1} haftanın yakıtını bu fiyattan al.`],aCheck:[`{0} flies without its check: {1}% risk of a breakdown this week.`,`{0} bakımsız uçuyor: bu hafta arıza ihtimali %{1}.`],aWait:[`Let the new plane fly for two weeks, then we look at the next step.`,`Yeni uçak iki hafta uçsun, sonra sıradaki adıma bakarız.`],aFine:[`All is well this week.`,`Bu hafta her şey yolunda.`],onceThere:[`Possible once you have {0}.`,`Kasada {0} birikince alabilirsin.`],bLower:[`Lower it: {0}`,`İndir: {0}`],bRaise:[`Raise it: {0}`,`Artır: {0}`],bLess:[`One trip less to {0}`,`{0} seferini bir azalt`],bShut:[`Close the route to {0}`,`{0} hattını kapat`],bCrew:[`Hire crew {0}: {1}`,`{0}. ekibi al: {1}`],bPlane:[`Lease the {0}: {1}`,`{0} kirala: {1}`],bBase:[`Enlarge the base: {0}`,`Üssü büyüt: {0}`],bLock:[`Buy it now`,`Şimdiden al`],bCheck:[`Check it this week`,`Bu hafta bakıma al`],flySelf:[`Fly one of them yourself`,`Birini kendin uç`],flySelfWhat:[`Extra money for a soft landing, and fame`,`Yumuşak inişe ek para, şirketine ün`],flownAgain:[`You have flown this week. One more?`,`Bu hafta uçtun. Bir tane daha?`],yourFlight:[`Your flight`,`Senin uçuşun`],firstFlight:[`Your first flight`,`İlk uçuşun`],mustFly:[`With one plane you are its pilot. The week starts after your flight.`,`Tek uçağın var, pilotu sensin. Hafta senin uçuşundan sonra başlar.`],privateFlight:[`Private flight`,`Özel uçuş`],kPax:[`{0} passengers`,`{0} yolcu`],kQuick:[`urgent, {0} passengers`,`acil, {0} yolcu`],kCargo:[`{0} t of cargo`,`{0} ton yük`],kVip:[`a delegation of {0}`,`{0} kişilik heyet`],opensFree:[`New route: opening is free`,`Yeni hat: açılışı bedava`],newLand:[`New country +{0}`,`Yeni ülke +{0}`],within:[`Within {0} min`,`{0} dk içinde`],calmNeed:[`Comfort {0}%+`,`Rahatlık %{0}+`],leftOver:[`left for you`,`sana kalan`],bonusUp:[`Land it softly yourself: up to {0} more`,`Kendin yumuşak indirirsen {0} kadar fazlası`],landOnly:[`Landing only`,`Yalnız iniş`],landTime:[`about 1.5 min`,`1,5 dk kadar`],wholeWay:[`The whole flight`,`Baştan sona`],wholeTime:[`{0} min when sped up`,`hızlandırınca {0} dk`],toPlan:[`Back to the plan`,`Plana dön`],free:[`Free flight`,`Serbest uçuş`],freeWhat:[`Anywhere on the map; it brings no money`,`Haritada istediğin yere; para kazandırmaz`],freeSub:[`Free flight: it brings no money`,`Serbest uçuş: para kazandırmaz`],aGround:[`Your flight to {0} waits on the runway.`,`{0} uçuşun pistte bekliyor.`],aFlying:[`Your plane is on its way to {0}: {1} km, {2} min to go.`,`Uçağın yolda, hedef {0}: {1} km, {2} dk kaldı.`],aFree:[`Your free flight waits for you.`,`Serbest uçuşun seni bekliyor.`],aLands:[`Landing in {0} soon: land it yourself for the bonus!`,`Az sonra iniş, {0}: ek para için kokpite dön!`],aSoon:[`Landing in {0} soon.`,`Az sonra iniş: {0}.`],handBack:[`Leave it to the crew`,`Ekibe bırak`],giveUp:[`Give up the flight`,`Uçuştan vazgeç`],toCockpit2:[`Back to the cockpit`,`Kokpite dön`],flying:[`Week {0} is under way`,`{0}. hafta sürüyor`],days:[`Mon Tue Wed Thu Fri Sat Sun`,`Pzt Sal Çar Per Cum Cmt Paz`],longDays:[`Monday Tuesday Wednesday Thursday Friday Saturday Sunday`,`Pazartesi Salı Çarşamba Perşembe Cuma Cumartesi Pazar`],ofFlights:[`{0} of {1} flights`,`{0} / {1} uçuş`],onWay:[`on its way to {0}`,`yolda, hedef {0}`],onBack:[`on its way back from {0}`,`{0} dönüşünde`],atCheck:[`at its check`,`bakımda`],noRoute:[`no route yet`,`hattı yok`],income:[`Income`,`Gelir`],costs:[`Costs`,`Gider`],tapPlane:[`Tap a plane to sit in its cockpit`,`Bir uçağına dokun, kokpitine otur`],toCockpit:[`Into the cockpit`,`Kokpite geç`],finishWeek:[`Finish the week`,`Haftayı bitir`],calls:[`{0} is calling`,`{0} seni arıyor`],cEngine:[`An engine runs weakly. The captain would like you to land in {0}.`,`Motorlardan biri zayıf çalışıyor. Kaptan, {0} inişini senin yapmanı istiyor.`],cIll:[`A passenger is ill. The captain would like you to land in {0}, quickly.`,`Bir yolcu hastalandı. Kaptan, {0} inişini senin hızlıca yapmanı istiyor.`],cFog:[`Thick mist lies over {0}. The captain would like you to land there.`,`{0} üzerinde yoğun sis var. Kaptan, inişi senin yapmanı istiyor.`],ifYou:[`If you take over`,`Sen geçersen`],ifThey:[`If they manage alone`,`Kendileri hallederse`],letThem:[`Let them manage`,`Kendileri halletsin`],goOn:[`On with the week`,`Haftaya devam`],accountOf:[`Week {0}`,`{0}. haftanın hesabı`],noAccount:[`Your first account comes after the first week.`,`İlk hesabın ilk haftadan sonra gelir.`],gain:[`{0} profit`,`{0} kâr`],loss:[`{0} loss`,`{0} zarar`],sumUp:[`{0} flights, {1} passengers, {2}% of the seats taken`,`{0} uçuş, {1} yolcu, doluluk %{2}`],sumFame:[`fame {0}`,`ün {0}`],whyH:[`What made the difference`,`Farkı ne yarattı`],wDear:[`The ticket to {0} was too dear: {1} seats empty on every flight`,`{0} bileti pahalıydı: her uçuşta {1} koltuk boş gitti`],wCheap:[`The ticket to {0} was too cheap: {1} people per flight found no seat`,`{0} bileti ucuzdu: uçuş başına {1} kişi yer bulamadı`],wCheap2:[`The ticket to {0} was too cheap: people would have paid more`,`{0} bileti ucuzdu: yolcular daha fazlasını öderdi`],wLate:[`{0} flights were late: the plan was tight`,`{0} uçuş gecikti: plan sıkışıktı`],wMore:[`{0}: {1}% more passengers than anybody thought`,`{0}: yolcu sanılandan %{1} çok`],wLess:[`{0}: {1}% fewer passengers than anybody thought`,`{0}: yolcu sanılandan %{1} az`],planWeek:[`Plan week {0}`,`{0}. haftayı planla`],iTickets:[`Tickets`,`Bilet`],iExtras:[`Bags, sales on board`,`Bagaj ve uçakta satış`],iCargo:[`Cargo`,`Kargo`],iMine:[`Your own flights`,`Kendi uçuşların`],oFuel:[`Fuel`,`Yakıt`],oCare:[`Maintenance`,`Bakım`],oPorts:[`Airports`,`Havalimanları`],oSky:[`Airspace`,`Hava sahası`],oPlanes:[`Rent and insurance`,`Kira ve sigorta`],oPay:[`Salaries`,`Maaşlar`],oOffice:[`Sales and office`,`Satış ve ofis`],oBank:[`Loan`,`Kredi taksiti`],oTrouble:[`Breakdowns, delays`,`Arıza ve gecikme`],yTickets:[`{0} passengers paid {1} each on average.`,`{0} yolcu, kişi başına ortalama {1}.`],yExtras:[`Suitcases, food and drinks: {0} a passenger.`,`Bavul, yiyecek ve içecek: yolcu başına {0}.`],yCargo:[`Parcels and mail that fly along below the cabin.`,`Kabinin altında birlikte uçan koli ve posta.`],yMine:[`What the flights you flew yourself have left.`,`Kendin uçtuğun uçuşlardan kalan para.`],yFuel:[`{0} tonnes, {1} a kilo. The price changes every week.`,`{0} ton, kilosu {1}. Fiyat her hafta değişir.`],yCare:[`Every hour in the air and every landing wears the plane; the money for repairs is put aside at once.`,`Her uçuş saati ve her iniş uçağı yıpratır; onarım parası hemen kenara konur.`],yPorts:[`Landing, check-in, stairs, baggage and cleaning: about {0} a flight.`,`İniş, yolcu kabulü, merdiven, bagaj ve temizlik: uçuş başına yaklaşık {0}.`],ySky:[`Each country below asks for its air traffic control. The heavier the plane and the longer the way, the more.`,`Altından geçen her ülke hava trafiği için ücret alır. Uçak ağırlaştıkça, yol uzadıkça artar.`],yPlanes:[`Due every week, even when a plane stands still.`,`Uçak yerde dursa da her hafta ödenir.`],yPay:[`Pilots and cabin crew, with taxes, holidays and stand-ins.`,`Pilotlar ve kabin görevlileri; vergi, izin ve yedekler içinde.`],yOffice:[`Selling the tickets, card fees, advertising, and the people in the office.`,`Bilet satışı, kart ücreti, reklam ve ofis çalışanları.`],yBank:[`What you pay back, with interest. {0} still to go.`,`Geri ödeme ve faiz. Kalan borç {0}.`],yTrouble:[`When something breaks or is late, the passengers get a hotel or another flight. Plans with a few free hours are hardly ever late.`,`Arıza ya da gecikme olunca yolculara otel ya da başka uçuş verilir. Planda birkaç saat boşluk bırakınca gecikme olmaz.`],nCheck:[`{0} was at its check for two days.`,`{0} iki gün bakımdaydı.`],nBroken:[`{0} broke down and stood for four days, because its check was put off.`,`{0} arızalandı ve dört gün yerde kaldı; bakımı ertelenmişti.`],nBank:[`There was no money left: the bank has lent you {0}.`,`Kasa bitti: banka sana {0} borç verdi.`],nBack:[`The debt grew too large: the bank took {0} back and left you {1} to pay.`,`Borç çok büyüdü: banka {0} uçağını geri aldı, geriye {1} borç kaldı.`],nWarn:[`The bank warns you: from {0} of debt on it takes a plane back.`,`Banka uyarıyor: borcun {0} olursa bir uçağını geri alır.`],nComes:[`{0}: the ticket is far too dear, so a rival comes the week after next.`,`{0}: bilet çok pahalı, iki hafta sonra rakip geliyor.`],nLeft:[`{0}: the rival could not keep up with your prices and has left.`,`{0}: rakip senin fiyatlarına dayanamadı, hattan çekildi.`],moreOf:[`{0} more`,`{0} tane daha`],history:[`Profit by week`,`Haftalık kâr`],aKilo:[`{0} a kilo`,`kilosu {0}`],dearer:[`{0}% dearer than usual`,`alışılmıştan %{0} pahalı`],cheaper:[`{0}% cheaper than usual`,`alışılmıştan %{0} ucuz`],fuelLocked:[`{0} a kilo for {1} more weeks`,`{1} hafta daha kilosu {0}`],lockAt:[`Buy {0} weeks ahead at {1}`,`Gelecek {0} haftayı {1} fiyatından al`],loan:[`Loan`,`Kredi`],loanLeft:[`{0} to go, {1} a week`,`{0} kaldı, haftada {1}`],yourPlanes:[`Your planes`,`Uçakların`],crewsRoutes:[`{0} crews, {1} routes`,`{0} ekip, {1} hat`],aWeek:[`a week`,`haftada`],crewCost:[`crews. One more: {0}, its pay {1} a week`,`ekip. Yenisi {0}, maaşı haftada {1}`],check:[`Check`,`Bakım`],checkIn:[`in {0} hours`,`{0} uçuş saati sonra`],checkDue:[`this week`,`bu hafta`],checkOff:[`put off`,`ertelendi`],checkWhat:[`The plane stands for two days. Without its check it may break down.`,`Uçak iki gün yerde kalır. Bakımsız uçarsa arızalanabilir.`],putOff:[`Put it off for a week`,`Bir hafta ertele`],risk:[`{0}% risk of a breakdown this week.`,`Bu hafta arıza ihtimali %{0}.`],giveBack:[`Give it back`,`Geri ver`],sureBack:[`{0} goes back to its owner. The deposit is gone.`,`{0} sahibine geri döner. Peşin ödediğin para geri gelmez.`],base:[`Base: {0} of {1} places taken`,`Üs: {0} / {1} yer dolu`],baseNext:[`next: {0}`,`sonrası {0} yer`],enlarge:[`Enlarge: {0}`,`Büyüt: {0}`],fullWhat:[`No room for another plane: enlarge the base first.`,`Yeni uçağa yer yok: önce üssü büyüt.`],leaseNew:[`Lease another plane`,`Yeni uçak kirala`],leaseWhat:[`The price holds one month as a deposit and the first crew.`,`Fiyatın içinde bir aylık depozito ve ilk ekip var.`],facts:[`{0} seats, flies {1} km`,`{0} koltuk, {1} km uçar`],rentMonth:[`Rent {0} a month`,`Kirası ayda {0}`],lease:[`Lease: {0}`,`Kirala: {0}`],missing:[`{0} short`,`{0} eksik`],noPlace:[`Base full`,`Üs dolu`],shortHere:[`Runway too short`,`Pist kısa`],bFee:[`Fare`,`Ücret`],bCosts:[`Fuel, airports, upkeep`,`Yakıt, havalimanı, bakım`],bUpset:[`Not comfortable enough`,`Yeterince rahat değildi`],bLanding:[`Landing bonus`,`İniş ikramiyesi`],bTip:[`Tips, comfort {0}%`,`Bahşiş, rahatlık %{0}`],bStamp:[`New country: {0}`,`Yeni ülke: {0}`],bSaved:[`The flight was saved`,`Uçuş kurtarıldı`],bOwn:[`Your savings`,`Kendi birikimin`],bLoan:[`Loan from the bank`,`Bankadan kredi`],bRent:[`Deposit and first rent of the plane`,`Uçağın depozitosu ve ilk kirası`],noBonusAuto:[`Land it yourself for up to 30% more`,`Kendin indirirsen %30'a kadar fazlası`],noBonusCrash:[`No landing bonus after a crash`,`Kazadan sonra iniş ikramiyesi yok`],inTheBank:[`Your company starts with`,`Şirketinin kasası`],leftFor:[`Left for the company`,`Şirkete kalan`],fameUp:[`Fame +{0}`,`Ün +{0}`],fameUp2:[`Fame +{0}: about {1} more a week`,`Ün +{0}: haftada yaklaşık {1} fazla`],levelUp:[`Level {0}!`,`Seviye {0}!`],newRank:[`New rank: {0}`,`Yeni rütben: {0}`],opened:[`New: {0}`,`Yeni: {0}`],toCompany:[`Found your airline`,`Şirketini kur`],toOffice:[`Back to the office`,`Ofise dön`],wrongPlace:[`Your passengers are going to {0}`,`Yolcuların hedefi: {0}`],wrongLoad:[`Your cargo is for {0}`,`Yükün hedefi: {0}`],carryOn:[`Take off again`,`Yeniden kalk`],nameIt:[`Name your airline`,`Şirketine ad ver`],nameWhat:[`All your planes will fly in these colours.`,`Bütün uçakların bu renklerle uçacak.`],nameAgain:[`Name and colours`,`Ad ve renkler`],whereTitle:[`Where shall your airline live?`,`Şirketin nerede olsun?`],moveTitle:[`Move your airline`,`Şirketi taşı`],whereSub:[`A country first, then a town. Your plane will be waiting there.`,`Önce ülke, sonra şehir seç. Uçağın orada hazır olacak.`],moveSub:[`Your planes and crews come along. The old routes end, and people there know you a little less.`,`Uçakların ve ekiplerin seninle gelir. Eski hatlar kapanır, orada seni biraz daha az tanırlar.`],countries:[`Countries`,`Ülkeler`],townsN:[`{0} towns`,`{0} şehir`],townOne:[`1 town`,`1 şehir`],settle:[`Found it here`,`Şirketi burada kur`],moveNow:[`Move here`,`Buraya taşın`],moveFree:[`{0}, free the first time`,`{0}, ilki bedava`],newHome:[`Move to {0}?`,`Yeni merkez {0} olsun mu?`],moveSure:[`Your planes and crews come along, the old routes end. Your fame goes from {0} to {1}.`,`Uçakların ve ekiplerin seninle gelir, eski hatlar kapanır. Ünün {0} yerine {1} olur.`],moveGift:[`The first move is free.`,`İlk taşınma bedava.`],moveCosts:[`The move costs {0}.`,`Taşınmanın bedeli {0}.`],moveHere:[`Move to another town`,`Merkezi taşı`],livesIn:[`Home town: {0}`,`Merkez: {0}`],livesHere:[`You live here`,`Şirketin burada`],tooLarge:[`Its runway is too short for your {0}`,`Pisti kısa: {0} inemez`],onlySmall:[`Short runway: larger planes cannot land here later.`,`Pisti kısa: ileride büyük uçak alamazsın.`],landsN:[`Choose one of {0}`,`{0} ülkeden birini seç`],yourLand:[`your country`,`senin ülken`],homeFacts:[`{0} m passengers a year, {1} rivals, {2} costs`,`yılda {0} milyon yolcu, rakip {1}, masraf {2}`],hHow:[`difficulty`,`zorluk`],few:[`few`,`az`],some:[`some`,`orta`],many:[`many`,`çok`],low:[`low`,`düşük`],middling:[`medium`,`orta`],high:[`high`,`yüksek`],easy:[`easy`,`kolay`],hard:[`hard`,`zor`],laterSmall:[`Open once smaller planes are here`,`Küçük uçaklar gelince açılacak`],otherName:[`Another`,`Başka`],onRadio:[`The tower calls you`,`Kule seni böyle çağırır`],colours:[`Colours`,`Renkler`],done:[`Done`,`Tamam`],awayTitle:[`While you were away`,`Sen yokken`],awayText:[`Your crews flew on. Weeks: {0}, profit: {1}.`,`Ekiplerin uçmaya devam etti: {0} hafta, {1} kâr.`],seeAccount:[`See the account`,`Hesaba bak`],movedTitle:[`You have your own airline now`,`Artık kendi şirketin var`],movedText:[`Your planes, your rank and your passport are all still there.`,`Uçakların, rütben ve pasaportun olduğu gibi duruyor.`],movedCoins:[`Your coins and upgrades`,`Paran ve geliştirmelerin`],movedStart:[`To start with, from the bank`,`Kuruluş parası, bankadan`],skip:[`Skip to arrival`,`Varışa atla`],comfort:[`Comfort`,`Rahatlık`],pct:[`{0}%`,`%{0}`],timeLeft:[`{0} min left`,`{0} dk kaldı`],late:[`Late`,`Geç kaldın`],hintBonusK:[`Press an arrow key and land it yourself: up to 30% more pay`,`Ok tuşuna bas, kendin indir: %30'a kadar fazla kazan`],hintBonusT:[`Touch the stick and land it yourself: up to 30% more pay`,`Kola dokun, kendin indir: %30'a kadar fazla kazan`],company:[`Company`,`Şirket`],startOver:[`Start over`,`Baştan başla`],sure:[`Your airline, its planes and your passport will be gone.`,`Şirketin, uçakların ve pasaportun silinecek.`],cancel:[`Cancel`,`Vazgeç`],km:[`km`,`km`],min:[`min`,`dk`],hour:[`h`,`sa`],onGround:[`On the ground`,`Yerde`],agl:[`Above ground`,`Yerden yükseklik`],runway:[`runway`,`pist`],atReal:[`at real speed`,`gerçek hızda`]};function X(e,...t){let n=hf[e][+(mf===`tr`)];return t.forEach((e,t)=>{n=n.replace(`{${t}}`,String(e))}),n}var gf=e=>mf===`tr`?e.tr:e.n,_f=(()=>{try{return new Intl.DisplayNames([mf],{type:`region`})}catch{return null}})(),vf=e=>{try{return _f?.of(e)??e}catch{return e}},yf=mf===`tr`?`tr-TR`:`en-US`,bf=new Intl.NumberFormat(yf),xf=new Intl.NumberFormat(yf,{minimumFractionDigits:1,maximumFractionDigits:1}),Sf=e=>bf.format(Math.round(e)),Cf=e=>xf.format(e),wf=e=>mf===`tr`?`${e}\u00a0€`:`€${e}`,Tf=e=>(Math.round(e)<0?`−`:``)+wf(Sf(Math.abs(e))),Ef=e=>(Math.round(e)>0?`+`:``)+Tf(e),Df=new Intl.NumberFormat(yf,{minimumFractionDigits:2,maximumFractionDigits:2}),Of=e=>wf(Df.format(e)),kf=class{group=new dn;list=[];end=null;mat=new Ia({uniforms:{col:{value:new W(`#46f0dc`)},a:{value:.85}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`varying float vD; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vD = -p.z; gl_Position = projectionMatrix * p; }`,fragmentShader:`precision mediump float; varying float vD; uniform vec3 col; uniform float a; void main() { gl_FragColor = vec4(col, a * smoothstep(60.0, 260.0, vD) * (1.0 - smoothstep(9000.0, 16000.0, vD))); }`});constructor(){let e=new Vi([new H(-.5,-.5),new H(.5,-.5),new H(.5,.5),new H(-.5,.5)]),t=.472;e.holes.push(new Bi([new H(-.472,-.472),new H(-.472,t),new H(t,t),new H(t,-.472)]));let n=new Ea(e);for(let e of[900,1700,2600,3600,4800,6200,7800,9600,11600,13800]){let t=new Br(n,this.mat);t.matrixAutoUpdate=!1,t.frustumCulled=!1,t.renderOrder=65,this.list.push({m:t,c:[0,0,0],b:[],s:e}),this.group.add(t)}}set(e){if(e===this.end||(this.end=e,!e))return;let[t,n]=gu(e.la),r=e.hdg*K;for(let i of this.list){let a=e.la-Math.cos(r)*i.s/t,o=e.lo-Math.sin(r)*i.s/n;i.c=mu(a,o,e.ap.e+Wu(e,i.s)+9),i.b=hu(a,o)}}update(e,t,n,r){if(this.group.visible=r&&!!this.end,!this.group.visible)return;let i=this.end.hdg*K,a=Math.cos(i),o=Math.sin(i);for(let r of this.list){if(r.m.visible=n>r.s-40&&n<r.s+17e3,!r.m.visible)continue;let i=r.b,s=r.m.matrix.elements,c=62+r.s*.0085,l=[[a,0,o],[0,1,0],[o,0,-a]];for(let e=0;e<3;e++){let n=[0,1,2].map(t=>l[e][0]*i[t]+l[e][1]*i[3+t]+l[e][2]*i[6+t]);for(let r=0;r<3;r++)s[e*4+r]=(t[r*3]*n[0]+t[r*3+1]*n[1]+t[r*3+2]*n[2])*(e<2?c:1)}let u=r.c[0]-e[0],d=r.c[1]-e[1],f=r.c[2]-e[2];s[12]=t[0]*u+t[1]*d+t[2]*f,s[13]=t[3]*u+t[4]*d+t[5]*f,s[14]=t[6]*u+t[7]*d+t[8]*f,r.m.matrixWorldNeedsUpdate=!0}}},Af=class{host;max;pool=[];pick=[];tick=0;v=new U;constructor(e,t){this.host=e,this.max=t;for(let n=0;n<t;n++){let t=document.createElement(`div`);t.className=`hud-shadow`,t.style.display=`none`,e.append(t),this.pool.push(t)}}update(e,t,n,r,i,a,o,s,c,l,u=null,d=null){if(this.host.style.display=c?``:`none`,!c)return;this.tick++%24==0&&this.choose(n,r,i,a,e,t,o,s,l);let f=u?[u]:[];for(let n of this.pick){let r=this.at(n.c,e,t,a,o,s);if(!r||r[0]<2||r[0]+n.w>o||d&&!(d(r[0],r[1])&&d(r[0]+n.w,r[1]))||f.some(e=>Math.abs(e[1]-r[1])<e[3]&&r[0]<e[0]+e[2]+10&&e[0]<r[0]+n.w+10)){n.e.style.visibility=`hidden`;continue}f.push([r[0],r[1],n.w,17]),n.e.style.visibility=``,n.e.style.transform=`translate(${r[0].toFixed(1)}px, ${(r[1]-9).toFixed(1)}px)`}}at(e,t,n,r,i,a){let o=e[0]-t[0],s=e[1]-t[1],c=e[2]-t[2];return this.v.set(n[0]*o+n[1]*s+n[2]*c,n[3]*o+n[4]*s+n[5]*c,n[6]*o+n[7]*s+n[8]*c).applyMatrix4(r.matrixWorldInverse),this.v.z>-100||(this.v.applyMatrix4(r.projectionMatrix),Math.abs(this.v.x)>1.02||Math.abs(this.v.y)>1.02)?null:[(this.v.x+1)/2*i,(1-this.v.y)/2*a]}choose(e,t,n,r,i,a,o,s,c){let l=q(3570*Math.sqrt(Math.max(60,n))*.8,24e3,21e4),u=Math.cos(e*K),d=[],f=(n,f,p,m,h)=>{let g=Math.hypot((f-e)*111200,(p-t)*111200*u);if(g>l||g<1500)return;let _=mu(f,p,c(f,p)+(h?60:120));this.at(_,i,a,r,o,s)&&d.push({n,c:_,s:m/(g+9e3),ap:h})};for(let t of Iu)Math.abs(t.la-e)<2.2&&f(gf(t),t.la,t.lo,Math.min(3e3,130+t.pop)*(t.cap?1.5:1),!1);for(let t of Fu)Math.abs(t.la-e)<.9&&f(t.iata||t.id,t.la,t.lo,t.size===2?420:170,!0);d.sort((e,t)=>t.s-e.s),this.pick=[],this.pool.forEach((e,t)=>{let n=d[t];e.style.display=n?``:`none`,n&&(e.textContent!==n.n&&(e.textContent=n.n),e.className=`hud-shadow`+(n.ap?` ap`:``),this.pick.push({c:n.c,e,w:n.n.length*7.6+10}))})}},jf=``+new URL(`apoff-CyuqkwE9.mp3`,import.meta.url).href,Mf=``+new URL(`big-air-BNHlHj5Q.mp3`,import.meta.url).href,Nf=``+new URL(`big-buzz-BmRwAiUz.mp3`,import.meta.url).href,Pf=``+new URL(`big-go-pc9mdHND.mp3`,import.meta.url).href,Ff=``+new URL(`big-idle-EPSQWHYo.mp3`,import.meta.url).href,If=``+new URL(`buffet-Bkc9VqRO.mp3`,import.meta.url).href,Lf=``+new URL(`bump-DuFTPArI.mp3`,import.meta.url).href,Rf=``+new URL(`chime-XeA9SZ97.mp3`,import.meta.url).href,zf=``+new URL(`chirp-DkduZ_y5.mp3`,import.meta.url).href,Bf=``+new URL(`clap-CHeS5VeT.mp3`,import.meta.url).href,Vf=``+new URL(`click-DuiQf3h0.mp3`,import.meta.url).href,Hf=``+new URL(`coin-DGj81HFJ.mp3`,import.meta.url).href,Uf=``+new URL(`crash-DDLCvECd.mp3`,import.meta.url).href,Wf=``+new URL(`dingdong-DAJzSlhd.mp3`,import.meta.url).href,Gf=``+new URL(`flaps-DyfBDMhF.mp3`,import.meta.url).href,Kf=``+new URL(`gear-C6-ZAVZl.mp3`,import.meta.url).href,qf=``+new URL(`good-BVoP0KVW.mp3`,import.meta.url).href,Jf=``+new URL(`idle-DNOc3Obo.mp3`,import.meta.url).href,Yf=``+new URL(`jet-air-Qrj3YCN5.mp3`,import.meta.url).href,Xf=``+new URL(`jet-buzz-CAMOneTt.mp3`,import.meta.url).href,Zf=``+new URL(`jet-go-tzUUiMyg.mp3`,import.meta.url).href,Qf=``+new URL(`jet-idle-5qcQcaQw.mp3`,import.meta.url).href,$f=``+new URL(`lever-yTaPR8Ob.mp3`,import.meta.url).href,ep=``+new URL(`nose-DWhcavr4.mp3`,import.meta.url).href,tp=``+new URL(`prop-air-BJrx5yBX.mp3`,import.meta.url).href,np=``+new URL(`prop-go-CHQ5bH7t.mp3`,import.meta.url).href,rp=``+new URL(`prop-idle-BUXrECyu.mp3`,import.meta.url).href,ip=``+new URL(`prop-out-BtueXYet.mp3`,import.meta.url).href,ap=``+new URL(`reverse--il0-818.mp3`,import.meta.url).href,op=``+new URL(`roar-n9OfBGll.mp3`,import.meta.url).href,sp=``+new URL(`roll-DxogbMwW.mp3`,import.meta.url).href,cp=``+new URL(`squelch-CaDlf2QF.mp3`,import.meta.url).href,lp=``+new URL(`stall-BBw1Pwki.mp3`,import.meta.url).href,up=``+new URL(`static-Bkb72rfd.mp3`,import.meta.url).href,dp=``+new URL(`touch-big-CF-NvwDx.mp3`,import.meta.url).href,fp=``+new URL(`touch-Dzrns5rw.mp3`,import.meta.url).href,pp=``+new URL(`unkey-1zqPai0X.mp3`,import.meta.url).href,mp=``+new URL(`whine-BbcSkiB3.mp3`,import.meta.url).href,hp=``+new URL(`whoop-CH567qM4.mp3`,import.meta.url).href,gp={"big-air":13.28977,"big-buzz":10.52844,"big-go":9.88964,"big-idle":8.78385,buffet:6.90966,idle:7.45073,"jet-air":10.70612,"jet-buzz":7.65249,"jet-go":9.66519,"jet-idle":4.40948,"prop-air":9.23562,"prop-go":7.17492,"prop-idle":8.04503,"prop-out":5.34465,reverse:3.96293,roar:8.27145,roll:10.16426,static:2.69762,whine:5.72916},_p=e=>e.prop?`prop`:e.big?`big`:`jet`,vp=(e,t)=>[...t===0?e===`prop`?[`prop-out`]:[`roar`,`idle`,`whine`]:e===`prop`?[`prop-idle`,`prop-go`,`prop-air`,`jet-air`]:[`${e}-idle`,`${e}-go`,`${e}-air`,`${e}-buzz`],`roll`,...e===`prop`?[]:[`reverse`],`buffet`];function yp(e,t=1){let n=_p(e),r=e.where===0,i=e.where===1,a=q(Math.max(e.pow,0),0,1),o=e.rev,s=.21+.75*a**.8,c=q(e.ias/150,0,1.25),l=c**1.6,u=.42+.58*Math.exp(-Math.max(0,e.alt)/7e3),d=[];if(n===`prop`){let n=e.hum??1,o=.5+.5*n;if(t*=o,r)d.push([`prop-out`,n*(1.05+1.5*a**1.2),(e.ground&&a<.15?wu(.82,.96,a/.15):wu(.96,1.16,Tu(.3,1,a)))*t,5e3+12e3*a]);else{let r=e.ground?1-Tu(.06,.34,a):0,o=Tu(.6,.92,a),s=1-r,u=i?1:.8;d.push([`prop-idle`,n*r*(i?.8:.75),wu(.97,1.06,a/.3)*t,14e3*u]),d.push([`prop-go`,n*s*o*(i?1.85:2.1)*(.75+.25*a),t,i?15e3:5200]),d.push([`prop-air`,n*s*(1-o)*(i?.8+.95*a:.95+1.1*a),wu(.985,1.02,a)*t,i?15e3:5200]),d.push([`jet-air`,l*(i?1.15:.85),.9+.12*c,1200+9e3*c*c,.25])}}else if(r){let n=e.big?.84:1,r=Tu(.62,.3,s),i=Math.max(a,.7*o);d.push([`roar`,.2+2.35*i**1.3,(.84+.22*i)*(e.big?.88:1)*t,1500+14e3*i,.2]),d.push([`idle`,.62*r+.1,(.86+.6*(s-.21))*n*t,18e3]),d.push([`whine`,Tu(.2,.34,s)*(1-.8*Tu(.55,.9,s))*.36,(.72+.95*(s-.21))*n*t,16e3])}else{let r=1-Tu(.05,.46,a),f=Tu(.08,.95,a)**1.1,p=i?.62:1;d.push([`${n}-idle`,(.88*r+.06)*(i?.8:1)*(1-.45*Math.min(1,l)),(1+.55*(s-.21))*t,i?9e3:16e3]),d.push([`${n}-go`,2.55*f*p*(i?1:.86)*u,wu(.84,1.03,Tu(.35,.96,s))*t,i?5200:14e3]),d.push([`${n}-buzz`,Tu(.74,.93,s)*(1-.8*Tu(75,145,e.ias))*(i?.36:.62),(.98+.5*(s-.93))*t,i?4200:9e3]),d.push([`${n}-air`,l*(i?1.75:1.4),.9+.13*c,(i?1500:1e3)+13e3*c*c,.25]),d.push([`reverse`,o*(i?1.35:1.7),.96+.1*o,i?3500:9e3,.25])}let f=q(e.v/72,0,1.25),p=e.ground&&e.v>.4;d.push([`roll`,p?e.paved?f**.85*(r?.45:i?1.3:1.15):Math.min(1,f**.5*(r?.45:1.5)):0,e.paved?.68+.4*f:.5+.35*f,r?1800:900+9e3*f,.07]);let m=e.ground?.45*e.spoil*Tu(20,60,e.v):(1.25*e.gear+1.1*e.spoil+.4*e.flap)*Math.min(1,l*2.1)+(e.shaky?1.4:0);return d.push([`buffet`,m*(r?.14:i?.62:.66),.9+.2*c,e.shaky?5e3:1200+4e3*c,.25]),d}var bp=Object.assign({"./a/apoff.mp3":jf,"./a/big-air.mp3":Mf,"./a/big-buzz.mp3":Nf,"./a/big-go.mp3":Pf,"./a/big-idle.mp3":Ff,"./a/buffet.mp3":If,"./a/bump.mp3":Lf,"./a/chime.mp3":Rf,"./a/chirp.mp3":zf,"./a/clap.mp3":Bf,"./a/click.mp3":Vf,"./a/coin.mp3":Hf,"./a/crash.mp3":Uf,"./a/dingdong.mp3":Wf,"./a/flaps.mp3":Gf,"./a/gear.mp3":Kf,"./a/good.mp3":qf,"./a/idle.mp3":Jf,"./a/jet-air.mp3":Yf,"./a/jet-buzz.mp3":Xf,"./a/jet-go.mp3":Zf,"./a/jet-idle.mp3":Qf,"./a/lever.mp3":$f,"./a/nose.mp3":ep,"./a/prop-air.mp3":tp,"./a/prop-go.mp3":np,"./a/prop-idle.mp3":rp,"./a/prop-out.mp3":ip,"./a/reverse.mp3":ap,"./a/roar.mp3":op,"./a/roll.mp3":sp,"./a/squelch.mp3":cp,"./a/stall.mp3":lp,"./a/static.mp3":up,"./a/touch-big.mp3":dp,"./a/touch.mp3":fp,"./a/unkey.mp3":pp,"./a/whine.mp3":mp,"./a/whoop.mp3":hp}),xp=gp,Sp=.15,Cp=.56,wp=1,Tp=.7,Ep=[`touch`,`touch-big`,`chirp`,`nose`,`bump`,`gear`,`flaps`,`click`,`lever`,`chime`,`dingdong`,`apoff`,`stall`,`whoop`,`squelch`,`unkey`,`good`,`coin`,`crash`,`clap`],Dp=class{c;buf;len;src=null;g;f;since=0;constructor(e,t,n,r){this.c=e,this.buf=t,this.len=n,this.g=e.createGain(),this.g.gain.value=0,this.f=e.createBiquadFilter(),this.f.type=`lowpass`,this.f.frequency.value=2e4,this.f.Q.value=.4,this.g.connect(this.f).connect(r)}set(e,t=1,n=2e4,r=.12){let i=this.c.currentTime;if(e<.002){if(!this.src)return;this.g.gain.setTargetAtTime(0,i,r),i-this.since>1.5&&this.stop();return}if(this.since=i,!this.src){let e=this.src=this.c.createBufferSource();e.buffer=this.buf,e.loop=!0,e.loopStart=Sp,e.loopEnd=Sp+this.len,e.playbackRate.value=t,e.connect(this.g),e.start(0,Sp+Math.random()*this.len)}this.g.gain.setTargetAtTime(e,i,r),this.src.playbackRate.setTargetAtTime(t,i,.15),this.f.frequency.setTargetAtTime(Math.min(n,this.c.sampleRate/2-100),i,r)}get live(){return!!this.src}stop(){this.src&&=(this.src.stop(),this.src.disconnect(),null)}drop(){this.stop(),this.g.disconnect(),this.f.disconnect()}},Op={A:`.-`,B:`-...`,C:`-.-.`,D:`-..`,E:`.`,F:`..-.`,G:`--.`,H:`....`,I:`..`,J:`.---`,K:`-.-`,L:`.-..`,M:`--`,N:`-.`,O:`---`,P:`.--.`,Q:`--.-`,R:`.-.`,S:`...`,T:`-`,U:`..-`,V:`...-`,W:`.--`,X:`-..-`,Y:`-.--`,Z:`--..`},kp=class{mute;on=!0;c=null;out;bed;world;alarm;com;loops={};once={};packed=new Map;unheard=new Map;busy=!1;again=0;fails=0;tended=0;due=0;way=0;flap=-1;motor=0;gear=-1;down=0;high=!1;warned=0;rush=1;rushTo=1;rushDue=0;calm=1;constructor(e){this.mute=e}wake(){if(!(`AudioContext`in window)){this.mute=!0;return}if(this.mute||this.c){this.c?.state!==`running`&&this.go();return}try{let e=navigator.audioSession;e&&(e.type=`ambient`)}catch{}let e=this.c=new AudioContext({latencyHint:`interactive`});this.out=e.createGain(),this.out.gain.value=+!!this.on;let t=e.createDynamicsCompressor(),n=e.createGain();t.threshold.value=-9,t.ratio.value=8,t.knee.value=6,t.attack.value=.004,t.release.value=.18,n.gain.value=.666,this.out.connect(t).connect(n).connect(e.destination);let r=t=>{let n=e.createGain();return n.gain.value=t,n.connect(this.out),n};this.bed=r(Cp),this.world=r(wp),this.alarm=r(.9),this.com=r(Tp)}go(){this.on&&this.c?.resume().catch(()=>void 0)}get radioIn(){return this.c&&this.on&&this.c.state===`running`?{c:this.c,to:this.com}:null}async file(e){let t=this.packed.get(e);if(t)return t;try{let t=await fetch(bp[`./a/${e}.mp3`],{priority:`low`});if(!t.ok)return null;let n=await t.arrayBuffer();return this.packed.set(e,n),n}catch{return null}}async tend(e,t){let n=this.c,r=performance.now()/1e3,i=[...vp(e,t),`static`],a=e=>e in xp;for(let e of Object.keys(this.loops)){if(i.includes(e)||this.loops[e].live){this.unheard.set(e,r);continue}r-(this.unheard.get(e)??r)>20&&(this.loops[e].drop(),delete this.loops[e])}if(this.busy||r<this.again)return;let o=[...i,...Ep].find(e=>n?!(a(e)?this.loops[e]:this.once[e]):!this.packed.has(e)),s=o??[0,1].flatMap(t=>vp(e,t)).find(e=>!this.packed.has(e));if(!s)return;this.busy=!0;let c=await this.file(s),l=c&&n&&o?await n.decodeAudioData(c.slice(0)).catch(()=>null):null,u=!!c&&(!n||!o||!!l);l&&a(s)?(this.loops[s]??=new Dp(n,l,xp[s],s===`static`?this.com:this.bed),this.unheard.set(s,r)):l&&(this.once[s]=l,this.packed.delete(s)),this.fails=u?0:this.fails+1,this.again=u?0:r+Math.min(60,this.fails**2),this.busy=!1,u&&this.tend(e,t)}setOn(e){this.on=e,this.c&&(this.out.gain.setTargetAtTime(+!!e,this.c.currentTime,.05),this.go())}pause(e){e?this.c?.suspend().catch(()=>void 0):this.go()}play(e,t=1,n=1,r=this.world,i=0){let a=this.c,o=this.once[e];if(!a||!o||a.state!==`running`||t<.01)return 0;let s=a.createBufferSource(),c=a.createGain();return s.buffer=o,s.playbackRate.value=n,c.gain.value=t,s.connect(c).connect(r),s.start(a.currentTime+i),o.duration/n}update(e,t){let n=this.c;if(t>this.tended&&this.on&&!this.mute&&(this.tended=t+.4,this.tend(_p(e),e.where)),!n||n.state!==`running`)return;let r=n.currentTime;if(r<this.due)return;this.steps(e,Math.min(.2,r-this.due+.05)),this.due=r+.05,this.calm+=((e.agl>2600&&!e.rev?.7:1)-this.calm)*(e.agl>2600?.0035:.03),r>this.rushDue&&(this.rushDue=r+.7+Math.random(),this.rushTo=1+(Math.random()-.5)*.007),this.rush+=(this.rushTo-this.rush)*.08;let i=yp(e,this.rush),a=(e.gone?0:e.paused?.25:1)*this.calm;for(let e of Object.keys(this.loops))e!==`static`&&!i.some(t=>t[0]===e)&&this.loops[e].set(0);for(let[e,t,n,r,o]of i)this.loops[e]?.set(t*a,n,r,o)}steps(e,t){let n=e.where>0,r=e.where===1?1:e.where===2?.7:.16;if(this.gear<0){this.gear=e.gear,this.flap=Math.round(e.flap*4),this.high=e.alt>3050;return}if(e.paused)return;e.gear!==this.gear&&!e.ground?(this.gear=e.gear,this.play(`gear`,.5*r,1.06),this.play(`gear`,.62*r,.92,this.world,3.05)):e.ground&&(this.gear=e.gear);let i=Math.round(e.flap*4);if(i!==this.flap){let t=i<this.flap,r=this.c.currentTime;this.flap=i,n&&r>this.motor&&!e.ground&&(t||e.agl>90)&&(this.motor=r+(this.play(`flaps`,e.where===1?.11:.3,e.big?.9:e.prop?1.12:1)||0)-.4)}e.ground&&e.rolled?this.down===1&&e.pitch<.012&&(this.down=2,this.play(`nose`,.75*(n?1:.3))):this.down=+!e.ground,e.ground&&e.paved&&e.v>5&&(this.way+=e.v*t,this.way>15&&(this.way%=15,e.middle&&e.pitch<.03&&n&&this.play(`bump`,(e.where===1?.5:.22)*Tu(4,40,e.v)*(.8+Math.random()*.4),.92+Math.random()*.16)));let a=e.alt>3050;a!==this.high&&(this.high=a,n&&!e.ground&&this.play(`dingdong`,e.where===1?.22:.5))}radio(e,t,n=1){let r=this.c,i=this.open;if(r&&n!==this.knob&&(this.knob=n,this.com.gain.setTargetAtTime(Tp*n,r.currentTime,.05)),e===i&&t===this.low||(this.open=e,this.low=t,!r||!this.on))return;e!==i&&(i&&this.play(`unkey`,i===1?.42:.24,1,this.com),e&&this.play(`squelch`,e===1?.4:.22,1,this.com),this.loops.static?.set(e===1?.11:e===2?.03:0,1,2e4,.03));let a=r.currentTime;this.bed.gain.setTargetAtTime(Cp*(t?e?.45:.7:1),a,t?.12:.5),this.world.gain.setTargetAtTime(wp*(t&&e?.7:1),a,.2)}open=0;low=!1;knob=1;beep(e,t,n){let r=this.c;if(!r||!this.on||r.state!==`running`)return;let i=r.createOscillator(),a=r.createGain(),o=.1,s=r.currentTime+.02;i.frequency.value=t,a.gain.value=0;for(let t of e){for(let e of Op[t]??``){let t=e===`-`?3*o:o;a.gain.setTargetAtTime(.09*n,s,.004),a.gain.setTargetAtTime(0,s+t,.004),s+=t+o}s+=2*o}i.connect(a).connect(this.out),i.start(),i.stop(s+.1)}hiss(e){let t=this.c;if(!t||e===this.rushed)return;if(this.rushed=e,!this.rushing){let e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),n=e.getChannelData(0),r=t.createBufferSource(),i=t.createBiquadFilter(),a=t.createGain();for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*(.7+.3*Math.sin(e/n.length*2*Math.PI*3));r.buffer=e,r.loop=!0,i.type=`bandpass`,i.frequency.value=1500,i.Q.value=.7,a.gain.value=0,r.connect(i).connect(a).connect(this.out),r.start(),this.rushing={s:r,g:a}}let n=this.rushing;n.g.gain.setTargetAtTime(.05*e,t.currentTime,.08),e||(n.s.stop(t.currentTime+.5),this.rushing=null)}rushing=null;rushed=0;chime(){this.play(`chime`,.5)}click(){this.play(`click`,.6,.95+Math.random()*.1)}lever(){this.play(`lever`,.8)}off(){this.play(`apoff`,.5,1,this.alarm)}tyres(e,t,n){this.play(n?`touch-big`:`touch`,(.5+.75*e)*(t?1:.4),1.06-.12*e+Math.random()*.04),t||this.play(`chirp`,.3+.4*e,.96+Math.random()*.08)}crash(){this.play(`crash`,1)}coin(){this.play(`coin`,.55)}good(e,t){this.play(`good`,.55),e&&this.play(`clap`,t?.55:.35,1,this.world,.5)}warn(e){let t=this.c;if(!t||t.currentTime<this.warned)return 0;let n=this.play(e===`stall`?`stall`:`whoop`,e===`stall`?.42:.44,1,this.alarm);return this.warned=t.currentTime+(n||.4)+(e===`stall`?0:1.1),n}},Ap=[[2500,`Two thousand five hundred.`,!0],[1e3,`One thousand.`],[500,`Five hundred.`],[200,`Minimum.`,!0],[100,`One hundred.`],[50,`Fifty.`],[40,`Forty.`],[30,`Thirty.`],[20,`Twenty.`],[10,`Ten.`]],jp=1.943844,Mp=3.28084,Np=class{say;feet=0;done=new Set;since=0;told=0;constructor(e){this.say=e}fresh(){this.feet=0,this.done.clear(),this.since=0}once(e,t,n,r=!1){return this.done.has(e)||n&&r?!1:(this.done.add(e),n||this.say(t,`crew`),!n)}step(e,t,n,r,i){let a=t.ias*jp,o=t.agl*Mp,s=t.stallAt*jp,c=this.feet;if(this.feet=t.ground?0:o,t.ground){if(r){if(this.since+=e,this.since>1.1&&t.S.id!==`r50`&&t.rev>.5&&this.once(`rev`,`Spoilers. Reverse green.`,i))return;a<80&&this.since>3&&this.once(`slow`,`Eighty knots.`,i);return}if(t.v<4){this.done.clear(),this.since=0;return}if(a>80&&s*.98>104&&this.once(`80`,`Eighty knots.`,i)||a>s*.98&&this.once(`v1`,`V one.`,i))return;a>s*1.06&&this.once(`vr`,`Rotate.`,i,!0);return}if(this.done.has(`vr`)&&t.agl>14&&t.vs>1.5&&this.once(`up`,`Positive rate.`,i),t.agl>60&&(this.done.delete(`rev`),this.done.delete(`slow`),this.since=0),!(t.vs>-.4||n>4)){for(let[e,n,r]of Ap)if(c>e&&o<=e&&!(r&&t.S.id===`r50`)){(!i||e<=100)&&this.say(n,`box`);break}}}low(e,t){t||e-this.told<4500||(this.told=e,this.say(`Glide slope.`,`box`))}},Pp=[[`Istanbul Control`,40.6,28.2,`TR`],[`Ankara Control`,39.3,34.8,`TR`],[`Athinai Control`,38.2,23.8,`GR`],[`Nicosia Control`,35,33.2,`CY`],[`Sofia Control`,42.7,24.5,`BG`],[`Bucuresti Control`,45,25.6,`RO`],[`Chisinau Control`,47,28.8,`MD`],[`Skopje Radar`,41.8,21.5,`MK XK`],[`Tirana Control`,41.3,19.8,`AL`],[`Beograd Radar`,44,20.5,`RS ME`],[`Sarajevo Radar`,44,17.9,`BA`],[`Zagreb Radar`,45.2,16,`HR`],[`Ljubljana Radar`,46.1,14.6,`SI`],[`Budapest Radar`,47.2,19.4,`HU`],[`Bratislava Radar`,48.6,18.6,`SK`],[`Praha Radar`,49.8,15,`CZ`],[`Wien Radar`,47.8,14.8,`AT`],[`Swiss Radar`,46.9,8,`CH`],[`Munchen Radar`,48.7,11.4,`DE`],[`Langen Radar`,50.6,8.2,`DE`],[`Bremen Radar`,53.2,10.4,`DE`],[`Brussels Control`,50.7,4.8,`BE LU`],[`Amsterdam Radar`,52.3,5.2,`NL`],[`Paris Control`,48.4,2,`FR`],[`Reims Control`,48.6,5.9,`FR`],[`Marseille Control`,43.8,5.6,`FR`],[`Bordeaux Control`,44.6,0,`FR`],[`Brest Control`,47.9,-2.8,`FR`],[`Jersey Control`,49.3,-2.3,`JE GG`],[`London Control`,52,-1,`GB`],[`Scottish Control`,56.2,-4,`GB IM`],[`Shannon Control`,53,-8,`IE`],[`Madrid Control`,40.6,-4.4,`ES`],[`Barcelona Control`,41,1.6,`ES`],[`Sevilla Control`,37.3,-5.4,`ES GI`],[`Lisboa Control`,39.2,-8.4,`PT`],[`Milano Radar`,45,9.2,`IT`],[`Padova Radar`,45,12,`IT`],[`Roma Radar`,41.4,12.2,`IT`],[`Brindisi Radar`,39.8,16.8,`IT`],[`Malta Control`,35.9,14.4,`MT`],[`Copenhagen Control`,55.7,11,`DK`],[`Polaris Control`,63.5,11,`NO`],[`Sweden Control`,60.5,16,`SE`],[`Helsinki Control`,63,26,`FI`],[`Tallinn Control`,58.8,25.5,`EE`],[`Riga Control`,57,24.6,`LV`],[`Vilnius Control`,55.3,24,`LT`],[`Warszawa Radar`,52,19.5,`PL`],[`Minsk Control`,53.8,28,`BY`],[`Kaliningrad Control`,54.7,20.6,`RU`],[`Sankt Peterburg Control`,60.5,31.5,`RU`],[`Moscow Control`,55.6,38,`RU`],[`Rostov Control`,46,41,`RU`],[`Samara Control`,54,49.5,`RU`],[`Reykjavik Control`,64.5,-19,`IS FO`]],Fp={"Praha Radar":9125,"Swiss Radar":15900,"Munchen Radar":9950,"Langen Radar":7600,"Bremen Radar":18225,"Amsterdam Radar":9870,"Polaris Control":8450,"Sweden Control":10625,"Helsinki Control":6200,"Tallinn Control":9905,"Warszawa Radar":9600,"Minsk Control":7250,"Kaliningrad Control":8e3,"Samara Control":1e4,"Reykjavik Control":1700},Ip={LTFJ:`Gokcen`,EGLL:`Heathrow`,EGKK:`Gatwick`,EGSS:`Stansted`,EGLC:`London City`,LFPG:`De Gaulle`,LFPO:`Orly`,LIRF:`Fiumicino`,LIRA:`Ciampino`,LIMC:`Malpensa`,LIML:`Linate`,BIKF:`Keflavik`,EGAC:`Belfast City`,EGAA:`Aldergrove`,EPWA:`Chopin`,EPMO:`Modlin`,ESSA:`Arlanda`,ESSB:`Bromma`,LROP:`Otopeni`,LRBS:`Baneasa`,UUEE:`Sheremetyevo`,UUDD:`Domodedovo`,UUWW:`Vnukovo`,UUBW:`Zhukovsky`,EGPB:`Sumburgh`,EGET:`Tingwall`},Lp=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/ı/g,`i`).replace(/ø/g,`o`).replace(/Ø/g,`O`).replace(/ł/g,`l`).replace(/Ł/g,`L`).replace(/đ/g,`d`).replace(/ß/g,`ss`).replace(/æ/g,`ae`).replace(/Æ/g,`Ae`).replace(/ð/g,`d`).replace(/þ/g,`th`),Rp=e=>Ip[e.id]??Lp(e.city||e.name),zp=(e,t)=>{let n=2166136261;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619);return n^=n>>>13,n=Math.imul(n,1540483477),((n^n>>>15)>>>0)%t},Bp=[[`abc`,`GB IE IM JE GG IS FO NO SE DK FI`],[`dec`,`FR BE LU NL CH MC`],[`gfa`,`DE AT CZ SK PL HU EE LV LT LI`],[`hij`,`ES PT GI AD`],[`jih`,`IT MT SM VA SI HR BA ME AL`],[`gkd`,`TR GR CY BG RO MD MK XK RS UA BY RU`]],Vp=e=>Bp.find(t=>t[1].includes(e))?.[0]??`gkd`;function Hp(e){let t=0,n=0xe8d4a51000,[r,i]=gu(e.la);return Pp.forEach((a,o)=>{let s=Math.hypot((a[1]-e.la)*r,Eu(e.lo,a[2])*i)+(a[3].includes(e.cc)?0:1e8);s<n&&(n=s,t=o)}),t}function Up(e){if(!e.ap){let t=Pp.findIndex(t=>t[0]===e.key);return Vp(Pp[t][3].slice(0,2))[t%3]}let t=Vp(e.ap.cc),n=zp(e.ap.id,2);return t[(Hp(e.ap)+(e.kind===`tower`?1+n:2-n))%3]}function Wp(e,t){let n=Up(e);return n===Up({kind:`tower`,key:``,ap:t})||n===Up({kind:`approach`,key:``,ap:t})||n===Up({kind:`area`,key:Pp[Hp(t)][0],ap:null})}var Gp=e=>`n${Math.floor(e.la/4)}${String.fromCharCode(103+Math.floor(e.lo/8))}`;function Kp(e,t){let n=e.split(` `),r=[],i=e=>{let n=e.replace(/[.,]$/,``),r=e.slice(n.length);for(let e of r===`.`?[`.`,`,`,``]:r===`,`?[`,`,`.`,``]:[``])if(t(n+e))return n+e;return null};for(let e=0;e<n.length;){let a=Math.min(n.length,e+9),o=null;for(;a>e&&!(o=i(n.slice(e,a).join(` `)));a--);if(o){r.push(o),e=a;continue}let s=/[.,]$/.exec(n[e])?.[0],c=r.length-1;s&&c>=0&&!/[.,]$/.test(r[c])&&t(r[c]+s)&&(r[c]+=s),e++}return r}var qp=[`Lantern`,`Copper`,`Marigold`,`Acorn`,`Saffron`,`Pebble`,`Kettle`,`Thimble`],Jp=[128,152,236,274,309,341,365,483,526,572,618,743],Yp={Istanbul:`İstanbul`,Munchen:`München`,Bucuresti:`București`,Chisinau:`Chișinău`,Reykjavik:`Reykjavík`},Xp=(e,t,n=null)=>{let r=n?e===`departure`&&n.mhz[2]||n.mhz[{tower:0,approach:1,departure:1,ground:3,area:0}[e]]:Fp[t];return(r?118+r/1e3:{tower:118,departure:119.8,approach:119.8,area:127,ground:121.6}[e]+(e===`ground`?.1:.025)*zp(t+(e===`departure`?`approach`:e),{tower:72,departure:60,approach:60,area:340,ground:4}[e])).toFixed(3)},Zp=3.28084,Qp=1852,$p=[`zero`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`niner`],em=e=>[...String(e)].map(e=>e===`.`?`decimal`:$p[+e]??e).join(` `),tm={L:[`left`,`sol`],R:[`right`,`sağ`],C:[`center`,`orta`]},nm=(e,t=1)=>String(Math.round((e%360+360)%360/t)*t%360||360).padStart(3,`0`),rm=e=>em(e.replace(/\D/g,``).padStart(2,`0`))+(tm[e.at(-1)]?` `+tm[e.at(-1)][0]:``),im=e=>em(e.replace(/([27])5$/,`$1`).replace(/0+$/,``).replace(/\.$/,`.0`)),am=[``,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`niner`],om=class{f;p;lang;name;on=!0;sign=qp[0];metric=!0;unit=null;before=``;now=null;patience=0;goal=null;asked=0;given=0;onSay=()=>0;speaking=()=>!1;onHush=()=>void 0;ready=()=>!0;onNearest=()=>void 0;queue=[];t=0;said_=0;clock=0;since=0;look=0;helped=0;helps=0;wants=null;held=null;wait=0;most=4;did=new Set;dest=null;strip=``;no=Jp[0];was=[0,0];constructor(e,t,n,r){this.f=e,this.p=t,this.lang=n,this.name=r}fresh(e){this.no=Jp[zp(e,Jp.length)],this.queue=[],this.now=this.held=null,this.wait=0,this.unit=null,this.before=``,this.did.clear(),this.dest=null,this.goal=null,this.wants=null,this.asked=this.given=0,this.t=1.1,this.since=this.clock,this.helps=0,this.was=[this.f.la,this.f.lo],this.onHush()}get air(){let e=this.now;return!e||e.back&&!e.mine&&this.patience<1?0:e.mine?2:1}get call(){return`${this.sign} ${this.no}`}get callSaid(){return`${this.sign} ${em(this.no)}`}unitOf(e,t){let n=Rp(t),r={tower:[`Tower`,`Kule`],departure:[`Departure`,`Kalkış Kontrol`],approach:[`Approach`,`Yaklaşma`],ground:[`Ground`,`Yer Kontrol`],area:[`Control`,`Kontrol`]}[e];return{kind:e,key:e+t.id,said:`${n} ${r[0]}`,shown:`${this.name(t)} ${this.lang===`tr`?r[1]:r[0]}`,freq:Xp(e,t.id,t),ap:t}}area(){let e=this.unit?.kind===`area`?this.unit:null;return e&&this.clock<this.look?e:(this.look=this.clock+2,this.areaAt(this.f.la,this.f.lo,e))}areaAt(e,t,n=null){let r=``,i=1e9,[a,o]=gu(e),s=(n,r)=>Math.hypot((n-e)*a,Eu(t,r)*o);for(let e of Fu){let t=s(e.la,e.lo);t<i&&(i=t,r=e.cc)}let c=Pp[0],l=0xe8d4a51000;for(let e of Pp)if(e[3].includes(r)){let t=s(e[1],e[2])*(n?.key===e[0]?.85:1);t<l&&(l=t,c=e)}return this.areaOf(c)}areaOf(e){let[t,n]=[e[0].slice(0,e[0].lastIndexOf(` `)),e[0].slice(e[0].lastIndexOf(` `)+1)];return{kind:`area`,key:e[0],said:e[0],shown:`${(t!==`Istanbul`||this.lang===`tr`?Yp[t]:null)??t} ${n===`Control`&&this.lang===`tr`?`Kontrol`:n}`,freq:Xp(`area`,e[0]),ap:null}}level(e,t=!1){let n=Math.max(2,(t?Math.ceil:Math.round)(e*Zp/1e3-(t?.05:0))),r=n*1e3/Zp,i=`${Math.round(r/100)*100}`.replace(/\B(?=(\d{3})+$)/g,this.lang===`tr`?`.`:`,`),a=this.metric?` (${i} m)`:``,o=n>9,s=this.metric?`${i} metre`:`${n}.000 fit`,c=o?` (FL${n*10})`:``;return{m:r,say:o?`flight level ${em(n*10)}`:`${am[n]} thousand feet`,en:(o?`flight level ${n*10}`:`${n},000 feet`)+a,to:s+(this.metric?`ye`:`e`)+c,at:s+(this.metric?`de`:`te`)}}wind(e,t){let n=nm(t+zp(e.id+`w`,9)*10-40,10),r=2+zp(e.id+`k`,9);return[`wind ${em(n)}, ${$p[r]??`one zero`} knots`,`wind ${n}° ${r} knots`,`rüzgâr ${n}° ${r} knot`]}qnh(e){return String(1008+zp(e.cc+`q`,17))}weather(e){let t=this.p.dest,n=this.p.end,r=!!t&&!!n&&!this.f.ground&&(this.did.has(`expect`)||!this.on&&this.p.left<6e4),i=this.f.under.ap??e,a=t??i;return{qnh:this.qnh(r?t:i),qnhTo:this.qnh(a),wind:this.wind(a,(t&&n?n.hdg:this.standing()?.hdg)??a.rw[0]?.hdg??0)[1].replace(/wind (\d+)° (\d+) knots/,`$1/$2`)}}standing(){let e=this.f.under.rw;return e?Math.abs(Eu(this.f.hdg,e.hdg))<90?{name:e.a,hdg:e.hdg}:{name:e.b,hdg:(e.hdg+180)%360}:null}big(){return this.f.S.id===`w330`?` heavy`:``}atc(e,t,n,r,i,a={}){let o=this.lang===`tr`,s=e=>e.replace(/(^|[.!?] )(\p{L})/gu,(e,t,n)=>t+n.toLocaleUpperCase(this.lang));return{key:e,mine:!1,unit:this.unit,say:`${this.callSaid}${this.did.has(`heard`+this.unit.key)?``:this.big()}, ${t}.`,text:s(o?r:n).replace(/[^?]$/,`$&.`),back:i&&[`${i[0]}, ${this.callSaid}.`,s(o?i[2]:i[1])+`.`],...a}}me(e,t,n,r){let i=this.lang===`tr`?r:n;return{key:e,mine:!0,hand:!1,unit:this.unit,say:`${t}.`,text:i[0].toLocaleUpperCase(this.lang)+i.slice(1)+`.`}}put(e){let t=this.ready(e.unit,e.mine);if(!t&&!this.now&&this.wait<this.most&&e.key!==`around`){this.held=e;return}t&&(this.wait=0),this.now=e,this.said_=0,this.patience=1,this.t=this.onSay(e)||q(1.4+e.text.length*.045,2,6.5),e.mine||this.did.add(`heard`+e.unit.key)}answer(e){let t=this.now;if(!t?.back||t.mine||e&&this.said_<.35)return!1;this.asked++,e&&(this.given++,this.onHush()),e&&t.key===`where`&&this.onNearest();let[n,r]=t.key===`where`&&e?[`request the nearest airport, `+this.callSaid+`.`,this.lang===`tr`?`En yakın havaalanına gitmek istiyoruz.`:`Request the nearest airport.`]:t.back;return this.put({key:t.key+`/r`,mine:!0,hand:e,unit:t.unit,say:n,text:r,then:t.then}),!0}request(){if(!this.on||this.now||this.held||this.queue.length||!this.unit||this.f.dead)return;let e=this.p.dest;if(this.f.ground){this.did.delete(`takeoff`),this.did.delete(`ready`),this.t=0;return}if(!e){this.did.delete(`greet`+this.unit.key),this.queue.push(()=>this.greet({fast:1}));return}this.queue.push(()=>this.me(`ask`,`${this.unit.said}, ${this.callSaid}, request distance to ${Rp(e)}`,`Request distance to ${this.name(e)}`,`${this.name(e)} için kalan yolu istiyoruz`),()=>{let t=this.p.left/Qp,n=Math.max(1,t>100?Math.round(t/10)*10:Math.round(t)),r=this.p.end;return this.atc(`far`,`${r?`expect runway ${rm(r.name)}, `:``}${em(n)} miles to go`,`${n} nautical miles (${Math.round(n*Qp/1e3)} km) to ${this.name(e)}${r?`, expect runway ${r.name}`:``}`,`${this.name(e)} için ${n} deniz mili (${Math.round(n*Qp/1e3)} km) kaldı${r?`, ${r.name} pistini bekleyin`:``}`)})}want(e){let t=this.f,n=this.p,r=n.dest,i=this.unit,a=e.home,o=xu(t.la,t.lo,a.la,a.lo).d,s=r!==a||e.flown>60||!this.did.has(`takeoff`);if(r&&n.end){let{s:e,x:o}=pf.line(n.end,t.la,t.lo),c=Math.abs(o);if(e<13500&&e>-300&&c<700+e*.12&&Math.abs(Eu(t.hdg,n.end.hdg))<60&&t.alt-r.e<1600&&!this.did.has(`around`))return this.unitOf(`tower`,r);if(i?.kind===`tower`&&i.ap===r&&s&&e<17e3&&e>-2500&&c<4e3&&!this.did.has(`around`))return i;let l=xu(a.la,a.lo,r.la,r.lo).d;if(n.left<Math.min(88e3,Math.max(26e3,l*.62))&&s)return this.unitOf(`approach`,r)}if(i?.kind===`tower`&&i.ap===a&&o<14e3&&(e.flown<16||t.agl<330)&&e.flown<70)return i;if(o<48e3&&t.alt<a.e+4300&&i?.kind!==`area`&&i?.kind!==`approach`)return this.unitOf(`departure`,a);let c=this.area();return i?.kind===`area`&&i.key!==c.key&&this.clock-this.since<(e.fast>1?40:75)?i:c}soon(e){let t=this.f,n=this.p.dest,r=[...t.ground||this.unit?.kind===`tower`?[this.unitOf(`tower`,e),this.unitOf(`departure`,e)]:[],...this.unit?[this.unit]:[],this.areaAt(t.la,t.lo)];if(!n)return r;let{d:i}=xu(t.la,t.lo,n.la,n.lo),a=e=>this.areaAt(t.la+(n.la-t.la)*e/i,t.lo+Eu(t.lo,n.lo)*e/i);return i>9e4&&r.push(a(7e4)),i>2e5&&r.push(a(16e4)),[...r,this.unitOf(`approach`,n),this.unitOf(`tower`,n)]}tune(e){this.unit&&this.unit.freq!==e.freq&&(this.before=this.unit.freq),this.unit=e,this.since=this.clock}pass(e,t){if(!this.unit){this.tune(e),this.queue.push(()=>this.greet(t));return}let n=t.fast<=4&&!(e.kind===`tower`&&this.p.on===!1&&this.f.agl<250);this.put(this.atc(`contact`,`contact ${e.said}, ${im(e.freq)}`,`Contact ${e.shown} on ${e.freq}`,`${e.shown} ile ${e.freq} frekansından görüşün`,[im(e.freq),e.freq,`${e.freq}, iyi günler`],{then:()=>this.tune(e)})),n&&this.queue.push(()=>{let t=this.level(this.f.alt),n=this.f.vs>2,r=this.f.vs<-2,i=n?[`climbing`,`climbing`,`tırmanıyoruz`]:r?[`descending`,`descending`,`alçalıyoruz`]:[``,`level`,`düz uçuyoruz`],a=this.p.end;return e.kind===`tower`&&a?this.me(`hello`,`${e.said}, ${this.callSaid}, runway ${rm(a.name)}, on final`,`${e.shown}, ${this.call}, on final, runway ${a.name}`,`${e.shown}, ${this.call}, ${a.name} pistine son yaklaşmadayız`):this.me(`hello`,`${e.said}, ${this.callSaid}${this.big()}, ${n||r?`passing`:`maintaining`} ${t.say}, ${i[0]||`good day`}`,`${e.shown}, ${this.call}, ${n||r?`passing`:`at`} ${t.en}, ${i[1]}`,`${e.shown}, ${this.call}, ${t.at}yiz, ${i[2]}`)}),this.queue.push(()=>this.unit?.key===e.key?this.greet(t):null)}lead(){let e=this.p.end,t=this.f;if(!e)return null;let{s:n,x:r}=pf.line(e,t.la,t.lo);if(n>5e3&&Math.abs(r)<(n-3500)*.8)return(Math.round((e.hdg-q(r/75,-45,45))/5)*5+360)%360;let[i,a]=gu(e.la),o=e.hdg*K,s=r>=0?1:-1,c=21500,l=Math.abs(r)<9e3&&n>21500?0:s*7500;return Math.round(xu(t.la,t.lo,e.la-Math.cos(o)*c/i-Math.sin(o)*l/i,e.lo-Math.sin(o)*c/a+Math.cos(o)*l/a).b/5)*5%360}heading(e){if(e===null)return null;let t=Eu(this.f.hdg,e);if(Math.abs(t)<7)return null;this.aim(e,null);let n=t<0,r=nm(e);return[`turn ${n?`left`:`right`} heading ${em(r)}`,`turn ${n?`left`:`right`}, heading ${r}°`,`${n?`sola`:`sağa`} dönün, baş ${r}°`]}aim(e,t){if(this.p.on){this.wants=null;return}this.wants={hdg:e??this.wants?.hdg??null,alt:t??this.wants?.alt??null,by:this.clock+(t===null?50:50+Math.abs(t-this.f.alt)/6)}}greet(e){let t=this.unit,n=this.p,r=this.f,i=n.dest,a=t.said,o=!this.did.has(`heard`+t.key);this.did.add(`greet`+t.key),this.dest=i;let s=o?[`${a}, radar contact, `,`radar contact. `,`radar teması var. `]:[``,``,``];if(t.kind===`tower`)return t.ap===e.home&&!i?null:this.landing(o);if(!i)return this.atc(`where`,`${s[0]}say your destination`,`${s[1]}Where would you like to go?`,`${s[2]}Nereye gitmek istiyorsunuz?`,[`local flight`,`Local flight, we stay in the area`,`Yerel uçuş, buralarda kalıyoruz`],{label:this.lang===`tr`?`En yakın havaalanı`:`Nearest airport`});if(t.kind===`approach`)return this.approach(s);if(n.on?n.phase===`approach`||n.phase===`final`:(r.alt-i.e)/.0524+14e3>n.left)return this.descend(s)??this.atc(`on`,`${s[0]}continue approach`,`${s[1]}Continue your approach`,`${s[2]}Yaklaşmaya devam edin`,[`continue approach`,`Continuing approach`,`Yaklaşmaya devam ediyoruz`]);let c=this.level(t.kind===`departure`?Math.min(n.cruise,3658):n.cruise),l=c.m>r.alt+250,u=xu(r.la,r.lo,i.la,i.lo).b,d=!n.on&&Math.abs(Eu(r.hdg,u))>12?this.heading(Math.round(u/5)*5):null;l&&this.aim(null,c.m);let f=d??[Wp(t,i)?`proceed direct ${Rp(i)}`:`proceed on course`,`proceed direct to ${this.name(i)}`,`doğrudan ${this.name(i)} yönüne devam edin`];return t.kind===`area`&&this.did.has(`direct`)&&!d?this.atc(`radar`,`${s[0]}${l?`climb to`:`maintain`} ${c.say}, ${l?`no speed restrictions`:`no reported traffic`}`,`${s[1]}${l?`Climb to`:`Maintain`} ${c.en}`,`${s[2]}${l?`${c.to} tırmanın`:`${c.at} kalın`}`,[`${l?`climb`:`maintain`} ${c.say}`,`${l?`Climbing to`:`Maintaining`} ${c.en}`,l?`${c.to} tırmanıyoruz`:`${c.at} kalıyoruz`]):(this.did.add(`direct`),this.atc(`climb`,`${s[0]}${l?`climb to ${c.say}, `:``}${f[0]}${d?`, then resume own navigation`:``}`,`${s[1]}${l?`Climb to ${c.en}, `:``}${f[1]}`,`${s[2]}${l?`${c.to} tırmanın, `:``}${f[2]}`,[`${l?`climb ${c.say}, `:``}${d?`heading `+f[0].split(`heading `)[1]:`direct `+Rp(i)}`,`${l?`Climbing to ${c.en}, `:``}${d?`heading `+f[1].split(`heading `)[1]:`direct to `+this.name(i)}`,`${l?`${c.to} tırmanıyoruz, `:``}${d?f[2].split(`, `)[1]:`${this.name(i)} yönüne`}`]))}descend(e=[``,``,``]){let t=this.p.dest,n=this.level(Math.max(3048,t.e+2400),!0);return this.did.add(`down`),n.m>this.f.alt-250?null:(this.aim(null,n.m),this.atc(`descend`,`${e[0]}descend to ${n.say}, no speed restrictions`,`${e[1]}Descend to ${n.en}`,`${e[2]}${n.to} alçalın`,[`descend ${n.say}`,`Descending to ${n.en}`,`${n.to} alçalıyoruz`]))}approach(e){let t=this.p.end,n=this.p.dest,r=this.level(n.e+Wu(t,2e4),!0),i=this.qnh(n),a=t.rw.len>1800&&!t.rw.soft?[`I L S `,`ILS `,`ILS ile `]:[``,``,``],o=r.m<this.f.alt-150;this.did.add(`expect`),this.did.add(`down`),this.strip=t.name;let s=this.p.on?null:this.heading(this.lead());return o&&this.aim(null,r.m),this.atc(`expect`,`${e[0]}${o?`descend to ${r.say}, `:``}${s?s[0]+`, `:``}expect ${a[0]}approach, runway ${rm(t.name)}, Q N H ${em(i)}`,`${e[1]}${o?`Descend to ${r.en}, `:``}QNH ${i}. Expect ${a[1]}approach, runway ${t.name}${s?`. `+s[1]:``}`,`${e[2]}${o?`${r.to} alçalın, `:``}basınç ${i}. ${t.name} pistine ${a[2]}yaklaşma bekleyin${s?`. `+s[2]:``}`,[`${o?`descend ${r.say}, `:``}Q N H ${em(i)}, runway ${rm(t.name)}`,`${o?`Descending to ${r.en}, `:``}runway ${t.name}`,`${o?`${r.to} alçalıyoruz, `:``}${t.name} pistini bekliyoruz`])}landing(e){let t=this.p.end,n=t.ap,r=this.wind(n,t.hdg);return this.did.add(`land`),this.wants=null,this.atc(`land`,`${e?this.unit.said+`, `:``}${r[0]}, runway ${rm(t.name)}, cleared to land`,`${r[1]}. Runway ${t.name}, cleared to land`,`${r[2]}. ${t.name} pisti, iniş serbest`,[`cleared to land, runway ${rm(t.name)}`,`Cleared to land, runway ${t.name}`,`${t.name} pistine iniş serbest, anlaşıldı`],{urgent:!0})}plan(e){let t=this.f,n=this.p;if(e.ground){if(e.landed){let e=t.under.ap,n=this.unit;if(!e||this.did.has(`vacate`)||t.v>24*t.S.k||t.v<.3)return;(n?.kind!==`tower`||n.ap!==e)&&this.tune(this.unitOf(`tower`,e)),this.did.add(`vacate`);let r=this.unitOf(`ground`,e),i=zp(e.id+`v`,2)===0;this.put(this.atc(`vacate`,`welcome to ${Rp(e)}, vacate ${i?`left`:`right`}, contact ground, ${im(r.freq)}`,`Welcome to ${this.name(e)}! Vacate the runway on the ${i?`left`:`right`}, ground on ${r.freq}`,`hoş geldiniz! Pisti ${i?`soldan`:`sağdan`} boşaltın, Yer Kontrol ${r.freq}`,[`vacate ${i?`left`:`right`}, thank you, good day`,`Vacating ${i?`left`:`right`}, thank you, good day`,`${i?`Soldan`:`Sağdan`} çıkıyoruz, teşekkürler, iyi günler`]));return}let n=this.standing(),r=e.home;if(this.did.has(`takeoff`)||!n)return;this.tune(this.unitOf(`tower`,r));let i=this.wind(r,n.hdg);if(t.v<3&&!this.did.has(`ready`)){this.did.add(`ready`),this.put(this.me(`ready`,`${this.unit.said}, ${this.callSaid}${this.big()}, runway ${rm(n.name)}, ready for departure`,`${this.unit.shown}, ${this.call}, runway ${n.name}, ready for departure`,`${this.unit.shown}, ${this.call}, ${n.name} pistinde kalkışa hazırız`));return}this.did.add(`takeoff`),this.put(this.atc(`takeoff`,`${i[0]}, runway ${rm(n.name)}, cleared for take-off`,`${i[1]}. Runway ${n.name}, cleared for take-off`,`${i[2]}. ${n.name} pisti, kalkış serbest`,[`cleared for take-off, runway ${rm(n.name)}`,`Cleared for take-off, runway ${n.name}`,`${n.name} pistinden kalkış serbest, anlaşıldı`]));return}this.did.has(`vacate`)&&(this.did.clear(),this.unit=null);let r=this.want(e),i=this.unit;if(!i||r.key!==i.key){this.pass(r,e);return}if(n.dest!==this.dest){let e=this.dest;this.dest=n.dest;for(let e of[`expect`,`ils`,`land`,`down`,`around`,`direct`])this.did.delete(e);if(n.dest&&(e||this.did.has(`greet`+i.key))&&i.kind!==`tower`){let e=n.dest,r=xu(t.la,t.lo,e.la,e.lo),a=!n.on&&Math.abs(Eu(t.hdg,r.b))>12?this.heading(Math.round(r.b/5)*5):null;this.did.add(`direct`),this.put(this.atc(`direct`,`${a?a[0]+`, `:``}cleared ${Wp(i,e)?`direct `+Rp(e):`on course`}`,`Cleared direct to ${this.name(e)}${a?`, `+a[1]:``}`,`doğrudan ${this.name(e)} yönüne serbest${a?`. `+a[2]:``}`,[`direct ${Rp(e)}`,`Direct to ${this.name(e)}`,`${this.name(e)} yönüne gidiyoruz`]))}return}if(!n.dest||!n.end)return;let a=n.end,{s:o,x:s}=pf.line(a,t.la,t.lo),c=t.alt-n.dest.e-Wu(a,o);if(i.kind===`area`&&!this.did.has(`down`)&&n.cruise>4200&&(n.on?n.phase===`approach`:(t.alt-n.dest.e)/.0524+14e3>n.left)){let e=this.descend();e&&this.put(e);return}if(i.kind===`approach`&&this.did.has(`expect`)){if(this.strip!==a.name){this.strip=a.name,this.did.delete(`ils`),this.put(this.atc(`expect`,`expect runway ${rm(a.name)}`,`Expect runway ${a.name}`,`${a.name} pistini bekleyin`,[`runway ${rm(a.name)}`,`Runway ${a.name}`,`${a.name} pistini bekliyoruz`]));return}if(!this.did.has(`ils`)&&(n.on?n.leg>=2:o>5500&&Math.abs(s)<(o-3500)*.8&&Math.abs(Eu(t.hdg,a.hdg))<120)){this.did.add(`ils`),this.did.delete(`around`);let e=this.heading(n.on?Math.round(n.course/5)*5:this.lead()),t=a.rw.len>1800&&!a.rw.soft;this.put(this.atc(`ils`,`${e?e[0]+`, `:``}cleared ${t?`I L S `:``}approach, runway ${rm(a.name)}, report established`,`${e?e[1]+`. Cleared`:`cleared`} ${t?`ILS `:``}approach, runway ${a.name}`,`${e?e[2]+`. `:``}${a.name} pistine ${t?`ILS `:``}yaklaşma serbest`,[`cleared ${t?`I L S `:``}approach, runway ${rm(a.name)}`,`Cleared approach, runway ${a.name}`,`${a.name} pistine yaklaşıyoruz`]));return}if(!n.on&&this.clock-this.helped>28&&!this.wants){let e=this.lead();if(e!==null&&Math.abs(Eu(t.hdg,e))>14){this.helped=this.clock;let t=this.heading(e);this.put(this.atc(`vector`,t[0]+`, vectors to final approach`,t[1],t[2],[`heading ${em(nm(e))}`,`Heading ${nm(e)}°`,`Baş ${nm(e)}°`]));return}}}if(i.kind===`tower`&&i.ap===n.dest&&!n.on&&o>0){if(!this.did.has(`around`)&&o<1700&&o>250&&t.agl>25&&(Math.abs(s)>170||c>110)){this.did.add(`around`);for(let e of[`ils`,`land`,`expect`])this.did.delete(e);this.put(this.atc(`around`,`go around, I say again, go around`,`Go around! Full power, climb and try again`,`Pas geçin! Tam güç verin, yükselin, yeniden deneyelim`,[`going around`,`Going around`,`Pas geçiyoruz`],{urgent:!0}));return}if(o>1500&&this.clock-this.helped>13&&this.helps<5&&this.did.has(`land`)){let e=Math.abs(s)>70+o*.022,t=c>45+o*.012,n=c<-(35+o*.008);if(e||t||n){this.helped=this.clock,this.helps++;let n=s>0;this.put(e?this.atc(`line`,`you are ${n?`right`:`left`} of the centreline, turn ${n?`left`:`right`} slightly`,`You are ${n?`right`:`left`} of the centre line, turn ${n?`left`:`right`} a little`,`pistin ${n?`sağındasınız, hafif sola`:`solundasınız, hafif sağa`} dönün`):t?this.atc(`high`,`you are above the glide path, increase descent`,`You are too high, descend faster`,`fazla yüksektesiniz, daha hızlı alçalın`):this.atc(`deep`,`you are below the glide path, check altitude`,`You are too low, level off for a moment`,`fazla alçaktasınız, biraz düz uçun`))}}}}step(e,t){this.clock+=e;let n=this.f;if(t.dead||!this.on){(this.now||this.held||this.queue.length)&&(this.now=this.held=null,this.queue=[],this.onHush()),this.goal=null;return}Math.hypot(n.la-this.was[0],(n.lo-this.was[1])*Math.cos(n.la*K))>.35&&(this.now=this.held=null,this.wait=0,this.queue=[],this.t=.6,this.onHush(),this.wants=null,t.ground||(this.unit=null,this.did.add(`down`),this.did.add(`direct`),this.dest=this.p.dest)),this.was=[n.la,n.lo];let r=this.wants;if(r&&(this.p.on||t.ground||this.clock>r.by)&&(this.wants=null),this.wants){let e=this.wants.hdg===null?null:Eu(n.hdg,this.wants.hdg),t=this.wants.alt===null?null:this.wants.alt-n.alt;e!==null&&Math.abs(e)<5&&(this.wants.hdg=null),t!==null&&Math.abs(t)<60&&(this.wants.alt=null),this.goal={turn:this.wants.hdg===null?null:e,up:this.wants.alt===null?null:t},this.wants.hdg===null&&this.wants.alt===null&&(this.wants=null)}else this.goal=null;this.most=t.fast>1?1:4;let i=this.now,a=this.held;if(a){this.wait+=e,a.key===`ready`&&n.v>6?this.held=null:(this.wait>=this.most||this.ready(a.unit,a.mine))&&(this.held=null,this.put(a));return}if(i){if(this.said_+=e,this.t-=e,i.key===`ready`&&n.v>6&&this.said_>.8&&(this.onHush(),this.t=0),this.t>0||this.speaking()&&this.said_<14)return;if(i.back&&!i.mine){let n=t.fast>1?2.2:6.5;if(this.patience-=e/n,this.patience>0)return;this.answer(!1);return}this.now=null,this.t=t.fast>1?.25:.6,i.then?.();return}if(!((this.t-=e)>0)){for(;this.queue.length;){let e=this.queue.shift()();if(e){this.put(e);return}}this.plan(t)}}},sm=``+new URL(`a-6fPCrrRG.bin`,import.meta.url).href,cm=``+new URL(`b-DtqpzIaT.bin`,import.meta.url).href,lm=``+new URL(`c-BGCUIX6F.bin`,import.meta.url).href,um=``+new URL(`d-BFUVP8mm.bin`,import.meta.url).href,dm=``+new URL(`e-CRZGY1_1.bin`,import.meta.url).href,fm=``+new URL(`f-COebTeH_.bin`,import.meta.url).href,pm=``+new URL(`g-DTyMzG-7.bin`,import.meta.url).href,mm=``+new URL(`h-Bx4yEb0v.bin`,import.meta.url).href,hm=``+new URL(`i-CSWx4mIx.bin`,import.meta.url).href,gm=``+new URL(`j-Conxgcys.bin`,import.meta.url).href,_m=``+new URL(`k-Qm753aU9.bin`,import.meta.url).href,vm=``+new URL(`n10e-CgtQ-LsT.bin`,import.meta.url).href,ym=``+new URL(`n10f-BnBfB8Jz.bin`,import.meta.url).href,bm=``+new URL(`n10g-fGvrrdeo.bin`,import.meta.url).href,xm=``+new URL(`n10h-B7WI-F4T.bin`,import.meta.url).href,Sm=``+new URL(`n10i-D_O9G2jk.bin`,import.meta.url).href,Cm=``+new URL(`n10j-C9fC_BsZ.bin`,import.meta.url).href,wm=``+new URL(`n10k-kyafr3tK.bin`,import.meta.url).href,Tm=``+new URL(`n10l-BIzdXUZD.bin`,import.meta.url).href,Em=``+new URL(`n11f-DESYZtka.bin`,import.meta.url).href,Dm=``+new URL(`n11g-Cm_lLmoD.bin`,import.meta.url).href,Om=``+new URL(`n11h-Dv-k1-Vc.bin`,import.meta.url).href,km=``+new URL(`n11i-DBedEtAz.bin`,import.meta.url).href,Am=``+new URL(`n11j-CwCa75MQ.bin`,import.meta.url).href,jm=``+new URL(`n11k-C-GxqFDg.bin`,import.meta.url).href,Mm=``+new URL(`n11l-ClbbK-OC.bin`,import.meta.url).href,Nm=``+new URL(`n12e-YhRSzyxY.bin`,import.meta.url).href,Pm=``+new URL(`n12f-CBPkgZbz.bin`,import.meta.url).href,Fm=``+new URL(`n12g-BLR_1LVu.bin`,import.meta.url).href,Im=``+new URL(`n12h-I5ZggWhH.bin`,import.meta.url).href,Lm=``+new URL(`n12i-B1YSV1Uo.bin`,import.meta.url).href,Rm=``+new URL(`n12k-DiKihB3H.bin`,import.meta.url).href,zm=``+new URL(`n12l-Dheap-x8.bin`,import.meta.url).href,Bm=``+new URL(`n13e-BWCK5UmO.bin`,import.meta.url).href,Vm=``+new URL(`n13f-3dQYWtwO.bin`,import.meta.url).href,Hm=``+new URL(`n13g-CSxka5IA.bin`,import.meta.url).href,Um=``+new URL(`n13h-BduaGFbf.bin`,import.meta.url).href,Wm=``+new URL(`n13i-50NSCNWQ.bin`,import.meta.url).href,Gm=``+new URL(`n13j-5eMqTVTy.bin`,import.meta.url).href,Km=``+new URL(`n13k-BfKKG9Xq.bin`,import.meta.url).href,qm=``+new URL(`n14f-DXkU6QSf.bin`,import.meta.url).href,Jm=``+new URL(`n14g-BM_QLzH5.bin`,import.meta.url).href,Ym=``+new URL(`n14h-D5dzKnwf.bin`,import.meta.url).href,Xm=``+new URL(`n14i-RVfCsMGx.bin`,import.meta.url).href,Zm=``+new URL(`n14j-hAzh_CCl.bin`,import.meta.url).href,Qm=``+new URL(`n14k-DjRUJ461.bin`,import.meta.url).href,$m=``+new URL(`n14l-Cdntlf9u.bin`,import.meta.url).href,eh=``+new URL(`n15d-BGmX3ic0.bin`,import.meta.url).href,th=``+new URL(`n15f-D0JvuFfx.bin`,import.meta.url).href,nh=``+new URL(`n15g-Ccz0ZrI-.bin`,import.meta.url).href,rh=``+new URL(`n15h-CnneI6Ni.bin`,import.meta.url).href,ih=``+new URL(`n15i-ITIWL5kQ.bin`,import.meta.url).href,ah=``+new URL(`n15j-DgjYFgQi.bin`,import.meta.url).href,oh=``+new URL(`n15k-7TIKQx3X.bin`,import.meta.url).href,sh=``+new URL(`n16d-Dwzcd7nx.bin`,import.meta.url).href,ch=``+new URL(`n16e-Bwf2DJ0c.bin`,import.meta.url).href,lh=``+new URL(`n16h-BPgLZyzw.bin`,import.meta.url).href,uh=``+new URL(`n16i-DxKcqD89.bin`,import.meta.url).href,dh=``+new URL(`n16j-DDrGiRPy.bin`,import.meta.url).href,fh=``+new URL(`n16k-CrAH7tPH.bin`,import.meta.url).href,ph=``+new URL(`n16l-ChBGwIO4.bin`,import.meta.url).href,mh=``+new URL(`n17h-wVrOm018.bin`,import.meta.url).href,hh=``+new URL(`n17i-C_sHMKyB.bin`,import.meta.url).href,gh=``+new URL(`n17j-D9OrBo9L.bin`,import.meta.url).href,_h=``+new URL(`n17k-DLuoaR_U.bin`,import.meta.url).href,vh=``+new URL(`n8h-Ak3NGIfr.bin`,import.meta.url).href,yh=``+new URL(`n8j-6R6TKaEP.bin`,import.meta.url).href,bh=``+new URL(`n8k-BVDFqN22.bin`,import.meta.url).href,xh=``+new URL(`n9e-CuaLP6Pe.bin`,import.meta.url).href,Sh=``+new URL(`n9f-BwM94Wq2.bin`,import.meta.url).href,Ch=``+new URL(`n9g-BvdV04zi.bin`,import.meta.url).href,wh=``+new URL(`n9h-CILnsTZw.bin`,import.meta.url).href,Th=``+new URL(`n9i-BBposNTt.bin`,import.meta.url).href,Eh=``+new URL(`n9j-CoBfXk-t.bin`,import.meta.url).href,Dh=``+new URL(`n9k-Cz_932_7.bin`,import.meta.url).href,Oh=``+new URL(`n9l-85foQ7tX.bin`,import.meta.url).href,kh=``+new URL(`z-R7jBAt2T.bin`,import.meta.url).href,Ah=Object.assign({"./v/a.bin":sm,"./v/b.bin":cm,"./v/c.bin":lm,"./v/d.bin":um,"./v/e.bin":dm,"./v/f.bin":fm,"./v/g.bin":pm,"./v/h.bin":mm,"./v/i.bin":hm,"./v/j.bin":gm,"./v/k.bin":_m,"./v/n10e.bin":vm,"./v/n10f.bin":ym,"./v/n10g.bin":bm,"./v/n10h.bin":xm,"./v/n10i.bin":Sm,"./v/n10j.bin":Cm,"./v/n10k.bin":wm,"./v/n10l.bin":Tm,"./v/n11f.bin":Em,"./v/n11g.bin":Dm,"./v/n11h.bin":Om,"./v/n11i.bin":km,"./v/n11j.bin":Am,"./v/n11k.bin":jm,"./v/n11l.bin":Mm,"./v/n12e.bin":Nm,"./v/n12f.bin":Pm,"./v/n12g.bin":Fm,"./v/n12h.bin":Im,"./v/n12i.bin":Lm,"./v/n12k.bin":Rm,"./v/n12l.bin":zm,"./v/n13e.bin":Bm,"./v/n13f.bin":Vm,"./v/n13g.bin":Hm,"./v/n13h.bin":Um,"./v/n13i.bin":Wm,"./v/n13j.bin":Gm,"./v/n13k.bin":Km,"./v/n14f.bin":qm,"./v/n14g.bin":Jm,"./v/n14h.bin":Ym,"./v/n14i.bin":Xm,"./v/n14j.bin":Zm,"./v/n14k.bin":Qm,"./v/n14l.bin":$m,"./v/n15d.bin":eh,"./v/n15f.bin":th,"./v/n15g.bin":nh,"./v/n15h.bin":rh,"./v/n15i.bin":ih,"./v/n15j.bin":ah,"./v/n15k.bin":oh,"./v/n16d.bin":sh,"./v/n16e.bin":ch,"./v/n16h.bin":lh,"./v/n16i.bin":uh,"./v/n16j.bin":dh,"./v/n16k.bin":fh,"./v/n16l.bin":ph,"./v/n17h.bin":mh,"./v/n17i.bin":hh,"./v/n17j.bin":gh,"./v/n17k.bin":_h,"./v/n8h.bin":vh,"./v/n8j.bin":yh,"./v/n8k.bin":bh,"./v/n9e.bin":xh,"./v/n9f.bin":Sh,"./v/n9g.bin":Ch,"./v/n9h.bin":wh,"./v/n9i.bin":Th,"./v/n9j.bin":Eh,"./v/n9k.bin":Dh,"./v/n9l.bin":Oh,"./v/z.bin":kh}),jh=108,Mh=576/16e3,Nh=2,Ph=3,Fh=48,Ih={",":.11,".":.25,"!":.25},Lh=class{into;mute;packs=new Map;last=new Map;busyNet=!1;again=0;fails=0;till=0;run=0;live=null;skip=-1;wait=!1;wish=[];constructor(e,t){this.into=e,this.mute=t}get busy(){return this.now<this.till}now=0;need(e,t){if(this.mute)return;let n=performance.now();this.wish=[`z`,...t.map(Gp),...e.map(Up)];for(let e of this.wish)this.last.set(e,n);for(let e of this.packs.keys())n-(this.last.get(e)??0)>15e4&&this.packs.delete(e);this.next()}gone(e){return!this.packs.has(e)&&!!Ah[`./v/${e}.bin`]}next(){let e=this.busyNet||this.wait||performance.now()<this.again?null:this.wish.find(e=>this.gone(e));e&&this.load(e)}ready(e,t){return this.mute||!this.into()||performance.now()<this.again||![`z`,...t?[]:[Up(e)],...e.ap?[Gp(e.ap)]:[]].some(e=>this.gone(e))}async load(e){this.busyNet=!0;try{let t=await fetch(Ah[`./v/${e}.bin`],{priority:`low`});if(!t.ok)throw Error(String(t.status));let n=await t.arrayBuffer(),r=new DataView(n).getUint32(0,!0),{k:i,n:a,t:o}=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),s=0;this.packs.set(e,{at:new Map(i.split(`|`).map((e,t)=>{let n=s;return s+=a[t],[e,[n,a[t],o[t]/1e3]]})),mp3:new Uint8Array(n,4+r)}),this.fails=0}catch{this.again=performance.now()+Math.min(60,++this.fails**2)*1e3}this.busyNet=!1,this.next()}say(e,t,n=1){let r=this.into(),i=typeof t==`string`?`z`:Up(t),a=this.packs.get(i);if(!r||!a)return 0;let o=e=>{let t=a.at.get(e);if(t)return{p:a,is:t};for(let[n,r]of this.packs)if(n[0]===`n`&&(t=r.at.get(`${i}:${e}`)))return{p:r,is:t};return null},s=t===`box`?[`#`+e]:Kp(e,e=>!!o(e)),c=s.map(o).filter(e=>!!e);if(!c.length)return 0;this.hush();let l=c.reduce((e,t)=>e+Nh+t.is[1]+Ph,0),u=Math.max(0,Fh-l),d=new Uint8Array((l+u)*jh),f=0,p=0,m=0,h=c.map(({p:e,is:[t,n,r]},i)=>{let a=e.mp3.subarray((t-Nh)*jh,(t+n+Ph+(i===c.length-1?u:0))*jh),o={at:f,off:(p+Nh)*Mh,secs:r};return d.set(a,p*jh),m=p*jh+a.length,p+=Nh+n+Ph,f+=r+(i===c.length-1?0:Ih[s[i].at(-1)]??-.01),o}),g=t===`box`?.02:.16;return this.till=performance.now()+(g+f)*1e3,this.play(++this.run,r.c,r.to,d.buffer.slice(0,m),h,r.c.currentTime+g,n),g+f}async play(e,t,n,r,i,a,o){try{this.skip<0&&await this.measure(t);let s=await t.decodeAudioData(r);if(e!==this.run)return;let c=t.createGain(),l=Math.max(a,t.currentTime+.01),u=[];c.gain.value=o,c.connect(n);for(let e of i){let n=t.createBufferSource(),r=t.createGain(),i=l+e.at,a=i+e.secs;n.buffer=s,n.connect(r).connect(c),r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(1,i+.006),r.gain.setValueAtTime(1,a-.01),r.gain.linearRampToValueAtTime(0,a),n.start(i,e.off+this.skip,e.secs+.005),u.push(n)}this.live={g:c,s:u},u.at(-1).onended=()=>{c.disconnect(),this.live?.g===c&&(this.live=null)}}catch{e===this.run&&(this.till=0)}}async measure(e){let t=this.packs.get(`z`)??[...this.packs.values()][0],n=0,r=-1;try{let i=await e.decodeAudioData(t.mp3.slice(0,5184).buffer),a=i.getChannelData(0);for(let e=1,t=Math.min(a.length,Math.round(.17*i.sampleRate));e<t;e++)Math.abs(a[e])>Math.abs(a[n])&&(n=e);r=n/i.sampleRate-578/16e3}catch{}this.skip=r>-.02&&r<.13?Math.max(0,r):1105/16e3}hush(){this.run++,this.till=0;let e=this.live;if(this.live=null,!e)return;let t=e.g.context.currentTime;e.g.gain.setTargetAtTime(0,t,.012);for(let n of e.s)n.stop(t+.08)}},Rh=[{name:`min`,dpr:.7,maxPx:55e4,grid:24,err:2.1,tiles:120,aniso:1,detail:!1,clouds:0,reach:1100,dense:.35,town:45e3,lowMem:!0,cap:30},{name:`low`,dpr:1,maxPx:1e6,grid:24,err:1.6,tiles:170,aniso:2,detail:!0,clouds:20,reach:2100,dense:.55,town:9e4,lowMem:!0,cap:0},{name:`mid`,dpr:1.3,maxPx:19e5,grid:24,err:1.2,tiles:250,aniso:4,detail:!0,clouds:44,reach:3600,dense:.85,town:1e5,lowMem:!1,cap:0},{name:`high`,dpr:2,maxPx:37e5,grid:24,err:.92,tiles:360,aniso:8,detail:!0,clouds:70,reach:5200,dense:1.15,town:18e4,lowMem:!1,cap:0}],zh=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;function Bh(e){let t=navigator,n=``;try{let t=e.getExtension(`WEBGL_debug_renderer_info`);n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER))}catch{}return{gpu:n,mem:t.deviceMemory??8,cpu:t.hardwareConcurrency||4}}function Vh(e){let{gpu:t,mem:n,cpu:r}=Bh(e);return!zh&&(n<=4||r<=4)&&/Intel|Radeon.*Graphics|Mali|Adreno|PowerVR/i.test(t)&&!/Arc|Iris|RX|Pro\b/i.test(t)}function Hh(e){let{gpu:t,mem:n,cpu:r}=Bh(e);return/SwiftShader|llvmpipe|Basic Render|Software/i.test(t)?{start:0,top:0}:zh?n<=3||r<=4||/Mali-(4|T|G31|G51|G52|G57)|Adreno \(TM\) (3|4|50|51|60|61)|PowerVR/i.test(t)?n<=2?{start:0,top:1}:{start:1,top:1}:{start:/Adreno \(TM\) (6[5-9]|7[2-9]|8)|Mali-G(77|78|6[12]\d|7[12]\d)|Immortalis|Apple/i.test(t)?2:1,top:2}:/Intel/i.test(t)&&!/Arc|Iris/i.test(t)?{start:n<=4||r<=4?1:2,top:3}:n<=4||r<=4?{start:1,top:3}:{start:/NVIDIA|Radeon RX|Arc|Apple M/i.test(t)?3:2,top:3}}var Uh=class{n=0;sum=0;slow=0;good=0;hush=3;tries=4;tried=!1;fps=60;enough(){this.tries=0,this.tried=!1}frame(e,t,n,r){if(e>400||(this.n++,this.sum+=e,this.sum<1e3))return 0;if(this.fps=this.n*1e3/this.sum,this.n=0,this.sum=0,this.hush>0)return this.hush--,0;if(!t)return 0;let i=n?Math.min(40,n*.95):40,a=this.fps<i*.55;return this.fps<i?(this.good=0,this.slow+=a?1.5:1,this.slow<3?0:(this.tried&&(this.tries=0),this.tried=!1,this.slow=0,this.hush=2,a?-2:-1)):(this.slow=Math.max(0,this.slow-1),this.good=this.fps>=(n?n*.93:56)?this.good+1:0,!r||!this.tries||this.good<r?0:(this.good=0,this.hush=2,this.tries--,this.tried=!0,1))}},Wh={map:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20zM9 4v13.5M15 6.5V20"/></svg>`,view:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H8l1.4-2h5.2L16 6h2.5A2.5 2.5 0 0 1 21 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/><circle cx="12" cy="12.3" r="3.6"/></svg>`,menu:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 7h9M18.5 7H20M4 17h2M11.5 17H20"/><circle cx="15.8" cy="7" r="2.4"/><circle cx="8.8" cy="17" r="2.4"/></svg>`,pilot:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 12.8v-1.7L13.4 6.3V3.4a1.4 1.4 0 0 0-2.8 0v2.9L2.5 11.1v1.7l8.1-2.1v5l-2.2 1.7v1.3l3.6-1 3.6 1v-1.3l-2.2-1.7v-5z"/></svg>`,x:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,office:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M4.500 20V5.200L14 3.500V20M14 9.500l5.500 1V20M2.500 20h19M7.500 8.500h3.200M7.500 12h3.200M7.500 15.500h3.200M16.800 14v.1M16.800 17v.1"/></svg>`,next:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>`,back:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>`,skip:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 5.500v13l8-6.500zM12 5.500v13l8-6.500z"/></svg>`,face:e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M8.6 9.4v.2M15.4 9.4v.2${e===`fine`?`M7.8 14c1 1.700 2.500 2.500 4.200 2.500s3.200-.800 4.200-2.500`:e===`so`?`M8 15.300h8`:`M7.8 16.500c1-1.700 2.500-2.500 4.200-2.500s3.200.800 4.200 2.500`}"/></svg>`,star:e=>`<svg viewBox="0 0 24 24" fill="${e?`#ffc53a`:`rgba(255,255,255,.16)`}"><path d="m12 2.6 2.9 6 6.5.900-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.900z"/></svg>`},Z=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r},Gh=(e,t,n,r=``)=>{let i=Z(`button`,`btn `+e,`${t}<span></span>${r?`<kbd>${r}</kbd>`:``}`);return i.type=`button`,i.querySelector(`span`).textContent=n,i},Kh=class{set;root=document.getElementById(`ui`);touch=!1;stick={x:0,y:0,on:!1};brake=!1;names=Z(`div`,`names`);onLever=()=>void 0;onMap=()=>void 0;onView=()=>void 0;onPilot=()=>void 0;onFast=()=>void 0;onSet=()=>void 0;onOffice=()=>void 0;onSkip=()=>void 0;onAnswer=()=>void 0;onRestart=()=>void 0;onOpen=()=>void 0;spd=Z(`div`,`num spd hud-shadow`,`<small></small><b>0</b><u></u><div class="sub"></div>`);alt=Z(`div`,`num alt hud-shadow`,`<small></small><b>0</b><u></u><div class="sub"></div>`);pow=Z(`div`,`pow hud-shadow`,`<small></small><div><i></i></div>`);trip=Z(`div`,`trip`,`<i></i><span></span><em></em><u hidden><s></s><b></b><q></q></u>`);task=Z(`div`,`task`,`<b></b><span></span><em></em>`);bSkip=Gh(`skip`,Wh.skip,X(`skip`),`V`);hintE=Z(`div`,`hint gone`);air=Z(`div`,`radio`,`<div><b></b><em></em><p></p></div><q></q><button type="button"><i></i><span></span><kbd>T</kbd></button>`);path=Z(`div`,`path hud-shadow`);fps=Z(`div`,`fps hud-shadow`);bPilot=Gh(``,Wh.pilot,X(`pilot`),`P`);bFast=Gh(``,`<b>×1</b>`,X(`time`),`F`);bBrake=Gh(`brk`,``,X(`brake`));knob;pad;lever;card=Z(`div`,`veil`);last={};hintKey=``;low=!0;until=0;constructor(e){this.set=e;let t=this.root,n=Z(`div`,`tl`),r=Z(`div`,`tr`),i=Z(`div`,`top`),a=Gh(``,Wh.map,X(`map`),`M`),o=Gh(``,Wh.view,X(`view`),`C`),s=Gh(``,Wh.menu,X(`menu`)),c=Gh(`firm`,Wh.office,X(`office`),`J`);n.append(s,a,o),r.append(this.bPilot,this.bFast,c);let l=Z(`div`,`tag`);l.textContent=X(`trial`),this.trip.hidden=this.task.hidden=this.bSkip.hidden=this.air.hidden=!0,this.path.hidden=!0,i.append(l,this.trip,this.task,this.bSkip,this.air),this.pad=Z(`div`,`stick`,`<svg viewBox="0 0 136 136" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m61 20 7-7 7 7M61 116l7 7 7-7M20 61l-7 7 7 7M116 61l7 7-7 7"/></svg><i></i>`),this.knob=this.pad.querySelector(`i`),this.lever=Z(`div`,`lever`,`<em></em><i>0</i><span class="hud-shadow"></span>`),this.lever.querySelector(`span`).textContent=X(`power`),this.card.hidden=!0,t.append(this.names,this.path,this.spd,this.alt,this.pow,this.hintE,this.pad,this.lever,this.bBrake,n,i,r,this.fps,this.card);let u=matchMedia(`(max-width: 720px) and (orientation: portrait)`);this.hang=()=>{u.matches||this.inside?i.append(this.hintE):t.insertBefore(this.hintE,this.pad)},this.hang(),u.addEventListener(`change`,this.hang),this.spd.querySelector(`small`).textContent=X(`speed`),this.alt.querySelector(`small`).textContent=X(`alt`),this.pow.querySelector(`small`).textContent=X(`power`);let d=(e,t)=>e.addEventListener(`click`,n=>{n.stopPropagation(),e.blur?.(),t()});d(a,()=>this.onMap()),d(o,()=>this.onView()),d(s,()=>this.menu()),d(this.bPilot,()=>this.onPilot()),d(this.bFast,()=>this.onFast()),d(c,()=>this.onOffice()),d(this.bSkip,()=>this.onSkip()),d(this.air.querySelector(`button`),()=>this.onAnswer()),this.hands(),t.classList.add(`ground`),zh&&this.useTouch(!0),window.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&this.useTouch(!0)},!0)}hang;inside=!1;cabin(e,t){this.root.classList.toggle(`lean`,t),this.inside!==e&&(this.inside=e,this.root.classList.toggle(`cabin`,e),this.hang())}useTouch(e){this.touch!==e&&(this.touch=e,this.root.classList.toggle(`touch`,e))}hands(){let e=(e,t,n)=>{let r=-1;e.addEventListener(`pointerdown`,n=>{r===-1&&(r=n.pointerId,e.setPointerCapture(r),n.preventDefault(),n.stopPropagation(),t(n,!0))}),e.addEventListener(`pointermove`,e=>{e.pointerId===r&&t(e,!1)});let i=e=>{e.pointerId===r&&(r=-1,n())};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`lostpointercapture`,i),e.addEventListener(`contextmenu`,e=>e.preventDefault())};e(this.pad,e=>{let t=this.pad.getBoundingClientRect(),n=t.width/2,r=(e.clientX-t.left-n)/(n*.82),i=(e.clientY-t.top-n)/(n*.82),a=Math.max(1,Math.hypot(r,i)),o=e=>{let t=Math.abs(e);return t<.08?0:Math.sign(e)*((t-.08)/.92)**1.25};this.stick={x:o(r/a),y:o(i/a),on:!0},this.knob.style.transform=`translate(${r/a*n*.62}px, ${i/a*n*.62}px)`},()=>{this.stick={x:0,y:0,on:!1},this.knob.style.transform=``}),e(this.lever,e=>{let t=this.lever.getBoundingClientRect(),n=q(1-(e.clientY-t.top-21)/(t.height-42),0,1);this.onLever(n<.04?0:n>.96?1:n)},()=>void 0),e(this.bBrake,()=>{this.brake=!0,this.bBrake.classList.add(`on`)},()=>{this.brake=!1,this.bBrake.classList.remove(`on`)})}text(e,t,n){this.last[e]!==n&&(this.last[e]=n,t.textContent=n)}numbers(e){let t=this.set.metric,n=Math.round(e.v*(t?3.6:1.94384)),r=this.low?Math.max(0,e.agl):e.alt,i=t?r:r*3.28084,a=t?i>1500?10:1:i>5e3?50:10;this.low=e.agl<(this.low?650:500),this.text(`al`,this.alt.children[0],X(this.low?`agl`:`alt`)),this.text(`s`,this.spd.children[1],String(n)),this.text(`su`,this.spd.children[2],t?X(`km`)===`km`&&X(`min`)===`dk`?`km/sa`:`km/h`:`kt`),this.text(`a`,this.alt.children[1],Sf(Math.round(i/a)*a)),this.text(`au`,this.alt.children[2],t?`m`:`ft`);let o=e.vs,s=t?Math.abs(o).toFixed(0)+` m/s`:Math.round(Math.abs(o)*196.85/50)*50+` ft/min`;this.text(`v`,this.alt.children[3],e.down?X(`onGround`):Math.abs(o)<.6?t?`0 m/s`:`0 ft/min`:(o>0?`↑ `:`↓ `)+s);let c=Math.round(e.thr*100);if(this.last.p!==String(c)){this.last.p=String(c),this.pow.querySelector(`i`).style.transform=`scaleX(${e.thr})`;let t=this.lever.querySelector(`i`),n=this.lever.querySelector(`em`);t.textContent=String(c),t.style.bottom=`calc(21px + (100% - 42px) * ${e.thr})`,n.style.height=`calc((100% - 8px) * ${e.thr})`}this.last.gr!==String(e.idle)&&(this.last.gr=String(e.idle),this.root.classList.toggle(`ground`,e.idle)),this.bPilot.classList.toggle(`on`,e.ap),this.bFast.classList.toggle(`on`,e.fast>1&&!e.waits),this.text(`f`,this.bFast.querySelector(`b`),`×`+e.fast),this.text(`q`,this.fps,e.fps);let l=e.high;this.path.hidden!==(l===null)&&(this.path.hidden=l===null,this.pathKey=0),l!==null&&(this.text(`h`,this.path,Math.abs(l)<1?`● ● ●`:l>0?`▼ `+this.len(l):`▲ `+this.len(-l)),this.path.style.color=Math.abs(l)<1?`#6df2b0`:`#ffd27a`)}len(e){return this.set.metric?`${Math.round(e/10)*10} m`:`${Math.round(e*3.28/50)*50} ft`}dest(e,t,n,r){if(this.trip.hidden=!e,!e)return;this.text(`d`,this.trip.children[1],e),this.text(`dk`,this.trip.children[2],`${t<20?Cf(t):Sf(t)} km · ${Math.max(1,Math.round(n))} ${X(`min`)}`);let i=this.trip.children[0];i.firstChild||(i.innerHTML=`<svg viewBox="0 0 24 24" width="17" height="17" fill="#6fe9da"><path d="M12 2 20 21l-8-4.5L4 21z"/></svg>`),i.style.transform=`rotate(${Math.round(r)}deg)`}set founded(e){this.root.classList.toggle(`young`,!e)}brief(e){this.task.hidden=!e,e&&(this.text(`b1`,this.task.children[0],e.head),this.text(`b2`,this.task.children[1],e.text),this.text(`b3`,this.task.children[2],e.pay))}mood(e,t,n=`fine`){let r=this.trip.children[3],i=e?n:``;r.hidden!==!t&&(r.hidden=!t),this.text(`mw`,r.children[1],e),this.text(`mv`,r.children[2],t),this.last.ml!==n&&(this.last.ml=n,r.className=n),this.last.mf!==i&&(this.last.mf=i,r.children[0].innerHTML=i?Wh.face(i):``)}skip(e){this.bSkip.hidden===e&&(this.bSkip.hidden=!e,this.bSkip.parentElement.classList.toggle(`far`,e))}radio(e){let t=this.air,[n,r,i]=t.children;if(t.hidden!==!e&&(t.hidden=!e,t.parentElement.classList.toggle(`talk`,!!e)),!e)return;this.last.rm!==String(e.mine)&&(this.last.rm=String(e.mine),t.classList.toggle(`mine`,e.mine));let a=String(!!e.todo||e.text.length>62);this.last.rl!==a&&(this.last.rl=a,t.classList.toggle(`long`,a===`true`)),this.text(`rw`,n.children[0],e.who),this.text(`rf`,n.children[1],e.freq),this.text(`rt`,n.children[2],e.text),r.hidden!==!e.todo&&(r.hidden=!e.todo),this.text(`rd`,r,e.todo),i.hidden!==!e.button&&(i.hidden=!e.button),e.button&&(this.text(`rb`,i.children[1],e.button),i.children[0].style.transform=`scaleX(${e.left.toFixed(3)})`)}hint(e,t=0,n=!1,...r){if(e===``&&!this.hintKey)return;let i=performance.now();if(e===``){(!this.until||i>this.until)&&(this.hintE.classList.add(`gone`),this.hintKey=``);return}this.until>i&&!n&&e!==this.hintKey&&t===0||(this.hintKey!==e&&(this.hintE.textContent=X(e,...r),this.hintKey=e),this.hintE.classList.remove(`gone`),this.hintE.classList.toggle(`warn`,n),this.until=t?i+t*1e3:0)}get hinting(){return this.until>performance.now()}get open(){return!this.card.hidden}loose=!1;show(e,t=!1){this.loose=t,this.card.replaceChildren(e),this.card.hidden=!1,this.hintE.classList.add(`gone`),this.hintKey=``,this.until=0,this.onOpen(!0)}pathKey=0;pathBox=[];pathAt(e,t){if(this.path.hidden)return null;if(this.pathKey!==e*1e4+t){this.pathKey=e*1e4+t;let n=this.path.offsetTop+this.path.offsetHeight/2;this.pathBox=[e/2-48,n,96,this.path.offsetHeight/2+9]}return this.pathBox}shut(){this.card.hidden||(this.card.hidden=!0,this.onOpen(!1))}acts(e){let t=Z(`div`,`acts`);for(let[n,r,i]of e){let e=Z(`button`,r===`bad`?`bad`:r?`main`:``);e.type=`button`,e.textContent=n,e.addEventListener(`click`,()=>{this.shut(),i()}),t.append(e)}return t}result(e){let t=Z(`div`,`card`),n=Z(`h2`),r=Z(`p`);if(n.textContent=e.title,r.textContent=e.sub,t.append(n,r),e.stars>=0&&t.append(Z(`div`,`stars`,[0,1,2].map(t=>Wh.star(t<e.stars)).join(``))),e.rows.length){let n=Z(`div`,`rows`);for(let[t,r]of e.rows){let e=Z(`div`),i=Z(`span`),a=Z(`b`);i.textContent=t,a.textContent=r,e.append(i,a),n.append(e)}t.append(n)}t.append(this.acts(e.acts)),this.show(t)}menu(){let e=Z(`div`,`card wide`),t=Z(`span`,`ver`),n=Z(`button`,`cr`),r=Z(`div`,`set`),i=this.set;t.textContent=$l,n.type=`button`,n.textContent=X(`credits`),n.addEventListener(`click`,()=>this.credits());let a=this.head(X(`menu`),()=>this.shut(),t,n),o=(e,t,n,a)=>{let o=Z(`div`),s=Z(`span`),c=Z(`div`,`seg`);s.textContent=X(e);for(let[e,r]of t){let t=Z(`button`,n()===r?`on`:``);t.type=`button`,t.textContent=/^\d/.test(e)?e:this.touch?X(e).replace(/ \(.*\)$/,``):X(e),t.addEventListener(`click`,()=>{a(r),c.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===t)),this.onSet(i)}),c.append(t)}o.append(s,c),r.append(o)};o(`quality`,[[`qAuto`,`auto`],[`qHigh`,`high`],[`qMid`,`mid`],[`qLow`,`low`],[`qMin`,`min`]],()=>i.q,e=>{i.q=e}),o(`fps`,[[`none`,0],[`60`,60],[`30`,30]],()=>i.cap,e=>{i.cap=e}),o(`stick`,[[`stickReal`,!1],[`stickEasy`,!0]],()=>i.easy,e=>{i.easy=e}),o(`sound`,[[`on`,!0],[`off`,!1]],()=>i.sound,e=>{i.sound=e}),o(`radio`,[[`on`,!0],[`off`,!1]],()=>i.radio,e=>{i.radio=e}),o(`names`,[[`on`,!0],[`off`,!1]],()=>i.names,e=>{i.names=e}),o(`units`,[[`metric`,!0],[`aviation`,!1]],()=>i.metric,e=>{i.metric=e});let s=Z(`div`),c=Z(`span`),l=Z(`div`,`seg`),u=Z(`button`);c.textContent=X(`company`),u.type=`button`,u.textContent=X(`startOver`),u.addEventListener(`click`,()=>this.result({title:X(`startOver`),sub:X(`sure`),stars:-1,rows:[],acts:[[X(`cancel`),!1,()=>this.menu()],[X(`startOver`),`bad`,()=>this.onRestart()]]})),l.append(u),s.append(c,l),r.append(s);let d=Z(`div`,`keys`);for(let[e,t]of[[`keyFly`,`keyFlyT`],[`keyPow`,`keyPowT`],[`keyBrk`,`keyBrkT`],[`keyOffice`,`office`],[`keyMap`,`map`],[`keyView`,`view`],[`keyAp`,`pilot`],[`keyFast`,`time`],[`keySkip`,`skip`],[`keyRadio`,`keyRadioT`]]){let n=Z(`b`),r=Z(`span`);n.textContent=X(e),r.textContent=X(t),d.append(n,r)}e.append(a,r,d),this.show(e,!0)}credits(){let e=Z(`div`,`card wide`),t=Z(`div`,`cred`);for(let[e,n]of[[`crMap`,`© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium (CC BY 4.0). Sea and far view: NASA Blue Marble.`],[`crPlans`,`© OpenStreetMap contributors (ODbL, openstreetmap.org/copyright). Runways: OurAirports.`],[`crHeight`,`Mapzen / AWS Terrain Tiles. EU-DEM produced using Copernicus data and information funded by the European Union; SRTM and GMTED2010 courtesy of the U.S. Geological Survey; ETOPO1 U.S. National Oceanic and Atmospheric Administration; Austria © offene Daten Österreichs – Digitales Geländemodell (DGM) Österreich; Norway © Kartverket; United Kingdom © Environment Agency copyright and/or database right 2015.`],[`crNames`,`Natural Earth.`],[`crSounds`,`Recordings in and around real aeroplanes: freesound.org, bigsoundbank.com, opengameart.org (all CC0). The voices are made by a computer: Kokoro (Apache 2.0). Radio frequencies: OurAirports.`]]){let r=Z(`p`),i=Z(`b`);i.textContent=X(e),r.append(i,document.createElement(`br`),n),t.append(r)}e.append(this.head(X(`credits`),()=>this.menu()),t),this.show(e,!0)}head(e,t,...n){let r=Z(`div`,`head`),i=Z(`h2`),a=Z(`button`,`x`,Wh.x);return i.textContent=e,a.type=`button`,a.setAttribute(`aria-label`,X(`close`)),a.addEventListener(`click`,t),r.append(i,...n,a),r}},qh={Istanbul:`İstanbul`,Zurich:`Zürih`,Corfu:`Korfu`,Larnaca:`Larnaka`,Paphos:`Baf`,Chişinău:`Kişinev`,"Isle of Man":`Man Adası`,Heraklion:`Kandiye (Girit)`,Chania:`Hanya (Girit)`,Sitia:`Sitia (Girit)`,Rhodes:`Rodos`,Kos:`İstanköy (Kos)`,Chios:`Sakız`,Samos:`Sisam`,Mytilene:`Midilli`,Lemnos:`Limni`,Kastelorizo:`Meis`,Ikaria:`İkarya`,Karpathos:`Karpatos`,Kalymnos:`Kalimnos`,Kythira:`Kithira`,Zakynthos:`Zakintos`,Kefalonia:`Kefalonya`,Mykonos:`Mikonos`,Syros:`Siros`,Skyros:`Skiros`,Alexandroupolis:`Dedeağaç`,Kastoria:`Kesriye`,Preveza:`Preveze`,Ohrid:`Ohri`,Bologna:`Bolonya`,Menorca:`Minorka`,Ibiza:`İbiza`,Reykjavík:`Reykjavik`,Kraków:`Krakov`,Tallinn:`Tallin`,Timişoara:`Temeşvar`,Iaşi:`Yaş`,Gelendzhik:`Gelencik`,Solovki:`Solovki Adaları`,Antwerp:`Anvers`,Arkhangelsk:`Arhangelsk`,Athens:`Atina`,"Banja Luka":`Banya Luka`,Barcelona:`Barselona`,Belgrade:`Belgrad`,Brussels:`Brüksel`,Bucharest:`Bükreş`,Budapest:`Budapeşte`,Burgas:`Burgaz`,Catania:`Katanya`,Cherepovets:`Çerepovets`,Cologne:`Köln`,Constanța:`Köstence`,Copenhagen:`Kopenhag`,Florence:`Floransa`,Geneva:`Cenevre`,Genoa:`Cenova`,Gibraltar:`Cebelitarık`,Ioannina:`Yanya`,Ivanovo:`İvanovo`,Izmir:`İzmir`,Lisbon:`Lizbon`,London:`Londra`,Luxembourg:`Lüksemburg`,Marseille:`Marsilya`,Milan:`Milano`,Mogilev:`Mogilyov`,Moscow:`Moskova`,Munich:`Münih`,Nalchik:`Nalçik`,Naples:`Napoli`,Nicosia:`Lefkoşa`,"Nizhny Novgorod":`Nijniy Novgorod`,Niš:`Niş`,Nuremberg:`Nürnberg`,Plovdiv:`Filibe`,Prague:`Prag`,Pristina:`Priştine`,Rome:`Roma`,Sarajevo:`Saraybosna`,Seville:`Sevilla`,Skopje:`Üsküp`,Sochi:`Soçi`,Sofia:`Sofya`,Strasbourg:`Strazburg`,Thessaloniki:`Selanik`,Tirana:`Tiran`,Turin:`Torino`,Valencia:`Valensiya`,Venice:`Venedik`,Vienna:`Viyana`,Voronezh:`Voronej`,Warsaw:`Varşova`};function Jh(e){let t=e.city||e.name;return mf===`tr`?qh[t]??t:t}var Yh={LTFJ:`Sabiha Gökçen`,EGLL:`Heathrow`,EGKK:`Gatwick`,EGSS:`Stansted`,EGLC:`City`,LFPG:`Charles de Gaulle`,LFPO:`Orly`,LIRF:`Fiumicino`,LIRA:`Ciampino`,LIMC:`Malpensa`,LIML:`Linate`,BIKF:`Keflavík`,EGAC:`City`,EPWA:`Chopin`,EPMO:`Modlin`,ESSA:`Arlanda`,ESSB:`Bromma`,LROP:`Otopeni`,LRBS:`Băneasa`,UUEE:`Sheremetyevo`,UUDD:`Domodedovo`,UUWW:`Vnukovo`,UUBW:`Zhukovsky`,EGPB:`Sumburgh`,EGET:`Tingwall`},Xh=e=>Yh[e.id]?`${Jh(e)} ${Yh[e.id]}`:Jh(e),Zh=e=>(Yh[e.id]?.length??0)>4?Yh[e.id]:Xh(e),Qh=e=>mf===`tr`?e.name.replace(/\s+(?:International\s+)?(?:Airport|Airfield|Aerodrome)\b/i,` Havalimanı`).replace(/^Istanbul/,`İstanbul`):e.name.replace(/İ/g,`I`),$h=`M21.5 12.8v-1.7L13.4 6.3V3.4a1.4 1.4 0 0 0-2.800 0v2.900L2.500 11.100v1.700l8.100-2.100v5l-2.200 1.700v1.300l3.600-1 3.600 1v-1.300l-2.200-1.700v-5z`,eg=class{terrain;box=Z(`div`,`chart`);x=.58;y=.375;z=5;W=1;H=1;ways=[];marks=new Map;me=null;dirty=!1;shown=e=>e.size===2||this.z>5.6||e.cc===`TR`&&this.z>4.7;townsFrom=0;sign=null;onTap=()=>void 0;onHand=()=>void 0;onDraw=()=>void 0;onSize=()=>void 0;cv=document.createElement(`canvas`);c=this.cv.getContext(`2d`);img=new Map;boxes=[];live=!1;moved=0;constructor(e){this.terrain=e,this.box.append(this.cv),this.hands(),new ResizeObserver(()=>{this.live&&this.size()&&(this.dirty=!0,this.onSize())}).observe(this.box)}start(){if(this.live)return;this.live=this.dirty=!0,this.size();let e=()=>{this.live&&(this.dirty&&(this.dirty=!1,this.draw(),this.onDraw()),requestAnimationFrame(e))};requestAnimationFrame(e)}stop(){this.live=!1;for(let e of this.img.values())e?.close();this.img.clear(),this.cv.width=this.cv.height=0}size(){let e=this.box.clientWidth,t=this.box.clientHeight;return!e||!t||e===this.W&&t===this.H?!1:(this.W=e,this.H=t,!0)}get scale(){return 512*2**this.z}get least(){return q(Math.log2(Math.max(this.W,this.H)/512/.2),2.2,3.4)}px(e,t){return[(yu(e,0)-this.x)*this.scale+this.W/2,(bu(t,0)-this.y)*this.scale+this.H/2]}goTo(e,t=this.z){this.x=yu(e.lo,0),this.y=bu(e.la,0),this.z=t,this.keep()}into(e,t,n,r,i){let[a,o]=this.px(e.lo,e.la);this.x+=(a-q(a,t,r))/this.scale,this.y+=(o-q(o,n,i))/this.scale,this.keep()}fit(e,t,n=7){this.size();let r=e.map(e=>yu(e.lo,0)),i=e.map(e=>bu(e.la,0)),a=Math.min(...r),o=Math.max(...r),s=Math.min(...i),c=Math.max(...i);this.z=q(Math.min(Math.log2(Math.max(60,this.W-t[0]-t[2])/512/Math.max(o-a,1e-6)),Math.log2(Math.max(60,this.H-t[1]-t[3])/512/Math.max(c-s,1e-6))),this.least,n),this.x=(a+o)/2+(t[2]-t[0])/2/this.scale,this.y=(s+c)/2+(t[3]-t[1])/2/this.scale,this.keep()}keep(){this.x=q(this.x,yu(-26,0),yu(47,0)),this.y=q(this.y,bu(72,0),bu(33,0)),this.dirty=!0}hands(){let e=new Map,t=0,n=(e,t,n)=>{let r=this.scale,i=this.x+(t-this.W/2)/r,a=this.y+(n-this.H/2)/r;this.z=q(this.z+e,this.least,11),this.x=i-(t-this.W/2)/this.scale,this.y=a-(n-this.H/2)/this.scale,this.keep()};this.cv.addEventListener(`pointerdown`,n=>{this.cv.setPointerCapture(n.pointerId),e.set(n.pointerId,{x:n.offsetX,y:n.offsetY}),e.size===1&&(this.moved=0),t=0,this.onHand()}),this.cv.addEventListener(`pointermove`,r=>{let i=e.get(r.pointerId);if(!i)return;let a=r.offsetX-i.x,o=r.offsetY-i.y;if(i.x=r.offsetX,i.y=r.offsetY,e.size===1)this.moved+=Math.abs(a)+Math.abs(o),this.x-=a/this.scale,this.y-=o/this.scale,this.keep();else if(e.size===2){this.moved=99;let[r,i]=[...e.values()],s=Math.hypot(r.x-i.x,r.y-i.y);t&&n(Math.log2(s/t),(r.x+i.x)/2,(r.y+i.y)/2),this.x-=a/2/this.scale,this.y-=o/2/this.scale,t=s}});let r=n=>{e.delete(n.pointerId)&&!e.size&&this.moved<9&&n.type===`pointerup`&&this.onTap(this.near(n.offsetX,n.offsetY,n.pointerType===`mouse`?18:30)),t=0};this.cv.addEventListener(`pointerup`,r),this.cv.addEventListener(`pointercancel`,r),this.cv.addEventListener(`wheel`,e=>{e.preventDefault(),n(q(-e.deltaY/380,-.6,.6),e.offsetX,e.offsetY)},{passive:!1}),this.cv.addEventListener(`dblclick`,e=>n(1,e.offsetX,e.offsetY))}near(e,t,n){let r=null,i=n;for(let n of Fu){if(!this.marks.has(n)&&!this.shown(n))continue;let[a,o]=this.px(n.lo,n.la),s=Math.hypot(a-e,o-t)-(this.marks.has(n)?4:0);s<i&&(i=s,r=n)}return r}tile(e,t,n){let r=`${e}/${t}/${n}`,i=this.img.get(r);return i===void 0?(this.img.set(r,null),this.terrain.exists(e,t,n)&&this.terrain.image(e,t,n).then(e=>{if(!this.live){e?.close();return}this.img.set(r,e),this.dirty=!0}),null):(this.img.delete(r),this.img.set(r,i),i)}draw(){let{W:e,H:t,c:n,scale:r}=this,i=Math.min(2,devicePixelRatio||1);(this.cv.width!==Math.round(e*i)||this.cv.height!==Math.round(t*i))&&(this.cv.width=Math.round(e*i),this.cv.height=Math.round(t*i)),n.setTransform(i,0,0,i,0,0),n.fillStyle=`rgb(17,50,80)`,n.fillRect(0,0,e,t),n.imageSmoothingQuality=`high`;let a=q(Math.round(this.z+(i>1.3?.7:.25)),4,12),o=this.x-e/2/r,s=this.y-t/2/r,c=0;for(let i=Math.max(4,a-3);i<=a;i++){let a=2**i,l=r/a,u=Math.floor(o*a),d=Math.floor((o+e/r)*a),f=Math.floor(s*a),p=Math.floor((s+t/r)*a);if(!((d-u+1)*(p-f+1)>70))for(let e=f;e<=p;e++)for(let t=u;t<=d;t++,c++){let c=this.tile(i,t,e);c&&n.drawImage(c,(t/a-o)*r-.3,(e/a-s)*r-.3,l+.6,l+.6)}}let l=zh?c+20:Math.max(c+20,150);for(let[e,t]of this.img){if(this.img.size<=l)break;t?.close(),this.img.delete(e)}n.fillStyle=`rgba(255,255,255,.07)`,n.fillRect(0,0,e,t),this.lines();for(let e of this.ways){n.beginPath();for(let t=0;t<=40;t++){let[r,i]=Su(e.a.la,e.a.lo,e.b.la,e.b.lo,t/40),[a,o]=this.px(i,r);t?n.lineTo(a,o):n.moveTo(a,o)}n.lineCap=`round`,e.look===`next`?n.setLineDash([9,7]):(n.strokeStyle=`rgba(6,16,30,.6)`,n.lineWidth=e.look===`on`?5.4:3.4,n.stroke()),n.strokeStyle=e.look===`off`?`rgba(170,205,225,.62)`:`#4ff0dc`,n.lineWidth=e.look===`off`?1.5:2.7,n.stroke(),n.setLineDash([])}let u=[],d=this.sign;d&&u.push([d.offsetLeft-2,d.offsetTop-2,d.offsetLeft+d.offsetWidth,d.offsetTop+d.offsetHeight,4]);let f=(r,i,a,o,s,c=!1)=>{n.font=`${s} ${a}px system-ui, "Segoe UI", sans-serif`;let l=n.measureText(r).width,d=a*.6,f=-1,p=0,m=c?1e9:1e-6;for(let n=0;n<i.length&&m>0;n++){let[r,a,o=`center`]=i[n],s=o===`center`?r-l/2:o===`right`?r-l:r,c=90*(Math.max(0,3-s)+Math.max(0,s+l+3-e))+9*l*(Math.max(0,d-a)+Math.max(0,a+d-t));for(let e of u){let t=Math.min(e[2],s+l+4)-Math.max(e[0],s-4),n=Math.min(e[3],a+d+2)-Math.max(e[1],a-d-2);t>0&&n>0&&(c+=t*n*e[4])}c<m&&(m=c,f=n,p=s)}if(f<0)return!1;let h=i[f][1];return u.push([p,h-d,p+l,h+d,4]),n.textAlign=`left`,n.textBaseline=`middle`,n.lineWidth=3.4,n.strokeStyle=`rgba(0,14,32,.72)`,n.lineJoin=`round`,n.strokeText(r,p,h),n.fillStyle=o,n.fillText(r,p,h),!0},p=(n,r)=>n>-40&&r>-20&&n<e+40&&r<t+20,m=(e,t,r,i)=>{n.beginPath(),n.arc(e,t,r,0,7),n.fillStyle=i,n.fill(),n.lineWidth=1.6,n.strokeStyle=`rgba(0,18,40,.85)`,n.stroke(),u.push([e-r,t-r,e+r,t+r,1])};for(let e of Fu){if(this.marks.has(e)||!this.shown(e))continue;let[t,n]=this.px(e.lo,e.la);p(t,n)&&m(t,n,e.size===2?4.6:3.4,e.size===2?`#35e0f4`:`#8eeaf6`)}let h=[...this.marks].map(([e,t])=>({a:e,m:t,p:this.px(e.lo,e.la)})).filter(({p:e})=>p(...e));for(let{m:e,p:t}of h)m(t[0],t[1],e.r,e.col);if(this.me){let[e,t]=this.px(this.me.lo,this.me.la);u.push([e-13,t-13,e+13,t+13,4])}for(let{m:e,p:[t,n]}of[...h].sort((e,t)=>t.m.r-e.m.r)){if(!e.text)continue;let r=e.faint?12.5:14,i=e.faint?`#dbe7f1`:`#fff`,a=e.faint?600:720,o=e.r+5;e.top?f(e.text,[[t,n-19]],15,`#fff`,750,!0):f(e.text,[[t+o,n,`left`],[t-o,n,`right`],[t,n-o-7],[t,n+o+8],[t+o,n+13,`left`],[t-o,n+13,`right`],[t+o,n-13,`left`],[t-o,n-13,`right`]],r,i,a,!e.faint)}if(this.z<6.8)for(let e of[...Lu].sort((e,t)=>e.rank-t.rank)){if(e.rank>this.z+.4)continue;let[t,n]=this.px(e.lo,e.la);p(t,n)&&f(vf(e.cc).toLocaleUpperCase(mf),[[t,n]],e.rank<3?15:12.5,`#fff3cf`,700)}let g=new Set(h.map(({m:e})=>e.text));if(this.z>=this.townsFrom)for(let e of Iu){if(g.has(gf(e))||e.pop<14e3/2**(this.z*1.28-3.2)&&!(e.cap&&this.z>4.6))continue;let[t,n]=this.px(e.lo,e.la);p(t,n)&&f(gf(e),[[t,n-13],[t,n+14],[t,n+23],[t,n-23]],e.cap||e.pop>2500?13.5:12,`#ffffff`,e.cap?720:600)}if(this.z>6.9)for(let e of Fu){let[t,n]=this.px(e.lo,e.la);p(t,n)&&!this.marks.has(e)&&f(e.iata||e.id,[[t+8,n,`left`]],12,`#a8f4ff`,700)}if(!this.me)return;let[_,v]=this.px(this.me.lo,this.me.la),y=new Path2D($h);n.save(),n.translate(_,v),n.rotate(this.me.hdg*K),n.scale(1.25,1.25),n.translate(-12,-12),n.lineWidth=2.6,n.strokeStyle=`#06182c`,n.stroke(y),n.fillStyle=`#fff`,n.fill(y),n.restore()}lines(){let{W:e,H:t,c:n,scale:r}=this;!this.boxes.length&&Ru.length&&(this.boxes=Ru.map(e=>{let t=new Float32Array(4).fill(1e9);t[2]=t[3]=-1e9;for(let n=0;n<e.length;n+=2)t[0]=Math.min(t[0],e[n]),t[1]=Math.min(t[1],e[n+1]),t[2]=Math.max(t[2],e[n]),t[3]=Math.max(t[3],e[n+1]);return t}));let i=_u(this.x-e/2/r,0),a=_u(this.x+e/2/r,0),o=vu(this.y-t/2/r,0),s=vu(this.y+t/2/r,0);for(let e of[!1,!0])n.beginPath(),Ru.forEach((t,r)=>{let c=this.boxes[r];if(!(zu.has(r)!==e||c[2]<i||c[0]>a||c[3]<s||c[1]>o))for(let e=0;e<t.length;e+=2){let[r,i]=this.px(t[e],t[e+1]);e?n.lineTo(r,i):n.moveTo(r,i)}}),n.lineJoin=`round`,n.strokeStyle=`rgba(0,12,28,.55)`,n.lineWidth=3.6,e||n.stroke(),n.setLineDash(e?[4,4]:[]),n.strokeStyle=e?`rgba(255,240,200,.7)`:`rgba(255,240,200,.92)`,n.lineWidth=1.5,n.stroke(),n.setLineDash([])}},tg=e=>e.replace(/[ıİ]/g,`i`).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase(),ng=class{root=Z(`div`,`map`);open=!1;onFly=()=>void 0;onStart=()=>void 0;onLand=()=>void 0;onShut=()=>void 0;minutes=()=>0;busy=()=>!1;chart;me={la:41,lo:29,hdg:0};dest=null;pick=Z(`div`,`pick none`,`<h3></h3><p></p><div class="acts"></div>`);list=Z(`div`,`list`);find=document.createElement(`input`);constructor(e,t){let n=Z(`div`,`find`),r=Gh(`shut`,Wh.x,``);r.setAttribute(`aria-label`,X(`close`)),this.find.type=`search`,this.find.placeholder=X(`search`),this.find.setAttribute(`aria-label`,X(`search`)),n.append(this.find,this.list),this.chart=new eg(t),this.root.append(this.chart.box,rg(),n,r,this.pick),this.root.hidden=!0,e.append(this.root),r.addEventListener(`click`,()=>this.close()),this.find.addEventListener(`input`,()=>this.search()),this.find.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&this.list.firstChild?.click(),e.key===`Escape`&&this.close()}),this.chart.onTap=e=>this.choose(e),this.chart.onHand=()=>this.find.blur()}show(e,t,n,r){this.me=this.chart.me={la:e,lo:t,hdg:n},this.dest=r,this.root.hidden=!1,this.open=!0,this.chart.start();let{W:i,H:a}=this.chart;r?this.chart.fit([this.me,r],[i*.2,a*.27,i*.2,a*.28]):this.chart.goTo(this.me,i<700?4.9:5.7),this.choose(r)}close(e=!1){this.open&&(this.open=!1,this.root.hidden=!0,this.find.blur(),this.find.value=``,this.list.replaceChildren(),this.chart.stop(),e||this.onShut())}choose(e){let t=this.chart,n=e??this.dest;t.marks.clear(),this.dest&&t.marks.set(this.dest,{col:`#ffd23f`,r:7.5}),e&&t.marks.set(e,{col:`#ffd23f`,r:7.5,text:e.iata||e.id,top:!0}),t.ways=n?[{a:this.me,b:n,look:`next`}]:[],t.dirty=!0,this.pick.classList.toggle(`none`,!e);let[r,i,a]=[...this.pick.children];if(!e){r.textContent=X(`pickAirport`);return}let o=xu(this.me.la,this.me.lo,e.la,e.lo).d/1e3,s=Math.max(...e.rw.map(e=>e.len));r.textContent=`${Qh(e)}${e.iata?` (${e.iata})`:``}`,i.textContent=`${e.city?Jh(e)+` · `:``}${vf(e.cc)} · ${o<15?``:`${Sf(o)} km, ~${this.minutes(o)} ${X(`min`)} ${X(`atReal`)} · `}${X(`runway`)} ${Sf(s)} m`,a.replaceChildren();let c=(e,t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.className=t?`main`:``,r.textContent=e,r.addEventListener(`click`,()=>{this.close(!0),n()}),a.append(r)},l=o>6;l&&c(X(`flyTo`),!0,()=>this.onFly(e)),!this.busy()&&(c(X(`startAt`),!l,()=>this.onStart(e)),c(X(`landAt`),!1,()=>this.onLand(e)))}pickId(e){let t=Fu.find(t=>t.id===e);t&&(this.chart.goTo(t,Math.max(this.chart.z,6.6)),this.choose(t))}search(){let e=tg(this.find.value.trim());if(this.list.replaceChildren(),e.length<2)return;let t=[];for(let n of Fu){let r=[tg(n.city),tg(Jh(n))],i=tg(n.name),a=tg(n.iata+` `+n.id).split(` `).includes(e)?0:r.some(t=>t.startsWith(e))?1:i.startsWith(e)?2:i.includes(e)||r.some(t=>t.includes(e))?3:9;a<9&&t.push([a*10-n.size,n])}t.sort((e,t)=>e[0]-t[0]);for(let[,e]of t.slice(0,innerHeight<430?4:7)){let t=document.createElement(`button`),n=document.createElement(`span`),r=document.createElement(`small`);t.type=`button`,n.textContent=tg(e.name).includes(tg(Jh(e)))?Qh(e):`${Jh(e)}: ${Qh(e)}`,r.textContent=e.iata||e.id,t.append(n,r),t.addEventListener(`click`,()=>{this.find.value=``,this.find.blur(),this.list.replaceChildren(),this.pickId(e.id)}),this.list.append(t)}}},rg=()=>{let e=Z(`div`,`copy`);return e.textContent=`© ESA WorldCover · © OpenStreetMap`,e},ig={pax:1,quick:2,cargo:3,vip:5},ag=[0,0,.15,.3],og=[1,3,6,10,15,20,26],sg=(e,t)=>xu(e.la,e.lo,t.la,t.lo).d/1e3,cg=e=>Math.max(...e.rw.map(e=>e.len));function lg(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ug(e){let t=e=>typeof e==`number`&&Number.isFinite(e)&&e>=0?e:0;return{xp:Math.round(t(e?.xp)),flights:t(e?.flights),km:t(e?.km),soft:t(e?.soft),aces:t(e?.aces),seen:Array.isArray(e?.seen)?[...new Set(e.seen.filter(e=>J.has(e)))]:[]}}function dg(e){for(let t=1,n=e;;t++){let e=20+20*t;if(n<e)return{n:t,have:n,need:e};n-=e}}var fg=e=>og.filter(t=>t<=e).length,pg=(e,t)=>Math.round(e/(t.tas*.06)*1.1+10),mg=(e,t,n)=>(Math.max(0,e-12e3)/Math.max(n.tas*.87,t)+Math.min(e,12e3)/(n.tas*.42))/60,hg=e=>new Set(e.seen.map(e=>J.get(e).cc)),gg=class{v=100;step(e,t,n,r,i){let a=Math.max(0,Math.abs(t)-35)*.2,o=Math.max(0,Math.abs(n-1)-.35)*8,s=q((-r-13)/6,0,3);this.v=Math.max(0,this.v-e*(a+o+s+(i?6:0)))}touch(e){this.v=Math.max(0,this.v-Math.max(0,e-1.5)*14)}},_g=(e,t,n)=>e?t<1.3&&n<6?3:t<2.4&&n<13?2:1:0,vg=new Map(`BIKF:8.16 EDDF:63.2 EGLL:84.5 EHAM:68.8 EIDW:36.4 EKCH:32.4 ENBR:6.7 ENGM:27.1 LEBL:57.5 LEMD:68.1 LFMN:15.2 LFPG:72 LGAV:34 LGSR:2.42 LIRF:51.3 LKPR:17.8 LOWI:0.883 LPPT:36.1 LSGG:17.9 LSZH:32.6 LTAC:13.9 LTAI:39 LTAU:2.77 LTAZ:0.754 LTBJ:12.7 LTBS:5.58 LTFE:4.36 LTFJ:48.4 LTFM:84.5 LXGB:0.446 LTCG:3.88 LTCI:1.16 LTFO:1.16 BIAR:0.216 BKPR:4.6 EBBR:24.4 EBCI:11.6 EBOS:0.506 EDDB:26.1 EDDC:0.887 EDDE:0.314 EDDG:1.25 EDDH:14.8 EDDK:10.1 EDDL:21 EDDM:43.4 EDDN:4.51 EDDP:2.12 EDDS:9.57 EDDV:5.34 EDDW:1.99 EDFH:2.2 EDJA:3.7 EDLP:0.711 EDLV:2.25 EDLW:3.24 EDNY:0.251 EDSB:2.26 EDVK:0.0296 EETN:3.49 EFHK:17 EFIV:0.249 EFKT:0.446 EFKU:0.144 EFLP:0.0214 EFOU:0.545 EFRO:1.12 EFTP:0.141 EFTU:0.279 EFVA:0.169 EGAA:6.75 EGBB:13.7 EGCC:32.1 EGFF:0.959 EGGD:10.8 EGGP:5.61 EGGW:17.8 EGKK:42.8 EGNM:4.45 EGNS:0.617 EGNT:5.48 EGNX:3.96 EGPD:2.3 EGPF:8.21 EGPH:17 EGPK:0.621 EGSS:29.8 EHBK:0.896 EHEH:6.96 EHGG:0.675 EHRD:2.22 EICK:3.46 EIKN:0.946 EINN:2.24 EKAH:0.526 EKBI:3.04 EKOD:0.516 EKVG:0.461 EKYT:1.48 ELLX:5.36 ENAL:1.01 ENBO:2.01 ENCN:0.821 ENEV:0.923 ENTC:2.97 ENTO:1.8 ENVA:4.17 ENZV:3.98 EPGD:7.39 EPKK:13.3 EPKT:7.3 EPLB:0.424 EPLL:0.431 EPMO:2.7 EPPO:3.6 EPRZ:1.07 EPSC:0.479 EPWA:24.1 EPWR:4.91 ESGG:5.43 ESKN:0.341 ESKS:0.252 ESMS:0.856 ESNQ:0.252 ESNU:0.721 ESOW:0.0879 ESPA:1.1 ESSA:24.3 ESSL:0.116 ESSV:0.262 EVRA:7.11 EYKA:1.6 EYPA:0.448 EYVI:5.11 LATI:11.6 LBBG:1.85 LBPD:0.639 LBSF:8.41 LBWN:1.86 LCEN:5.76 LCLK:9.91 LCPH:3.84 LDDU:3.09 LDPL:0.542 LDRI:0.16 LDSP:3.88 LDZA:4.72 LDZD:1.64 LEAL:19.9 LEAS:2.05 LEBB:7.06 LEGE:2.19 LEIB:9.14 LEMG:26.8 LEMH:4.21 LEMI:0.949 LEPA:33.8 LERS:1.34 LEST:3.12 LEVC:11.8 LEZG:0.708 LEZL:9.69 LFBD:5.87 LFBO:7.63 LFKB:1.16 LFKF:0.504 LFLC:0.425 LFLL:10.7 LFML:11.3 LFMT:1.45 LFOB:6.68 LFPO:34.9 LFQQ:1.6 LFRB:0.998 LFRS:7.18 LFSB:9.62 LFST:1.17 LGIR:10 LGKF:0.252 LGKO:3.18 LGKR:4.59 LGKV:0.252 LGRP:7.09 LGSA:4.15 LGTS:7.98 LGZA:2.28 LHBP:19.6 LHDC:0.776 LHPP:0.667 LIBD:7.98 LIBP:0.995 LIBR:3.45 LICA:3.07 LICC:12.4 LICJ:9.12 LIEE:5.25 LIEO:4.13 LIMC:31.4 LIME:16.9 LIMF:5.01 LIMJ:1.58 LIML:11.1 LIPE:11.1 LIPH:3.19 LIPQ:1.65 LIPR:0.418 LIPX:4 LIPZ:11.8 LIRA:3.95 LIRN:13.3 LIRP:5.96 LIRQ:3.82 LIRZ:0.622 LJLJ:1.59 LKCS:0.461 LKMT:0.712 LKPD:0.55 LMML:10.1 LOWG:0.66 LOWK:0.452 LOWL:0.644 LOWS:1.77 LOWW:32.6 LPFR:10.4 LPPR:16.9 LQBK:0.632 LQMO:0.52 LQSA:2.23 LQTZ:0.504 LRBC:0.451 LRBS:1.23 LRBV:0.337 LRCK:0.119 LRCL:3.58 LRCV:0.578 LRIA:2.24 LROD:0.257 LROP:17 LRSB:0.695 LRSV:0.769 LRTR:1.46 LTAJ:3.07 LTAN:0.97 LTBY:0.111 LTCS:1.06 LTDB:5.43 LTFD:0.286 LUKK:6.08 LWSK:2.88 LYBE:8.91 LYNI:0.584 LYPG:1.75 LZIB:2.44 ULLI:20.7 ULMM:1.47 UMBB:0.616 UMKK:4.81 UMMS:2.5 URKK:0.787 URMM:4.86 URSS:13.7 URWW:1.68 UUBW:2.48 UUDD:13.9 UUDL:0.877 UUEE:43.4 UUWW:16.3 UWGG:1.47 BIEG:0.0927 BIGR:0.048 BIHN:0.048 BIIS:0.03 BIRK:0.334 BIVO:0.048 EBAW:0.271 EBLG:0.177 EDAH:0.129 EDDR:0.308 EDFM:0.28 EDHL:0.231 EDXW:0.048 EEKA:0.048 EEKE:0.048 EEPU:0.048 EETU:0.0445 EFET:0.042 EFJO:0.0413 EFJY:0.0283 EFKE:0.0346 EFKI:0.0431 EFKK:0.0321 EFKS:0.048 EFMA:0.0421 EFPO:0.0831 EFSA:0.048 EGAC:2.36 EGAE:0.221 EGEC:0.048 EGED:0.048 EGHH:1.38 EGHI:0.885 EGHQ:0.394 EGJA:0.0792 EGJB:0.692 EGJJ:1.45 EGLC:3.74 EGMC:0.72 EGNJ:0.161 EGNV:0.261 EGPA:0.157 EGPB:0.283 EGPC:0.048 EGPE:0.824 EGPI:0.048 EGPL:0.048 EGPN:0.151 EGPO:0.105 EGPR:0.048 EGPU:0.048 EGSH:0.446 EGTE:0.572 EIDL:0.048 EIKY:0.44 EKEB:0.0536 EKKA:0.048 EKRK:0.0215 EKRN:0.149 EKSB:0.0645 ENAN:0.0792 ENAT:0.382 ENBN:0.145 ENBS:0.0189 ENBV:0.048 ENDU:0.2 ENFL:0.131 ENHD:0.576 ENHF:0.191 ENHV:0.048 ENKB:0.367 ENKR:0.328 ENLK:0.164 ENMH:0.048 ENML:0.336 ENMS:0.0746 ENNA:0.0744 ENOL:0.0965 ENOV:0.16 ENRA:0.112 ENRM:0.048 ENRO:0.048 ENSH:0.048 ENSK:0.127 ENSO:0.0527 ENSR:0.048 ENSS:0.0254 ENST:0.0908 ENVD:0.048 EPBY:0.36 EPRA:0.113 EPSY:0.0687 EPZG:0.0825 ESDF:0.0971 ESGJ:0.0859 ESGT:0.048 ESKM:0.048 ESMQ:0.0882 ESMT:0.048 ESMX:0.048 ESNG:0.0332 ESNK:0.048 ESNL:0.0179 ESNN:0.0568 ESNO:0.0268 ESNS:0.048 ESNV:0.048 ESNX:0.0615 ESNZ:0.247 ESOE:0.0486 ESOK:0.0824 ESSB:0.025 ESSD:0.048 ESSP:0.103 ESST:0.048 ESTA:0.168 ETMN:0.095 ETNL:0.105 LDOS:0.043 LDSB:0.0175 LEAM:0.802 LEBA:0.12 LEBZ:0.0953 LECH:0.102 LECO:1.29 LEDA:0.048 LEGR:1.15 LEJR:0.884 LELN:0.0946 LELO:0.125 LEPP:0.114 LESA:0.0989 LESO:0.473 LESU:0.0774 LEVD:0.12 LEVT:0.189 LEVX:1.11 LEXJ:1.07 LFBE:0.277 LFBH:0.212 LFBI:0.11 LFBL:0.291 LFBP:0.622 LFBT:0.388 LFBZ:1.06 LFCK:0.0435 LFCR:0.122 LFGJ:0.116 LFJL:0.152 LFKC:0.327 LFKJ:1.37 LFLB:0.224 LFLP:0.195 LFLS:0.218 LFLW:0.0266 LFMK:0.414 LFMP:0.354 LFMU:0.244 LFMV:0.1 LFOK:0.112 LFOT:0.184 LFRG:0.115 LFRK:0.115 LFRN:0.501 LFSL:0.0715 LFTH:0.551 LFTW:0.208 LGAL:0.048 LGBL:0.11 LGHI:0.048 LGIO:0.0851 LGKL:0.0819 LGKP:0.048 LGKZ:0.048 LGMK:1.58 LGMT:0.048 LGPZ:0.048 LGRX:0.11 LGSK:0.0901 LGSM:0.0831 LGST:0.048 LHPR:0.106 LHSM:0.0795 LIBC:0.344 LIBF:0.0689 LICB:0.135 LICD:0.358 LICG:0.212 LICR:0.987 LICT:1.01 LIDT:0.105 LIEA:1.77 LIMP:0.143 LIMZ:0.0977 LIPB:0.123 LIPK:0.117 LIPO:0.142 LIPY:0.601 LIRI:0.37 LIRJ:0.00469 LJMB:0.0907 LKKV:0.048 LKTB:0.127 LPBG:0.048 LPCS:0.265 LPPM:0.0792 LPVR:0.048 LPVZ:0.048 LRAR:0.0153 LRBM:0.0942 LRSM:0.0941 LRTM:0.153 LSZA:0.123 LSZB:0.123 LSZR:0.0894 LTAL:0.059 LTAP:0.155 LTAR:0.503 LTAS:0.139 LTAT:0.85 LTAW:0.175 LTAY:0.459 LTBF:0.113 LTBH:0.192 LTBR:0.247 LTBU:0.03 LTBZ:0.079 LTCA:1.1 LTCB:1.16 LTCC:2.29 LTCD:0.46 LTCE:1.27 LTCF:0.605 LTCJ:0.737 LTCK:0.638 LTCM:0.116 LTCN:0.329 LTCO:0.396 LTCP:0.388 LTCR:0.845 LTCT:0.385 LTCU:0.19 LTCV:0.421 LTCW:0.172 LTDA:0.506 LTFC:0.069 LTFG:0.992 LTFH:1.64 LWOH:0.111 LYKV:0.122 LYTV:1.34 LZKZ:0.121 LZSL:0.0842 LZTT:0.048 ULAA:1.06 ULOO:0.105 ULPB:0.113 ULWC:0.119 UMGG:0.136 UMOO:0.125 URKG:0.11 URMN:0.118 URMO:0.134 URMT:0.137 URWI:0.0894 UUBA:0.115 UUBI:0.136 UUOO:0.164 BITN:0.015 EDWE:0.0334 EDWG:0.0297 EDWJ:0.015 EDWR:0.0334 EDWS:0.015 EDWY:0.015 EDWZ:0.015 EDXB:0.015 EDXH:0.015 EDXP:0.0297 EERU:0.015 EGEF:0.015 EGEL:0.015 EGEN:0.015 EGEO:0.015 EGEP:0.015 EGER:0.015 EGES:0.015 EGET:0.015 EGEW:0.015 EGEY:0.015 EGHC:0.015 EGHE:0.015 EICA:0.0259 EIIM:0.0259 EIIR:0.0259 EIMN:0.0259 EKAE:0.015 EKAT:0.015 EKLS:0.015 EKST:0.0307 ENBL:0.0829 ENHK:0.0186 ENNM:0.0323 ENRS:0.015 ENSD:0.0499 ENSG:0.0889 ESND:0.015 ESOH:0.015 ESUP:0.015 ESUT:0.015 GB-FOA:0.015 LFEC:0.0301 LFHP:0.015 LFTZ:0.0387 LGIK:0.015 LGKA:0.015 LGKC:0.015 LGKJ:0.015 LGKS:0.015 LGKY:0.015 LGLE:0.015 LGLM:0.015 LGML:0.015 LGNX:0.015 LGPA:0.015 LGPL:0.015 LGSO:0.015 LGSY:0.015 RU-10046:0.0252 ULAS:0.015`.split(` `).map(e=>{let[t,n]=e.split(`:`);return[t,+n]})),yg=t({BANK:()=>Cg,BASE:()=>Tg,CREW_HOURS:()=>25,FUEL:()=>xg,LOCK:()=>8,LOOKS:()=>8,MOST_CREWS:()=>4,MOST_ROUTES:()=>3,MOST_TRIPS:()=>28,MOVED:()=>xv,NAME:()=>Ov,OPENING:()=>900,OWN_MONEY:()=>Sg,RUN:()=>bg,SHARE:()=>wg,SIGNS:()=>8,TIGHT:()=>g_,account:()=>F_,addRoute:()=>E_,advice:()=>av,alone:()=>mv,arrange:()=>C_,away:()=>bv,begin:()=>B_,best:()=>s_,board:()=>fv,busy:()=>sv,call:()=>pv,canLease:()=>Z_,canLive:()=>Cv,checkNow:()=>h_,crewPrice:()=>d_,dear:()=>Og,debtLimit:()=>V_,desk:()=>l_,dismiss:()=>tv,endWeek:()=>H_,fairPrice:()=>Zg,famePoints:()=>yv,flownBy:()=>x_,follow:()=>cv,forget:()=>Mv,fresh:()=>kv,fuelAt:()=>k_,fuelNow:()=>A_,fullness:()=>__,giveBack:()=>$_,gossip:()=>q_,grow:()=>rv,guess:()=>Yg,help:()=>Ag,hire:()=>ev,hours:()=>Qg,instalment:()=>M_,keep:()=>jv,lane:()=>Bg,lanes:()=>Hg,lateCost:()=>y_,lateShare:()=>v_,lease:()=>Q_,leaves:()=>W_,leg:()=>o_,lineTrip:()=>uv,load:()=>m_,lockFuel:()=>j_,manage:()=>D_,mood:()=>Kg,movePrice:()=>Sv,moveTo:()=>wv,mustFly:()=>L_,newsOf:()=>R_,nextBase:()=>nv,nextPlane:()=>iv,open:()=>Nv,opening:()=>c_,opens:()=>gv,places:()=>J_,planePrice:()=>f_,profit:()=>I_,refuse:()=>Vg,riskOf:()=>P_,rivals:()=>Lg,room:()=>b_,settle:()=>_v,specialTrip:()=>dv,standing:()=>p_,suggest:()=>w_,sureOf:()=>Jg,tag:()=>X_,taken:()=>$g,there:()=>hv,usual:()=>T_,wages:()=>u_,wanted:()=>i_,worthOfFame:()=>vv}),bg={r50:{t:18.6,a:150,b:1.172,t0:.3,kmh:531,care:480,wear:150,turn:.55,open:90,rent:75e3,safe:1300,crew:[1,1,1],pay:[92,52,33],train:15e3,belly:.4,check:500,fee:[2600,6e3]},j180:{t:77,a:900,b:2.9,t0:.66,kmh:800,care:340,wear:420,turn:.85,open:105,rent:225e3,safe:5e3,crew:[1,1,4],pay:[150,80,36],train:24e3,belly:1.5,check:750,fee:[6e3,12e3]},w330:{t:233,a:2600,b:6.6,t0:.55,kmh:870,care:700,wear:2600,turn:1.8,open:125,rent:308e3,safe:9500,crew:[1,1,7],pay:[200,110,38],train:3e4,belly:14,check:800,fee:[14e3,22e3]}},xg=.95,Sg=6e4,Cg=2e5,wg=[.002,.004,.006,.009],Tg=[[3,0],[5,25e4],[8,9e5],[12,35e5],[20,14e6],[32,45e6]],Eg={TR:39.91,DE:84.95,FR:76.11,GB:92.56,NL:134.88,IE:32.9,CH:165.71,PT:43.08,AT:66.76,ES:68.46,GR:24.27,IT:70.31,CY:31.65,HU:40.02,NO:57.04,DK:82.33,SI:66.24,RO:49.84,CZ:68.99,SE:76.73,SK:72.37,HR:42.06,BG:34.53,MK:35.79,FI:84.32,AL:38.86,BA:25.93,RS:40.37,LT:62.3,PL:72.88,LV:51.38,GE:27.81,EE:53.6,BE:113.16},Dg={AL:903,AT:5497,BA:1407,BE:4076,BG:1443,BY:859,CH:8759,CY:2932,CZ:2144,DE:4851,DK:6925,EE:2215,ES:2818,FI:4304,FO:6925,FR:3693,GB:4807,GG:4807,GI:4807,GR:1415,HR:2183,HU:1984,IE:5307,IM:4807,IS:5660,IT:2791,JE:4807,LT:2628,LU:6118,LV:1926,MD:828,ME:1242,MK:1142,MT:1833,NL:5190,NO:5241,PL:2253,PT:2190,RO:1882,RS:1414,RU:1048,SE:3964,SI:2751,SK:1611,TR:1474,XK:713},Og=e=>((Dg[e]??2800)/1474)**.19,kg=e=>Og(J.get(e.base).cc),Ag=e=>e===`engine`||e===`ill`||e===`fog`,jg=e=>vg.get(e.id)??.05,Mg=`LGIR LGSA LGST,LGSR,LGKF,LGKO,LGKR,LGRP,LGZA,LGHI,LGKP,LGMK,LGMT,LGSK,LGSM,LGIK,LGKC,LGKJ,LGKS,LGKY,LGLE,LGLM,LGML,LGNX,LGPA,LGPL,LGSO,LGSY,LDSB,EKRN,EKAT,EKLS,EKAE,EEKA,EEKE,EERU,ESSV,EFMA,LFKB LFKF LFKC LFKJ,LFEC,LEIB,LEMH,LEPA,LICC LICJ LICB LICT,LICD,LICG,LIEE LIEO LIEA,LIRJ,EGPA,EGED,EGEN,EGEP,EGER,EGES,EGEW,EGEF,EGPB EGET,GB-FOA,EGPI,EGPL,EGPO,EGPR,EGPU,EGEL,EGEY,EGHE,EIIM,EIIR,EIMN`.split(`,`),Ng=e=>{let t=Mg.findIndex(t=>t.includes(e.id));return t>=0?String(t):e.id.startsWith(`EGA`)?`IE`:`GB IE IM JE GG IS FO MT CY FI`.includes(e.cc)?e.cc:``},Pg=(e,t,n)=>1-Math.exp(-(Ng(e)===Ng(t)?(n/300)**2.6:(n/150)**1.6)),Fg=(e,t,n)=>Ng(e)===Ng(t)?1-.45*Math.exp(-((n/250)**2)):1;function Ig(e,t,n){return Math.max(1,.0073*(jg(e)*jg(t))**.85*Pg(e,t,n)*Math.exp(-Math.max(0,n-900)/2600)*(e.cc===t.cc?1:.4)*(1e6/104))}var Lg=e=>e/1500,Rg=new Map,zg=new Map;function Bg(e,t){let n=e+t,r=Rg.get(n);if(r)return r;let i=J.get(e),a=J.get(t),o=Math.round(sg(i,a)),s=Ig(i,a,o),c={to:a,km:o,m:s,fare:(46+1.1*Math.sqrt(o)+.02*o)*Fg(i,a,o)*q(1.25-.18*Math.log2(1+Lg(s)),.6,1.25)*(Og(i.cc)*Og(a.cc))**.15,rate:((Eg[i.cc]??50)+(Eg[a.cc]??50))/2};return Rg.set(n,c),c}function Vg(e,t,n){let r=Ad(t),i=sg(J.get(e.base),n);return n.id===e.base?`here`:i<90?`near`:cg(n)<r.runway?`runway`:i>r.range?`range`:``}function Hg(e,t){let n=e.base+t,r=zg.get(n);return r||zg.set(n,r=Fu.filter(n=>!Vg(e,t,n)).map(t=>Bg(e.base,t.id)).filter(e=>e.m>=25)),r}function Ug(e,t){let n=Math.sqrt(e)+.2*e,r=(t-e)/Math.max(.01,n);return q(e-n*(Math.exp(-r*r/2)/2.5066-r*(1-1/(1+Math.exp(-1.702*r)))),0,t)}var Wg=new Map;function Gg(e,t){let n=`${e.seed}/${e.base}/${t}`,r=Wg.get(n);if(r===void 0){let e=lg(n+`/taste`);Wg.set(n,r=Math.exp(q(.26*(e()+e()+e()-1.5),-.26,.26)))}return r}function Kg(e,t,n=e.week){let r=1,i=1,a=J.get(t).cc;for(let o of e.news)n>=o.from&&n<o.till&&(o.at===t||o.at===a)&&(r*=o.x,i*=o.y);return{x:r,y:i}}function qg(e,t){let n=Kg(e,t),r=lg(`${e.seed}/${e.week}/${t}/swing`);return{x:n.x*Gg(e,t)*Math.exp(.05*(r()+r()-1)),y:n.y}}var Jg=(e,t)=>1-1/(1+.9*(e.know[t]??0));function Yg(e,t){let n=Kg(e,t),r=Jg(e,t),i=n.x*Gg(e,t)**r,a=.26*(1-r)+.05;return{x:i,y:n.y,low:i*Math.exp(-a),high:i*Math.exp(a)}}function Xg(e,t){let n=Gg(e,t)**Jg(e,t),r=1;for(let i of e.news)i.at===t&&e.week>i.from&&e.week<i.till&&(i.k===`cut`||i.k===`comes`||i.k===`gone`)&&(n*=i.x,r*=i.y);return{x:n,y:r}}var Zg=(e,t)=>{let n=Kg(e,t);return Bg(e.base,t).fare*n.y*Math.max(1,n.x)**.3*(e.fame/.6)**.3},Qg=(e,t)=>bg[e].t0+t/bg[e].kmh,$g=(e,t)=>2*(Qg(e,t)+bg[e].turn),e_=(e,t,n=1)=>bg[e].t*7+40+(Ad(e).seats*3.2+t*3.5)*n,t_=(e,t,n)=>Math.max(0,t-40)/100*Math.sqrt(bg[e].t/50)*n,n_=(e,t,n)=>(bg[e].a+bg[e].b*t)*n,r_=(e,t)=>t*bg[e].care+bg[e].wear;function i_(e,t,n,r,i){let a=Lg(e.m);return e.m*i.x/(1+a)*r*(t/(e.fare*i.y))**-(1.4+2.4*a/(1+a))*(1-Math.exp(-n/4))/n}var a_={x:1,y:1};function o_(e,t,n,r,i,a,o=a_){let s=bg[e],c=Qg(e,t.km),l=Ug(i_(t,n,r,i,o),Ad(e).seats),u=l*n,d=l*Math.min(45,8+.013*t.km),f=s.belly*450*(.35+t.km/2500)*(s.belly>1?1:.8),p=u+d+f,m=n_(e,t.km,a),h=r_(e,c),g=e_(e,l,Og(t.to.cc)),_=t_(e,t.km,t.rate),v=p*.05;return{pax:l,h:c,tickets:u,extras:d,cargo:f,fuel:m,care:h,ports:g,sky:_,sales:v,sum:p,cost:m+h+g+_+v}}function s_(e,t,n,r,i,a=a_){let o=o=>{let s=o_(e,t,o,n,r,i,a);return s.sum-s.cost},s=Math.round(t.fare*.45),c=Math.round(t.fare*2.6*Math.max(1,a.y));for(;c>s;){let e=s+c>>1;o(e)<o(e+1)?s=e+1:c=e}return{p:s,v:o(s)}}var c_=(e,t)=>e.week<2||e.opened.includes(t)?0:900,l_=(e,t)=>(350+Ad(e).seats*22)*Og(t.to.cc),u_=(e,t)=>{let{crew:n,pay:r}=bg[t];return(n[0]*r[0]+n[1]*r[1]+n[2]*r[2])*1450*kg(e)/52},d_=e=>(bg[e].crew[0]+bg[e].crew[1]+bg[e].crew[2]*.25)*bg[e].train,f_=e=>bg[e].rent+d_(e),p_=e=>bg[e].rent/4.345+bg[e].safe;function m_(e,t){let n=0,r=0;for(let i of t.routes){let a=Bg(e.base,i.to).km;n+=i.q*2*Qg(t.id,a),r+=i.q*$g(t.id,a)}return{fly:n,crews:t.crews*25,used:r,open:bg[t.id].open*(h_(t)?5/7:1)}}var h_=e=>e.h>=bg[e.id].check&&!e.wait,g_=.94,__=e=>Math.max(e.fly/Math.max(.01,e.crews),e.used/Math.max(.01,e.open)),v_=e=>q((e-g_)/.06000000000000005,0,1)*.16,y_=e=>bg[e].rent*.006;function b_(e,t,n){let r=m_(e,t),i=Bg(e.base,n).km;return r.fly+2*Qg(t.id,i)<=r.crews+1e-6&&r.used+$g(t.id,i)<=bg[t.id].open+1e-6}var x_=(e,t)=>e.planes.find(e=>e.routes.some(e=>e.to===t))??null,S_=(e,t)=>{let n=Math.log(Gg(e,t));return Math.abs(n)<.08||n>0&&(e.know[t]??0)>1};function C_(e,t,n,r=3,i=new Map,a,o=g_){let s=bg[t.id],c=A_(e),l=new Map,u=new Map,d=a??(t=>Xg(e,t)),f=new Map,p=e=>{let t=f.get(e);return t||f.set(e,t=d(e.to.id)),t},m=(n,r)=>{let i=s_(t.id,n,r,e.fame,c,p(n)),o=Math.round(n.fare*p(n).y*(e.fame/.6)**.3*1.12);if(a||i.p<=o)return i;let s=o_(t.id,n,o,r,e.fame,c,p(n));return{p:o,v:s.sum-s.cost}},h=i.get(t.id);h||i.set(t.id,h=Hg(e,t.id).map(e=>({l:e,v:m(e,5).v/(Qg(t.id,e.km)+s.turn)})).sort((e,t)=>t.v-e.v).map(e=>e.l));let g=h.filter(e=>!n.has(e.to.id)),_=a?g:g.filter(t=>S_(e,t.to.id)),v=(_.length>5?_:g).slice(0,14),y=(e,t)=>{let n=e.to.id+t,r=u.get(n);return r||(r=m(e,t),u.set(n,r)),r},b=t.crews*25*o,x=s.open*(h_(t)?5/7:1)*o;for(;;){let n=null;for(let i of v){let a=l.get(i)??0,o=a?1:3,s=2*Qg(t.id,i.km)*o,c=$g(t.id,i.km)*o;if(s>b||c>x||a+o>28||!a&&l.size>=r)continue;let u=(y(i,a+o).v*2*(a+o)-(a?y(i,a).v*2*a:l_(t.id,i)+c_(e,i.to.id)))/c;u>0&&(!n||u>n.g)&&(n={l:i,step:o,g:u})}if(!n)break;l.set(n.l,(l.get(n.l)??0)+n.step),b-=2*Qg(t.id,n.l.km)*n.step,x-=$g(t.id,n.l.km)*n.step}return[...l].map(([e,t])=>({to:e.to.id,p:y(e,t).p,q:t}))}function w_(e,t,n=4){let r=new Set(e.planes.flatMap(e=>e.routes.map(e=>e.to))),i=A_(e);return Hg(e,t.id).filter(e=>!r.has(e.to.id)).map(n=>({l:n,v:s_(t.id,n,4,e.fame,i,Yg(e,n.to.id)).v/(Qg(t.id,n.km)+bg[t.id].turn)})).sort((e,t)=>t.v-e.v).slice(0,n).map(e=>e.l)}var T_=(e,t)=>Bg(e.base,t).fare*Kg(e,t).y;function E_(e,t,n){let r={to:n,p:Math.round(T_(e,n)),q:0},i=()=>{for(;r.q<4&&b_(e,t,n);)r.q++};t.routes.push(r),i();for(let e=0;e<60&&r.q<3;e++){let e=t.routes.filter(e=>e!==r).sort((e,t)=>t.q-e.q)[0];if(!e||e.q<3)break;e.q--,i()}r.q||=1,e.auto=!1}function D_(e){let t=new Set,n=new Map;e.auto=!0;for(let r of[...e.planes].sort((e,t)=>Ad(t.id).seats-Ad(e.id).seats)){r.routes=C_(e,r,t,e.week===1?2:3,n);for(let e of r.routes)t.add(e.to)}}var O_=new Map;function k_(e,t){let n=String(e.seed),r=O_.get(n);for(r||O_.set(n,r=[xg,xg,xg,xg,xg]);r.length<=t;){let t=lg(`${e.seed}/fuel/${r.length}`),n=.86*Math.log(r[r.length-1]/xg)+.22*(t()+t()+t()-1.5);r.push(xg*Math.exp(q(n,-.42,.42)))}return Math.round(r[t]*100)/100}var A_=e=>e.lock?e.lock.p:k_(e,e.week);function j_(e){e.lock={p:Math.round(k_(e,e.week)*102)/100,left:8}}var M_=e=>e.loan>0?[Math.min(e.loan,Math.max(Cg,e.loan)/104),e.loan*.09/52]:[0,0],N_=(e,t)=>t.h>=bg[t.id].check&&t.wait&&lg(`${e.seed}/${e.week}/${t.id}${t.n}/broken`)()<.12+.12*t.late,P_=e=>.12+.12*e.late;function F_(e,t=!0){let n={w:e.week,kilo:A_(e),inc:{tickets:0,extras:0,cargo:0,mine:e.mine},out:{fuel:0,care:0,ports:0,sky:0,planes:0,pay:0,office:0,bank:0,trouble:e.trouble},sum:0,cost:0,pax:0,legs:0,seats:0,late:0,fame:0,cash:0,notes:[],why:[]},r=A_(e),{inc:i,out:a}=n;for(let o of e.planes){let s=m_(e,o),c=!t&&N_(e,o),l=s.open*(c?3/7:1),u=Math.min(1,s.crews/Math.max(.01,s.fly),l/Math.max(.01,s.used)),d=v_(__(s));h_(o)&&n.notes.push({k:`check`,plane:X_(e,o)}),c&&(n.notes.push({k:`broken`,plane:X_(e,o)}),a.trouble+=bg[o.id].rent*.08);for(let t of o.routes){let s=Bg(e.base,t.to),c=o_(o.id,s,t.p,Math.max(.5,t.q*u),e.fame,r,qg(e,t.to)),l=2*t.q*u;i.tickets+=c.tickets*l,i.extras+=c.extras*l,i.cargo+=c.cargo*l,a.fuel+=c.fuel*l,a.care+=c.care*l,a.ports+=c.ports*l+l_(o.id,s)+c_(e,t.to),a.sky+=c.sky*l,a.office+=c.sales*l,n.pax+=c.pax*l,n.legs+=l,n.seats+=Ad(o.id).seats*l,n.late+=l*d,a.trouble+=l*d*y_(o.id)}a.planes+=p_(o.id),a.pay+=u_(e,o.id)*o.crews}let o=i.tickets+i.extras+i.cargo,s=e.planes.length,[c,l]=M_(e);a.office+=(1500+900*(s-1))*kg(e)+o*(.12+.003*Math.min(20,s)),a.bank=c+l;for(let e in i)i[e]=Math.round(i[e]);for(let e in a)a[e]=Math.round(a[e]);return n.pax=Math.round(n.pax),n.legs=Math.round(n.legs),n.seats=Math.round(n.seats),n.late=Math.round(n.late),n.sum=Object.values(i).reduce((e,t)=>e+t,0),n.cost=Object.values(a).reduce((e,t)=>e+t,0),n.cash=e.cash+n.sum-n.cost-e.mine+e.trouble,n}var I_=e=>e.sum-e.cost,L_=e=>e.planes.length<2&&!e.flown,R_=(e,t,n=e.week)=>{let r=J.get(t).cc;return e.news.find(e=>e.x!==1&&n>=e.from&&n<e.till&&(e.at===t||e.at===r))??null};function z_(e,t){let n=A_(e),r=[],i=e.planes.reduce((t,n)=>t+n.routes.reduce((e,t)=>e+2*t.q,0)*v_(__(m_(e,n)))*y_(n.id),0);t.late&&r.push({k:`late`,n:t.late,v:-Math.round(i)});for(let t of e.planes)for(let i of t.routes){let a=Bg(e.base,i.to),o=qg(e,i.to),s=2*i.q,c=Ad(t.id).seats,l=(r,o)=>{let s=o_(t.id,a,r,i.q,e.fame,n,o);return s.sum-s.cost},u=o_(t.id,a,i.p,i.q,e.fame,n,o),d=s_(t.id,a,i.q,e.fame,n,o),f=u.sum-u.cost,p=(d.v-f)*s,m=R_(e,i.to),h=Gg(e,i.to);if(p>700+.02*u.sum*s&&r.push({k:i.p>d.p?`dear`:`cheap`,to:i.to,n:i.p>d.p?Math.max(1,Math.round(c-u.pax)):Math.round(i_(a,i.p,i.q,e.fame,o)-u.pax),v:-Math.round(p)}),m){let c=(f-s_(t.id,a,i.q,e.fame,n,{x:o.x/m.x,y:o.y/m.y}).v)*s;Math.abs(c)>500&&r.push({k:`news`,to:i.to,story:m.k,n:0,v:Math.round(c)})}!e.know[i.to]&&Math.abs(h-1)>.07&&r.push({k:h>1?`more`:`less`,to:i.to,n:Math.round(Math.abs(h-1)*100),v:Math.round((f-l(i.p,{x:o.x/h,y:o.y}))*s)})}return r.sort((e,t)=>Math.abs(t.v)-Math.abs(e.v)).slice(0,4)}function B_(e){if(D_(e),!(e.planes.length>1)){e.auto=!1;for(let t of e.planes)for(let n of t.routes)n.p=Math.round(T_(e,n.to))}}var V_=e=>3e5+1e5*e.planes.length;function H_(e){let t=F_(e,!1);t.why=z_(e,t),e.cash=t.cash,e.loan=Math.max(0,e.loan-Math.round(M_(e)[0]));let n=8-150*(t.late/Math.max(1,t.legs));for(let r of e.planes){let i=m_(e,r),a=Math.min(1,i.crews/Math.max(.01,i.fly),i.open/Math.max(.01,i.used)),o=t.notes.some(t=>t.k===`broken`&&t.plane===X_(e,r));o?n-=15:r.wait&&r.h>=bg[r.id].check&&(n-=5),h_(r)||o?(r.h=0,r.late=0):r.h>=bg[r.id].check&&r.late++,r.h+=i.fly*a,r.wait=!1;for(let i of r.routes)e.opened.includes(i.to)||e.opened.push(i.to),e.know[i.to]=(e.know[i.to]??0)+1,n-=U_(e,i,t)}let r=e.fame;if(e.fame=q(e.fame+Math.max(-40,n)/1e3,.5,1.8),t.fame=Math.round((e.fame-r)*1e3),e.lock&&--e.lock.left<=0&&(e.lock=null),e.cash<0){let n=Math.ceil((3e4-e.cash)/1e4)*1e4,r=V_(e);if(e.loan+=n,e.cash+=n,t.notes.push({k:`bank`,v:n}),e.loan>r&&e.planes.length>1){let n=e.planes.map(t=>({o:t,v:W_(e,t)})).sort((e,t)=>e.v-t.v)[0].o,r=X_(e,n);$_(e,e.planes.indexOf(n)),e.loan=Math.min(e.loan,Math.round(V_(e)*.8)),t.notes.push({k:`back`,plane:r,v:e.loan})}else e.loan>r?e.loan=r:e.loan>r*.66&&e.planes.length>1&&t.notes.push({k:`warn`,v:r});t.cash=e.cash}return e.last=t,e.log.push([t.sum,t.cost]),e.log.length>60&&e.log.shift(),e.made+=I_(t),e.week++,e.flown=0,e.mine=0,e.trouble=0,q_(e),e.auto&&D_(e),t}function U_(e,t,n){let r=t.p/Zg(e,t.to),i=e.news.find(e=>e.at===t.to&&e.k===`comes`),a=q((e.heat[t.to]??0)+(r>1.4?2:r>1.2?1:r<.92||e.heat[t.to]>0?-1:0),-2,3);return e.heat[t.to]=a,a>=3&&!i&&(e.news.push({k:`comes`,at:t.to,from:e.week+3,till:e.week+11,x:.72,y:.92}),e.heat[t.to]=0,n.notes.push({k:`comes`,to:t.to})),a<=-2&&i&&e.week>=i.from&&(e.news.splice(e.news.indexOf(i),1),e.heat[t.to]=0,n.notes.push({k:`left`,to:t.to})),r>1.4?4:0}function W_(e,t){let n=-p_(t.id)-u_(e,t.id)*t.crews;for(let r of t.routes){let i=Bg(e.base,r.to),a=o_(t.id,i,r.p,r.q,e.fame,A_(e),Yg(e,r.to));n+=(a.sum-a.cost)*2*r.q-l_(t.id,i)}return n}var G_={fair:[1.7,1.12,1],feast:[1.9,1,1],match:[2.2,1.05,1],meet:[1.55,1.2,1],holiday:[1.35,1,2],strike:[.72,1,1],works:[.78,1,2],cut:[.92,.85,3],gone:[1.35,1.05,8]},K_=[`own`,`else`,`cut`,`own`,`tip`,`shut`,`else`,`holiday`];function q_(e){if(e.news=e.news.filter(t=>t.till>e.week),e.week<2)return;let t=e.planes.flatMap(e=>e.routes.map(e=>e.to));for(let n=0;n<1+Math.floor(t.length/8);n++){let n=Math.floor(e.dealt/K_.length),r=lg(`${e.seed}/news/${e.dealt}`),i=lg(`${e.seed}/deck/${n}`),a=(n?K_.map(e=>({d:e,v:i()})).sort((e,t)=>e.v-t.v).map(e=>e.d):K_)[e.dealt++%K_.length],o=e=>e[Math.floor(r()*e.length)],s=t=>!e.news.some(e=>e.at===t||e.at===J.get(t).cc),c=(t,n,r)=>{let[i,a,o]=G_[t];e.news.push({k:t,at:n,from:e.week+r,till:e.week+r+o,x:i,y:a})},l=n=>{let r=o(e.planes);return Hg(e,r.id).filter(e=>!t.includes(e.to.id)&&s(e.to.id)).map(t=>({l:t,v:s_(r.id,t,5,e.fame,xg).v/(Qg(r.id,t.km)+bg[r.id].turn)})).sort((e,t)=>t.v-e.v).slice(0,n).map(e=>e.l)},u=o(t.filter(s)),d=o([`fair`,`feast`,`match`,`meet`]);if(a===`own`&&u)c(d,u,1+Math.floor(r()*2));else if(a===`cut`&&u)c(`cut`,u,1);else if(a===`shut`&&u)c(r()<.5?`strike`:`works`,u,1);else if(a===`else`){let e=o(l(18));e&&c(r()<.3?`gone`:d,e.to.id,1+Math.floor(r()*2))}else if(a===`tip`){let t=o(l(45).filter(t=>Gg(e,t.to.id)>1.1).slice(0,6));t&&(e.news.push({k:`tip`,at:t.to.id,from:e.week,till:e.week+3,x:1,y:1}),e.know[t.to.id]=Math.max(2,e.know[t.to.id]??0))}else if(a===`holiday`){let t=new Map;for(let e of l(60))t.set(e.to.cc,(t.get(e.to.cc)??0)+1);let n=o([...t].filter(([t,n])=>n>2&&!e.news.some(e=>e.at===t)).map(([e])=>e));n&&c(`holiday`,n,2)}}let n=k_(e,e.week),r=k_(e,e.week+2)/n;e.week>3&&Math.abs(r-1)>.11&&!e.news.some(e=>e.k===`dearer`||e.k===`cheaper`)&&e.news.push({k:r>1?`dearer`:`cheaper`,at:``,from:e.week+2,till:e.week+3,x:r,y:1})}var J_=e=>Tg[e.size][0],Y_=(e,t)=>{let n=1+Math.max(0,...e.planes.filter(e=>e.id===t).map(e=>e.n));e.planes.push({id:t,n,crews:1,routes:[],h:0,late:0,wait:!1})},X_=(e,t)=>`${t.id}/${t.n}`,Z_=(e,t)=>e.planes.length>=J_(e)?`full`:cg(J.get(e.base))<Ad(t).runway?`runway`:e.cash<f_(t)?`money`:``;function Q_(e,t){return!Z_(e,t)&&(e.cash-=f_(t),e.bought=e.week,Y_(e,t),!0)}function $_(e,t){return e.planes.length<2||!e.planes[t]?!1:(e.planes.splice(t,1),!0)}function ev(e,t){return t.crews>=4||e.cash<d_(t.id)?!1:(e.cash-=d_(t.id),t.crews++,!0)}function tv(e){return e.crews<2?!1:(e.crews--,!0)}var nv=e=>Tg[e.size+1]??null;function rv(e){let t=nv(e);return!t||e.cash<t[1]?!1:(e.cash-=t[1],e.size++,!0)}function iv(e){let t=t=>e.planes.filter(e=>e.id===t).length,n=cg(J.get(e.base));return[t(`r50`)<2?`r50`:t(`j180`)<3?`j180`:t(`w330`)<1?`w330`:t(`j180`)<8?`j180`:`w330`,`j180`,`r50`].find(e=>n>=Ad(e).runway)??`r50`}function av(e){let t=A_(e),n=Math.round(.2*(e.last?.cost??6e4)/1e3)*1e3,r=e.cash-n;for(let t of e.planes)if(t.h>=bg[t.id].check&&t.wait)return{say:`check`,o:t,v:[Math.round(P_(t)*100)],act:{k:`check`,o:t}};let i=e.auto||e.week<2?null:ov(e,t);if(i)return i;if(e.week<2)return{say:`fine`,v:[],act:null};if(!e.lock&&e.week>4&&k_(e,e.week)<=.817)return{say:`lock`,v:[Math.round((1-k_(e,e.week)/xg)*100)],act:{k:`lock`}};let a=e.planes.find(t=>{let n=m_(e,t);return t.crews<4&&n.used<bg[t.id].open-9&&n.fly>n.crews*.94-6&&(e.planes.length>1||t.crews<2)});if(a){let e=d_(a.id);return{say:`crew`,o:a,v:[a.crews+1,e],need:e+n,act:r>e?{k:`crew`,o:a}:null}}let o=iv(e),s=nv(e);return e.planes.length>=J_(e)?s?{say:`base`,v:[s[0],s[1]],need:s[1]+n,act:r>s[1]?{k:`base`}:null}:{say:`fine`,v:[],act:null}:e.week-e.bought<2?{say:`wait`,v:[],act:null}:{say:`plane`,id:o,v:[e.planes.length+1,f_(o)],need:f_(o)+n,act:r>f_(o)?{k:`plane`,id:o}:null}}function ov(e,t){let n=null,r=0,i=null;for(let a of e.planes){let o=m_(e,a),s=Math.min(o.crews*g_-o.fly,o.open*g_-o.used);if(__(o)>.955&&a.routes.length){let e=a.routes.reduce((e,t)=>t.q>e.q?t:e);if(e.q>1)return{say:`tight`,o:a,r:e,v:[],act:{k:`less`,o:a,r:e}}}s>5&&(!i||s>i.h)&&(i={o:a,h:s});for(let i of a.routes){let o=Bg(e.base,i.to),s=Yg(e,i.to),c=s_(a.id,o,i.q,e.fame,t,s),l=o_(a.id,o,i.p,i.q,e.fame,t,s),u=(c.v-l.sum+l.cost)*2*i.q;(e.heat[i.to]??0)>0&&i.p>1.2*Zg(e,i.to)&&u+1e4>r?(r=u+1e4,n={say:`hot`,o:a,r:i,v:[],act:{k:`price`,o:a,r:i,p:Math.round(Math.min(i.p*.92,Math.sqrt(i.p*c.p)))}}):Math.abs(i.p/c.p-1)>.12&&u>r&&u>300?(r=u,n=i.p>c.p?{say:`dear`,o:a,r:i,v:[],act:{k:`price`,o:a,r:i,p:Math.max(c.p,Math.round(Math.min(i.p*.92,Math.sqrt(i.p*c.p))))}}:{say:`cheap`,o:a,r:i,v:[],act:{k:`price`,o:a,r:i,p:Math.min(c.p,Math.round(Math.max(i.p*1.08,Math.sqrt(i.p*c.p))))}}):c.v*2*i.q<l_(a.id,o)&&!n&&(n={say:`poor`,o:a,r:i,v:[],act:{k:`shut`,o:a,r:i}})}}return n??(i?{say:`idle`,o:i.o,v:[Math.round(i.h)],act:{k:`auto`}}:null)}function sv(e,t){e.auto?D_(e):t.routes=C_(e,t,new Set(e.planes.filter(e=>e!==t).flatMap(e=>e.routes.map(e=>e.to))))}function cv(e,t){return t.k===`price`?(t.r.p=t.p,!0):t.k===`less`?(t.r.q=Math.max(1,t.r.q-1),!0):t.k===`shut`?(t.o.routes.splice(t.o.routes.indexOf(t.r),1),!0):t.k===`lock`?(j_(e),!0):t.k===`check`?(t.o.wait=!1,!0):t.k===`auto`?(D_(e),!0):t.k===`base`?rv(e):(t.k===`crew`?ev(e,t.o):Q_(e,t.id))?(sv(e,t.k===`crew`?t.o:e.planes[e.planes.length-1]),!0):!1}var lv={pax:1,quick:1.15,cargo:1.1,vip:1.3};function uv(e,t,n,r){let i=e.planes[t],a=Bg(e.base,n.to),o=o_(i.id,a,n.p,n.q+1,e.fame,A_(e),qg(e,n.to)),s=lg(`${e.seed}/${e.week}/${n.to}/${r}`)(),c=q(Math.round(o.pax*(.9+.2*s)),1,Ad(i.id).seats),l=(c-o.pax)*((o.tickets+o.extras)/Math.max(1,o.pax));return{kind:`line`,way:`whole`,plane:t,id:i.id,from:r?n.to:e.base,to:r?e.base:n.to,km:a.km,n:c,fee:Math.round(o.sum+l),cost:Math.round(o.cost+(c-o.pax)*3.5+l*.05),min:0}}function dv(e,t){let n=e.planes[t],r=Ad(n.id),i=lg(`${e.seed}/${e.week}/${n.id}/own`),a=dg(e.pilot.xp).n,o=J.get(e.base),s=hg(e.pilot),c=[`quick`,`cargo`,`vip`].filter(e=>a>=ig[e]),l=c.length&&i()<.75?c[Math.floor(i()*c.length)]:`pax`,u=Math.min(r.range,3400),d=Fu.filter(e=>e!==o&&cg(e)>=r.runway).map(e=>({a:e,km:sg(o,e)})).filter(e=>e.km>110&&e.km<u*(.45+.5*i()));if(!d.length)return null;let f=d.map(({a:t})=>(t.size===2?2.5:1)*(s.has(t.cc)?1:3)*(e.pilot.seen.includes(t.id)?1:1.6)),p=i()*f.reduce((e,t)=>e+t,0),m=0;for(;m<d.length-1&&(p-=f[m])>0;)m++;let{a:h}=d[m],g=Math.round(d[m].km),_=Qg(n.id,g),v=((Eg[o.cc]??50)+(Eg[h.cc]??50))/2,y=l===`cargo`?r.tonnes:l===`vip`?6+Math.floor(i()*12):Math.round(r.seats*(.7+.3*i())),b=Math.round((bg[n.id].fee[0]+bg[n.id].fee[1]*_)*lv[l]/50)*50,x=Math.round(2*(n_(n.id,g,A_(e))+r_(n.id,_)+e_(n.id,0,Og(h.cc))+t_(n.id,g,v))+(l===`cargo`?0:y*3.5)+b*.05);return{kind:l,way:`whole`,plane:t,id:n.id,from:e.base,to:h.id,km:g,n:y,fee:b,cost:x,min:l===`quick`?Math.round(pg(g,r)*1.12+4):0}}function fv(e,t){let n=e.planes[t],r=(e.week<3?0:Math.floor(lg(`${e.seed}/${e.week}/turn`)()*2))+e.flown,i=n.routes.map((n,i)=>uv(e,t,n,(i+r)%2==1)),a=e.week>1&&e.own<e.week?dv(e,t):null;return a?[...i,a]:i}function pv(e){if(e.planes.length<2||e.heard>=e.week)return null;let t=lg(`${e.seed}/${e.week}/call`);if(t()>.34)return null;let n=e.planes.filter(e=>e.routes.length),r=n[Math.floor(t()*n.length)];if(!r)return null;let i=r.routes[Math.floor(t()*r.routes.length)],a=uv(e,e.planes.indexOf(r),i,t()<.5),o=t();return{...a,kind:o<.38?`engine`:o<.7?`fog`:`ill`,way:`join`,fee:Math.round(bg[r.id].rent*.045/50)*50,cost:0}}var mv=e=>Math.round(bg[e.id].rent*.02/50)*50,hv=(e,t)=>t.from===e.base?t.to:t.from,gv=(e,t)=>t.kind===`line`&&t.way!==`join`&&!e.opened.includes(hv(e,t));function _v(e,t){let n=e.trip,r=e.pilot,i=J.get(n.to),a=[],o=(e,t)=>{Math.round(t)&&a.push([e,Math.round(t)])},s=t.hand&&!t.crashed,c=hg(r).has(i.cc)?null:i.cc,l=dg(r.xp).n,u=gv(e,n),d=0;if(n.kind===`first`)o(`own`,Sg),o(`loan`,Cg),o(`rent`,-2*bg[n.id].rent),s&&o(`landing`,[0,0,500,1e3][t.stars]),e.cash=a.reduce((e,t)=>e+t[1],0),e.loan=Cg;else{let r=n.way!==`join`;if(n.kind===`line`&&r){let t=e.planes[n.plane]?.routes.find(t=>t.to===hv(e,n)),r=Math.min(n.fee,n.n*(t?.p??0));o(`tickets`,r),o(`extras`,n.fee-r)}else Ag(n.kind)?o(`saved`,n.fee):r&&o(`fee`,n.fee);r&&o(`costs`,-n.cost),u&&e.opened.push(hv(e,n)),(n.kind===`quick`||n.kind===`ill`)&&n.min&&t.min>n.min&&o(`late`,-n.fee*.3),n.kind===`vip`&&t.calm<85&&o(`upset`,-n.fee*.4),s&&o(`landing`,n.fee*ag[t.stars]),n.kind!==`cargo`&&n.kind!==`quick`&&o(`tip`,n.fee*.1*q((t.calm-50)/50,0,1)),c&&o(`stamp`,n.id===`r50`?2e3:5e3),e.cash+=a.reduce((e,t)=>e+t[1],0),e.mine+=a.reduce((e,t)=>e+t[1],0),d=Math.round(((n.way===`whole`?wg[s?t.stars:0]:n.kind===`line`?0:.008)+(c?.006:0)+(u?.004:0))*1e3),e.fame=Math.min(1.8,e.fame+d/1e3)}let f=30+(t.hand?10*t.stars:10)+Math.round(n.km/20)+(c?15:0);r.xp+=f,r.flights++,r.km+=n.km;for(let e of[n.from,n.to])r.seen.includes(e)||r.seen.push(e);return t.hand&&t.stars>0&&(r.soft=r.soft?Math.min(r.soft,t.vs):t.vs,t.stars===3&&r.aces++),n.kind in lv&&(e.own=e.week),n.way!==`join`&&e.flown++,e.trip=null,{trip:n,lines:a,sum:a.reduce((e,t)=>e+t[1],0),fame:d,xp:f,from:l,to:dg(r.xp).n,land:c,opened:u}}function vv(e,t){let n={...e,fame:e.fame+t/1e3};return Math.max(0,Math.round((I_(F_(n))-I_(F_(e)))/10)*10)}var yv=e=>Math.round((e.fame-.5)*1e3);function bv(e,t){let n=e.planes.length<2||e.trip||t<1?0:t<4?1:t<10?2:t<24?3:4,r=0,i=0;for(;r<n&&I_(F_(e))-e.mine>0;)i+=I_(H_(e)),r++;return{weeks:r,sum:i}}var xv=.8,Sv=e=>e.moves?2e4+1e4*e.planes.length:0,Cv=(e,t)=>e.planes.every(e=>cg(t)>=Ad(e.id).runway);function wv(e,t){let n=Sv(e);if(t===e.base||!Cv(e,J.get(t))||e.named&&e.cash<n)return!1;e.named&&(e.cash-=n,e.fame=.5+(e.fame-.5)*xv,e.moves++),e.base=t,e.opened=[],e.know={},e.heat={},e.news=[],e.dealt=0,e.pilot.seen.includes(t)||e.pilot.seen.push(t);for(let t of e.planes)t.routes=[];return e.week<2?B_(e):(D_(e),q_(e)),!0}var Tv=`LTFM`,Ev=`LTFJ`,Dv=`wf.save`,Ov=`Lantern Air`;function kv(e=Math.floor(Math.random()*1e9)){let t={v:2,seed:e,name:Ov,look:0,sign:0,base:Ev,week:1,flown:0,mine:0,trouble:0,auto:!1,own:0,heard:0,moves:0,cash:26e4-2*bg.r50.rent,loan:Cg,fame:.6,size:0,made:0,bought:-9,named:!1,moved:0,planes:[],opened:[],lock:null,know:{},heat:{},news:[],dealt:0,last:null,log:[],trip:null,pilot:ug(null),at:0};return Y_(t,`r50`),t.trip={kind:`first`,way:`whole`,plane:0,id:`r50`,from:Tv,to:Ev,km:Math.round(sg(J.get(Tv),J.get(Ev))),n:0,fee:0,cost:0,min:0},t}var Av=()=>{try{return globalThis.localStorage??null}catch{return null}};function jv(e){e.at=Date.now();try{Av()?.setItem(Dv,JSON.stringify(e))}catch{}}var Mv=()=>{try{Av()?.removeItem(Dv),Av()?.removeItem(`wf.at`)}catch{}};function Nv(e=(()=>{try{return Av()?.getItem(Dv)??null}catch{return null}})()){let t=null;try{t=e?JSON.parse(e):null}catch{}let n=kv(),r=(e,t,n=0)=>typeof e==`number`&&Number.isFinite(e)&&e>=n?e:t,i=e=>kd.some(t=>t.id===e),a=e=>J.has(e);if(!t||typeof t!=`object`||Array.isArray(t))return{f:n,isNew:!0};if(n.seed=r(t.seed,n.seed),t.v!==2){if(n.pilot=ug(t),!n.pilot.flights)return{f:n,isNew:!0};let e=[900,1600,2600,4e3],a={r50:1,j180:8,w330:45},o=Math.round(r(t.coins,0));for(let n of kd)for(let i of[`seat`,`engine`,`gear`])for(let s=0;s<Math.min(4,r(t.up?.[n.id]?.[i],0));s++)o+=e[s]*a[n.id];for(let e of Array.isArray(t.own)?new Set(t.own):[])i(e)&&e!==`r50`&&(Y_(n,e),n.planes[n.planes.length-1].crews=2);return n.trip=null,n.moved=o*10,n.cash+=n.moved,{f:n,isNew:!1}}n.pilot=ug(t.pilot),n.name=typeof t.name==`string`&&t.name.trim()?t.name.trim().slice(0,24):Ov,n.named=t.named!==!1,n.moved=r(t.moved,0),n.look=Math.floor(r(t.look,0))%8,n.sign=Math.floor(r(t.sign,0))%8,a(t.base)&&cg(J.get(t.base))>=Ad(`r50`).runway&&(n.base=t.base),n.auto=!!t.auto,n.own=r(t.own,0),n.heard=r(t.heard,0),n.moves=r(t.moves,0),n.week=Math.max(1,Math.floor(r(t.week,1))),n.flown=r(t.flown,0),n.mine=r(t.mine,0,-1e9),n.trouble=r(t.trouble,0),n.cash=Math.round(r(t.cash,n.cash,-0xe8d4a51000)),n.loan=r(t.loan,0),n.fame=q(r(t.fame,.6),.5,1.8),n.size=Math.min(Tg.length-1,Math.floor(r(t.size,0))),n.made=r(t.made,0,-0xe8d4a51000),n.bought=r(t.bought,-9,-9),n.at=r(t.at,0);let o=[],s=new Set,c=(e,t)=>(Array.isArray(e)?e:[]).filter(e=>e&&a(e.to)&&!s.has(e.to)&&!Vg(n,t,J.get(e.to))&&s.add(e.to)).slice(0,3).map(e=>({to:e.to,p:Math.round(q(r(e.p,Bg(n.base,e.to).fare),1,9999)),q:q(Math.round(r(e.q,1)),1,28)}));for(let e of Array.isArray(t.planes)?t.planes:[])e&&i(e.id)&&o.push({id:e.id,n:Math.max(1,Math.floor(r(e.n,o.length+1))),crews:q(Math.floor(r(e.crews,1)),1,4),routes:c(e.routes,e.id),h:r(e.h,0),late:r(e.late,0),wait:!!e.wait});o.length&&(n.planes=o.slice(0,40)),n.size=Math.max(n.size,Tg.findIndex(e=>e[0]>=n.planes.length)),n.opened=Array.isArray(t.opened)?[...new Set(t.opened.filter(a))]:[],t.lock&&r(t.lock.p,0)>.2&&r(t.lock.left,0)>0&&(n.lock={p:t.lock.p,left:Math.min(8,Math.floor(t.lock.left))});let l=(e,t,n)=>Object.fromEntries(Object.entries(e&&typeof e==`object`?e:{}).filter(([e,t])=>J.has(e)&&typeof t==`number`&&Number.isFinite(t)).map(([e,r])=>[e,q(Math.round(r),t,n)]));n.know=t.know?l(t.know,0,999):Object.fromEntries(n.planes.flatMap(e=>e.routes.map(e=>[e.to,n.opened.includes(e.to)?3:0]))),n.heat=l(t.heat,-2,3),n.dealt=Math.floor(r(t.dealt,0)),Array.isArray(t.news)?n.news=t.news.filter(e=>e&&(e.k in G_||e.k===`comes`||e.k===`tip`||e.k===`dearer`||e.k===`cheaper`)&&(e.at===``||a(e.at)||/^[A-Z]{2}$/.test(e.at))&&[e.from,e.till,e.x,e.y].every(e=>typeof e==`number`&&Number.isFinite(e)&&e>=0)).slice(-24).map(e=>({k:e.k,at:e.at,from:e.from,till:e.till,x:q(e.x,.3,3),y:q(e.y,.3,3)})):n.week>1&&q_(n),Array.isArray(t.log)&&(n.log=t.log.filter(e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1])).slice(-60));let u=t.last;u&&typeof u==`object`&&u.inc&&u.out&&Number.isFinite(u.sum)&&Number.isFinite(u.cost)&&(n.last={...u,kilo:r(u.kilo,xg),late:r(u.late,0),fame:r(u.fame,0,-1e4),notes:Array.isArray(u.notes)?u.notes:[],why:Array.isArray(u.why)?u.why:[]});let d=t.trip;if(n.trip=d&&a(d.from)&&a(d.to)&&d.from!==d.to&&i(d.id)&&r(d.km,0)>0&&n.planes[d.plane]?.id===d.id&&d.way===`whole`&&(d.kind===`first`||d.kind===`line`||d.kind in lv)?{kind:d.kind,way:`whole`,plane:d.plane,id:d.id,from:d.from,to:d.to,km:d.km,n:r(d.n,0),fee:r(d.fee,0),cost:r(d.cost,0),min:r(d.min,0)}:null,!t.know&&n.week>1&&!n.trip){let e=n.auto;D_(n),n.auto=e}return{f:n,isNew:!n.pilot.flights}}var Q=(e,t=``,n=``)=>{let r=Z(e,t);return n&&(r.textContent=n),r},Pv=(e,t,n,r=``)=>{let i=Z(`button`,e);return i.type=`button`,i.textContent=t,r&&(i.dataset.k=r),i.addEventListener(`click`,n),i},$=(e,...t)=>(e.append(...t.filter(e=>!!e)),e),Fv=e=>Ad(e).name[+(mf===`tr`)],Iv=e=>`${Fv(e.id).split(` `)[0]} ${e.n}`,Lv=(e=``)=>{let[t,n]=e.split(`/`);return Iv({id:t,n:+n})},Rv=e=>X(`rank${fg(e)}`),zv={line:`kPax`,pax:`kPax`,quick:`kQuick`,cargo:`kCargo`,vip:`kVip`,engine:`kPax`,ill:`kPax`,fog:`kPax`},Bv=e=>zv[e.kind]&&e.n?X(zv[e.kind],e.n):``,Vv=e=>{let t=Math.max(5,Math.round(e*60/5)*5),n=Math.floor(t/60);return[n?`${n} ${X(`hour`)}`:``,t%60?`${t%60} ${X(`min`)}`:``].filter(Boolean).join(` `)},Hv=e=>e<10&&e%1>.05?Cf(e):String(Math.round(e)),Uv=[[`#0b6a63`,`#35c9a0`],[`#0d3b78`,`#19a0a8`],[`#a3201f`,`#f0b13a`],[`#241f57`,`#e2a336`],[`#17181c`,`#e9503a`],[`#b1450e`,`#ffc24a`],[`#5a1d63`,`#f08cb4`],[`#1c5a2c`,`#b7d94c`]],Wv=(e,t,n,r=``)=>{let i=Z(`div`,`meter `+r),a=Z(`i`,``);return a.style.setProperty(`--f`,String(Math.min(1,Math.max(0,n)))),$(i,$(Z(`span`,``),Q(`b`,``,e),Q(`em`,``,t)),a)},Gv=e=>e<-.5?`minus`:`plus`,Kv=e=>{let t=10**Math.max(1,Math.floor(Math.log10(Math.max(1,Math.abs(e))))-1);return Math.round(e/t)*t},qv=e=>`≈ ${Ef(Kv(e))}`,Jv=class{terrain;portrait;views=new Map;towns=new Map;constructor(e,t){this.terrain=e,this.portrait=t}late=[];view(e){let t=this.views.get(e);return t||this.views.set(e,t=this.portrait(e,480,225)),t}plane(e,t=this.views.has(e)){let n=document.createElement(`canvas`);return n.width=480,n.height=225,t?n.getContext(`2d`).drawImage(this.view(e),0,0):this.late.push([e,n])===1&&setTimeout(()=>this.next(),60),n}next(){let e=this.late[0][0],t=this.view(e);for(let[n,r]of this.late)n===e&&r.getContext(`2d`).drawImage(t,0,0);this.late=this.late.filter(([t])=>t!==e),this.late.length&&setTimeout(()=>this.next(),60)}repaint(){this.views.clear()}town(e,t=0){let n=`${e.id} ${t}`,r=this.towns.get(n);if(r)return r;let i=document.createElement(`canvas`),a=1.04,o=(i.width=i.height=360,i.getContext(`2d`)),s=360/a,c=yu(e.lo,11)-a/2,l=bu(e.la,11)-a/2;this.towns.set(n,i),this.towns.size>16&&this.towns.delete(this.towns.keys().next().value);for(let e=Math.floor(c);e<=c+a;e++)for(let t=Math.floor(l);t<=l+a;t++){let n=0;for(;n<5&&!this.terrain.exists(11-n,e>>n,t>>n);)n++;let r=2**n;this.terrain.image(11-n,e>>n,t>>n).then(n=>{if(!n)return;let i=n.width/r;o.drawImage(n,e%r*i,t%r*i,i,i,Math.floor((e-c)*s),Math.floor((t-l)*s),348,348),n.close()})}return i}};function Yv(e,t,n){let r=Z(`div`,t?`stamp in`:`stamp`),i=(e.charCodeAt(0)*37+e.charCodeAt(1)*91)%360;return t&&(r.style.setProperty(`--ink`,`hsl(${i} 62% 72%)`),r.style.setProperty(`--tilt`,`${i%9-4}deg`)),$(r,Q(`b`,``,e),Q(`span`,``,vf(e)),Q(`small`,``,t?n>1?`${t} / ${n}`:`✓`:`0 / ${n}`))}var Xv=Wh.pilot,Zv=e=>({r50:26,j180:31,w330:38})[e.id],Qv={fair:`sFair`,feast:`sFeast`,match:`sMatch`,meet:`sMeet`,holiday:`sHoliday`,strike:`sStrike`,works:`sWorks`,cut:`sCut`,gone:`sGone`,comes:`sComes`,tip:`sTip`,dearer:`sDearer`,cheaper:`sCheaper`},$v={check:`nCheck`,broken:`nBroken`,bank:`nBank`,back:`nBack`,warn:`nWarn`,comes:`nComes`,left:`nLeft`},ey=(e=``)=>e.length===2?vf(e):e?Xh(J.get(e)):``,ty=e=>e!==`strike`&&e!==`works`&&e!==`cut`&&e!==`comes`&&e!==`dearer`,ny=e=>(e.at?`${ey(e.at)}: `:``)+X(Qv[e.k]);function ry(e,t){let n=t.from-e.week,r=t.till-e.week,i=t.till-t.from;return n>0?(n===1?X(`nextWeek`):X(`inWeeks`,n))+(i>1?`, `+X(`forWeeks`,i):``):r>1?X(`moreWeeks`,r):X(`thisWeek`)}function iy(e,t){let n=Math.round(Math.abs(t.x-1)*100);return!t.at&&t.from<=e.week?X(`byAbout`,n):t.k===`dearer`?X(`buyAhead`,n):t.k===`cheaper`?X(`waitFuel`,n):t.k===`tip`?X(x_(e,t.at)?`worthMore`:`worthTry`):t.k===`cut`?X(`faresFall`,Math.round((1-t.y)*100)):t.k===`comes`?X(`toRival`,n):X(t.x>1?`moreFly`:`fewerFly`,n)}var ay=e=>e.charAt(0).toLocaleUpperCase(mf)+e.slice(1),oy=(e,t)=>`${ay(ry(e,t))}. ${iy(e,t)}.`,sy=(e,t)=>`${ay(ry(e,t))}: ${X(Qv[t.k])}. ${iy(e,t)}.`,cy=new Intl.ListFormat(mf);function ly(e){let t=e=>e.plane?Lv(e.plane):ey(e.to),n=[];return e.forEach((r,i)=>{let a=t(r)?e.filter(e=>e.k===r.k):[r],o=a.length>2,s=Tf(r.v??0);(!o||e.findIndex(e=>e.k===r.k)===i)&&n.push([X($v[r.k],o?cy.format([...a.slice(0,2).map(t),X(`moreOf`,a.length-2)]):t(r)||s,s),r.k===`left`])}),n}function uy(e){let t=ey(e.to);switch(e.k){case`dear`:return X(`wDear`,t,e.n);case`cheap`:return e.n>0?X(`wCheap`,t,e.n):X(`wCheap2`,t);case`late`:return X(`wLate`,e.n);case`news`:return`${t}: ${X(Qv[e.story])}`;default:return X(e.k===`more`?`wMore`:`wLess`,t,e.n)}}function dy(e){let t=e.o?Iv(e.o):``,n=ey(e.r?.to),r=e.v,i=e.act||!e.need?``:` `+X(`onceThere`,Tf(e.need)),a=e.act?.k===`price`?Tf(e.act.p):``;switch(e.say){case`idle`:return[X(`aIdle`,t,r[0]),X(`auto`)];case`tight`:return[X(`aTight`,t),X(`bLess`,n)];case`hot`:return[X(`aHot`,n),X(`bLower`,a)];case`dear`:return[X(`aDear`,n),X(`bLower`,a)];case`cheap`:return[X(`aCheap`,n),X(`bRaise`,a)];case`poor`:return[X(`aPoor`,n),X(`bShut`,n)];case`crew`:return[X(`aCrew`,t,r[0])+i,X(`bCrew`,r[0],Tf(r[1]))];case`plane`:return[X(`aPlane`,r[0],Fv(e.id))+i,X(`bPlane`,Fv(e.id),Tf(r[1]))];case`base`:return[X(`aBase`,r[0])+i,X(`bBase`,Tf(r[1]))];case`lock`:return[X(`aLock`,r[0],8),X(`bLock`)];case`check`:return[X(`aCheck`,t,r[0]),X(`bCheck`)];case`wait`:return[X(`aWait`),``];default:return[X(`aFine`),``]}}var fy=new Map(`EDDF:13 EGLL:12 EHAM:13 EIDW:13 EKCH:12 ENBR:23 ENGM:13 LEBL:13 LEMD:13 LFMN:13 LFPG:12 LGAV:13 LGSR:21 LIRF:13 LKPR:13 LOWI:21 LPPT:23 LSGG:12 LSZH:13 LTAC:12 LTAI:13 LTAU:22 LTBJ:12 LTBS:12 LTFE:13 LTFJ:13 LTFM:13 LTCG:33 BKPR:22 EBBR:13 EBCI:13 EDDB:13 EDDC:21 EDDG:21 EDDH:13 EDDK:23 EDDL:13 EDDM:13 EDDN:12 EDDP:12 EDDS:12 EDDV:12 EDDW:22 EDFH:12 EDJA:13 EDLP:31 EDLV:12 EDLW:13 EDSB:12 EETN:21 EFHK:13 EGAA:13 EGBB:13 EGCC:13 EGFF:31 EGGD:13 EGGP:13 EGGW:13 EGKK:13 EGNM:13 EGNT:23 EGNX:12 EGPD:22 EGPF:13 EGPH:13 EGPK:21 EGSS:13 EHBK:31 EHEH:13 EHGG:31 EHRD:12 EICK:12 EINN:22 EKBI:22 EKYT:31 ELLX:13 ENCN:31 ENTO:31 ENVA:21 ENZV:22 EPGD:13 EPKK:13 EPKT:13 EPMO:21 EPPO:22 EPWA:13 EPWR:12 ESGG:22 ESMS:31 ESSA:13 EVRA:13 EYKA:31 EYVI:22 LATI:12 LBBG:31 LBSF:13 LCEN:12 LCLK:13 LCPH:22 LDDU:22 LDSP:22 LDZA:22 LDZD:21 LEAL:13 LEAS:23 LEBB:23 LEGE:22 LEIB:13 LEMG:23 LEMH:13 LEMI:11 LEPA:13 LERS:21 LEST:23 LEVC:13 LEZG:21 LEZL:23 LFBD:23 LFBO:13 LFKB:21 LFLC:31 LFLL:13 LFML:13 LFMT:22 LFOB:13 LFPO:12 LFQQ:21 LFRB:31 LFRS:13 LFSB:13 LFST:21 LGIR:13 LGKO:12 LGKR:12 LGRP:13 LGSA:12 LGTS:12 LGZA:12 LHBP:12 LHDC:31 LIBD:12 LIBP:31 LIBR:22 LICA:22 LICC:13 LICJ:12 LIEE:12 LIEO:13 LIMC:13 LIME:12 LIMF:13 LIMJ:22 LIML:12 LIPE:13 LIPH:22 LIPQ:21 LIPX:22 LIPZ:13 LIRA:12 LIRN:13 LIRP:12 LIRQ:12 LIRZ:31 LJLJ:31 LMML:22 LOWL:31 LOWS:21 LOWW:12 LPFR:23 LPPR:23 LQSA:21 LRCL:22 LRIA:21 LROP:12 LRSV:31 LRTR:21 LTAJ:23 LTAN:31 LTDB:12 LUKK:23 LWSK:12 LYBE:12 LYPG:21 LZIB:22 ULLI:13 UMKK:22 UMMS:21 URSS:22 URWW:31 UUDD:22 UUEE:23 UUWW:22 UWGG:21 EGAC:13 EGHH:21 EGHI:21 EGHQ:31 EGJB:21 EGJJ:11 EGLC:12 EGMC:21 EGPE:31 EGSH:31 EGTE:31 LECO:31 LEGR:21 LEJR:21 LESO:31 LEVX:21 LEXJ:21 LFBL:31 LFBP:31 LFBZ:21 LFKJ:21 LFRN:31 LFTH:31 LGMK:11 LICR:31 LICT:31 LIEA:12 LTCB:31 LTCC:31 LTFH:22 LYTV:21`.split(` `).map(e=>{let[t,n]=e.split(`:`);return[t,[+n[0],+n[1]]]})),py=new Intl.Collator(mf),my=[[`easy`,`plus`],[`middling`,`so`],[`hard`,`minus`]],hy=[`few`,`some`,`many`],gy=`Istanbul TR Nicosia CY Famagusta CY Amsterdam NL Andorra ES Athens GR Belgrade RS Berlin DE Bratislava SK Brussels BE Bucharest RO Budapest HU Busingen DE Chisinau MD Copenhagen DK Dublin IE Gibraltar GI Guernsey GG Helsinki FI Mariehamn FI Isle_of_Man IM Jersey JE Kaliningrad RU Lisbon PT Madeira PT Azores PT Ljubljana SI London GB Belfast GB Luxembourg LU Madrid ES Canary ES Ceuta ES Malta MT Minsk BY Monaco FR Moscow RU Samara RU Volgograd RU Saratov RU Kirov RU Astrakhan RU Ulyanovsk RU Oslo NO Paris FR Podgorica ME Prague CZ Reykjavik IS Riga LV Rome IT San_Marino IT Vatican IT Sarajevo BA Skopje MK Sofia BG Stockholm SE Tallinn EE Tirane AL Vaduz CH Zurich CH Vienna AT Vilnius LT Warsaw PL Zagreb HR Faroe FO Faeroe FO`.split(` `);function _y(){try{let e=Intl.DateTimeFormat().resolvedOptions().timeZone??``,t=gy.indexOf(e.split(`/`).pop());return t>=0&&/^(Europe|Asia|Atlantic|Arctic|Africa)\//.test(e)?gy[t+1]:new Intl.Locale(navigator.language).maximize().region??``}catch{return``}}var vy=class{f;first;draw;done;sure;cc=``;id=``;towns=new Map;constructor(e,t,n,r,i){this.f=e,this.first=t,this.draw=n,this.done=r,this.sure=i;for(let e of fy.keys()){let t=J.get(e),n=this.towns.get(t.cc);n?n.push(t):this.towns.set(t.cc,[t])}for(let e of this.towns.values())e.sort((e,t)=>fy.get(e.id)[0]-fy.get(t.id)[0]||(vg.get(t.id)??0)-(vg.get(e.id)??0))}no(e){if(!this.first&&e.id===this.f.base)return X(`livesHere`);let t=this.f.planes.find(t=>cg(e)<Ad(t.id).runway);return t?X(`tooLarge`,Fv(t.id)):``}open(e,t=``){this.cc=e,this.id=t||(this.towns.get(e)?.find(e=>!this.no(e))?.id??``),this.draw(!0)}title(){return this.first?[X(`whereTitle`),X(`whereSub`)]:[X(`moveTitle`),X(`moveSub`)]}view(){return this.cc?this.list():this.lands()}lands(){let e=_y(),t=[...this.towns.keys()].sort((e,t)=>py.compare(vf(e),vf(t))),n=[...new Set(Fu.map(e=>e.cc))].filter(e=>!this.towns.has(e)).sort((e,t)=>py.compare(vf(e),vf(t))),r=Z(`div`,`lands`),i=(e,t)=>{let n=this.towns.get(e).length;return $(Pv(t?`land own`:`land`,``,()=>this.open(e),`land`+e),Q(`i`,``,e),$(Z(`span`),Q(`b`,``,vf(e)),Q(`small`,``,[n>1?X(`townsN`,n):X(`townOne`),t?X(`yourLand`):``].filter(Boolean).join(`, `))),t?Z(`u`,``,Wh.next):null)};this.towns.has(e)&&r.append(i(e,!0));for(let n of t)n!==e&&r.append(i(n,!1));let a=[$(Z(`div`,`pt`),Q(`h3`,``,X(`countries`)),Q(`small`,``,X(`landsN`,t.length))),r];return n.length&&a.push(Q(`p`,`k`,`${n.map(vf).join(`, `)}: ${X(`laterSmall`)}`)),[a,this.first?[]:[Pv(``,X(`cancel`),()=>this.done(!1),`no`)]]}list(){let e=this.f,t=this.towns.get(this.cc),n=[$(Z(`div`,`pt`),Q(`h3`,``,vf(this.cc)),Q(`small`,``,t.length>1?X(`townsN`,t.length):X(`townOne`)))],r=Sv(e),i=J.get(this.id),a=Og(this.cc);for(let e of t){let[t,r]=fy.get(e.id),i=e.id===this.id,o=this.no(e),s=Pv(`head2`,``,()=>{this.id=e.id,this.draw(!1)},`home`+e.id),[c,l]=my[t-1];s.disabled=!!o,s.setAttribute(`aria-pressed`,String(i)),$(s,$(Z(`span`),Q(`b`,``,Xh(e)),Q(`small`,``,X(`homeFacts`,Cf(Math.max(.1,vg.get(e.id)??0)),X(hy[r-1]),X(a<1.05?`low`:a<1.2?`middling`:`high`))),o||cg(e)<Ad(`j180`).runway?Q(`small`,`so`,o||X(`onlySmall`)):null),$(Z(`span`,`r`),Q(`b`,l,X(c)),Q(`small`,``,X(`hHow`)))),n.push($(Z(`div`,i?`card2 on`:`card2`),s))}let o=Pv(`main`,``,()=>{let t=()=>{(wv(e,this.id)||this.first)&&this.done(!0)},n=yv(e);this.first?t():this.sure(X(`newHome`,Xh(i)),`${X(`moveSure`,n,Math.round(n*xv))} ${r?X(`moveCosts`,Tf(r)):X(`moveGift`)}`,t)},`settle`);return o.append(Q(`b`,``,X(this.first?`settle`:`moveNow`))),i&&o.append(Q(`small`,``,this.first?Xh(i):r?`${Xh(i)}, ${Tf(r)}`:X(`moveFree`,Xh(i)))),o.disabled=!i||!this.first&&e.cash<r,[n,[Pv(``,X(`countries`),()=>{this.cc=this.id=``,this.draw(!0)},`lands`),o]]}shown(e){return fy.has(e.id)}tapped(e){e&&!this.no(e)&&this.open(e.cc,e.id)}marks(e){if(e.marks.clear(),e.ways=[],!this.first){let t=J.get(this.f.base);e.marks.set(t,{col:`#ffb53a`,r:6,text:Xh(t)})}if(this.cc)for(let t of this.towns.get(this.cc))e.marks.set(t,t.id===this.id?{col:`#ffd23f`,r:8,text:Xh(t)}:{col:`#4fe3d2`,r:5,text:Xh(t),faint:!0});e.dirty=!0}frame(e){let t=this.cc?this.towns.get(this.cc):[...fy.keys()].map(e=>J.get(e)).filter(e=>e.la>35&&e.lo<40),n=Math.min(90,e.box.clientWidth*.12);t.length<2?e.goTo(t[0],5.8):e.fit(t,this.cc?[n,30,n+40,34]:[6,6,6,6],6.8)}},yy=new Intl.Collator(mf),by=[[`plan`,`tPlan`],[`planes`,`tPlanes`],[`account`,`tAccount`],[`pass`,`passport`]],xy=[[`tickets`,`iTickets`,`yTickets`],[`extras`,`iExtras`,`yExtras`],[`cargo`,`iCargo`,`yCargo`],[`mine`,`iMine`,`yMine`]],Sy=[[`fuel`,`oFuel`,`yFuel`],[`care`,`oCare`,`yCare`],[`ports`,`oPorts`,`yPorts`],[`sky`,`oSky`,`ySky`],[`planes`,`oPlanes`,`yPlanes`],[`pay`,`oPay`,`yPay`],[`office`,`oOffice`,`yOffice`],[`bank`,`oBank`,`yBank`],[`trouble`,`oTrouble`,`yTrouble`]],Cy=matchMedia(`(prefers-reduced-motion: reduce)`).matches?1500:8e3,wy=3,Ty=.42,Ey={r50:25,j180:36,w330:55},Dy=class{f;ui;pics;root=Z(`div`,`office`);open=!1;tab=`plan`;onTrip=()=>void 0;onBack=()=>void 0;onDrop=()=>void 0;onFast=()=>void 0;onFree=()=>void 0;onName=()=>void 0;onMove=()=>void 0;onCall=()=>void 0;onOpen=()=>void 0;onSave=()=>void 0;onSound=()=>void 0;aloft=()=>null;chart;top=Z(`header`);strip=Z(`div`,`aloft`);nav=Z(`nav`);body=Z(`section`);foot=Z(`footer`);pop=Z(`div`,`offer`);asked=null;air=Z(`div`,`air`);at=0;sel=null;trip=0;line=``;fly=!1;more=!1;land=``;week=null;moving=null;constructor(e,t,n,r,i){this.f=n,this.ui=r,this.pics=i,this.chart=new eg(t),this.chart.townsFrom=6.6,this.chart.shown=e=>this.moving?this.moving.shown(e):this.tab===`plan`&&!this.fly&&!this.week&&n.week>1&&(this.chart.z>5.4||e.size===2||e.cc===J.get(n.base).cc||e.cc===this.land)&&!Vg(n,this.own.id,e),this.chart.onTap=e=>this.moving?this.moving.tapped(e):this.tapped(e),this.chart.onDraw=()=>this.place(),this.chart.onSize=()=>{this.frame(),this.reveal(),this.seats()},this.pop.hidden=!0,this.chart.box.append(this.air,this.pop,this.chart.sign=rg());let a=Z(`div`,`side`);a.append(this.strip,this.nav,this.body,this.foot),this.root.append(this.top,this.chart.box,a),this.root.hidden=!0,e.append(this.root)}get own(){return this.f.planes[this.at]??this.f.planes[0]}get model(){return this.own.id}get running(){return!!this.week}show(e=`plan`){let t=this.open;this.open=!0,this.root.hidden=!1,this.fly=e===`fly`,this.tab=this.fly||this.week?`plan`:e,this.at>=this.f.planes.length&&(this.at=0),t||(this.chart.start(),this.onOpen(!0)),this.draw(!0),this.week&&this.resume()}hide(){this.open&&(this.open=!1,this.root.hidden=!0,this.pop.hidden=!0,this.moving=null,this.chart.stop(),this.onOpen(!1))}settle(e,t){let n=e=>{this.moving=null,this.at=0,this.sel=null,this.trip=0,this.land=``,this.onSound(e?`coin`:`click`),t(e)};this.moving=new vy(this.f,e,e=>{this.onSound(`click`),this.draw(e)},n,(e,t,n)=>this.ui.result({title:e,sub:t,stars:-1,rows:[],acts:[[X(`cancel`),!1,()=>void 0],[X(`moveNow`),!0,n]]})),this.show()}go(){this.week||this.begin(),this.show()}draw(e=!1){let t=document.activeElement?.dataset?.k,n=this.body.scrollTop,r=this.moving,i=r?null:this.aloft(),a=!!this.week;this.header(),this.pop.hidden=!0,this.said=``,this.tick(),this.nav.hidden=this.f.week<2||!!r,this.nav.replaceChildren(...by.map(([e,t])=>{let n=Pv(this.tab===e?`on`:``,X(t),()=>{this.onSound(`click`),this.fly=!1,this.tab=e,this.draw(!0)},e);return n.disabled=a,n.setAttribute(`aria-pressed`,String(this.tab===e)),n})),this.root.dataset.view=r?`where`:a?`run`:this.fly?`fly`:this.tab;let[o,s]=r?r.view():a?this.runView():this.fly?this.flights():this.tab===`plan`?this.plan():this.tab===`planes`?this.planes():this.tab===`account`?this.account():this.passport();this.body.replaceChildren(...o),this.foot.replaceChildren(...i?this.away(i):s),this.body.scrollTop=e?0:n,r&&this.body.querySelector(`.card2.on`)?.scrollIntoView({block:`nearest`}),t&&this.root.querySelector(`[data-k="${CSS.escape(t)}"]`)?.focus({preventScroll:!0}),this.seats(),this.marks(),e&&this.frame()}header(){let e=this.f,t=Pv(e.name.length>13?`co long`:`co`,``,()=>this.onName(),`name`),n=Gh(``,Wh.menu,``),r=Z(`dl`);t.style.setProperty(`--a`,Uv[e.look][0]),t.style.setProperty(`--b`,Uv[e.look][1]),$(t,Z(`i`,`fin`),$(Z(`span`),Q(`b`,``,e.name),Q(`small`,``,X(`week`,e.week))));let i=(e,t,n=``)=>{let i=Z(`div`,n);return i.append(Q(`dt`,``,X(e)),Q(`dd`,``,t)),r.append(i),i};if(i(`cash`,Tf(e.cash),`cash`),e.last&&i(`lastWeek`,Ef(I_(e.last)),`was `+Gv(I_(e.last))),i(`fame`,String(yv(e)),`fame`).addEventListener(`click`,()=>this.ui.result({title:`${X(`fame`)} ${yv(e)}`,sub:X(`fameWhat`,Tf(vv(e,10))),stars:-1,rows:[],acts:[[X(`ok`),!0,()=>void 0]]})),n.setAttribute(`aria-label`,X(`menu`)),n.addEventListener(`click`,()=>this.ui.menu()),this.moving){let[e,t]=this.moving.title();this.top.replaceChildren($(Z(`div`,`ask`),Q(`b`,``,e),Q(`small`,``,t)),n);return}this.top.replaceChildren(t,r,n)}said=``;tick(){let e=this.moving?null:this.aloft(),t=e?e.state===`free`?X(`aFree`):e.state===`waits`?X(`aGround`,e.to):e.state===`lands`?X(e.trip?`aLands`:`aSoon`,e.to):X(`aFlying`,e.to,Sf(e.km),Math.max(1,Math.round(e.min))):``;this.strip.hidden=!e,this.chart.me=e,this.chart.dirty||=!!e||!!this.said;for(let t of this.week?.air??[])t.e.hidden=!!e&&e.trip?.way===`join`&&e.trip.plane===t.i;if(!e){this.said=``;return}if(t+e.fast===this.said)return;this.said=t+e.fast,this.strip.className=e.state===`lands`?`aloft soon`:`aloft`;let n=e.state===`flies`||e.state===`lands`?Pv(e.fast>1?`on`:``,`×${e.fast}`,()=>{this.onFast(),this.tick()},`fast`):null;n?.setAttribute(`aria-label`,X(`time`)),this.strip.replaceChildren(Z(`i`,``,Xv),Q(`span`,``,t),...n?[n]:[])}away(e){return[Pv(``,X(e.trip?.way===`join`?`handBack`:`giveUp`),()=>this.onDrop(),`drop`),Pv(`main`,X(`toCockpit2`),()=>this.onBack(),`back`)]}changed(e=!0){e&&(this.f.auto=!1),this.onSave(),this.draw()}plan(){let e=this.f,t=this.own,n=e.week<2,r=m_(e,t),i=[],a=L_(e);if(this.sel??=t.routes[0]?.to??null,i.push($(Z(`div`,`pt`),Q(`h3`,``,X(`planOf`,e.week)),e.auto?Q(`small`,``,X(`autoWhat`)):null)),n)i.push(Q(`p`,`k`,X(`tipPrice`)),...e.planes.length>1?[this.chips()]:[]);else{a||i.push(this.selfRow()),e.news.length&&i.push(this.news()),e.planes.length>1&&i.push(this.chips());let n=h_(t),o=(e,t)=>e>t+.5?`over`:e/t>.944?`tight`:``;i.push($(Z(`div`,`two`),Wv(X(`crewH`),X(`ofHours`,Hv(r.fly),r.crews),r.fly/r.crews,o(r.fly,r.crews)),Wv(X(`planeH`),X(`ofHours`,Hv(r.used),Math.round(r.open)),r.used/r.open,o(r.used,r.open)))),n?i.push(Q(`p`,`k warn`,X(`checkWeek`,Iv(t)))):t.routes.length&&o(__(r),1)&&i.push(Q(`p`,`k warn`,X(`tightPlan`)))}for(let e of t.routes)i.push(this.route(t,e));if(!n&&t.routes.length<3){let n=$(Z(`div`,`chips add`),Q(`span`,`k`,X(`addRoute`)));for(let r of w_(e,t))n.append(Pv(`chip`,Xh(r.to),()=>this.addRoute(r.to.id),`add`+r.to.id));i.push($(Z(`div`,``),n,Q(`span`,`k`,X(`orMap`))))}return n||i.push(this.adviser()),[i,[Pv(e.auto?`kept`:``,X(e.auto?`autoOn`:`auto`),()=>{this.onSound(`click`),e.auto?e.auto=!1:(D_(e),this.sel=this.own.routes[0]?.to??null),this.onSave(),this.draw(!0)},`auto`),a?Pv(`main`,X(`chooseFlight`),()=>this.show(`fly`),`go`):Pv(`main`,X(`startWeek`),()=>this.go(),`go`)]]}selfRow(){return $(Pv(`self`,``,()=>this.show(`fly`),`self`),Z(`i`,``,Xv),$(Z(`span`),Q(`b`,``,X(`flySelf`)),Q(`small`,``,X(this.f.flown?`flownAgain`:`flySelfWhat`))),Z(`u`,``,Wh.next))}news(){let e=this.f,t=t=>e.planes.some(e=>e.routes.some(e=>e.to===t.at||t.at.length===2&&J.get(e.to).cc===t.at)),n=e.news.map(e=>({n:e,own:t(e)})).sort((e,t)=>+t.own-e.own||e.n.from-t.n.from),r=n.length>3&&!this.more,i=$(Z(`div`,`card2 news`),Q(`b`,``,X(`news`)));for(let{n:t,own:a}of r?n.slice(0,2):n)i.append($(Pv(`story`,``,()=>this.follows(t),`n`+t.k+t.at),Z(`i`,t.at?ty(t.k)?`good`:`bad`:`oil`),$(Z(`span`),$(Q(`b`,``,ny(t)),a?Q(`em`,``,X(`yours`)):null),Q(`small`,``,oy(e,t))),Z(`u`,``,Wh.next)));return n.length>3&&i.append(Pv(`text`,r?X(`moreNews`,n.length-2):X(`lessNews`),()=>{this.onSound(`click`),this.more=r,this.draw()},`news`)),i}follows(e){if(this.onSound(`click`),this.land=``,!e.at){this.tab=`account`,this.draw(!0),this.body.querySelector(`.oil`)?.scrollIntoView({block:`center`});return}if(e.at.length===2){let t=Fu.filter(t=>t.cc===e.at&&!Vg(this.f,this.own.id,t));this.pop.hidden=!0,this.land=e.at,this.marks(),t.length&&this.chart.fit([J.get(this.f.base),...t],[40,40,90,40],7);return}let t=J.get(e.at);this.tapped(t),this.pop.hidden?this.frame():(this.chart.fit([J.get(this.f.base),t],[60,40,110,110],7),this.reveal())}chips(){let e=Z(`div`,`chips fleet`);return this.f.planes.forEach((t,n)=>{let r=Pv(n===this.at?`chip on`:`chip`,Iv(t),()=>{this.onSound(`click`),this.at=n,this.trip=0,this.sel=null,this.draw(!0)},`p`+n);t.routes.length||r.classList.add(`todo`),e.append(r)}),e}route(e,t){let n=this.f,r=Bg(n.base,t.to),i=this.sel===t.to,a=A_(n),o=Ad(e.id).seats,s=Yg(n,t.to),c=T_(n,t.to),l=Lg(r.m),u=Z(`div`,i?`card2 on`:`card2`),d=n.news.filter(e=>e.at===t.to||e.at===r.to.cc).sort((e,t)=>e.from-t.from)[0],f=i=>o_(e.id,r,t.p,t.q,n.fame,a,{x:i,y:s.y}),p=e=>{let t=f(e);return t.sum-t.cost},m=Q(`b`),h=()=>{let e=p(s.x);m.textContent=qv(e),m.className=Gv(e)},g=Pv(`head2`,``,()=>{this.onSound(`click`),this.sel=i?null:t.to,this.draw()},`r`+t.to);if(g.setAttribute(`aria-expanded`,String(i)),$(g,$(Z(`span`),Q(`b`,``,Xh(r.to)),Q(`small`,``,`${Sf(r.km)} km, ${Vv(Qg(e.id,r.km))}, ${X(l<1.6?`fewRivals`:l<5?`someRivals`:`manyRivals`)}`)),$(Z(`span`,`r`),m,Q(`small`,``,X(`perFlight`)))),u.append(g),h(),d&&u.append(Q(`p`,ty(d.k)?`tale`:`tale bad`,sy(n,d))),!i)return u;let _=Math.round(r.fare*.45),v=Math.round(r.fare*2.4),y=e=>String(q((e-_)/(v-_),0,1)),b=document.createElement(`input`),x=Q(`b`,``,Tf(t.p)),S=Q(`span`,``,X(`usual`,Tf(c))),C=document.createElement(`canvas`),w=Q(`span`,`k`),T=Q(`span`,`k`);b.type=`range`,b.min=String(_),b.max=String(v),b.value=String(t.p),b.dataset.k=`s`+t.to,b.setAttribute(`aria-label`,X(`ticket`)),b.style.setProperty(`--d`,y(t.p)),S.style.setProperty(`--d`,y(c)),C.className=`seats`;let E=()=>{let i=Math.floor(f(s.low).pax),a=Math.min(o,Math.ceil(f(s.high).pax)),c=Kv(p(s.low)),l=Kv(p(s.high)),u=Math.round(i_(r,t.p,t.q,n.fame,{x:s.x,y:s.y}))-o,d=t.p>1.2*Zg(n,t.to);x.textContent=Tf(t.p),h(),w.textContent=`${i>=o-1&&u>0?X(`aboardFull`,u):X(`aboard`,i<a?`${i}–${a}`:a,o)+`,`} ${l<0?X(`losing`,Tf(-l),Tf(-c)):X(`leaving`,Tf(c),Tf(l))}`,C.dataset.n=String(i),C.dataset.m=String(a),C.dataset.id=e.id,T.textContent=d?X(`rivalSoon`):n.know[t.to]?``:X(`newHere`),T.className=d?`k warn`:`k`,T.hidden=!T.textContent};E(),b.addEventListener(`input`,()=>{t.p=+b.value,n.auto=!1,b.style.setProperty(`--d`,y(t.p)),E(),this.seats()}),b.addEventListener(`change`,()=>{this.onSave(),this.draw()});let D=$(Z(`div`,`in2`),$(Z(`div`,`pair`),Q(`span`,``,X(`ticket`)),x),b,$(Z(`div`,`usual`),S),C,w,T);if(n.week>1){let r=Pv(`step`,`−`,()=>{t.q--,this.changed()},`less`),i=Pv(`step`,`+`,()=>{t.q++,this.changed()},`more`);r.disabled=t.q<2,i.disabled=t.q>=28||!b_(n,e,t.to),r.setAttribute(`aria-label`,X(`fewer`)),i.setAttribute(`aria-label`,X(`more`)),D.append($(Z(`div`,`pair`),$(Z(`span`,`steps`),r,Q(`b`,``,String(t.q)),i),Q(`span`,`k grow`,X(`trips`)),Pv(`text`,X(`closeRoute`),()=>{e.routes.splice(e.routes.indexOf(t),1),this.sel=null,this.changed(),this.frame()},`shut`)))}return u.append(D),u}seats(){for(let e of this.body.querySelectorAll(`canvas.seats`)){let t=e.dataset.id,n=+e.dataset.n,r=+e.dataset.m,i=Ad(t).seats,a=Ey[t],o=Math.ceil(i/a),s=e.clientWidth,c=Math.min(2,devicePixelRatio||1),l=s/a,u=Math.max(5,Math.min(9,l*.8)),d=l>9?3:1.6,f=e.getContext(`2d`);if(s){e.width=s*c,e.height=o*(u+d)*c,e.style.height=`${o*(u+d)}px`,f.scale(c,c);for(let e=0;e<i;e++)f.fillStyle=e<n?`#18b7a6`:e<r?`#1d6f78`:`#29435f`,f.beginPath(),f.roundRect(e%a*l,Math.floor(e/a)*(u+d),l-d,u,Math.min(2.5,u/3)),f.fill(),e>=n&&e<r&&(f.strokeStyle=`#18b7a6`,f.lineWidth=1,f.stroke())}}}addRoute(e){E_(this.f,this.own,e),this.sel=e,this.onSound(`click`),this.onSave(),this.draw(),this.frame()}adviser(){let e=av(this.f),[t,n]=dy(e),r=Z(`div`,`adviser`);return $(r,$(Z(`p`),Q(`b`,``,X(`adviser`)+`: `),t)),e.act&&r.append(Pv(``,n,()=>this.follow(e.act),`advice`)),r}follow(e){cv(this.f,e)&&(this.onSound(e.k===`crew`||e.k===`plane`||e.k===`base`?`coin`:`click`),e.k===`price`||e.k===`less`||e.k===`shut`?(this.at=this.f.planes.indexOf(e.o),this.sel=e.k===`shut`?null:e.r.to,this.f.auto=!1):e.k===`plane`&&(this.at=this.f.planes.length-1,this.sel=null),this.changed(!1),this.frame())}flights(){let e=this.f,t=fv(e,this.at),n=[$(Z(`div`,`pt`),Q(`h3`,``,X(`yourFlight`)),Q(`small`,``,X(L_(e)?`mustFly`:`flySelfWhat`)))],r=hg(e.pilot),i=new Map;this.trip=Math.min(this.trip,Math.max(0,t.length-1)),e.planes.length>1&&n.push(this.chips()),t.forEach((t,a)=>{let o=J.get(t.from),s=J.get(t.to),c=a===this.trip,l=Pv(c?`flight on`:`flight`,``,()=>{this.onSound(`click`),this.trip=a,this.draw(),this.frame()},`t`+a),u=Z(`div`,`tags`);t.kind!==`line`&&u.append(Q(`em`,`own`,X(`privateFlight`))),gv(e,t)&&e.week>1&&u.append(Q(`em`,``,X(`opensFree`,Tf(900)))),r.has(s.cc)||u.append(Q(`em`,``,X(`newLand`,Tf(t.id===`r50`?2e3:5e3)))),t.min&&u.append(Q(`em`,`hot`,X(`within`,t.min))),t.kind===`vip`&&u.append(Q(`em`,`hot`,X(`calmNeed`,85)));let d=this.ways(t),f=i.get(s.id)??0;i.set(s.id,f+1),l.setAttribute(`aria-pressed`,String(c)),$(l,$(Z(`div`,`pic`),this.pics.town(s,f)),$(Z(`div`,`what`),Q(`b`,``,`${Xh(o)} → ${Xh(s)}`),Q(`span`,``,`${vf(s.cc)} · ${Sf(t.km)} km · ${Bv(t)}`),$(Z(`div`,`low`),u,$(Z(`span`,`pay`),Q(`b`,``,Ef(t.fee-t.cost)),Q(`small`,``,X(`leftOver`)))),c?Q(`span`,`more`,X(`bonusUp`,Tf(t.fee*.3),d)):null)),n.push(l)}),n.push($(Pv(`self`,``,()=>this.onFree(),`free`),Z(`i`,``,Wh.map),$(Z(`span`),Q(`b`,``,X(`free`)),Q(`small`,``,X(`freeWhat`))),Z(`u`,``,Wh.next)));let a=e=>{let n=t[this.trip];n&&this.onTrip({...n,way:e},0)},o=Pv(`icon`,``,()=>this.show(),`home`),s=(e,t,n,r)=>$(Pv(e,``,()=>a(r),r),Q(`b`,``,t),Q(`small`,``,n)),c=t[this.trip];return o.innerHTML=Wh.back,o.setAttribute(`aria-label`,X(`toPlan`)),[n,c?[o,s(``,X(`landOnly`),X(`landTime`),`land`),s(`main`,X(`wholeWay`),X(`wholeTime`,this.ways(c)),`whole`)]:[o]]}ways(e){return Math.round(3.4+e.km*1e3/(Ad(e.id).tas*1920))}begin(){let e=this.f;jv(e),this.week={t:0,last:0,w:F_(e),call:pv(e),air:[]},this.air.replaceChildren(),e.planes.forEach((e,t)=>{let n=Z(`button`,`fly `+e.id,Xv);n.type=`button`,n.style.setProperty(`--s`,`${Zv(e)}px`),n.setAttribute(`aria-label`,Iv(e)),n.addEventListener(`click`,()=>this.enter(t)),this.air.append(n),this.week.air.push({o:e,i:t,e:n})})}leg(e,t=this.week.t){let{o:n,i:r}=e,i=n.routes.length,a=t*wy+r*.37%1,o=Math.floor(a),s=(a-o)*2;return!i||h_(n)&&t<2/7?null:{r:n.routes[(o+r)%i],back:s>=1,k:s%1}}place(){let e=this.week,t=J.get(this.f.base);if(this.air.hidden=!e,e)for(let n of e.air){let e=this.leg(n),r=e?J.get(e.r.to):t,i=e?e.k*e.k*(3-2*e.k):0,a=n=>{let[i,a]=Su(t.la,t.lo,r.la,r.lo,q(e?.back?1-n:n,0,1));return this.chart.px(a,i)},[o,s]=a(i),[c,l]=a(Math.min(1,i+.02)),[u,d]=a(Math.max(0,i-.02));n.e.style.transform=`translate(${o.toFixed(1)}px, ${s.toFixed(1)}px) rotate(${e?(Math.atan2(c-u,d-l)/K).toFixed(1):40}deg)`}}say(e){let t=this.leg(e);return e.o.routes.length?t?X(t.back?`onBack`:`onWay`,Xh(J.get(t.r.to))):X(`atCheck`):X(`noRoute`)}runView(){let e=this.week,t=Z(`ol`,`days`),n=Z(`div`,`crews`),r=Z(`div`,`bars`);for(let e of X(`days`).split(` `))t.append(Q(`li`,``,e));for(let t of e.air)n.append($(Pv(``,``,()=>this.enter(t.i),`c`+t.i),Z(`i`,``,Xv),$(Z(`span`),Q(`b`,``,Iv(t.o)),Q(`small`)),Q(`em`)));for(let[e,t]of[[`income`,``],[`costs`,`out`]])r.append($(Z(`div`,`bar `+t),Q(`span`,``,X(e)),Z(`i`),Q(`b`)));return setTimeout(()=>this.count()),[[$(Z(`div`,`pt`),Q(`h3`,``,X(`flying`,this.f.week)),Q(`small`)),t,n,r,Q(`p`,`k`,X(`tapPlane`))],[Pv(``,X(`toCockpit`),()=>this.enter(e.air.find(e=>this.leg(e))?.i??0),`in`),Pv(`main`,X(`finishWeek`),()=>this.finish(),`end`)]]}count(){let e=this.week;if(!e||!this.open)return;let{t,w:n}=e,r=Math.min(6,Math.floor(t*7)),i=(e,t)=>{e&&e.textContent!==t&&(e.textContent=t)},a=e=>[...this.body.querySelectorAll(e)];a(`.days li`).forEach((e,n)=>{e.style.setProperty(`--f`,String(q(t*7-n,0,1))),e.classList.toggle(`on`,n===r)}),i(this.body.querySelector(`.pt small`),X(`longDays`).split(` `)[r]),a(`.crews button`).forEach((n,r)=>{let a=e.air[r],o=a.o.routes.reduce((e,t)=>e+2*t.q,0);i(n.querySelector(`small`),this.say(a)),i(n.querySelector(`em`),o?X(`ofFlights`,Math.floor(o*t),o):``)});let o=Math.max(n.sum,n.cost,1);[n.sum,n.cost].forEach((e,n)=>{let r=a(`.bars .bar`)[n];r&&(r.children[1].style.setProperty(`--f`,String(e*t/o)),i(r.children[2],Tf(e*t)))})}turn=0;resume(){let e=this.week,t=++this.turn,n=0;e.last=0;let r=i=>{if(this.week!==e||!this.open||t!==this.turn)return;let a=e.last?Math.min(100,i-e.last):0;if(e.last=i,!this.ui.open&&!this.aloft()&&(e.t=Math.min(1,e.t+a/Cy),e.call&&e.t>=Ty&&this.ring(e.call),this.place(),i-n>95&&(n=i,this.count()),e.t>=1)){this.finish();return}requestAnimationFrame(r)};requestAnimationFrame(r)}ring(e){let t=this.f,n=this.week;n.call=null,t.heard=t.week,this.onSound(`chime`),n.air[e.plane]?.e.classList.add(`call`),this.onCall(e,()=>this.onTrip(e,.5),()=>{let r=mv(e);t.trouble+=r,t.cash-=r,n.air[e.plane]?.e.classList.remove(`call`),this.onSave(),this.header()})}enter(e){let t=this.week,n=t&&this.leg(t.air[e]),r=this.aloft()?.trip;if(r?.way===`join`&&r.plane===e){this.onBack();return}n&&this.onTrip({...uv(this.f,e,n.r,n.back),way:`join`},n.k)}finish(){let e=this.week;if(!e)return;if(e.call){e.t=Math.max(e.t,Ty),this.ring(e.call);return}let t=H_(this.f);this.week=null,this.air.replaceChildren(),this.at=0,this.sel=null,this.trip=0,this.line=``,this.onSave(),this.onSound(I_(t)>0?`coin`:`chime`),this.tab=`account`,this.draw(!0)}account(){let e=this.f,t=e.last,n=[],r=Pv(`main`,X(`planWeek`,e.week),()=>this.show(),`go`);if(!t)return[[Q(`p`,`k`,X(`noAccount`))],[r]];let i=I_(t);n.push($(Z(`div`,`pt`),Q(`h3`,``,X(`accountOf`,t.w)))),n.push($(Z(`div`,`result`),Q(`strong`,Gv(i),X(i<-.5?`loss`:`gain`,Tf(Math.abs(i)))),Q(`span`,`k`,X(`sumUp`,Sf(t.legs),Sf(t.pax),Math.round(t.pax/Math.max(1,t.seats)*100))+(t.fame?`, ${X(`sumFame`,`${t.fame<0?`−`:`+`}${Math.abs(t.fame)}`)}`:``))));for(let[e,r]of ly(t.notes))n.push(Q(`p`,r?`note good`:`note`,e));if(t.why.length){let e=$(Z(`div`,`card2 whys`),Q(`b`,``,X(`whyH`)));for(let n of t.why)e.append($(Z(`div`),Q(`span`,``,uy(n)),Q(`b`,Gv(n.v),Ef(Kv(n.v)))));n.push(e)}n.push(this.adviser());let a={tickets:[Sf(t.pax),Tf(t.inc.tickets/Math.max(1,t.pax))],extras:[Tf(t.inc.extras/Math.max(1,t.pax))],fuel:[Cf(t.out.fuel/t.kilo/1e3),Of(t.kilo)],ports:[Tf(t.out.ports/Math.max(1,t.legs))],bank:[Tf(e.loan)]},o=(e,t,n,r,i)=>{let o=Z(`div`,`bars`),s=Math.max(...e.map(([e])=>Math.abs(t[e])),1);for(let[n,r,c]of e){let e=t[n];if(Math.abs(e)<1)continue;let l=this.line===n,u=Pv(`bar `+i,``,()=>{this.line=l?``:n,this.draw()},`l`+n),d=Z(`i`);d.style.setProperty(`--f`,String(Math.max(.02,Math.abs(e)/s))),u.setAttribute(`aria-expanded`,String(l)),$(o,$(u,Q(`span`,``,X(r)),d,Q(`b`,``,Tf(e))),l?Q(`p`,`k`,X(c,...a[n]??[])):null)}return $(o,$(Z(`div`,`bar sum`),Q(`span`,``,X(r)),Z(`i`,`none`),Q(`b`,``,Tf(n))))};if(n.push(o(xy,t.inc,t.sum,`income`,``),o(Sy,t.out,t.cost,`costs`,`out`)),e.log.length>2&&n.push(this.history()),e.week>3&&n.push(this.fuel()),e.loan>0){let[t,r]=M_(e);n.push($(Z(`div`,`card2 flat`),$(Z(`div`,`pair`),Q(`b`,``,X(`loan`)),Q(`span`,`k`,X(`loanLeft`,Tf(e.loan),Tf(t+r))))))}return[n,[r]]}history(){let e=this.f.log.slice(-20).map(([e,t])=>e-t),t=Math.max(0,...e),n=t-Math.min(0,...e)||1,r=Z(`div`,`past`),i=Q(`span`,`k`),a=this.f.week-e.length,o=t=>{i.textContent=`${X(`week`,a+t)}: ${Ef(e[t])}`,[...r.children].forEach((e,n)=>e.classList.toggle(`on`,n===t))};return e.forEach((e,i)=>{let s=Pv(``,``,()=>o(i)),c=Z(`i`,Gv(e));s.setAttribute(`aria-label`,`${X(`week`,a+i)}: ${Ef(e)}`),s.addEventListener(`pointerenter`,()=>o(i)),c.style.top=`${(t-Math.max(0,e))/n*100}%`,c.style.height=`${Math.max(2,Math.abs(e)/n*100)}%`,r.append($(s,c))}),o(e.length-1),$(Z(`div`,`card2 flat`),$(Z(`div`,`pair`),Q(`b`,``,X(`history`)),i),r)}fuel(){let e=this.f,t=k_(e,e.week),n=Math.round((t/xg-1)*100),r=Z(`div`,`card2 flat oil`),i=e.news.find(e=>!e.at);return $(r,$(Z(`div`,`pair`),Q(`b`,``,X(`oFuel`)),Q(`span`,`k`,e.lock?X(`fuelLocked`,Of(e.lock.p),e.lock.left):`${X(`aKilo`,Of(t))}${n?`, `+X(n>0?`dearer`:`cheaper`,Math.abs(n)):``}`))),i&&r.append(Q(`p`,`k`,`${ny(i)}. ${oy(e,i)}`)),e.lock||r.append(Pv(``,X(`lockAt`,8,Of(Math.round(t*102)/100)),()=>{j_(e),this.onSound(`click`),this.changed(!1)},`lock`)),r}planes(){let e=this.f,t=av(e),n=t.act&&(t.act.k===`crew`||t.act.k===`plane`||t.act.k===`base`),r=[$(Z(`div`,`pt`),Q(`h3`,``,X(`yourPlanes`)))];e.planes.forEach((e,t)=>r.push(this.plane(e,t)));let i=nv(e),a=e.planes.length>=J_(e),o=$(Z(`div`,`card2 flat`),$(Z(`div`,`pair`),Q(`b`,``,X(`base`,e.planes.length,J_(e))),i?Q(`span`,`k`,X(`baseNext`,i[0])):null),Q(`p`,`k`,X(`livesIn`,Xh(J.get(e.base)))));if(i){let t=Pv(``,``,()=>{rv(e)&&(this.onSound(`coin`),this.changed(!1))},`base`);t.textContent=X(`enlarge`,Tf(i[1])),t.disabled=e.cash<i[1],o.append(t)}this.aloft()||o.append(Pv(`text`,X(`moveHere`),()=>this.onMove(),`move`)),r.push(o,Q(`h3`,`gap`,X(`leaseNew`)),Q(`p`,`k`,X(`leaseWhat`)));for(let t of kd){let n=Z_(e,t.id),i=f_(t.id),a=Pv(``,``,()=>{Q_(e,t.id)&&(sv(e,e.planes[e.planes.length-1]),this.at=e.planes.length-1,this.sel=null,this.onSound(`coin`),this.changed(!1),this.frame())},`lease`+t.id);a.textContent=n===`full`?X(`noPlace`):n===`runway`?X(`shortHere`):n===`money`?X(`missing`,Tf(i-e.cash)):X(`lease`,Tf(i)),a.disabled=!!n,r.push($(Z(`div`,`card2 flat shop`),this.pics.plane(t.id),$(Z(`div`),Q(`b`,``,Fv(t.id)),Q(`small`,``,X(`facts`,t.seats,Sf(t.range))),Q(`small`,``,X(`rentMonth`,Tf(bg[t.id].rent)))),a))}a&&i&&r.push(Q(`p`,`k`,X(`fullWhat`)));let s=Pv(`main`,X(`planWeek`,e.week),()=>this.show(),`go`);return[r,n?[Pv(``,dy(t)[1],()=>this.follow(t.act),`advice`),s]:[s]]}plane(e,t){let n=this.f,r=bg[e.id],i=this.at===t,a=W_(n,e),o=Math.max(0,r.check-e.h),s=e.h>=r.check,c=Z(`div`,i?`card2 on`:`card2`),l=Pv(`head2 pl`,``,()=>{this.onSound(`click`),this.at=i?-1:t,this.sel=null,this.draw(),this.frame()},`o`+t);if(l.setAttribute(`aria-expanded`,String(i)),$(l,this.pics.plane(e.id),$(Z(`span`),Q(`b`,``,Iv(e)),Q(`small`,``,X(`crewsRoutes`,e.crews,e.routes.length))),$(Z(`span`,`r`),Q(`b`,Gv(a),qv(a)),Q(`small`,``,X(`aWeek`)))),c.append(l),!i)return c;let u=Pv(`step`,`−`,()=>{tv(e)&&(sv(n,e),this.changed(!1))},`less`),d=Pv(`step`,`+`,()=>{ev(n,e)&&(this.onSound(`coin`),sv(n,e),this.changed(!1))},`more`),f=Z(`div`,`in2`);return u.disabled=e.crews<2,d.disabled=e.crews>=4||n.cash<d_(e.id),u.setAttribute(`aria-label`,X(`fewer`)),d.setAttribute(`aria-label`,X(`more`)),$(f,$(Z(`div`,`pair`),$(Z(`span`,`steps`),u,Q(`b`,``,String(e.crews)),d),Q(`span`,`k grow`,X(`crewCost`,Tf(d_(e.id)),Tf(u_(n,e.id)))))),$(f,Wv(X(`check`),s?X(e.wait?`checkOff`:`checkDue`):X(`checkIn`,Math.round(o)),e.h/r.check,s&&e.wait?`over`:``)),s&&$(f,Q(`p`,`k`,e.wait?X(`risk`,Math.round(P_(e)*100)):X(`checkWhat`)),Pv(``,X(e.wait?`bCheck`:`putOff`),()=>{e.wait=!e.wait,this.changed(!1)},`check`)),n.planes.length>1&&f.append(Pv(`text`,X(`giveBack`),()=>this.ui.result({title:X(`giveBack`),sub:X(`sureBack`,Iv(e)),stars:-1,rows:[],acts:[[X(`cancel`),!1,()=>void 0],[X(`giveBack`),`bad`,()=>{$_(n,t),this.at=0,this.changed(!1),this.frame()}]]}),`back`)),c.append(f),c}passport(){let e=this.f.pilot,t=dg(e.xp),n=new Map,r=new Map,i=Z(`div`,`sums`),a=Z(`div`,`stamps`),o=Z(`i`,`xp`);for(let e of Fu)n.set(e.cc,(n.get(e.cc)??0)+1);for(let t of e.seen){let e=J.get(t).cc;r.set(e,(r.get(e)??0)+1)}for(let[t,a]of[[`lands`,`${r.size} / ${n.size}`],[`fields`,`${e.seen.length} / ${Fu.length}`],[`flightsN`,Sf(e.flights)],[`distance`,`${Sf(e.km)} km`],[`softest`,e.soft?`${Cf(e.soft)} m/s`:`–`],[`aces`,Sf(e.aces)]])i.append($(Z(`div`),Q(`b`,``,a),Q(`span`,``,X(t))));o.style.setProperty(`--f`,String(t.have/t.need));let s=Object.keys(ig).find(e=>ig[e]>t.n),c=s?X(`opensAt`,ig[s],X({pax:`privateFlight`,quick:`nQuick`,cargo:`nCargo`,vip:`nVip`}[s])):``;for(let e of[...r.keys(),...[...n.keys()].filter(e=>!r.has(e)).sort((e,t)=>yy.compare(vf(e),vf(t)))])a.append(Yv(e,r.get(e)??0,n.get(e)));return[[$(Z(`div`,`pt`),Q(`h3`,``,Rv(t.n)),Q(`small`,``,X(`level`,t.n))),$(Z(`div`,`rank`),o,Q(`span`,`k`,c)),i,a],[Pv(`main`,X(`planWeek`,this.f.week),()=>this.show(),`go`)]]}ends(){let e=this.f,t=this.fly?fv(e,this.at)[this.trip]:null;if(t)return[J.get(t.from),J.get(t.to)];let n=(!this.week&&(this.tab===`plan`||this.tab===`planes`&&this.at>=0)?[this.own]:e.planes).flatMap(e=>e.routes.map(e=>J.get(e.to)));return[J.get(e.base),...n]}marks(){if(this.moving){this.moving.marks(this.chart);return}let e=this.chart,t=this.f,n=J.get(t.base),r=this.ends(),i=t.planes.flatMap(e=>e.routes.map(t=>({o:e,a:J.get(t.to)}))),a=i.length>9;if(e.marks.clear(),e.ways=[],this.fly){let[t,i]=r;i&&e.ways.push({a:t,b:i,look:`next`});for(let t of r)e.marks.set(t,{col:t===n?`#ffb53a`:`#4fe3d2`,r:6,text:Xh(t)})}else{for(let{a:t}of i)r.includes(t)||(e.ways.push({a:n,b:t,look:`off`}),e.marks.set(t,{col:`#cfe0ee`,r:3.4}));for(let t of r.slice(1))e.ways.push({a:n,b:t,look:a&&r.length>9?`off`:`on`}),e.marks.set(t,{col:`#4fe3d2`,r:r.length>9?4:5,text:Xh(t),faint:r.length>9});e.marks.set(n,{col:`#ffb53a`,r:6.5,text:Xh(n)})}e.dirty=!0}frame(){if(this.moving){this.moving.frame(this.chart);return}let e=this.chart,t=this.ends(),n=e.box.clientWidth,r=q(n*.14,34,110),i=q(e.box.clientHeight*.16,26,90);t.length<2?e.goTo(J.get(this.f.base),5.4):e.fit(t,[r,i,r+50,i+8],7.2)}tapped(e){let t=this.f,n=this.own;if(this.pop.hidden=!0,!e||this.week||this.fly||e.id===t.base)return;let r=t.planes.findIndex(t=>t.routes.some(t=>t.to===e.id));if(r>=0){this.tab=`plan`,this.at=r,this.sel=e.id,this.draw();return}if(t.week<2||this.tab!==`plan`)return;let i=Bg(t.base,e.id),a=Vg(t,n.id,e),o=Ad(n.id),s=Lg(i.m),c=i.m<25,l=a||c?[]:t.news.filter(t=>t.at===e.id||t.at===e.cc),u=a===`near`?X(`tooNear`):a===`range`?X(`tooFar`,Fv(n.id),Sf(o.range)):a===`runway`?X(`tooShort`,Fv(n.id),Sf(o.runway)):c?X(`nobody`):`${Sf(i.km)} km, ${Vv(Qg(n.id,i.km))}, ${X(s<1.6?`fewRivals`:s<5?`someRivals`:`manyRivals`)}, ${X(`usual`,Tf(T_(t,e.id)))}`,d=Pv(`main`,n.routes.length>=3?X(`threeRoutes`):X(`openRoute`),()=>this.addRoute(e.id));d.disabled=n.routes.length>=3,this.pop.replaceChildren($(Z(`div`),Q(`b`,``,Xh(e)),Q(`span`,`k`,u),...l.map(e=>Q(`span`,ty(e.k)?`tale`:`tale bad`,sy(t,e)))),...a||c?[]:[d]),this.pop.hidden=!1,this.marks(),this.chart.marks.set(e,{col:`#ffd23f`,r:7,text:Xh(e)}),!a&&!c&&this.chart.ways.push({a:J.get(t.base),b:e,look:`next`}),this.asked=e,this.reveal()}reveal(){this.asked&&!this.pop.hidden&&this.chart.into(this.asked,26,26,this.chart.W-26,this.pop.offsetTop-22)}},Oy={fee:`bFee`,tickets:`iTickets`,extras:`iExtras`,costs:`bCosts`,late:`late`,upset:`bUpset`,landing:`bLanding`,tip:`bTip`,stamp:`bStamp`,saved:`bSaved`,own:`bOwn`,loan:`bLoan`,rent:`bRent`},ky={pax:`privateFlight`,quick:`nQuick`,cargo:`nCargo`,vip:`nVip`};function Ay(e,t,n){let{bill:r,how:i}=n,a=r.trip.kind===`first`,o=Z(`div`,`card bill`),s=Z(`div`,`rows`),c=dg(t.pilot.xp),l=Q(`strong`,Gv(r.sum)),u=Z(`i`,`xp`),d=Z(`div`,`bl`),f=Z(`div`,`bm`),p=Z(`div`,`bp`),m=Z(`div`,`acts`),h=$(Z(`div`,`bs`),$(Z(`div`),Q(`p`,``,n.say),Z(`div`,`stars`,[0,1,2].map(e=>Wh.star(e<i.stars)).join(``))));if($(d,Q(`h2`,``,X(`landedAt`,Xh(n.land))),h),r.land){let e=Yv(r.land,1,1);e.classList.add(`fall`),h.append(e)}let g=(e,t,n=``)=>s.append($(Z(`div`,n),Q(`span`,``,e),Q(`b`,``,t)));for(let[e,t]of r.lines)g(e===`tip`?X(`bTip`,Math.round(i.calm)):e===`stamp`?X(`bStamp`,vf(n.land.cc)):X(Oy[e]),Ef(t),t<0?`less`:``);for(let[e,t]of n.more)g(e,t);if(!a&&(!i.hand||i.crashed)&&g(X(i.crashed?`noBonusCrash`:`noBonusAuto`),``,`why`),u.style.setProperty(`--f`,String(r.to>r.from?0:Math.max(0,(c.have-r.xp)/c.need))),$(f,s,$(Z(`div`,`total`),Q(`span`,``,X(a?`inTheBank`:`leftFor`)),l)),r.fame>0){let e=vv(t,r.fame);f.append(Q(`p`,`famed`,e?X(`fameUp2`,r.fame,Tf(e)):X(`fameUp`,r.fame)))}if(p.append($(Z(`div`,`rank`),Q(`span`,``,`${Rv(c.n)} · ${X(`level`,c.n)}`),u)),r.to>r.from){let e=$(Z(`div`,`up`),Q(`b`,``,fg(r.to)>fg(r.from)?X(`newRank`,Rv(r.to)):X(`levelUp`,r.to)));for(let t of Object.keys(ig))ig[t]>r.from&&ig[t]<=r.to&&e.append(Q(`span`,``,X(`opened`,X(ky[t]))));p.append(e)}if(n.other){let[t,r]=n.other;m.append(Pv(``,t,()=>{e.shut(),r()}))}m.append(Pv(`main`,n.next[0],()=>{e.shut(),n.next[1]()})),e.show($(o,d,f,p,m));let _=performance.now(),v=()=>{let e=Math.min(1,(performance.now()-_)/900);l.textContent=a?Tf(r.sum*(1-(1-e)**3)):Ef(r.sum*(1-(1-e)**3)),e<1&&o.isConnected&&requestAnimationFrame(v)};v(),setTimeout(()=>u.style.setProperty(`--f`,String(c.have/c.need)),120)}var jy=[Ov,`Copper Wing`,`Marigold Air`,`Acorn Air`,`Saffron Wings`,`Pebble Air`,`Night Kettle Air`,`Thimble Air`];function My(e,t,n,r,i,a,o,s){let c=Z(`div`,`card name`),l=document.createElement(`input`),u=Z(`div`,`view`),d=Z(`div`,`colours`),f=()=>{t.name=l.value.replace(/\s+/g,` `).trim()||`Lantern Air`};l.maxLength=24,l.value=t.name,l.setAttribute(`aria-label`,X(`nameIt`)),l.autocomplete=`off`,l.spellcheck=!1,l.addEventListener(`input`,f),l.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&l.blur()});let p=()=>{u.replaceChildren(n.plane(`r50`,!0)),[...d.children].forEach((e,n)=>{e.classList.toggle(`on`,n===t.look),e.setAttribute(`aria-pressed`,String(n===t.look))})};Uv.forEach(([e,n],r)=>{let a=Pv(``,``,()=>{t.look=r,i(),p()});a.style.setProperty(`--a`,e),a.style.setProperty(`--b`,n),a.setAttribute(`aria-label`,`${X(`colours`)} ${r+1}`),d.append(a)});let m=Q(`b`,``,qp[t.sign]),h=e=>{t.sign=(e+qp.length)%qp.length,m.textContent=qp[t.sign]},g=(e,n)=>{let r=Pv(`step`,``,()=>{h(t.sign+e),a(qp[t.sign])});return r.innerHTML=n,r.setAttribute(`aria-label`,X(`otherName`)),r};m.setAttribute(`aria-live`,`polite`),$(c,$(Z(`div`,`left`),Q(`h2`,``,X(r?`nameIt`:`nameAgain`)),r?Q(`p`,``,X(`nameWhat`)):null,u),$(Z(`div`,`right`),$(Z(`div`,`pair`),l,Pv(``,X(`otherName`),()=>{let e=jy.indexOf(t.name);do e=(e+1)%jy.length;while(jy[e]===t.name);l.value=jy[e],f(),h(e)})),d,$(Z(`div`,`pair sign`),Q(`span`,``,X(`onRadio`)),$(Z(`span`,`steps`),g(-1,Wh.back),m,g(1,Wh.next)))),$(Z(`div`,`acts`),s?Pv(``,X(`moveHere`),()=>{f(),e.shut(),o(),s()}):null,Pv(`main`,X(`done`),()=>{f(),e.shut(),o()}))),e.show(c),p()}function Ny(e,t,n,r,i){let a=t.planes[n.plane],o=Xh(J.get(n.to));e.result({title:X(`calls`,Iv(a)),sub:X(n.kind===`ill`?`cIll`:n.kind===`fog`?`cFog`:`cEngine`,o),stars:-1,rows:[[X(`ifYou`),Ef(n.fee)],[X(`ifThey`),Ef(-mv(n))]],acts:[[X(`letThem`),!1,i],[X(`toCockpit`),!0,r]]})}function Py(e,t,n,r,i){n?e.result({title:X(`movedTitle`),sub:X(`movedText`),stars:-1,rows:[[X(`movedCoins`),Ef(n)],[X(`movedStart`),Ef(r-n)],[X(`cash`),Tf(r)]],acts:[[X(`ok`),!0,i]]}):e.result({title:X(`awayTitle`),sub:X(`awayText`,t.weeks,Tf(t.sum)),stars:-1,rows:[],acts:[[X(`seeAccount`),!0,i]]})}var Fy=(e,t,n,r)=>[[X(`touch`),r?`${Cf(e)} m/s`:`${Sf(Math.round(e*196.85))} ft/min`],...n?[[X(`centre`),`${t.toFixed(0)} m`]]:[]],Iy=new URLSearchParams(location.search),Ly=`./w/`;bt.enabled=!1;var Ry=()=>{let e={q:`auto`,cap:0,sound:!0,metric:!0,easy:!1,names:!0,radio:!0};try{Object.assign(e,JSON.parse(localStorage.getItem(`wf.set`)||`{}`))}catch{}return e},zy=(e,t)=>{try{return t===``?localStorage.removeItem(e):t&&localStorage.setItem(e,t),localStorage.getItem(e)}catch{return null}},By=()=>{try{let e=JSON.parse(localStorage.getItem(`wf.save`)||`{}`);return[Ad(e.trip?.id??e.planes?.[0]?.id??e.plane).id,Uv[e.look]?e.look:0]}catch{return[Ad(``).id,0]}},Vy=e=>new Promise(t=>setTimeout(t,e)),Hy=()=>new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=()=>e(),t.port2.postMessage(0)}),Uy=e=>su()?.progress?.(e);async function Wy(){if(su()?.blocked)return;Iy.has(`new`)&&Mv(),ou(`local`,mf),cu(`data`),Uy(.04);let e=Ry(),t=Iy.get(`aa`)!==`0`&&e.q!==`min`&&zy(`wf.plain`)!==`1`&&!(zh&&(devicePixelRatio>2||/iPad|Macintosh/.test(navigator.userAgent))),n=e=>new Zl({canvas:document.createElement(`canvas`),antialias:e,powerPreference:`high-performance`,alpha:!1,stencil:!1}),r=n(t);t&&Vh(r.getContext())&&(r.dispose(),r.forceContextLoss(),r=n(!1));let i=r.domElement;i.id=`view`,document.body.prepend(i),r.outputColorSpace=Re,r.toneMapping=0,r.autoClear=!0,r.setClearColor(11914208,1),r.info.autoReset=!0,r.debug.checkShaderErrors=!1;let{start:a,top:o}=Hh(r.getContext()),s=a,c=+(Iy.get(`sharp`)??1),l=Iy.get(`q`),u=()=>l===null?e.q===`auto`?s:Rh.findIndex(t=>t.name===e.q):q(+l,0,3),d=Rh[u()],f=()=>zh?Math.min(d.tiles,170):d.tiles,p=new ad(r,Ly,{grid:+(Iy.get(`grid`)??d.grid),err:d.err,tiles:f(),aniso:Math.min(d.aniso,r.capabilities.getMaxAnisotropy()),detail:d.detail,maxL:14},d.lowMem||zh),m=new Promise(e=>{p.onBase=(t,n)=>n?Ky():e()}),h=Promise.all([Bu(Ly),p.index(Ly)]);await Hy(),Y.noise.value=Yu(),Y.noise.value.anisotropy=Math.min(d.aniso,r.capabilities.getMaxAnisotropy()),Uy(.12),await Hy();let g=new yn,_=new po(55,1,2,4e5);g.matrixWorldAutoUpdate=!0;let[v,y]=By(),b=new Sd(Iy.has(`plane`)?Ad(Iy.get(`plane`)).id:v,Uv[y]);Uy(.2),await Hy();let x=Xu(),S=new kf,C=new Zu(d.clouds),w=Dd(b.id);g.add(p.group,b.root,x,w,S.group,C.mesh),await h,performance.mark(`wf-lists`),Uy(.34),cu(`world`),p.setFlats(Hu());let T=new Gd(Ly,Math.min(devicePixelRatio,2)),E=new tf(p,T,d.reach,d.dense,d.town);g.add(T.group,E.group),await m,performance.mark(`wf-base`),Uy(.45);let D=(e,t)=>p.height(e,t),ee=(e,t)=>{let n=D(e,t);return O.alt<30||p.level(e,t)>=12?n:Math.min(n,O.alt-40)},O=new df(ff(Fu,ee,(e,t)=>E.wet(e,t))),k=new pf(O,D),A=new kp(Iy.get(`mute`)===`1`),te=new Lh(()=>A.radioIn,Iy.get(`mute`)===`1`);O.S=Ad(b.id);let j=null,M=null,N=null,P=null,ne={pilot:()=>mt(!0),speed:()=>ht(),talk:()=>Ft(),map:()=>Pt(),goal:e=>le.onFly(e),power:e=>I.onLever(e),sound:(e,t,n)=>{(F===1||e===`chime`)&&A.play(e===`dong`?`dingdong`:e===`off`?`apoff`:e,t,n)},clouds:()=>C.near,held:()=>I.stick.on,beep:(e,t,n)=>{F===1&&A.beep(e,t,n)}},re=()=>setTimeout(()=>void ie(),6e3),ie=async()=>{let e=b.id;if(j?.id!==e&&M!==e){M=e;try{let{Cockpit:t,Touch:n,letters:i}=N??=await Nu(()=>ru(()=>import(`./cockpit-B3IW-oFF.js`),[],import.meta.url)),a=await t.load(e),o=()=>new Promise(e=>setTimeout(e,12));if(await i(o),b.id!==e)return;let s=await t.make(o,e,a,O,k,D,u(),ne);if(await o(),await s.warm(r).catch(()=>void 0),b.id!==e){s.dispose();return}j?.dispose(),P?.dispose(),j=s,P=s.ship?new n(s,ne,I.root):null,O.help=s.ship?.help??lf,se=``}catch(e){console.warn(e),setTimeout(()=>void ie(),2e4)}finally{M===e&&(M=null)}}},F=0,ae=!1,oe=!1,se=``,ce=e=>{if(e!==b.id||y!==L.look){e!==b.id&&(j?.dispose(),P?.dispose(),j=P=null,O.help=lf),y=L.look,b.dispose(),g.remove(w),w.geometry.dispose();let t=w.material;t.map?.dispose(),t.dispose(),b=new Sd(e,Uv[y]),w=Dd(e),g.add(b.root,w),F===1?ie():ae&&re()}O.S=Ad(e)},I=new Kh(e),le=new ng(I.root,p),ue=new Af(I.names,innerWidth<700?7:12),de=new Uh;A.on=e.sound;let fe=new om(O,k,mf,Zh);fe.on=e.radio,fe.metric=e.metric,fe.onSay=e=>(e.mine||j?.ship?.hears(e.say),te.say(e.say,e.mine?`crew`:e.unit,.95)),fe.speaking=()=>te.busy,fe.ready=(e,t)=>te.ready(e,t),fe.onHush=()=>te.hush();let pe=new Np((e,t)=>void te.say(e,t,t===`box`?.8:.9)),me=e=>{let t=A.warn(e);t&&(e===`pull`||b.id===`w330`)&&setTimeout(()=>{!O.dead&&!O.ground&&te.say(e===`pull`?`Pull up!`:`Stall!`,`box`)},t*1e3-60)};fe.onNearest=()=>{let e=null,t=0xe8d4a51000;for(let n of Fu){let r=xu(O.la,O.lo,n.la,n.lo).d;r>9e3&&r<t&&cg(n)>=O.S.runway&&(t=r,e=n)}e&&ct(e)};let he=e=>pf.start(e,D),{f:L}=Nv(),ge=new gg;fe.sign=qp[L.sign],Iy.has(`plane`)||ce(L.trip?.id??L.planes[0].id);let _e=Iy.has(`start`)||Iy.has(`final`),ve=!1,ye=0,be=0,xe=!1,Se=J.get((Iy.get(`start`)||L.trip?.from||L.base).toUpperCase())??J.get(`LTFM`),Ce=()=>_e?null:L.trip,we=()=>{let e=Ce()?.kind;O.boost=e===`engine`?.75:1,O.load=e===`cargo`?.85:1},Te=()=>120*O.S.go[4],Ee=1,De=!1,Oe=`start`,ke=null,Ae=0,R=0,je=0,Me=0,Ne=0,z=zy(`wf.seat`)===`1`,Pe=zy(`wf.view`)===`1`,B=0,Fe=0,Ie=1,Le=1,ze=0,Be=0,Ve=0,He=0,Ue=!0,We=!1,Ge=!1,Ke=0,qe=()=>{Ee=1,De=!1,ke=null,Ae=0,R=0,Ue=!0,We=!1,Ke=0,k.on=!1,k.plain(),oe=!0,B=Fe=0,I.shut(),I.hint(``),C.reset()},Je=e=>{fe.fresh(`${L.seed}/${L.pilot.flights}/${e.id}/${k.dest?.id??``}`),pe.fresh()},Ye=document.createElement(`div`),Xe=document.createElement(`i`),Ze=document.createElement(`b`),Qe=document.createElement(`span`);Ye.className=`far-off`,Ye.append(Ze,Xe,Qe),I.root.append(Ye);let V=!1,$e=0,et=1,tt,nt=()=>O.ground||O.agl<900?p.level(O.la,O.lo)>=12&&T.known(tt.la,tt.lo):p.level(O.la,O.lo)>=9,rt=(e,t=Xh(e))=>{tt=e,V=ae&&!nt(),$e=performance.now(),et=1,Ye.classList.toggle(`on`,V),V&&(p.warm(O.la,O.lo),p.warm(e.la,e.lo),Ze.textContent=t)},it=()=>{let e=(performance.now()-$e)/1e3,t=p.level(O.la,O.lo);et=Math.max(et,p.pending);let n=q(Math.max(t/14,(1-p.pending/et)*Tu(0,.8,e)),.03,.99);Xe.style.setProperty(`--f`,String(n)),Qe.textContent=X(`pct`,Math.round(n*100)),!(e<.35||e<8&&(!nt()||p.pending>1&&e<1.6))&&(V=!1,Ue=!0,Ye.classList.remove(`on`))},at=e=>{Se=e,qe(),Ge=!1,ye=0,ve=!1,ge.v=100,we(),O.onRunway(he(e)),Oe=`start`,je=0,Me=0},ot=e=>{at(e),rt(e),Je(e),au.screen(`play`)},st=(e,t=110*O.S.go[4],n=!1)=>{qe(),Ge=!0,_e&&(Se=e.ap),be=60,we(),k.setDest(e.ap),k.end=e,O.onFinal(e,t),Oe=`fly`,Me=0,rt(e.ap),n||Je(e.ap)},ct=e=>{k.setDest(e),Me=0,!O.ground&&!O.dead?(k.engage(),I.hint(`apOn`,3),A.chime()):I.hint(`hintDest`,5),au.event(`dest_set`,{once:!0})};O.onTouch=e=>{ke||(xe=be>8),ge.touch(-e.vs),A.tyres(q(-e.vs/4,0,1),F>0,b.id===`w330`),Ke=Math.min(Ke,e.vs),ke={...e,vs:Ke},k.on||(Ee=1)};let lt=new Set,ut=()=>{Ee=1},dt=()=>De?1:Ee,H=()=>!We&&(De?O.agl<300&&O.vs<4:O.agl<260&&O.vs<2),pt=()=>{if(!O.dead){if(O.ground&&!(k.on&&ke)){I.hint(`fastAir`,2.5);return}k.dest&&k.left<Te()&&(We=!0),k.on||(k.engage(),I.hint(`apOn`,2.5)),Ee=Ee>=(We?4:32)?1:Ee===1?4:Ee===4?16:32,Ee>1&&(De=H())&&I.hint(`fastSoon`,3),A.click()}},mt=(e=!1)=>{if(k.on){k.on=!1,Ee=1,O.hold=Math.max(O.stallAt*1.3,O.ias),I.hint(`apOff`,2),A.off();return}if(!O.dead){if(O.ground){I.hint(`apAir`,2.5);return}k.engage(e),I.hint(k.dest||e&&(k.lat===`hdg`||k.ver!==`path`)?`apOn`:`apNeed`,3),A.chime()}},ht=()=>{let e=O;e.ground||(e.hold=e.hold?0:Math.max(e.stallAt*1.25,e.ias),!e.hold&&k.on&&(k.on=!1,ut()),I.hint(e.hold?`athOn`:`athOff`,2,!1,Math.round(e.hold*1.94384)))},gt=new Jv(p,(e,t,n)=>Od(r,e,t,n,Uv[L.look])),_t=new Dy(I.root,p,L,I,gt),vt=()=>{let e=J.get(L.trip?.from??L.base),t=p.level(e.la,e.lo)>=12?p.packs():[];if(!(!t.length||Math.hypot(e.la-O.la,e.lo-O.lo)>.2))try{localStorage.setItem(`wf.at`,JSON.stringify({id:e.id,a:[...e.plan?[`p/${e.id}.json`]:[],...t.slice(0,4)],b:t.slice(4,14)}))}catch{}},yt=()=>_e||!!L.trip,bt=()=>yt()&&(!!O.dead||k.on&&(!O.ground||!!ke)),xt=0,St=()=>{let e=Ce();if(e&&Ag(e.kind)){let t=mv(e);L.trouble+=t,L.cash-=t}},Ct=(e,t=0)=>{let n=J.get(e.from),r=J.get(e.to);if(Ce()!==e&&St(),L.trip=e,_e=!1,xt=t,e.way===`whole`&&jv(L),ce(e.id),_t.hide(),e.way===`whole`)ot(n),k.setDest(r);else{if(at(n),k.setDest(r),e.way===`land`)st(k.end,65*O.S.go[4]),We=!0;else{let i=xu(n.la,n.lo,r.la,r.lo).d,a=q(t,.15,Math.max(.15,1-45e3/i)),[o,s]=Su(n.la,n.lo,r.la,r.lo,a),c=xu(o,s,r.la,r.lo).b;O.onWay(o,s,k.cruise,c),k.setDest(r),O.onWay(o,s,Math.max(O.under.h+900,Math.min(k.cruise,n.e+i*a*.075,r.e+i*(1-a)*.055)),c),e.kind===`ill`&&(e.min=Math.round(pg(i*(1-a)/1e3,O.S)*1.1+3)),Oe=`fly`,je=30,Me=1,b.gearDown=0,rt(r,Iv(L.planes[e.plane])),Je(n)}k.engage(),be=0,I.hint(`apOn`,3)}au.event(e.way===`whole`?`trip_whole`:e.way===`land`?`trip_land`:`trip_join`,{once:!0})},wt=()=>{St(),L.trip=null,_e=!1,k.setDest(null),at(J.get(L.base)),jv(L),_t.show()},Tt=(e=`plan`)=>{le.open&&le.close(!0),L.week<2&&L.planes.every(e=>!e.routes.length)&&(B_(L),jv(L)),_t.show(e)},Et=()=>{V||O.dead||I.open||L.trip?.kind===`first`||(!O.ground&&!k.on&&k.dest&&k.engage(),A.click(),Tt())},Dt=e=>My(I,L,gt,e,()=>gt.repaint(),e=>{te.hush(),te.say(`${e} two seven four.`,`crew`)},()=>{fe.sign=qp[L.sign],L.named=!0,L.moved=0,y!==L.look&&ce(b.id),jv(L),Tt()},e||yt()||_t.running?void 0:()=>kt(!1)),Ot=async e=>{for(let t=0;t<120&&Se===e&&(_t.open&&!yt()&&Hn(),!(t>3&&p.level(e.la,e.lo)>=12&&p.pending<=1));t++)await Vy(125);Se===e&&vt()},kt=e=>_t.settle(e,t=>{if(t){let e=J.get(L.base);at(e),p.warm(e.la,e.lo),jv(L),Ot(e)}e?Dt(!0):Tt()});_t.onMove=()=>kt(!1),_t.onTrip=Ct,_t.onDrop=wt,_t.onBack=()=>_t.hide(),_t.onFast=pt,_t.onFree=()=>{ce(_t.model),_t.hide(),Pt()},_t.onName=()=>Dt(!1),_t.onCall=(e,t,n)=>Ny(I,L,e,t,n),_t.onSave=()=>jv(L),_t.onSound=e=>A[e](),_t.onOpen=t=>{fe.on=e.radio&&!t,t?(te.hush(),au.screen(`office`)):(Ue=!0,au.screen(`play`))},_t.aloft=()=>{if(!yt())return null;let e=k.dest,t=e?Math.max(xu(O.la,O.lo,e.la,e.lo).d,k.on?k.left:0):0;return{trip:Ce(),to:e?Xh(e):``,km:t/1e3,min:mg(t,O.v,O.S)/dt(),state:bt()?We?`lands`:`flies`:e?`waits`:`free`,la:O.la,lo:O.lo,hdg:O.hdg,fast:Ee}},I.onOffice=Et,I.onRestart=()=>{Mv(),location.reload()},le.minutes=e=>pg(e,O.S),le.busy=()=>!!Ce();let At=()=>k.on&&!!k.dest&&!O.ground&&!V&&je>12&&O.agl>700&&k.left>45e3,jt=()=>{if(!At())return;let e=k.end,t=110*O.S.go[4],n=je;ye+=(k.left-t)/(O.S.tas*60)+2,st(e,t,!0),k.engage(),je=n,We=!0,be=0,A.chime(),au.event(`skip`,{once:!0})};I.onSkip=jt;let Mt=()=>O.ground&&!O.dead&&(Oe!==`fly`||!ke),Nt=()=>{Pe||(Pe=!0,zy(`wf.view`,`1`)),F=(F+1)%3,Ue=!0,B=Fe=0,Le=1,j?.sitBack(),P?.drop(),F===1&&ie(),A.click()},Pt=()=>{if(V&&(V=!1,Ye.classList.remove(`on`)),le.open){le.close();return}(!I.open||I.loose)&&(I.shut(),le.show(O.la,O.lo,O.hdg,k.dest),au.event(`map_open`,{once:!0}))};I.onMap=Pt,I.onView=Nt,I.onPilot=()=>mt(),I.onFast=pt;let Ft=()=>{fe.answer(!0)||fe.request()};I.onAnswer=Ft,I.onLever=e=>{O.hold=0,k.on&&Math.abs(e-O.thr)>.15&&(k.on=!1,ut()),O.thr=e},le.onFly=e=>{_e||=!Ce(),ct(e)},le.onStart=e=>{_e=!0,k.setDest(null),ot(e)},le.onLand=e=>{_e=!0,k.setDest(e),st(k.end)},le.onShut=()=>{yt()||Tt(`fly`)},I.onSet=e=>{try{localStorage.setItem(`wf.set`,JSON.stringify(e))}catch{}A.setOn(e.sound),e.sound||te.hush(),fe.on=e.radio&&!_t.open,fe.metric=e.metric,Jt()},window.addEventListener(`keydown`,e=>{if(A.wake(),!(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target?.tagName===`INPUT`)){if(lt.add(e.code),I.useTouch(!1),e.code===`Escape`)le.open?le.close():I.open?I.loose&&I.shut():_t.open&&yt()?_t.hide():(F!==1||!P?.back())&&I.menu();else if(_t.open)e.code===`KeyJ`&&yt()&&!I.open&&_t.hide();else if(e.code===`KeyM`)Pt();else if(le.open||I.open)return;else e.code===`KeyC`?Nt():e.code===`KeyF`?pt():e.code===`KeyP`?mt():e.code===`KeyJ`?Et():e.code===`KeyV`?jt():e.code===`KeyT`?Ft():e.code===`KeyL`&&F===1&&P?.byItself()}}),window.addEventListener(`keyup`,e=>lt.delete(e.code)),window.addEventListener(`blur`,()=>lt.clear());for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`])window.addEventListener(e,t=>{(e!==`pointerdown`||t.pointerType===`mouse`)&&A.wake()},{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>{A.pause(document.hidden),document.hidden&&te.hush(),on=0});let It=(e,t)=>{let n=j.touch(e/innerWidth*2-1,1-t/innerHeight*2),r=O;if(n){if(n===`gear`||n===`flap`?A.lever():n!==`ap`&&A.click(),n===`ap`)mt();else if(n===`map`)Pt();else if(n===`radio`)Ft();else if(n===`ath`)ht();else if(n===`gear`&&!r.ground)r.gearHand=+!r.gear,I.hint(r.gearHand?`gearDown`:`gearUp`,2);else if(n===`flap`&&!r.ground){let e=q(Math.round(r.flaps*4)+(r.gam>.02?-1:1),0,4);r.flapHand=e/4,I.hint(`flapsAt`,2,!1,e)}}},Lt=null,Rt=0,zt=0,Bt=new Map,Vt=e=>{F===1?Le=q(Le*e,.32,1.25):Ie=q(Ie*e,.55,3)},Ht=()=>{let[e,t]=[...Bt.values()];return Math.max(20,Math.hypot(e[0]-t[0],e[1]-t[1]))};i.addEventListener(`pointerdown`,e=>{Bt.set(e.pointerId,[e.clientX,e.clientY]),i.setPointerCapture(e.pointerId),F===1&&P&&(Bt.size===1&&e.button!==2?P.down(e.clientX,e.clientY,e.pointerType!==`mouse`):P.drop()),Lt=F===1&&!P&&j&&Bt.size===1?{x:e.clientX,y:e.clientY,t:performance.now(),hand:j.hot(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)===`thr`}:null,Bt.size===2&&(Rt=Ht())}),i.addEventListener(`pointermove`,e=>{let t=Bt.get(e.pointerId);if(!t){if(e.pointerType!==`mouse`||performance.now()-zt<60)return;zt=performance.now();let t=F===1&&(P?P.hover(e.clientX,e.clientY):j&&j.hot(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)!==null)?`pointer`:``;i.style.cursor!==t&&(i.style.cursor=t);return}if(F===1&&P&&Bt.size===1&&P.move(e.clientX,e.clientY)){Bt.set(e.pointerId,[e.clientX,e.clientY]);return}if(Lt?.hand){I.onLever(q(O.thr-(e.clientY-t[1])/(innerHeight*.3),0,1)),Bt.set(e.pointerId,[e.clientX,e.clientY]);return}if(Lt&&Math.hypot(e.clientX-Lt.x,e.clientY-Lt.y)>7&&(Lt=null,j?.sitBack()),!Lt){if(Bt.size===2){Bt.set(e.pointerId,[e.clientX,e.clientY]);let t=Ht();Vt(Rt/t),Rt=t;return}B-=(e.clientX-t[0])/Math.min(innerWidth,900)*3.4,Fe=q(Fe+(e.clientY-t[1])/innerHeight*2.2,F===1?-1.6:-.5,1.25),Bt.set(e.pointerId,[e.clientX,e.clientY]),ze=F===1?7:3.5}});let Ut=e=>{Bt.delete(e.pointerId),F===1&&P&&P.up(e.type!==`pointerup`),Lt&&!Lt.hand&&e.type===`pointerup`&&F===1&&j&&performance.now()-Lt.t<450&&It(Lt.x,Lt.y),Lt=null};i.addEventListener(`pointerup`,Ut),i.addEventListener(`pointercancel`,Ut),i.addEventListener(`pointerleave`,()=>P?.leave()),i.addEventListener(`wheel`,e=>{F===1&&P?.wheel(e.clientX,e.clientY,e.deltaY*(e.deltaMode?33:1))||(j?.sitBack(),Vt(Math.exp(e.deltaY/1e3)))},{passive:!0}),i.addEventListener(`contextmenu`,e=>e.preventDefault()),i.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),setTimeout(()=>location.reload(),600)});let Wt=1,Gt=1,qt=1,Jt=()=>{d=Rh[u()],Wt=innerWidth,Gt=innerHeight;let t=e.q===`auto`||l!==null?c:1;qt=Math.min(devicePixelRatio||1,d.dpr*t,Math.sqrt(d.maxPx/Math.max(1,Wt*Gt))*Math.min(1,t)),r.setPixelRatio(qt),r.setSize(Wt,Gt,!1),_.aspect=Wt/Gt,p.o.err=d.err,p.o.tiles=f(),E.reach=d.reach,E.dense=d.dense,E.limit=d.town,C.mesh.userData.n!==d.clouds&&(g.remove(C.mesh),C=new Zu(d.clouds),C.mesh.userData.n=d.clouds,C.mesh.visible=d.clouds>0,g.add(C.mesh))};window.addEventListener(`resize`,Jt);let Yt=Math.max(1,+(Iy.get(`times`)??1)),Xt=()=>{let e=r.getContext(),t=F===1&&j;for(let n=0;n<Yt;n++){if(!t){r.render(g,_);continue}r.info.autoReset=!1,r.info.reset(),e.depthRange(0,.05),r.render(t.scene,t.cam),e.depthRange(.05,1),r.autoClear=!1,Zt&&$t(()=>{let e=r.getPixelRatio();r.setViewport(Zt[0]/e,Zt[1]/e,Zt[2]/e,Zt[3]/e),r.render(g,_),r.setViewport(0,0,Wt,Gt)}),t.glass&&(e.depthRange(.05,.05),r.render(t.glass,t.cam)),e.depthRange(0,1),r.autoClear=r.info.autoReset=!0}},Zt=null,Qt=e=>{if(!e)return null;let{width:t,height:n}=r.domElement,i=Math.floor((e[0]+1)/2*t),a=Math.floor((e[1]+1)/2*n);return[i,a,Math.max(1,Math.ceil((e[2]+1)/2*t)-i),Math.max(1,Math.ceil((e[3]+1)/2*n)-a)]},$t=e=>{if(!Zt){e();return}let{width:t,height:n}=r.domElement,i=_.projectionMatrix.elements,[a,o,s,c]=Zt,l=t/s,u=n/c,d=(t-2*a)/s-1,f=(n-2*o)/c-1;for(let e=0;e<16;e+=4)i[e]=i[e]*l+i[e+3]*d,i[e+1]=i[e+1]*u+i[e+3]*f;_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),e(),_.updateProjectionMatrix()},en=new Uint8Array(4),tn=0,nn=()=>{let e=r.getContext(),t=performance.now();tn=1e3;for(let n=0;n<4&&tn>12&&(n<2||performance.now()-t<250);n++){let t=performance.now();Xt(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,en),tn=Math.min(tn,performance.now()-t)}return tn},rn=4,an=e=>{for(;s===0&&c>.65&&rn-->0&&nn()>e;)c=Math.min(1,c)*.8,Jt()},on=0,sn=0,cn=0,ln=0,un=1e3,fn=1e3,pn=0,mn=!1,hn=0,gn=0,_n=new U,W=new ft,vn=new ft,bn=new ft,xn=new Kt(0,0,0,`YXZ`),Sn=new U,Cn={x:0,y:0,brake:!1},wn=t=>{let n=(...e)=>e.some(e=>lt.has(e)),r=0,i=0;if(!le.open&&!I.open&&!_t.open){r=+!!n(`KeyD`,`ArrowRight`)-!!n(`KeyA`,`ArrowLeft`),i=+!!n(`KeyS`,`ArrowDown`)-!!n(`KeyW`,`ArrowUp`),I.stick.on&&(r=I.stick.x,i=I.stick.y),e.easy&&(i=-i),P?.stick.on&&(r=P.stick.x,i=P.stick.y);let a=+!!n(`KeyE`,`ShiftLeft`,`ShiftRight`,`Equal`,`NumpadAdd`)-!!n(`KeyQ`,`KeyZ`,`Minus`,`NumpadSubtract`);a&&(O.hold=0,O.thr=q(O.thr+a*t*.75,0,1)),Cn.brake=n(`Space`,`KeyB`)||I.brake}else Cn.brake=!1;let a=I.stick.on||P?.stick.on?14:4.5;Cn.x+=q(r-Cn.x,-t*a,t*a),Cn.y+=q(i-Cn.y,-t*a,t*a),k.on&&(Math.abs(r)>.25||Math.abs(i)>.25)&&(k.on=!1,Ee=1,I.hint(`apOff`,2),A.off())},Tn=()=>{let t=ke,n=Math.abs(t.vs),r=t.ap,i=Math.abs(t.cross),a=Ce(),o=_g(t.onRunway,n,i),s=e.radio&&fe.asked?[[X(`yourCalls`),`${fe.given}/${fe.asked}`]]:[];o===3?A.good(a?.kind!==`cargo`,F>0&&!_t.open):A.chime(),au.event(`landed`,{once:!0});let c=t.onRunway?X(o===3?`perfect`:o===2?`good`:`rough`):X(`offRunway`);if(a&&a.to===r.id){let e={stars:o,hand:xe,crashed:ve,calm:ge.v,min:ye,vs:n},t=_v(L,e),i=a.kind===`first`;jv(L),Se=r,k.setDest(null),vt(),setTimeout(()=>A.coin(),500),au.event(`trip_done`,{once:!0}),L.pilot.flights===5&&au.event(`trips_5`,{once:!0}),Ay(I,L,{land:r,say:c,how:e,bill:t,more:s,next:i?[X(`toCompany`),()=>kt(!0)]:_t.running?[X(`goOn`),()=>_t.show()]:[X(`startWeek`),()=>_t.go()],other:i||_t.running?void 0:[X(`toPlan`),()=>Tt()]});return}let l=[...Fy(n,i,t.onRunway,e.metric),...s];if(a){let e=J.get(a.to);I.result({title:X(`landedAt`,Xh(r)),sub:X(a.kind===`cargo`?`wrongLoad`:`wrongPlace`,Xh(e)),stars:o,rows:l,acts:[...a.kind===`first`?[]:[[X(`giveUp`),!1,wt]],[X(`carryOn`),!0,()=>{let t=ye;_t.hide(),ot(r),ye=t,k.setDest(e)}]]});return}I.result({title:X(`landedAt`,Xh(r)),sub:`${c}${c.endsWith(`!`)?``:`.`} ${X(`freeSub`)}.`,stars:o,rows:l,acts:[[X(`stay`),!1,()=>void 0],[X(`toOffice`),!0,wt]]})},En=()=>{let e=O.dead,t=Ce(),n=k.end&&k.left<26e3&&Oe===`fly`&&(Ge||je>60)?k.end:null,r=()=>{if(_t.hide(),n){st(n),ve=!0,ge.v=Math.min(ge.v,70);return}if(t?.way===`join`){Ct(t,xt);return}let e=k.dest;ot(t?J.get(t.from):Se),e&&k.setDest(e)};I.result({title:X(e===`water`?`crashWater`:e===`hard`?`crashHard`:`crash`),sub:t?X(n?`againNear`:`againJob`):``,stars:-1,rows:[],acts:[...t?.kind===`first`?[]:[[X(t?t.way===`join`?`handBack`:`giveUp`:`toOffice`),!1,wt]],[X(`again`),!0,r]]})},Dn=1e9,On=()=>{let t=O,n=I.touch,r=t.under;if(!(le.open||I.open)&&!t.dead){if(F===1&&j&&!z&&!t.ground&&t.agl>60){z=!0,zy(`wf.seat`,`1`),I.hint(n?`hintSeatT`:`hintSeatK`,6);return}if(!t.ground&&t.agl>12&&(t.slow||t.stalled)&&!k.on){I.hint(`stall`,.4,!0),me(`stall`);return}if(!t.ground&&!k.on&&t.vs<-6&&t.agl<-t.vs*9&&!(r.ap&&t.agl<60)){I.hint(`pullUp`,.4,!0),me(`pull`);return}if(F===1&&j?.ship?.stuck&&(t.ground?!ke&&t.v<3&&t.thr>.05:t.agl>60)){I.hint(t.ground?`hintHeld`:`hintDead`);return}if(t.ground&&!ke){t.ias>t.stallAt*1?I.hint(e.easy?n?`hintLiftUpT`:`hintLiftUpK`:n?`hintLiftT`:`hintLiftK`):t.v>14?I.hint(`hintRoll`):I.hint(n?`hintPowerT`:`hintPowerK`);return}if(t.ground&&ke){I.hint(t.v>2&&!k.on?n?`hintBrakeT`:`hintBrakeK`:``);return}if(k.end&&!k.on&&k.left<16e3){I.hint(t.agl<26?`hintFlare`:Dn<-.6*k.end.len?`hintAround`:Dn<100?`hintSink`:k.left<11e3?`hintGates`:``);return}if(k.on&&We){I.hint(t.agl>60?Ce()&&Ce().kind!==`first`&&!ve?n?`hintBonusT`:`hintBonusK`:n?`hintYoursT`:`hintYoursK`:``);return}if(je>9&&je<17&&!k.dest){I.hint(`hintFlying`);return}if(je>5&&k.dest&&!k.on&&!Me&&t.agl>250){Me=1,I.hint(`hintDest`,6);return}if(!Pe&&F===0&&je>20&&t.agl>150&&!I.hinting){Pe=!0,zy(`wf.view`,`1`),I.hint(n?`hintViewT`:`hintViewK`,6);return}I.hint(``)}},kn=null,An=0,jn=null,Mn=t=>{let n=fe.now,r=k.on?null:fe.goal;n!==kn&&(kn=n,n&&!n.mine&&(jn=n),An=t);let i=n??(r||t-An<900?jn:null);I.radio(!i||!e.radio||I.open?null:{who:i.mine?X(i.hand?`you`:`mate`):i.unit.shown,freq:i.mine?``:i.unit.freq,text:i.text,mine:i.mine,button:n?.back&&!n.mine?n.label??X(`roger`):``,left:fe.patience,todo:r&&!n?.mine?[r.turn===null?``:`${r.turn<0?`←`:`→`} ${Math.round(Math.abs(r.turn))}°`,r.up===null?``:`${r.up<0?`↓`:`↑`} ${(t=>e.metric?`${Sf(Math.round(Math.abs(t)/50)*50)} m`:`${Sf(Math.round(Math.abs(t)*3.28084/100)*100)} ft`)(r.up)}`].filter(Boolean).join(`  `):``})},Nn=e=>{let t=O;ae&&A.update({where:F,prop:!!b.d.engine.prop,big:b.id===`w330`,pow:R?0:t.pow,rev:t.rev,ias:R?0:t.ias,v:t.v,alt:t.alt,agl:t.agl,ground:t.ground&&!R,paved:!!t.under.ap,middle:!!t.under.rw&&Math.abs(t.under.cross)<1.7,rolled:t.rolled>0,pitch:t.pitch,gear:t.gear,flap:t.flaps,spoil:t.spoil,shaky:t.slow||t.stalled,paused:e,gone:_t.open,hum:j?.ship?.hum??1},on/1e3)},Pn=()=>{let e=O;return e.ground||e.agl<12?``:e.slow||e.stalled?`stall`:!k.on&&e.vs<-6&&e.agl<-e.vs*9&&!(e.under.ap&&e.agl<60)?`pull`:!k.on&&e.agl<300&&e.vs<-7?`sink`:``},Fn=0,In=0,Ln=0,Rn=0,zn=fe.weather(Se),Bn=0,Vn=t=>{requestAnimationFrame(Vn);let n=e.cap||d.cap;fn=Math.min(fn,t-ln),ln=t,++pn>40&&(un=fn,fn=1e3,pn=0);let i=Math.min(un,fn);if(!on){on=t;return}if(n&&t-on<780/n&&i<19)return;let a=t-on;on=te.now=t;let f=Math.min(.1,a/1e3),m=_t.open,h=le.open||I.open&&Oe!==`stop`&&!O.dead||m&&!bt(),v=e.q===`auto`&&l===null,y=de.frame(a,!document.hidden&&!le.open&&!m&&!V&&Ne>3,n||(mn&&i>30?30:0),v?c<1?8:s<o?30:0:0);if(y<0&&i>30&&!n&&!mn&&nn()<14)mn=!0;else if(y&&v){let e=s,t=c,n=y<0?c>1:c<1;n&&(c=y<0?1:Math.min(1,c/.8)),s=q(s+(n?y-Math.sign(y):y),0,o),(s!==e||n)&&Jt(),y>0&&nn()>(s?21:24)&&(s=e,c=t,Jt(),de.enough()),y<0&&!e&&an(20),y<0&&!s&&zy(`wf.plain`,`1`)}if(Ne+=f,h&&(A.radio(0,!1),A.hiss(0)),gn=p.slow&&p.pending>3?gn+f:0,te.wait=V||gn>0&&gn<15,ae&&e.sound&&(hn-=f)<0&&(hn=.7,te.need(e.radio?fe.soon(Se):[],e.radio?[Se,...k.dest?[k.dest]:[]]:[])),le.open||m&&h){m&&Nn(!0);return}if(V)it();else if(!h){sn+=f,wn(f);let e=f*dt(),t=Math.max(1,Math.ceil(e/(dt()>1&&!We?.09:.02)));for(let n=0;n<t;n++){let n=k.on?k.step(e/t):null;if(O.step(e/t,k.on?{x:0,y:0,brake:k.brake}:Cn,n),!k.on&&!O.ground&&ge.step(e/t,O.bank/K,O.n,O.vs,O.stalled),O.dead)break}let n=j?.ship;if(n&&(oe&&(oe=!1,se=``,n.fresh()),Ln+=e,Rn+=f,Rn>(F===1?.03:.1)&&(n.pullUp=Pn()===`pull`,n.step(Ln,Rn),Ln=Rn=0,F!==1&&((n.phase!==se||n.stuck)&&(se=n.phase,n.tidy(n.stuck)),n.mind())),n.gripe&&(ge.v=Math.max(0,ge.v-n.gripe*e))),Oe!==`start`&&Oe!==`stop`&&(ye+=e/60),fe.step(f,{ground:O.ground,landed:!!ke,dead:!!O.dead,fast:dt(),flown:je,home:Se}),A.radio(te.busy?fe.air:0,te.busy,F===1&&j?.ship?fe.air===2?j.ship.mate:j.ship.radio:1),A.hiss(F===1&&j?.ship?j.ship.rush:0),pe.step(f,O,dt(),!!ke,te.busy),O.ground||(be=k.on?0:be+f),O.ground)Oe===`fly`&&ke?(Ae=O.v<.6?Ae+f:0,Ae>.7&&(Oe=`stop`,k.on=!1,Ee=1,O.thr=0,Tn())):Oe===`stop`&&O.v>8&&(Oe=`roll`,ke=null,Ke=0);else{if(je+=f,Oe!==`fly`&&(Oe=`fly`,au.event(`took_off`,{once:!0}),ke=null,Ke=0),k.dest&&!k.on&&k.end){let e=pf.line(k.end,O.la,O.lo);k.left=Math.hypot(e.s,e.x)}k.on&&k.dest&&(k.left<Te()?We||(We=!0,Ee=1,A.chime()):k.left>1.6*Te()&&(We=!1),Ee>8&&k.left<2.5*Te()&&(Ee=4)),De=H()}O.dead&&(R||(A.crash(),Ee=1,k.on=!1),R+=f,R>1.1&&!I.open&&En())}if(m){if(t-Fn<250)return;Fn=t,_t.tick(),Nn(!0)}let x=mu(O.la,O.lo,0),M=hu(O.la,O.lo),N=O;if(xn.set(N.pitch,-N.hdg*K,-N.bank),W.setFromEuler(xn),Sn.set(0,0,b.axle).applyQuaternion(W),b.root.quaternion.copy(W),b.root.position.set(-Sn.x,N.alt-Sn.y*(N.ground||N.agl<60?1:Tu(200,60,N.agl)),-Sn.z).add(new U(Math.sin(N.hdg*K)*-b.axle,0,Math.cos(N.hdg*K)*b.axle)),R&&(b.root.position.y-=Math.min(2.5,R*2.5)),b.pose(h?0:f,{gear:N.gear,flap:N.flaps,ail:N.stickX,elev:N.stickY,rud:q(N.yaw/12,-1,1),brake:N.spoil,power:N.pow},sn,j?.ship?.lamps(),j?.ship?.hum),ze>0&&!Bt.size)ze-=f;else if(!Bt.size&&!h){let e=1-Math.exp(-f*2.2);B=Eu(0,B/K)*K*(1-e),Fe*=1-e}let ne=(e,t,n)=>Ue?t:e+(t-e)*(1-Math.exp(-f*n));Be=Ue?N.hdg:Be+Eu(Be,N.hdg)*(1-Math.exp(-f*2.6)),Ve=ne(Ve,N.gam*.72+(N.ground?N.pitch*.25:0),2.4),He=ne(He,N.bank*.22,2.2);let re=Ue;if(Ue=!1,F!==1!=!!b.root.parent&&(F===1?g.remove(b.root):g.add(b.root)),F===0){let e=(Wt>Gt?56:74)*Ie*b.d.size,t=q(Ve-.15-Fe,-1.45,1.2),n=-Be*K+B;xn.set(t,n,-He),_.quaternion.setFromEuler(xn),Sn.set(0,0,e).applyQuaternion(vn.setFromEuler(xn.set(t,n,0))),_n.set(0,N.alt+5.2*b.d.size,0).add(Sn);let r=Math.max(0,ee(...Gy(N.la,N.lo,_n.x,-_n.z)))-(_n.x*_n.x+_n.z*_n.z)/12742e3;_n.y<r+2.6&&(_n.y=r+2.6),N.under.ap&&_n.y<N.under.ap.e+2.6&&(_n.y=N.under.ap.e+2.6)}else F===1?(_n.set(...b.d.front),j?(t>Bn&&(Bn=t+500,zn=fe.weather(Se)),j.update(r,{dt:h||V?0:f,clock:sn,lookX:B,lookY:Fe,zoom:Le,wide:Wt>Gt,aspect:Wt/Gt,foot:I.touch?205/Gt:.2,top:Gt<=430?.345:.27,low:P?.low??0,q:W,sun:Y.sun.value,rich:u(),rough:N.ground?Math.min(1,N.v/60)*(N.under.rw?1:3):R&&R<.8?9:0,from:Se,seats:Ce()?.kind===`cargo`?0:N.S.seats,flown:je,warn:Pn(),call:fe.call,active:fe.unit?.freq??``,standby:fe.before,tower:fe.unit?.shown??``,qnh:zn.qnh,qnhTo:zn.qnhTo,wind:zn.wind}),_n.add(j.cam.position),_.quaternion.copy(W).multiply(j.cam.quaternion)):_.quaternion.copy(W).multiply(bn.setFromEuler(xn.set(-.09-Fe,B,0))),_n.applyQuaternion(W).add(b.root.position)):(_n.set(...b.d.side).applyQuaternion(W).add(b.root.position),_.quaternion.copy(W).multiply(bn.setFromEuler(xn.set(-.12-Fe,Math.PI*.72+B,0))));let ie=N.ground?Math.min(1,N.v/70)*(N.under.rw?.035:.13):R&&R<.8?.5:0;ie&&!h&&!(F===1&&j)&&(_n.y+=(Math.random()-.5)*ie,_n.x+=(Math.random()-.5)*ie*.6),_.position.copy(_n);let ce=Math.max(2,_n.y-Math.max(0,N.under.h));_.near=F===0?q(ce*.02,2,14):F===1?1.2:.7,_.far=Math.sqrt(12742e3*Math.max(20,_n.y))+19e4,_.fov=F===1&&j?j.cam.fov:Wt>Gt?52:68,_.updateProjectionMatrix(),_.updateMatrixWorld(!0);let me=+(Ce()?.kind===`fog`);In=re?me:In+q(me-In,-f/6,f/6),Qu(_n,In),Y.time.value=sn,Zt=F===1&&j?Qt(j.sight()):null,$t(()=>p.update(x,M,_,_n.y,Gt*Math.min(qt,d.dpr),V)),T.update(x,M,N.la,N.lo,_n),E.spent=F===1&&j&&d.name!==`high`?18e3:0,E.update(x,M,N.la,N.lo,N.agl),d.clouds&&C.update(x,M,N.la,N.lo,Math.max(0,N.under.h),N.hdg,_n);let he=k.end?pf.line(k.end,N.la,N.lo):null,L=!!he&&!N.ground&&he.s>0&&he.s<24e3&&Math.abs(he.x)<9e3;if(S.set(k.end),Dn=he?.s??1e9,S.update(x,M,he?.s??0,L&&!N.dead),w.visible=N.agl<420&&F!==1&&!N.under.water,w.visible){let e=N.agl+.3,t=-Y.sun.value.x/Y.sun.value.y,n=-Y.sun.value.z/Y.sun.value.y;w.position.set(t*e*.9,N.under.h+.12,n*e*.9),w.rotation.y=-N.hdg*K;let r=1+N.agl/260;w.scale.set(r*Math.max(.3,Math.cos(N.bank)),1,r),w.material.opacity=.62*(1-N.agl/420)}if(F===1&&P?P.frame(I.open||le.open||_t.open,t):P?.hide(),!m&&(Xt(),ue.update(x,M,N.la,N.lo,_n.y,_,Wt,Gt,e.names&&N.agl>140&&!h&&In<.5,D,I.pathAt(Wt,Gt),F===1&&j?(e,t)=>j.open(e/Wt*2-1,1-t/Gt*2):null),Nn(h||V),t-cn>80)){cn=t,I.cabin(F===1&&!!j,F===1&&!!j?.close),On();let e=he&&L&&!k.on&&he.s<14e3&&N.agl>45?N.alt-k.end.ap.e-9-Wu(k.end,he.s):null;if(e!==null&&e<-(40+he.s*.012)&&N.agl<300&&!N.ground&&!h&&pe.low(t,te.busy),I.numbers({ias:N.ias,v:N.v,alt:N.alt,agl:N.agl,vs:N.vs,down:N.ground,idle:Mt(),thr:N.thr,ap:k.on,fast:Ee,waits:De,fps:`${Math.round(de.fps)} FPS`,high:e===null?null:Math.abs(e)<12+he.s*.006?0:e}),k.dest&&!(N.ground&&ke&&ke.ap===k.dest)){let e=xu(N.la,N.lo,k.dest.la,k.dest.lo),t=(k.on?Math.max(e.d,k.left):e.d)/1e3;I.dest(Zh(k.dest),t,mg(t*1e3,N.v,N.S)/dt(),Eu(N.hdg,e.b))}else I.dest(null,0,0,0);let n=Ce();I.founded=n?.kind!==`first`,I.brief(!N.ground||ke||N.v>25||!n&&!v?null:n?{head:X(n.kind===`first`?`firstFlight`:`yourFlight`),text:Bv(n),pay:n.fee?Ef(n.fee-n.cost):``}:{head:``,text:X(`free`),pay:``});let r=n?Math.ceil(n.min-ye):0;!n||N.ground||n.kind===`cargo`?I.mood(``,``):n.min?I.mood(``,r>0?X(`timeLeft`,r):X(`late`),r>6?`fine`:r>0?`so`:`bad`):I.mood(X(`comfort`),X(`pct`,Math.round(ge.v)),ge.v>=85?`fine`:ge.v>60?`so`:`bad`),I.skip(At()&&!h),Mn(t)}};Jt(),Iy.has(`final`)?(k.setDest(Se),st(k.end,Math.max(1500,(Iy.get(`final`)||9)*1e3))):O.onRunway(he(Se)),we(),Ce()&&k.setDest(J.get(Ce().to));let Hn=()=>{let e=mu(O.la,O.lo,0),t=hu(O.la,O.lo);_.position.set(-Math.sin(O.hdg*K)*56,O.alt+15,Math.cos(O.hdg*K)*56),_.quaternion.setFromEuler(xn.set(-.15,-O.hdg*K,0)),_.near=2,_.far=26e4,_.updateProjectionMatrix(),_.updateMatrixWorld(!0),Qu(_.position),p.update(e,t,_,_.position.y,Gt*Math.min(qt,d.dpr),!0),T.update(e,t,O.la,O.lo,_.position)},Un=performance.now(),Wn=1;Hn();let Gn=Promise.all([r.compileAsync(g,_),r.compileAsync(new dn().add(...T.first(),E.first()),_,g)]).catch(()=>void 0);for(;;){Hn(),Wn=Math.max(Wn,p.pending);let e=p.level(O.la,O.lo),t=performance.now()-Un,n=e>=12&&(p.pending<=1||t>1200);if(Uy(.45+.5*Math.max(e/14,1-p.pending/Wn)*Tu(0,900,t)),n||t>9e3)break;await Vy(16)}if(!Iy.has(`final`)&&!Iy.has(`start`)&&O.onRunway(he(Se)),performance.mark(`wf-ground`),await Promise.race([Gn,Vy(2500)]),performance.mark(`wf-shaders`),Ue=!0,Uy(1),requestAnimationFrame(Vn),await Vy(60),e.q===`auto`&&l===null){for(;s>0&&nn()>26;)s=Math.max(0,s-(tn>60?2:1)),Jt();if(an(24),s!==1&&zy(`wf.plain`,s?``:`1`),s>0&&s<o&&tn<7&&(s++,Jt(),nn()>13&&(s--,Jt())),zh&&c>=1)for(let e of[1.25,1.55]){let t=c;if(c=e,Jt(),nn()>11){c=t,Jt();break}}}if(performance.mark(`wf-trial`),await Promise.race([Vy(1500),new Promise(e=>{let t=0,n=0,r=i=>{n=t&&i-t<36?n+1:0,t=i,n<6?requestAnimationFrame(r):e()};requestAnimationFrame(r)})]),performance.mark(`wf-even`),lu(),ae=!0,au.screen(`play`),Vu(Ly).catch(()=>void 0),!yt()){let e=!L.named||!L.at?{weeks:0,sum:0}:bv(L,(Date.now()-L.at)/36e5);e.weeks&&jv(L),Tt(),L.moved||e.weeks?Py(I,e,L.moved,L.cash,()=>L.named?Tt(`account`):kt(!0)):L.named||kt(!0)}if(_e||setTimeout(vt,2500),Iy.get(`hud`)===`0`&&I.root.classList.add(`off`),Iy.has(`view`)&&(F=Iy.get(`view`)%3),F===1?ie():re(),Iy.has(`to`)){let e=J.get(Iy.get(`to`).toUpperCase());e&&k.setDest(e)}let Kn=e=>{L.trip=null;for(let t=0;t<e;t++){D_(L),L.auto=!0,L.flown=1,L.mine=3e3,H_(L);for(let e=0;e<3;e++){let e=av(L).act;e&&cv(L,e)}}return`${L.week} ${L.cash} ${L.planes.map(e=>e.id+e.crews).join(` `)}`},qn=()=>{I.shut(),le.close(!0),_t.hide()};window.__wf={flight:O,pilot:k,terrain:p,fields:T,scenery:E,map:le,ui:I,gl:r,cam:_,watch:de,air:Y,get seat(){return j},get palm(){return P},sit:ie,set zoom(e){Le=e},get tier(){return d.name},q:e=>{l=String(e),Jt()},get fast(){return Ee},set fast(e){Ee=e},get view(){return F},set view(e){F=e,Ue=!0},get phase(){return Oe},firm:L,F:yg,calm:ge,office:_t,setOut:Ct,drop:wt,leave:Et,skip:jt,tower:fe,voice:te,sound:A,get trip(){return Ce()},set free(e){_e=e},get left(){return k.left},board:ce,portrait:(e,t,n)=>Od(r,e,t,n,Uv[L.look]),get plane(){return b},takeOff:e=>{qn(),ot(J.get(e))},goTo:e=>ct(J.get(e)),look:(e,t,n=1)=>{B=e,Fe=t,ze=1e9,Ie=n},touch:()=>ke?.vs,final:(e,t)=>{qn(),k.setDest(J.get(e)),st(k.end,t)},put:e=>{qn(),Object.assign(O,{ground:!1,dead:null,flap:0,gear:0,wheels:0,gam:0,bank:0,pitch:.04,thr:.6,pow:.6,hold:130},e),Oe=`fly`,Ue=oe=!0,je=30,C.reset()},grow:Kn,airport:e=>J.get(e),desk:(e=0,t=`plan`)=>{qn(),_e=!1,Object.assign(_t,{week:null,at:0,sel:null,trip:0,line:``}),Object.assign(L,kv(5),{named:t!==`where`}),_v(L,{stars:3,hand:!0,crashed:!1,calm:98,min:3,vs:.9}),B_(L),Kn(e),t===`where`||t===`move`?kt(t===`where`):_t.show(t)},cards:e=>{if(I.shut(),e===`away`||e===`moved`){_t.show(),Py(I,{weeks:3,sum:128400},e===`moved`?1284300:0,1394300,()=>void 0);return}_e=e===`free`,L.planes[0].routes.length||B_(L);let t=L.planes.flatMap((e,t)=>fv(L,t)).filter(e=>e.kind===`line`&&e.from===L.base),n=t.find(e=>J.get(e.to).cc!==J.get(e.from).cc)??t[0];if(L.trip=_e?null:e===`first`?kv(5).trip:e===`wrong`?{...n,to:`LTAC`}:n,fe.asked=7,fe.given=5,e===`crash`){O.dead=`hard`,R=5,En();return}let r=J.get(e===`first`||e===`good`?L.trip.to:`LTAI`);ge.v=96,be=30,xe=!0,ve=!1,ke={vs:-1.4,cross:3,along:380,onRunway:!0,bounce:!1,ap:r,rw:r.rw[0]},Tn()},info:()=>({calls:r.info.render.calls,tris:r.info.render.triangles,tex:r.info.memory.textures,geo:r.info.memory.geometries,fps:de.fps,tiles:p.drawn,pending:p.pending,mb:p.bytes/1e6,houses:E.count,tier:d.name,trial:tn,dpr:qt,near:p.level(O.la,O.lo)})}}function Gy(e,t,n,r){let[i,a]=gu(e);return[e+r/i,t+n/a]}function Ky(){let e=document.createElement(`div`);e.className=`old`,e.setAttribute(`role`,`alert`),e.innerHTML=`<b>${X(`oldTitle`)}</b><p>${X(`oldText`)}</p>`,document.body.append(e),au.event(`old_browser`,{once:!0}),lu()}Wy().catch(e=>{console.error(e),setTimeout(()=>location.reload(),4e3)});export{c as A,Ia as B,Ue as C,dn as D,Jr as E,mo as F,g as H,po as I,ft as L,It as M,Br as N,mr as O,un as P,O as R,ii as S,tr as T,U,ar as V,Nt as W,Eu as _,lf as a,pr as b,Uu as c,K as d,q as f,Tu as g,xu as h,pf as i,u as j,gr as k,Wu as l,gu as m,Z as n,Fu as o,wu as p,mf as r,J as s,Wh as t,ju as u,Pn as v,Kt as w,Ur as x,Qn as y,yn as z};