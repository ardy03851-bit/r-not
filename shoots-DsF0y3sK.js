(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const Xt="182",Se={ROTATE:0,DOLLY:1,PAN:2},Ee={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gt=300,Lt=1e3,ct=1001,Tt=1002,Zt=1006,Qt=1008,Kt=1009,te=1023,ee="",rt=2e3,$t=2001;function Dt(m){return document.createElementNS("http://www.w3.org/1999/xhtml",m)}function J(...m){const t="THREE."+m.shift();console.warn(t,...m)}function Ot(...m){const t="THREE."+m.shift();console.error(t,...m)}class Ct{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const F=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ft=Math.PI/180,Pt=180/Math.PI;function Ft(){const m=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(F[m&255]+F[m>>8&255]+F[m>>16&255]+F[m>>24&255]+"-"+F[t&255]+F[t>>8&255]+"-"+F[t>>16&15|64]+F[t>>24&255]+"-"+F[e&63|128]+F[e>>8&255]+"-"+F[e>>16&255]+F[e>>24&255]+F[i&255]+F[i>>8&255]+F[i>>16&255]+F[i>>24&255]).toLowerCase()}function A(m,t,e){return Math.max(t,Math.min(e,m))}const Ce={DEG2RAD:ft};class Z{constructor(t=0,e=0){Z.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=A(this.x,t.x,e.x),this.y=A(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=A(this.x,t,e),this.y=A(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(A(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(A(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,a){let h=i[n+0],o=i[n+1],l=i[n+2],c=i[n+3],d=s[r+0],u=s[r+1],p=s[r+2],f=s[r+3];if(a<=0){t[e+0]=h,t[e+1]=o,t[e+2]=l,t[e+3]=c;return}if(a>=1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=f;return}if(c!==f||h!==d||o!==u||l!==p){let x=h*d+o*u+l*p+c*f;x<0&&(d=-d,u=-u,p=-p,f=-f,x=-x);let g=1-a;if(x<.9995){const w=Math.acos(x),v=Math.sin(w);g=Math.sin(g*w)/v,a=Math.sin(a*w)/v,h=h*g+d*a,o=o*g+u*a,l=l*g+p*a,c=c*g+f*a}else{h=h*g+d*a,o=o*g+u*a,l=l*g+p*a,c=c*g+f*a;const w=1/Math.sqrt(h*h+o*o+l*l+c*c);h*=w,o*=w,l*=w,c*=w}}t[e]=h,t[e+1]=o,t[e+2]=l,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,n,s,r){const a=i[n],h=i[n+1],o=i[n+2],l=i[n+3],c=s[r],d=s[r+1],u=s[r+2],p=s[r+3];return t[e]=a*p+l*c+h*u-o*d,t[e+1]=h*p+l*d+o*c-a*u,t[e+2]=o*p+l*u+a*d-h*c,t[e+3]=l*p-a*c-h*d-o*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,a=Math.cos,h=Math.sin,o=a(i/2),l=a(n/2),c=a(s/2),d=h(i/2),u=h(n/2),p=h(s/2);switch(r){case"XYZ":this._x=d*l*c+o*u*p,this._y=o*u*c-d*l*p,this._z=o*l*p+d*u*c,this._w=o*l*c-d*u*p;break;case"YXZ":this._x=d*l*c+o*u*p,this._y=o*u*c-d*l*p,this._z=o*l*p-d*u*c,this._w=o*l*c+d*u*p;break;case"ZXY":this._x=d*l*c-o*u*p,this._y=o*u*c+d*l*p,this._z=o*l*p+d*u*c,this._w=o*l*c-d*u*p;break;case"ZYX":this._x=d*l*c-o*u*p,this._y=o*u*c+d*l*p,this._z=o*l*p-d*u*c,this._w=o*l*c+d*u*p;break;case"YZX":this._x=d*l*c+o*u*p,this._y=o*u*c+d*l*p,this._z=o*l*p-d*u*c,this._w=o*l*c-d*u*p;break;case"XZY":this._x=d*l*c-o*u*p,this._y=o*u*c-d*l*p,this._z=o*l*p+d*u*c,this._w=o*l*c+d*u*p;break;default:J("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],a=e[5],h=e[9],o=e[2],l=e[6],c=e[10],d=i+a+c;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-h)*u,this._y=(s-o)*u,this._z=(r-n)*u}else if(i>a&&i>c){const u=2*Math.sqrt(1+i-a-c);this._w=(l-h)/u,this._x=.25*u,this._y=(n+r)/u,this._z=(s+o)/u}else if(a>c){const u=2*Math.sqrt(1+a-i-c);this._w=(s-o)/u,this._x=(n+r)/u,this._y=.25*u,this._z=(h+l)/u}else{const u=2*Math.sqrt(1+c-i-a);this._w=(r-n)/u,this._x=(s+o)/u,this._y=(h+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(A(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,a=e._x,h=e._y,o=e._z,l=e._w;return this._x=i*l+r*a+n*o-s*h,this._y=n*l+r*h+s*a-i*o,this._z=s*l+r*o+i*h-n*a,this._w=r*l-i*a-n*h-s*o,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let i=t._x,n=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,r=-r,a=-a);let h=1-e;if(a<.9995){const o=Math.acos(a),l=Math.sin(o);h=Math.sin(h*o)/l,e=Math.sin(e*o)/l,this._x=this._x*h+i*e,this._y=this._y*h+n*e,this._z=this._z*h+s*e,this._w=this._w*h+r*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+n*e,this._z=this._z*h+s*e,this._w=this._w*h+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(t=0,e=0,i=0){b.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(It.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(It.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z,h=t.w,o=2*(r*n-a*i),l=2*(a*e-s*n),c=2*(s*i-r*e);return this.x=e+h*o+r*c-a*l,this.y=i+h*l+a*o-s*c,this.z=n+h*c+s*l-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=A(this.x,t.x,e.x),this.y=A(this.y,t.y,e.y),this.z=A(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=A(this.x,t,e),this.y=A(this.y,t,e),this.z=A(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(A(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,a=e.y,h=e.z;return this.x=n*h-s*a,this.y=s*r-i*h,this.z=i*a-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xt.copy(this).projectOnVector(t),this.sub(xt)}reflect(t){return this.sub(xt.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(A(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xt=new b,It=new at;class nt{constructor(t,e,i,n,s,r,a,h,o){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,h,o)}set(t,e,i,n,s,r,a,h,o){const l=this.elements;return l[0]=t,l[1]=n,l[2]=a,l[3]=e,l[4]=s,l[5]=h,l[6]=i,l[7]=r,l[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[3],h=i[6],o=i[1],l=i[4],c=i[7],d=i[2],u=i[5],p=i[8],f=n[0],x=n[3],g=n[6],w=n[1],v=n[4],z=n[7],M=n[2],k=n[5],y=n[8];return s[0]=r*f+a*w+h*M,s[3]=r*x+a*v+h*k,s[6]=r*g+a*z+h*y,s[1]=o*f+l*w+c*M,s[4]=o*x+l*v+c*k,s[7]=o*g+l*z+c*y,s[2]=d*f+u*w+p*M,s[5]=d*x+u*v+p*k,s[8]=d*g+u*z+p*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],h=t[6],o=t[7],l=t[8];return e*r*l-e*a*o-i*s*l+i*a*h+n*s*o-n*r*h}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],h=t[6],o=t[7],l=t[8],c=l*r-a*o,d=a*h-l*s,u=o*s-r*h,p=e*c+i*d+n*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const f=1/p;return t[0]=c*f,t[1]=(n*o-l*i)*f,t[2]=(a*i-n*r)*f,t[3]=d*f,t[4]=(l*e-n*h)*f,t[5]=(n*s-a*e)*f,t[6]=u*f,t[7]=(i*h-o*e)*f,t[8]=(r*e-i*s)*f,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,a){const h=Math.cos(s),o=Math.sin(s);return this.set(i*h,i*o,-i*(h*r+o*a)+r+t,-n*o,n*h,-n*(-o*r+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yt.makeScale(t,e)),this}rotate(t){return this.premultiply(yt.makeRotation(-t)),this}translate(t,e){return this.premultiply(yt.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yt=new nt;function wt(m){return m<.04045?m*.0773993808:Math.pow(m*.9478672986+.0521327014,2.4)}let K;class ie{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{K===void 0&&(K=Dt("canvas")),K.width=t.width,K.height=t.height;const n=K.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=K}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dt("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=wt(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wt(e[i]/255)*255):e[i]=wt(e[i]);return{data:e,width:t.width,height:t.height}}else return J("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ne=0;class se{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ne++}),this.uuid=Ft(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?s.push(bt(n[r].image)):s.push(bt(n[r]))}else s=bt(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function bt(m){return typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&m instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&m instanceof ImageBitmap?ie.getDataURL(m):m.data?{data:Array.from(m.data),width:m.width,height:m.height,type:m.data.constructor.name}:(J("Texture: Unable to serialize Texture."),{})}let re=0;const vt=new b;class Q extends Ct{constructor(t=Q.DEFAULT_IMAGE,e=Q.DEFAULT_MAPPING,i=ct,n=ct,s=Zt,r=Qt,a=te,h=Kt,o=Q.DEFAULT_ANISOTROPY,l=ee){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:re++}),this.uuid=Ft(),this.name="",this.source=new se(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vt).x}get height(){return this.source.getSize(vt).y}get depth(){return this.source.getSize(vt).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){J(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){J(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gt)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lt:t.x=t.x-Math.floor(t.x);break;case ct:t.x=t.x<0?0:1;break;case Tt:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lt:t.y=t.y-Math.floor(t.y);break;case ct:t.y=t.y<0?0:1;break;case Tt:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Q.DEFAULT_IMAGE=null;Q.DEFAULT_MAPPING=Gt;Q.DEFAULT_ANISOTROPY=1;const U=new b,_t=new b,dt=new b,Y=new b,Mt=new b,ut=new b,At=new b;class Fe{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,U)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=U.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(U.copy(this.origin).addScaledVector(this.direction,e),U.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){_t.copy(t).add(e).multiplyScalar(.5),dt.copy(e).sub(t).normalize(),Y.copy(this.origin).sub(_t);const s=t.distanceTo(e)*.5,r=-this.direction.dot(dt),a=Y.dot(this.direction),h=-Y.dot(dt),o=Y.lengthSq(),l=Math.abs(1-r*r);let c,d,u,p;if(l>0)if(c=r*h-a,d=r*a-h,p=s*l,c>=0)if(d>=-p)if(d<=p){const f=1/l;c*=f,d*=f,u=c*(c+r*d+2*a)+d*(r*c+d+2*h)+o}else d=s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*h)+o;else d=-s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*h)+o;else d<=-p?(c=Math.max(0,-(-r*s+a)),d=c>0?-s:Math.min(Math.max(-s,-h),s),u=-c*c+d*(d+2*h)+o):d<=p?(c=0,d=Math.min(Math.max(-s,-h),s),u=d*(d+2*h)+o):(c=Math.max(0,-(r*s+a)),d=c>0?s:Math.min(Math.max(-s,-h),s),u=-c*c+d*(d+2*h)+o);else d=r>0?-s:s,c=Math.max(0,-(r*d+a)),u=-c*c+d*(d+2*h)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(_t).addScaledVector(dt,d),u}intersectSphere(t,e){U.subVectors(t.center,this.origin);const i=U.dot(this.direction),n=U.dot(U)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),a=i-r,h=i+r;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,a,h;const o=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,d=this.origin;return o>=0?(i=(t.min.x-d.x)*o,n=(t.max.x-d.x)*o):(i=(t.max.x-d.x)*o,n=(t.min.x-d.x)*o),l>=0?(s=(t.min.y-d.y)*l,r=(t.max.y-d.y)*l):(s=(t.max.y-d.y)*l,r=(t.min.y-d.y)*l),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),c>=0?(a=(t.min.z-d.z)*c,h=(t.max.z-d.z)*c):(a=(t.max.z-d.z)*c,h=(t.min.z-d.z)*c),i>h||a>n)||((a>i||i!==i)&&(i=a),(h<n||n!==n)&&(n=h),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,U)!==null}intersectTriangle(t,e,i,n,s){Mt.subVectors(e,t),ut.subVectors(i,t),At.crossVectors(Mt,ut);let r=this.direction.dot(At),a;if(r>0){if(n)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Y.subVectors(this.origin,t);const h=a*this.direction.dot(ut.crossVectors(Y,ut));if(h<0)return null;const o=a*this.direction.dot(Mt.cross(Y));if(o<0||h+o>r)return null;const l=-a*Y.dot(At);return l<0?null:this.at(l/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class P{constructor(t,e,i,n,s,r,a,h,o,l,c,d,u,p,f,x){P.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,h,o,l,c,d,u,p,f,x)}set(t,e,i,n,s,r,a,h,o,l,c,d,u,p,f,x){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=r,g[9]=a,g[13]=h,g[2]=o,g[6]=l,g[10]=c,g[14]=d,g[3]=u,g[7]=p,g[11]=f,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new P().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,i=t.elements,n=1/tt.setFromMatrixColumn(t,0).length(),s=1/tt.setFromMatrixColumn(t,1).length(),r=1/tt.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),h=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s);if(t.order==="XYZ"){const d=r*l,u=r*c,p=a*l,f=a*c;e[0]=h*l,e[4]=-h*c,e[8]=o,e[1]=u+p*o,e[5]=d-f*o,e[9]=-a*h,e[2]=f-d*o,e[6]=p+u*o,e[10]=r*h}else if(t.order==="YXZ"){const d=h*l,u=h*c,p=o*l,f=o*c;e[0]=d+f*a,e[4]=p*a-u,e[8]=r*o,e[1]=r*c,e[5]=r*l,e[9]=-a,e[2]=u*a-p,e[6]=f+d*a,e[10]=r*h}else if(t.order==="ZXY"){const d=h*l,u=h*c,p=o*l,f=o*c;e[0]=d-f*a,e[4]=-r*c,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*l,e[9]=f-d*a,e[2]=-r*o,e[6]=a,e[10]=r*h}else if(t.order==="ZYX"){const d=r*l,u=r*c,p=a*l,f=a*c;e[0]=h*l,e[4]=p*o-u,e[8]=d*o+f,e[1]=h*c,e[5]=f*o+d,e[9]=u*o-p,e[2]=-o,e[6]=a*h,e[10]=r*h}else if(t.order==="YZX"){const d=r*h,u=r*o,p=a*h,f=a*o;e[0]=h*l,e[4]=f-d*c,e[8]=p*c+u,e[1]=c,e[5]=r*l,e[9]=-a*l,e[2]=-o*l,e[6]=u*c+p,e[10]=d-f*c}else if(t.order==="XZY"){const d=r*h,u=r*o,p=a*h,f=a*o;e[0]=h*l,e[4]=-c,e[8]=o*l,e[1]=d*c+f,e[5]=r*l,e[9]=u*c-p,e[2]=p*c-u,e[6]=a*l,e[10]=f*c+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oe,t,ae)}lookAt(t,e,i){const n=this.elements;return $.subVectors(t,e),$.lengthSq()===0&&($.z=1),$.normalize(),q.crossVectors(i,$),q.lengthSq()===0&&(Math.abs(i.z)===1?$.x+=1e-4:$.z+=1e-4,$.normalize(),q.crossVectors(i,$)),q.normalize(),pt.crossVectors($,q),n[0]=q.x,n[4]=pt.x,n[8]=$.x,n[1]=q.y,n[5]=pt.y,n[9]=$.y,n[2]=q.z,n[6]=pt.z,n[10]=$.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[4],h=i[8],o=i[12],l=i[1],c=i[5],d=i[9],u=i[13],p=i[2],f=i[6],x=i[10],g=i[14],w=i[3],v=i[7],z=i[11],M=i[15],k=n[0],y=n[4],E=n[8],L=n[12],I=n[1],R=n[5],_=n[9],S=n[13],T=n[2],C=n[6],D=n[10],O=n[14],B=n[3],W=n[7],ht=n[11],lt=n[15];return s[0]=r*k+a*I+h*T+o*B,s[4]=r*y+a*R+h*C+o*W,s[8]=r*E+a*_+h*D+o*ht,s[12]=r*L+a*S+h*O+o*lt,s[1]=l*k+c*I+d*T+u*B,s[5]=l*y+c*R+d*C+u*W,s[9]=l*E+c*_+d*D+u*ht,s[13]=l*L+c*S+d*O+u*lt,s[2]=p*k+f*I+x*T+g*B,s[6]=p*y+f*R+x*C+g*W,s[10]=p*E+f*_+x*D+g*ht,s[14]=p*L+f*S+x*O+g*lt,s[3]=w*k+v*I+z*T+M*B,s[7]=w*y+v*R+z*C+M*W,s[11]=w*E+v*_+z*D+M*ht,s[15]=w*L+v*S+z*O+M*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],a=t[5],h=t[9],o=t[13],l=t[2],c=t[6],d=t[10],u=t[14],p=t[3],f=t[7],x=t[11],g=t[15],w=h*u-o*d,v=a*u-o*c,z=a*d-h*c,M=r*u-o*l,k=r*d-h*l,y=r*c-a*l;return e*(f*w-x*v+g*z)-i*(p*w-x*M+g*k)+n*(p*v-f*M+g*y)-s*(p*z-f*k+x*y)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],h=t[6],o=t[7],l=t[8],c=t[9],d=t[10],u=t[11],p=t[12],f=t[13],x=t[14],g=t[15],w=c*x*o-f*d*o+f*h*u-a*x*u-c*h*g+a*d*g,v=p*d*o-l*x*o-p*h*u+r*x*u+l*h*g-r*d*g,z=l*f*o-p*c*o+p*a*u-r*f*u-l*a*g+r*c*g,M=p*c*h-l*f*h-p*a*d+r*f*d+l*a*x-r*c*x,k=e*w+i*v+n*z+s*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/k;return t[0]=w*y,t[1]=(f*d*s-c*x*s-f*n*u+i*x*u+c*n*g-i*d*g)*y,t[2]=(a*x*s-f*h*s+f*n*o-i*x*o-a*n*g+i*h*g)*y,t[3]=(c*h*s-a*d*s-c*n*o+i*d*o+a*n*u-i*h*u)*y,t[4]=v*y,t[5]=(l*x*s-p*d*s+p*n*u-e*x*u-l*n*g+e*d*g)*y,t[6]=(p*h*s-r*x*s-p*n*o+e*x*o+r*n*g-e*h*g)*y,t[7]=(r*d*s-l*h*s+l*n*o-e*d*o-r*n*u+e*h*u)*y,t[8]=z*y,t[9]=(p*c*s-l*f*s-p*i*u+e*f*u+l*i*g-e*c*g)*y,t[10]=(r*f*s-p*a*s+p*i*o-e*f*o-r*i*g+e*a*g)*y,t[11]=(l*a*s-r*c*s-l*i*o+e*c*o+r*i*u-e*a*u)*y,t[12]=M*y,t[13]=(l*f*n-p*c*n+p*i*d-e*f*d-l*i*x+e*c*x)*y,t[14]=(p*a*n-r*f*n-p*i*h+e*f*h+r*i*x-e*a*x)*y,t[15]=(r*c*n-l*a*n+l*i*h-e*c*h-r*i*d+e*a*d)*y,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,a=t.y,h=t.z,o=s*r,l=s*a;return this.set(o*r+i,o*a-n*h,o*h+n*a,0,o*a+n*h,l*a+i,l*h-n*r,0,o*h-n*a,l*h+n*r,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,a=e._z,h=e._w,o=s+s,l=r+r,c=a+a,d=s*o,u=s*l,p=s*c,f=r*l,x=r*c,g=a*c,w=h*o,v=h*l,z=h*c,M=i.x,k=i.y,y=i.z;return n[0]=(1-(f+g))*M,n[1]=(u+z)*M,n[2]=(p-v)*M,n[3]=0,n[4]=(u-z)*k,n[5]=(1-(d+g))*k,n[6]=(x+w)*k,n[7]=0,n[8]=(p+v)*y,n[9]=(x-w)*y,n[10]=(1-(d+f))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;if(t.x=n[12],t.y=n[13],t.z=n[14],this.determinant()===0)return i.set(1,1,1),e.identity(),this;let s=tt.set(n[0],n[1],n[2]).length();const r=tt.set(n[4],n[5],n[6]).length(),a=tt.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),V.copy(this);const o=1/s,l=1/r,c=1/a;return V.elements[0]*=o,V.elements[1]*=o,V.elements[2]*=o,V.elements[4]*=l,V.elements[5]*=l,V.elements[6]*=l,V.elements[8]*=c,V.elements[9]*=c,V.elements[10]*=c,e.setFromRotationMatrix(V),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,n,s,r,a=rt,h=!1){const o=this.elements,l=2*s/(e-t),c=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let p,f;if(h)p=s/(r-s),f=r*s/(r-s);else if(a===rt)p=-(r+s)/(r-s),f=-2*r*s/(r-s);else if(a===$t)p=-r/(r-s),f=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=c,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=f,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,n,s,r,a=rt,h=!1){const o=this.elements,l=2/(e-t),c=2/(i-n),d=-(e+t)/(e-t),u=-(i+n)/(i-n);let p,f;if(h)p=1/(r-s),f=r/(r-s);else if(a===rt)p=-2/(r-s),f=-(r+s)/(r-s);else if(a===$t)p=-1/(r-s),f=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=c,o[9]=0,o[13]=u,o[2]=0,o[6]=0,o[10]=p,o[14]=f,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const tt=new b,V=new P,oe=new b(0,0,0),ae=new b(1,1,1),q=new b,pt=new b,$=new b,Vt=new P,Rt=new at;class gt{constructor(t=0,e=0,i=0,n=gt.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],a=n[8],h=n[1],o=n[5],l=n[9],c=n[2],d=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(A(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-A(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(h,o)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(A(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-A(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(A(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,o),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-A(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:J("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vt.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vt,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rt.setFromEuler(this),this.setFromQuaternion(Rt,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gt.DEFAULT_ORDER="XYZ";class he{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let le=0;const Wt=new b,et=new at,j=new P,mt=new b,st=new b,ce=new b,de=new at,Nt=new b(1,0,0),Ut=new b(0,1,0),jt=new b(0,0,1),Ht={type:"added"},ue={type:"removed"},it={type:"childadded",child:null},zt={type:"childremoved",child:null};class G extends Ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:le++}),this.uuid=Ft(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=G.DEFAULT_UP.clone();const t=new b,e=new gt,i=new at,n=new b(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new P},normalMatrix:{value:new nt}}),this.matrix=new P,this.matrixWorld=new P,this.matrixAutoUpdate=G.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=G.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new he,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return et.setFromAxisAngle(t,e),this.quaternion.multiply(et),this}rotateOnWorldAxis(t,e){return et.setFromAxisAngle(t,e),this.quaternion.premultiply(et),this}rotateX(t){return this.rotateOnAxis(Nt,t)}rotateY(t){return this.rotateOnAxis(Ut,t)}rotateZ(t){return this.rotateOnAxis(jt,t)}translateOnAxis(t,e){return Wt.copy(t).applyQuaternion(this.quaternion),this.position.add(Wt.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nt,t)}translateY(t){return this.translateOnAxis(Ut,t)}translateZ(t){return this.translateOnAxis(jt,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(j.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mt.copy(t):mt.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),st.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?j.lookAt(st,mt,this.up):j.lookAt(mt,st,this.up),this.quaternion.setFromRotationMatrix(j),n&&(j.extractRotation(n.matrixWorld),et.setFromRotationMatrix(j),this.quaternion.premultiply(et.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ht),it.child=t,this.dispatchEvent(it),it.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ue),zt.child=t,this.dispatchEvent(zt),zt.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),j.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),j.multiply(t.parent.matrixWorld)),t.applyMatrix4(j),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ht),it.child=t,this.dispatchEvent(it),it.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(st,t,ce),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(st,de,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let o=0,l=h.length;o<l;o++){const c=h[o];s(t.shapes,c)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,o=this.material.length;h<o;h++)a.push(s(t.materials,this.material[h]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];n.animations.push(s(t.animations,h))}}if(e){const a=r(t.geometries),h=r(t.materials),o=r(t.textures),l=r(t.images),c=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),o.length>0&&(i.textures=o),l.length>0&&(i.images=l),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(a){const h=[];for(const o in a){const l=a[o];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}G.DEFAULT_UP=new b(0,1,0);G.DEFAULT_MATRIX_AUTO_UPDATE=!0;G.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pe extends G{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new P,this.projectionMatrix=new P,this.projectionMatrixInverse=new P,this.coordinateSystem=rt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const X=new b,Bt=new Z,Yt=new Z;class Le extends pe{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pt*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ft*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pt*2*Math.atan(Math.tan(ft*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){X.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(X.x,X.y).multiplyScalar(-t/X.z),X.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(X.x,X.y).multiplyScalar(-t/X.z)}getViewSize(t,e){return this.getViewBounds(t,Bt,Yt),e.subVectors(Yt,Bt)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ft*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const h=r.fullWidth,o=r.fullHeight;s+=r.offsetX*n/h,e-=r.offsetY*i/o,n*=r.width/h,i*=r.height/o}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const kt=new b,me=new b,fe=new nt;class Te{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=kt.subVectors(i,e).cross(me.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(kt),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||fe.getNormalMatrix(t),n=this.coplanarPoint(kt).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}class $e{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=A(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(A(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class De extends Ct{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){J("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xt}}));typeof window<"u"&&(window.__THREE__?J("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xt);class N{constructor(t,e,i,n,s="div"){this.parent=t,this.object=e,this.property=i,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement("div"),this.domElement.classList.add("controller"),this.domElement.classList.add(n),this.$name=document.createElement("div"),this.$name.classList.add("name"),N.nextNameID=N.nextNameID||0,this.$name.id="lil-gui-name-"+ ++N.nextNameID,this.$widget=document.createElement(s),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(i)}name(t){return this._name=t,this.$name.innerHTML=t,this}onChange(t){return this._onChange=t,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(t=!0){return this.disable(!t)}disable(t=!0){return t===this._disabled||(this._disabled=t,this.domElement.classList.toggle("disabled",t),this.$disable.toggleAttribute("disabled",t)),this}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(t){const e=this.parent.add(this.object,this.property,t);return e.name(this._name),this.destroy(),e}min(t){return this}max(t){return this}step(t){return this}decimals(t){return this}listen(t=!0){return this._listening=t,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const t=this.save();t!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=t}getValue(){return this.object[this.property]}setValue(t){return this.object[this.property]=t,this._callOnChange(),this.updateDisplay(),this}updateDisplay(){return this}load(t){return this.setValue(t),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class ge extends N{constructor(t,e,i){super(t,e,i,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Et(m){let t,e;return(t=m.match(/(#|0x)?([a-f0-9]{6})/i))?e=t[2]:(t=m.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?e=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=m.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(e=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),!!e&&"#"+e}const xe={isPrimitive:!0,match:m=>typeof m=="string",fromHexString:Et,toHexString:Et},ot={isPrimitive:!0,match:m=>typeof m=="number",fromHexString:m=>parseInt(m.substring(1),16),toHexString:m=>"#"+m.toString(16).padStart(6,0)},ye={isPrimitive:!1,match:Array.isArray,fromHexString(m,t,e=1){const i=ot.fromHexString(m);t[0]=(i>>16&255)/255*e,t[1]=(i>>8&255)/255*e,t[2]=(255&i)/255*e},toHexString:([m,t,e],i=1)=>ot.toHexString(m*(i=255/i)<<16^t*i<<8^e*i<<0)},we={isPrimitive:!1,match:m=>Object(m)===m,fromHexString(m,t,e=1){const i=ot.fromHexString(m);t.r=(i>>16&255)/255*e,t.g=(i>>8&255)/255*e,t.b=(255&i)/255*e},toHexString:({r:m,g:t,b:e},i=1)=>ot.toHexString(m*(i=255/i)<<16^t*i<<8^e*i<<0)},be=[xe,ot,ye,we];class ve extends N{constructor(t,e,i,n){var s;super(t,e,i,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=(s=this.initialValue,be.find(r=>r.match(s))),this._rgbScale=n,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=Et(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(t){if(this._format.isPrimitive){const e=this._format.fromHexString(t);this.setValue(e)}else this._format.fromHexString(t,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(t){return this._setValueFromHexString(t),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class St extends N{constructor(t,e,i){super(t,e,i,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",n=>{n.preventDefault(),this.getValue().call(this.object)}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class _e extends N{constructor(t,e,i,n,s,r){super(t,e,i,"number"),this._initInput(),this.min(n),this.max(s);const a=r!==void 0;this.step(a?r:this._getImplicitStep(),a),this.updateDisplay()}decimals(t){return this._decimals=t,this.updateDisplay(),this}min(t){return this._min=t,this._onUpdateMinMax(),this}max(t){return this._max=t,this._onUpdateMinMax(),this}step(t,e=!0){return this._step=t,this._stepExplicit=e,this}updateDisplay(){const t=this.getValue();if(this._hasSlider){let e=(t-this._min)/(this._max-this._min);e=Math.max(0,Math.min(e,1)),this.$fill.style.width=100*e+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?t:t.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=l=>{const c=parseFloat(this.$input.value);isNaN(c)||(this._snapClampSetValue(c+l),this.$input.value=this.getValue())};let e,i,n,s,r,a=!1;const h=l=>{if(a){const c=l.clientX-e,d=l.clientY-i;Math.abs(d)>5?(l.preventDefault(),this.$input.blur(),a=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(c)>5&&o()}if(!a){const c=l.clientY-n;r-=c*this._step*this._arrowKeyMultiplier(l),s+r>this._max?r=this._max-s:s+r<this._min&&(r=this._min-s),this._snapClampSetValue(s+r)}n=l.clientY},o=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",h),window.removeEventListener("mouseup",o)};this.$input.addEventListener("input",()=>{let l=parseFloat(this.$input.value);isNaN(l)||(this._stepExplicit&&(l=this._snap(l)),this.setValue(this._clamp(l)))}),this.$input.addEventListener("keydown",l=>{l.code==="Enter"&&this.$input.blur(),l.code==="ArrowUp"&&(l.preventDefault(),t(this._step*this._arrowKeyMultiplier(l))),l.code==="ArrowDown"&&(l.preventDefault(),t(this._step*this._arrowKeyMultiplier(l)*-1))}),this.$input.addEventListener("wheel",l=>{this._inputFocused&&(l.preventDefault(),t(this._step*this._normalizeMouseWheel(l)))},{passive:!1}),this.$input.addEventListener("mousedown",l=>{e=l.clientX,i=n=l.clientY,a=!0,s=this.getValue(),r=0,window.addEventListener("mousemove",h),window.addEventListener("mouseup",o)}),this.$input.addEventListener("focus",()=>{this._inputFocused=!0}),this.$input.addEventListener("blur",()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const t=d=>{const u=this.$slider.getBoundingClientRect();let p=(f=d,x=u.left,g=u.right,w=this._min,v=this._max,(f-x)/(g-x)*(v-w)+w);var f,x,g,w,v;this._snapClampSetValue(p)},e=d=>{t(d.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",e),window.removeEventListener("mouseup",i)};let n,s,r=!1;const a=d=>{d.preventDefault(),this._setDraggingStyle(!0),t(d.touches[0].clientX),r=!1},h=d=>{if(r){const u=d.touches[0].clientX-n,p=d.touches[0].clientY-s;Math.abs(u)>Math.abs(p)?a(d):(window.removeEventListener("touchmove",h),window.removeEventListener("touchend",o))}else d.preventDefault(),t(d.touches[0].clientX)},o=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",o)},l=this._callOnFinishChange.bind(this);let c;this.$slider.addEventListener("mousedown",d=>{this._setDraggingStyle(!0),t(d.clientX),window.addEventListener("mousemove",e),window.addEventListener("mouseup",i)}),this.$slider.addEventListener("touchstart",d=>{d.touches.length>1||(this._hasScrollBar?(n=d.touches[0].clientX,s=d.touches[0].clientY,r=!0):a(d),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",o))},{passive:!1}),this.$slider.addEventListener("wheel",d=>{if(Math.abs(d.deltaX)<Math.abs(d.deltaY)&&this._hasScrollBar)return;d.preventDefault();const u=this._normalizeMouseWheel(d)*this._step;this._snapClampSetValue(this.getValue()+u),this.$input.value=this.getValue(),clearTimeout(c),c=setTimeout(l,400)},{passive:!1})}_setDraggingStyle(t,e="horizontal"){this.$slider&&this.$slider.classList.toggle("active",t),document.body.classList.toggle("lil-gui-dragging",t),document.body.classList.toggle("lil-gui-"+e,t)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(t){let{deltaX:e,deltaY:i}=t;return Math.floor(t.deltaY)!==t.deltaY&&t.wheelDelta&&(e=0,i=-t.wheelDelta/120,i*=this._stepExplicit?1:10),e+-i}_arrowKeyMultiplier(t){let e=this._stepExplicit?1:10;return t.shiftKey?e*=10:t.altKey&&(e/=10),e}_snap(t){const e=Math.round(t/this._step)*this._step;return parseFloat(e.toPrecision(15))}_clamp(t){return t<this._min&&(t=this._min),t>this._max&&(t=this._max),t}_snapClampSetValue(t){this.setValue(this._clamp(this._snap(t)))}get _hasScrollBar(){const t=this.parent.root.$children;return t.scrollHeight>t.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class Me extends N{constructor(t,e,i,n){super(t,e,i,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this._values=Array.isArray(n)?n:Object.values(n),this._names=Array.isArray(n)?n:Object.keys(n),this._names.forEach(s=>{const r=document.createElement("option");r.innerHTML=s,this.$select.appendChild(r)}),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.updateDisplay()}updateDisplay(){const t=this.getValue(),e=this._values.indexOf(t);return this.$select.selectedIndex=e,this.$display.innerHTML=e===-1?t:this._names[e],this}}class Ae extends N{constructor(t,e,i){super(t,e,i,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",n=>{n.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}let qt=!1;class Jt{constructor({parent:t,autoPlace:e=t===void 0,container:i,width:n,title:s="Controls",injectStyles:r=!0,touchStyles:a=!0}={}){if(this.parent=t,this.root=t?t.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("div"),this.$title.classList.add("title"),this.$title.setAttribute("role","button"),this.$title.setAttribute("aria-expanded",!0),this.$title.setAttribute("tabindex",0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("keydown",h=>{h.code!=="Enter"&&h.code!=="Space"||(h.preventDefault(),this.$title.click())}),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),a&&this.domElement.classList.add("allow-touch-styles"),this.parent)return this.parent.children.push(this),this.parent.folders.push(this),void this.parent.$children.appendChild(this.domElement);this.domElement.classList.add("root"),!qt&&r&&((function(h){const o=document.createElement("style");o.innerHTML=h;const l=document.querySelector("head link[rel=stylesheet], head style");l?document.head.insertBefore(o,l):document.head.appendChild(o)})('.lil-gui{--background-color:#1f1f1f;--text-color:#ebebeb;--title-background-color:#111;--title-text-color:#ebebeb;--widget-color:#424242;--hover-color:#4f4f4f;--focus-color:#595959;--number-color:#2cc9ff;--string-color:#a2db3c;--font-size:11px;--input-font-size:11px;--font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--font-family-mono:Menlo,Monaco,Consolas,"Droid Sans Mono",monospace;--padding:4px;--spacing:4px;--widget-height:20px;--name-width:45%;--slider-knob-width:2px;--slider-input-width:27%;--color-input-width:27%;--slider-input-min-width:45px;--color-input-min-width:45px;--folder-indent:7px;--widget-padding:0 0 0 3px;--widget-border-radius:2px;--checkbox-size:calc(var(--widget-height)*0.75);--scrollbar-width:5px;background-color:var(--background-color);color:var(--text-color);font-family:var(--font-family);font-size:var(--font-size);font-style:normal;font-weight:400;line-height:1;text-align:left;touch-action:manipulation;user-select:none;-webkit-user-select:none}.lil-gui,.lil-gui *{box-sizing:border-box;margin:0;padding:0}.lil-gui.root{display:flex;flex-direction:column;width:var(--width,245px)}.lil-gui.root>.title{background:var(--title-background-color);color:var(--title-text-color)}.lil-gui.root>.children{overflow-x:hidden;overflow-y:auto}.lil-gui.root>.children::-webkit-scrollbar{background:var(--background-color);height:var(--scrollbar-width);width:var(--scrollbar-width)}.lil-gui.root>.children::-webkit-scrollbar-thumb{background:var(--focus-color);border-radius:var(--scrollbar-width)}.lil-gui.force-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}.lil-gui.autoPlace{max-height:100%;position:fixed;right:15px;top:0;z-index:1001}.lil-gui .controller{align-items:center;display:flex;margin:var(--spacing) 0;padding:0 var(--padding)}.lil-gui .controller.disabled{opacity:.5}.lil-gui .controller.disabled,.lil-gui .controller.disabled *{pointer-events:none!important}.lil-gui .controller>.name{flex-shrink:0;line-height:var(--widget-height);min-width:var(--name-width);padding-right:var(--spacing);white-space:pre}.lil-gui .controller .widget{align-items:center;display:flex;min-height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.string input{color:var(--string-color)}.lil-gui .controller.boolean .widget{cursor:pointer}.lil-gui .controller.color .display{border-radius:var(--widget-border-radius);height:var(--widget-height);position:relative;width:100%}.lil-gui .controller.color input[type=color]{cursor:pointer;height:100%;opacity:0;width:100%}.lil-gui .controller.color input[type=text]{flex-shrink:0;font-family:var(--font-family-mono);margin-left:var(--spacing);min-width:var(--color-input-min-width);width:var(--color-input-width)}.lil-gui .controller.option select{max-width:100%;opacity:0;position:absolute;width:100%}.lil-gui .controller.option .display{background:var(--widget-color);border-radius:var(--widget-border-radius);height:var(--widget-height);line-height:var(--widget-height);max-width:100%;overflow:hidden;padding-left:.55em;padding-right:1.75em;pointer-events:none;position:relative;word-break:break-all}.lil-gui .controller.option .display.active{background:var(--focus-color)}.lil-gui .controller.option .display:after{bottom:0;content:"↕";font-family:lil-gui;padding-right:.375em;position:absolute;right:0;top:0}.lil-gui .controller.option .widget,.lil-gui .controller.option select{cursor:pointer}.lil-gui .controller.number input{color:var(--number-color)}.lil-gui .controller.number.hasSlider input{flex-shrink:0;margin-left:var(--spacing);min-width:var(--slider-input-min-width);width:var(--slider-input-width)}.lil-gui .controller.number .slider{background-color:var(--widget-color);border-radius:var(--widget-border-radius);cursor:ew-resize;height:var(--widget-height);overflow:hidden;padding-right:var(--slider-knob-width);touch-action:pan-y;width:100%}.lil-gui .controller.number .slider.active{background-color:var(--focus-color)}.lil-gui .controller.number .slider.active .fill{opacity:.95}.lil-gui .controller.number .fill{border-right:var(--slider-knob-width) solid var(--number-color);box-sizing:content-box;height:100%}.lil-gui-dragging .lil-gui{--hover-color:var(--widget-color)}.lil-gui-dragging *{cursor:ew-resize!important}.lil-gui-dragging.lil-gui-vertical *{cursor:ns-resize!important}.lil-gui .title{--title-height:calc(var(--widget-height) + var(--spacing)*1.25);-webkit-tap-highlight-color:transparent;text-decoration-skip:objects;cursor:pointer;font-weight:600;height:var(--title-height);line-height:calc(var(--title-height) - 4px);outline:none;padding:0 var(--padding)}.lil-gui .title:before{content:"▾";display:inline-block;font-family:lil-gui;padding-right:2px}.lil-gui .title:active{background:var(--title-background-color);opacity:.75}.lil-gui.root>.title:focus{text-decoration:none!important}.lil-gui.closed>.title:before{content:"▸"}.lil-gui.closed>.children{opacity:0;transform:translateY(-7px)}.lil-gui.closed:not(.transition)>.children{display:none}.lil-gui.transition>.children{overflow:hidden;pointer-events:none;transition-duration:.3s;transition-property:height,opacity,transform;transition-timing-function:cubic-bezier(.2,.6,.35,1)}.lil-gui .children:empty:before{content:"Empty";display:block;font-style:italic;height:var(--widget-height);line-height:var(--widget-height);margin:var(--spacing) 0;opacity:.5;padding:0 var(--padding)}.lil-gui.root>.children>.lil-gui>.title{border-width:0;border-bottom:1px solid var(--widget-color);border-left:0 solid var(--widget-color);border-right:0 solid var(--widget-color);border-top:1px solid var(--widget-color);transition:border-color .3s}.lil-gui.root>.children>.lil-gui.closed>.title{border-bottom-color:transparent}.lil-gui+.controller{border-top:1px solid var(--widget-color);margin-top:0;padding-top:var(--spacing)}.lil-gui .lil-gui .lil-gui>.title{border:none}.lil-gui .lil-gui .lil-gui>.children{border:none;border-left:2px solid var(--widget-color);margin-left:var(--folder-indent)}.lil-gui .lil-gui .controller{border:none}.lil-gui input{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:0;border-radius:var(--widget-border-radius);color:var(--text-color);font-family:var(--font-family);font-size:var(--input-font-size);height:var(--widget-height);outline:none;width:100%}.lil-gui input:disabled{opacity:1}.lil-gui input[type=number],.lil-gui input[type=text]{padding:var(--widget-padding)}.lil-gui input[type=number]:focus,.lil-gui input[type=text]:focus{background:var(--focus-color)}.lil-gui input::-webkit-inner-spin-button,.lil-gui input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.lil-gui input[type=number]{-moz-appearance:textfield}.lil-gui input[type=checkbox]{appearance:none;-webkit-appearance:none;border-radius:var(--widget-border-radius);cursor:pointer;height:var(--checkbox-size);text-align:center;width:var(--checkbox-size)}.lil-gui input[type=checkbox]:checked:before{content:"✓";font-family:lil-gui;font-size:var(--checkbox-size);line-height:var(--checkbox-size)}.lil-gui button{-webkit-tap-highlight-color:transparent;background:var(--widget-color);border:1px solid var(--widget-color);border-radius:var(--widget-border-radius);color:var(--text-color);cursor:pointer;font-family:var(--font-family);font-size:var(--font-size);height:var(--widget-height);line-height:calc(var(--widget-height) - 4px);outline:none;text-align:center;text-transform:none;width:100%}.lil-gui button:active{background:var(--focus-color)}@font-face{font-family:lil-gui;src:url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff")}@media (pointer:coarse){.lil-gui.allow-touch-styles{--widget-height:28px;--padding:6px;--spacing:6px;--font-size:13px;--input-font-size:16px;--folder-indent:10px;--scrollbar-width:7px;--slider-input-min-width:50px;--color-input-min-width:65px}}@media (hover:hover){.lil-gui .controller.color .display:hover:before{border:1px solid #fff9;border-radius:var(--widget-border-radius);bottom:0;content:" ";display:block;left:0;position:absolute;right:0;top:0}.lil-gui .controller.option .display.focus{background:var(--focus-color)}.lil-gui .controller.option .widget:hover .display{background:var(--hover-color)}.lil-gui .controller.number .slider:hover{background-color:var(--hover-color)}body:not(.lil-gui-dragging) .lil-gui .title:hover{background:var(--title-background-color);opacity:.85}.lil-gui .title:focus{text-decoration:underline var(--focus-color)}.lil-gui input:hover{background:var(--hover-color)}.lil-gui input:active{background:var(--focus-color)}.lil-gui input[type=checkbox]:focus{box-shadow:inset 0 0 0 1px var(--focus-color)}.lil-gui button:hover{background:var(--hover-color);border-color:var(--hover-color)}.lil-gui button:focus{border-color:var(--focus-color)}}'),qt=!0),i?i.appendChild(this.domElement):e&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),n&&this.domElement.style.setProperty("--width",n+"px"),this.domElement.addEventListener("keydown",h=>h.stopPropagation()),this.domElement.addEventListener("keyup",h=>h.stopPropagation())}add(t,e,i,n,s){if(Object(i)===i)return new Me(this,t,e,i);const r=t[e];switch(typeof r){case"number":return new _e(this,t,e,i,n,s);case"boolean":return new ge(this,t,e);case"string":return new Ae(this,t,e);case"function":return new St(this,t,e)}console.error(`gui.add failed
	property:`,e,`
	object:`,t,`
	value:`,r)}addColor(t,e,i=1){return new ve(this,t,e,i)}addFolder(t){return new Jt({parent:this,title:t})}load(t,e=!0){return t.controllers&&this.controllers.forEach(i=>{i instanceof St||i._name in t.controllers&&i.load(t.controllers[i._name])}),e&&t.folders&&this.folders.forEach(i=>{i._title in t.folders&&i.load(t.folders[i._title])}),this}save(t=!0){const e={controllers:{},folders:{}};return this.controllers.forEach(i=>{if(!(i instanceof St)){if(i._name in e.controllers)throw new Error(`Cannot save GUI with duplicate property "${i._name}"`);e.controllers[i._name]=i.save()}}),t&&this.folders.forEach(i=>{if(i._title in e.folders)throw new Error(`Cannot save GUI with duplicate folder "${i._title}"`);e.folders[i._title]=i.save()}),e}open(t=!0){return this._closed=!t,this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(t=!0){return this._closed=!t,this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const e=this.$children.clientHeight;this.$children.style.height=e+"px",this.domElement.classList.add("transition");const i=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",i))};this.$children.addEventListener("transitionend",i);const n=t?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!t),requestAnimationFrame(()=>{this.$children.style.height=n+"px"})}),this}title(t){return this._title=t,this.$title.innerHTML=t,this}reset(t=!0){return(t?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(t){return this._onChange=t,this}_callOnChange(t){this.parent&&this.parent._callOnChange(t),this._onChange!==void 0&&this._onChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(t){this.parent&&this.parent._callOnFinishChange(t),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(t=>t.destroy())}controllersRecursive(){let t=Array.from(this.controllers);return this.folders.forEach(e=>{t=t.concat(e.controllersRecursive())}),t}foldersRecursive(){let t=Array.from(this.folders);return this.folders.forEach(e=>{t=t.concat(e.foldersRecursive())}),t}}const Oe=`// Shared by every shader: the frame's uniforms, noise, and the box the form lives in.

const PI = 3.14159265359;
/** half the side of the cube that holds the form */
const DOM = 1.45;
const GROUND = -1.0;

struct Frame {
  viewProj: mat4x4f,
  invViewProj: mat4x4f,
  eye: vec4f,      // xyz, w seconds
  sun: vec4f,      // xyz towards the sun, w pixels per unit at distance 1
  sunColor: vec4f, // rgb, w shoots in use
  skyTop: vec4f,   // rgb, w focus distance
  skyLow: vec4f,   // rgb, w aperture
  size: vec4f,     // w, h, 1/w, 1/h
  light: vec4f,    // the sun in screen terms: x right, y down, z away from the camera. w how big the dew is
  leaf: vec4f,     // on top of each kind's own: x size, y width, z how open, w added curl
  tint: vec4f,     // x warmth, y saturation, z brightness, w how much sun comes through a leaf
};

fn toVolume(p: vec3f) -> vec3f {
  return p / (2.0 * DOM) + 0.5;
}

fn pcg3(v0: vec3u) -> vec3u {
  var v = v0 * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> vec3u(16u);
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

fn hash33(p: vec3f) -> vec3f {
  let q = pcg3(bitcast<vec3u>(vec3i(floor(p))));
  return vec3f(q) * (1.0 / 4294967295.0);
}

fn hash1(n: u32) -> f32 {
  return f32(pcg3(vec3u(n, 7u, 13u)).x) * (1.0 / 4294967295.0);
}

/** value noise, 0 to 1 */
fn noise(p: vec3f) -> f32 {
  let i = floor(p);
  let f = p - i;
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let a = mix(mix(mix(hash33(i).x, hash33(i + vec3f(1, 0, 0)).x, u.x),
                  mix(hash33(i + vec3f(0, 1, 0)).x, hash33(i + vec3f(1, 1, 0)).x, u.x), u.y),
              mix(mix(hash33(i + vec3f(0, 0, 1)).x, hash33(i + vec3f(1, 0, 1)).x, u.x),
                  mix(hash33(i + vec3f(0, 1, 1)).x, hash33(i + vec3f(1, 1, 1)).x, u.x), u.y), u.z);
  return a;
}

fn fbm(p0: vec3f, octaves: i32) -> f32 {
  var p = p0;
  var sum = 0.0;
  var amp = 0.5;
  var norm = 0.0;
  for (var i = 0; i < octaves; i++) {
    sum += amp * noise(p);
    norm += amp;
    amp *= 0.5;
    p = p * 2.03 + vec3f(17.1, 3.7, 9.2);
  }
  return sum / norm;
}

struct Cell {
  /** distance to the nearest point, in cells */
  d: f32,
  /** distance to the second nearest */
  d2: f32,
  /** from here to the nearest point */
  to: vec3f,
  /** a number that belongs to the nearest cell */
  id: f32,
};

fn worley(p: vec3f) -> Cell {
  let base = floor(p);
  var c = Cell(9.0, 9.0, vec3f(0.0), 0.0);
  for (var z = -1; z <= 1; z++) {
    for (var y = -1; y <= 1; y++) {
      for (var x = -1; x <= 1; x++) {
        let cell = base + vec3f(f32(x), f32(y), f32(z));
        let h = hash33(cell);
        let to = cell + h - p;
        let d = length(to);
        if (d < c.d) {
          c.d2 = c.d;
          c.d = d;
          c.to = to;
          c.id = hash33(cell + 31.0).y;
        } else if (d < c.d2) {
          c.d2 = d;
        }
      }
    }
  }
  return c;
}

/** where a ray enters the box that holds the form */
fn enterBox(p: vec3f, d: vec3f) -> f32 {
  let inv = 1.0 / d;
  let a = (vec3f(-DOM) - p) * inv;
  let b = (vec3f(DOM) - p) * inv;
  let near = min(a, b);
  return max(max(near.x, near.y), near.z);
}

/** what the air looks like in a direction: a dark wood with light caught high in the canopy */
fn sky(dir: vec3f, frame: Frame) -> vec3f {
  let up = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
  return mix(frame.skyLow.rgb, frame.skyTop.rgb, up * up);
}

/**
 * A fragment's two outputs. A scene of separate things measures depth from each thing's own middle,
 * so depths can only be compared within one thing, and \`layer\` says which one this is: 1 and up, and
 * 0 for nothing at all. A number and not a distance, as a stone can be drawn at two distances at once.
 */
struct Picture {
  @location(0) color: vec4f,
  @location(1) layer: f32,
};
`,H=1.45,ze=m=>()=>{m=m+1831565813|0;let t=Math.imul(m^m>>>15,1|m);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Pe(m,t){const e=2*H/t,i=(c,d,u)=>m[(u*t+d)*t+c],n=[1,t,t*t],s=new Int32Array(t*t*t).fill(-1),r=[],a=[],h=[],o=new Float32Array(8),l=e*2.5;for(let c=0;c<t-1;c++)for(let d=0;d<t-1;d++)for(let u=0;u<t-1;u++){const p=(c*t+d)*t+u;if(Math.abs(m[p])>l)continue;let f=0;for(let _=0;_<8;_++){const S=m[p+(_&1)+(_>>1&1)*t+(_>>2)*t*t];o[_]=S,S<0&&(f|=1<<_)}if(f===0||f===255)continue;let x=0,g=0,w=0,v=0;for(let _=0;_<8;_++)for(let S=0;S<3;S++){const T=1<<S;if(_&T)continue;const C=o[_],D=o[_|T];if(C<0==D<0)continue;const O=C/(C-D);x+=(_&1)+(S===0?O:0),g+=(_>>1&1)+(S===1?O:0),w+=(_>>2)+(S===2?O:0),v++}const z=u+x/v,M=d+g/v,k=c+w/v;s[p]=r.length/3,r.push((z+.5)*e-H,(M+.5)*e-H,(k+.5)*e-H);const y=i(Math.min(u+2,t-1),d,c)-i(Math.max(u-1,0),d,c),E=i(u,Math.min(d+2,t-1),c)-i(u,Math.max(d-1,0),c),L=i(u,d,Math.min(c+2,t-1))-i(u,d,Math.max(c-1,0)),I=Math.hypot(y,E,L)||1;a.push(y/I,E/I,L/I);const R=[u,d,c];for(let _=0;_<3;_++){const S=f&1;if(S===(f>>(1<<_)&1))continue;const T=(_+1)%3,C=(_+2)%3;if(R[T]===0||R[C]===0)continue;const D=s[p],O=s[p-n[T]],B=s[p-n[C]],W=s[p-n[T]-n[C]];O<0||B<0||W<0||(S?h.push(D,O,W,D,W,B):h.push(D,W,O,D,B,W))}}return{positions:new Float32Array(r),normals:new Float32Array(a),indices:new Uint32Array(h)}}function Ie({positions:m,normals:t,indices:e},i,n,s=!1){const r=ze(5),a=[];let h=0;for(let d=0;d<e.length;d+=3){const u=e[d]*3,p=e[d+1]*3,f=e[d+2]*3,x=m[p]-m[u],g=m[p+1]-m[u+1],w=m[p+2]-m[u+2],v=m[f]-m[u],z=m[f+1]-m[u+1],M=m[f+2]-m[u+2],k=.5*Math.hypot(g*M-w*z,w*v-x*M,x*z-g*v);for(h+=k*i*(s?r()*2:1);h>=1;){h-=1;let y=r(),E=r();y+E>1&&(y=1-y,E=1-E);const L=1-y-E,I=L*m[u]+y*m[p]+E*m[f],R=L*m[u+2]+y*m[p+2]+E*m[f+2];if(Math.hypot(I,R)>n)continue;a.push(I,L*m[u+1]+y*m[p+1]+E*m[f+1],R,0);const _=L*t[u]+y*t[p]+E*t[f],S=L*t[u+1]+y*t[p+1]+E*t[f+1],T=L*t[u+2]+y*t[p+2]+E*t[f+2],C=Math.hypot(_,S,T)||1;a.push(_/C,S/C,T/C,0)}}const o=new Float32Array(a),l=o.length/8,c=new Float32Array(8);for(let d=l-1;d>0;d--){const u=Math.floor(r()*(d+1));c.set(o.subarray(d*8,d*8+8)),o.copyWithin(d*8,u*8,u*8+8),o.set(c,u*8)}return{roots:o,count:l}}function Ve(){const m=[],t=[],e=(i,n,s,r)=>{const a=m.length/4;for(let h=0;h<=i;h++){const o=h/i;for(let l=0;l<n;l++)m.push(o,l/n*Math.PI*2,s(o),r)}for(let h=0;h<i;h++)for(let o=0;o<n;o++){const l=a+h*n+o,c=a+h*n+(o+1)%n;t.push(l,c,l+n,c,c+n,l+n)}};return e(5,3,()=>1,0),e(6,7,i=>Math.pow(Math.sin(Math.PI*Math.pow(i,.8)),.6)*(1-.25*i)+.02,1),{vertices:new Float32Array(m),indices:new Uint32Array(t)}}function Re(m=7,t=10){const e=[],i=[];for(let n=0;n<=m;n++){const s=n/m*Math.PI;for(let r=0;r<t;r++){const a=r/t*Math.PI*2;e.push(Math.sin(s)*Math.cos(a),Math.cos(s),Math.sin(s)*Math.sin(a),0)}}for(let n=0;n<m;n++)for(let s=0;s<t;s++){const r=n*t+s,a=n*t+(s+1)%t;i.push(r,a,r+t,a,a+t,r+t)}return{vertices:new Float32Array(e),indices:new Uint32Array(i)}}function We(m,t,e,i){const n=2*H/t,s=(a,h,o)=>{const l=Math.round((a+H)/n-.5),c=Math.round((h+H)/n-.5),d=Math.round((o+H)/n-.5);return l<0||c<0||d<0||l>=t||c>=t||d>=t?.2:m[(d*t+c)*t+l]};let r=0;for(let a=0;a<300;a++){const h=e[0]+i[0]*r,o=e[1]+i[1]*r,l=e[2]+i[2]*r,c=s(h,o,l);if(c<n*.5&&Math.max(Math.abs(h),Math.abs(o),Math.abs(l))<H)return{point:[h,o,l],t:r};if(r+=Math.max(c*.9,n*.5),r>40)break}return null}const ke={1:[[.36,1]],2:[[.3,1],[.66,.62]],4:[[.14,.62],[.34,1],[.58,.86],[.8,.46]]};function Ne({leaves:m,rows:t,widen:e,stem:i}){const n=[],s=[];for(let r=0;r<m;r++){const a=.1+.9*Math.pow((r+.5)/m,.85),h=r*2.399963,o=n.length/4;n.push(a,h,0,0);const l=ke[t];for(const[u,p]of l)n.push(a,h,u,-p*e),n.push(a,h,u,p*e);n.push(a,h,1,0);const c=u=>o+1+u*2,d=c(l.length);s.push(o,c(0),c(0)+1);for(let u=0;u+1<l.length;u++)s.push(c(u),c(u+1),c(u)+1,c(u)+1,c(u+1),c(u+1)+1);s.push(c(l.length-1),d,c(l.length-1)+1)}if(i){const r=n.length/4,a=3;for(let h=0;h<=a;h++)n.push(h/a,0,-1,-1),n.push(h/a,0,-1,1);for(let h=0;h<a;h++){const o=r+h*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}}return{vertices:new Float32Array(n),indices:new Uint32Array(s)}}const Ue=`// One shoot: a stem curving from its root to where it leans, with leaves wound up it at the golden
// angle. The mesh only says which leaf and where along it; everything else is worked out here.

struct Level {
  base: u32,
};

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> shoots: array<Shoot>;
@group(0) @binding(2) var<storage, read> list: array<u32>;
@group(0) @binding(3) var<storage, read> grown: array<vec2f>; // the shoot, its fruit
@group(1) @binding(0) var<uniform> level: Level;

/** the alpha channel: distance from the plane of focus, or from a stone's middle if the scene asks */
fn depthOf(world: vec3f, base: f32) -> f32 {
  return length(frame.eye.xyz - world) - select(frame.skyTop.w, base, LOCAL_DEPTH);
}

/**
 * A young shoot starts at a fifth of its height with half-sized leaves, so that it reads as a shoot. In
 * a scene where moss dies that would leave it there and then blink it out, so below SHRINK of its
 * life everything about it goes on down to nothing.
 */
fn vanish(g: f32) -> f32 {
  if (SHRINK == 0.0) { return 1.0; }
  return smoothstep(0.0, max(SHRINK, 0.01), g);
}

fn stature(g: f32) -> f32 {
  return (0.2 + 0.8 * g) * vanish(g);
}

/** how much of its full height a shoot's tip is at, for what sits on it */
fn tipAt(g: f32) -> f32 {
  return select(1.0, stature(g), SHRINK > 0.0);
}

struct Kind {
  size: f32,   // leaf length, the same whatever height the shoot reaches
  width: f32,  // leaf width against its length
  open: f32,   // radians from the stem, at the bottom
  closed: f32, // and at the tip
  curl: f32,   // how far leaves bend back
};

fn kindOf(k: f32) -> Kind {
  if (k >= 2.0) {
    return Kind(0.012 * LEAF, 0.36, 1.0, 0.55, -0.1);
  }
  if (k >= 1.0) {
    return Kind(0.02 * LEAF, 0.13, 1.1, 0.45, 0.3);
  }
  return Kind(0.0165 * LEAF, 0.27, 0.9, 0.3, 0.24);
}

struct Out {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) up: vec3f,
  @location(3) along: vec4f, // up the stem, along the leaf, across the leaf, kind
  @location(4) tone: vec4f,  // seed, sun, openness, age
  @location(5) leaf: f32,    // a number for this leaf alone
  @location(6) base: f32,    // what depth is measured from, for a scene that wants it local
  @location(7) @interpolate(flat) layer: f32,
};

@vertex
fn vs(@location(0) a: vec4f, @builtin(instance_index) instance: u32) -> Out {
  let id = list[level.base + instance];
  let s = shoots[id];
  let g = grown[id].x;
  let seed = s.look.x;
  let kindNo = floor(s.look.y % 4.0);
  var kind = kindOf(kindNo);
  kind.size *= frame.leaf.x;
  kind.width *= frame.leaf.y;
  kind.open *= frame.leaf.z;
  kind.closed *= frame.leaf.z;
  kind.curl += frame.leaf.w;

  let t = a.x;
  let phi = a.y + seed * 40.0;
  let v = a.z;
  let u = a.w;

  let full = s.root.w;
  let h = full * stature(g);

  let p0 = s.root.xyz;
  let p1 = p0 + s.up.xyz * h * 0.55;
  let p2 = p1 + s.lean.xyz * h * 0.6;
  // leaves crowd the top of the shoot; what is below is bare stem in the dark
  let crown = min(0.95, kind.size * CROWN / h);
  let onStem = select(1.0 - (1.0 - t) * crown, t, v < 0.0);
  let stem = mix(mix(p0, p1, onStem), mix(p1, p2, onStem), onStem);
  let tangent = normalize(mix(p1 - p0, p2 - p1, onStem));

  let ref1 = select(vec3f(1, 0, 0), vec3f(0, 0, 1), abs(tangent.x) > 0.7);
  let b1 = normalize(cross(tangent, ref1));
  let b2 = cross(tangent, b1);

  var pos: vec3f;
  var normal: vec3f;
  if (v < 0.0) {
    // the stem, a thin strip
    let side = normalize(cross(tangent, frame.eye.xyz - stem));
    pos = stem + side * u * 0.0011 * LEAF;
    normal = normalize(cross(side, tangent));
  } else {
    let r = cos(phi) * b1 + sin(phi) * b2;
    let side = normalize(cross(tangent, r));

    // leaves are longest a little above the middle, and the youngest at the tip are still folded
    let profile = 0.5 + 0.5 * sin(PI * pow(t, 0.75) * 0.92);
    let len = kind.size * profile * (0.5 + 0.5 * g) * (0.85 + 0.3 * seed) * vanish(g);
    let open = mix(kind.open, kind.closed, t * t) * (0.45 + 0.55 * g);

    let d = tangent * cos(open) + r * sin(open);
    let out = r * cos(open) - tangent * sin(open);
    let curl = kind.curl + (seed - 0.5) * 0.3;

    // along the leaf it arcs outward; across it, it is creased down the middle
    let w = u * len * kind.width;
    let crease = abs(u) * len * kind.width * 0.4;
    pos = stem + (d * v + out * curl * v * v) * len + side * w + out * -crease;

    let slope = normalize(d + out * (curl * 2.0 * v));
    let face = normalize(cross(side, slope));
    normal = normalize(face + side * sign(u) * 0.45 * min(abs(u) * 3.0, 1.0));
  }

  var o: Out;
  o.clip = frame.viewProj * vec4f(pos, 1.0);
  o.world = pos;
  o.normal = normal;
  o.up = normalize(s.up.xyz + s.lean.xyz);
  o.along = vec4f(t, max(v, 0.0), u, kindNo);
  o.tone = vec4f(seed, s.lean.w, s.look.z, g);
  o.leaf = fract(a.y * 0.731 + seed * 9.1);
  o.base = s.up.w;
  o.layer = s.look.w;
  return o;
}

fn palette(kind: f32, seed: f32) -> vec3f {
  if (kind >= 2.0) {
    return mix(vec3f(0.16, 0.15, 0.045), vec3f(0.22, 0.185, 0.05), seed);
  }
  if (kind >= 1.0) {
    return mix(vec3f(0.038, 0.072, 0.024), vec3f(0.07, 0.11, 0.032), seed);
  }
  return mix(vec3f(0.085, 0.125, 0.03), vec3f(0.15, 0.18, 0.04), seed);
}

@fragment
fn fs(i: Out, @builtin(front_facing) front: bool) -> Picture {
  let view = normalize(frame.eye.xyz - i.world);
  var n = normalize(i.normal);
  if (!front) { n = -n; }
  let sun = frame.sun.xyz;

  let t = i.along.x;
  let v = i.along.y;
  let seed = i.tone.x;
  let reach = i.tone.y;
  let open = i.tone.z;
  let age = i.tone.w;

  // light dies quickly going down into the mat: the top of a shoot is nearly all you see
  let depth = smoothstep(0.0, 0.9, t * 0.85 + v * 0.15);
  let occl = mix(0.04, 1.0, depth * depth) * open;

  var albedo = palette(i.along.w, seed);
  albedo *= 1.0 + (fract(seed * 13.7) - 0.5) * 0.7 * VARY;
  // no two leaves agree: some are younger, some drier, some turned a little away
  albedo *= 1.0 + (i.leaf - 0.5) * 0.56 * VARY;
  albedo = mix(albedo, albedo * vec3f(1.2, 1.02, 0.7), smoothstep(0.7, 1.0, i.leaf) * 0.7);
  let tips = smoothstep(0.6, 1.0, t);
  albedo = mix(albedo, albedo * vec3f(1.4, 1.35, 0.95), tips * 0.5);
  // old leaves low down go brown
  let brown = vec3f(0.06, 0.042, 0.02);
  albedo = mix(brown, albedo, smoothstep(0.05, 0.55, t));
  // the midrib
  albedo *= 0.8 + 0.2 * smoothstep(0.0, 0.25, abs(i.along.z));
  // young growth is pale
  albedo = mix(albedo * vec3f(1.3, 1.3, 0.85), albedo, age);

  // the scene's grade on all of that
  let tint = frame.tint;
  albedo = mix(vec3f(dot(albedo, vec3f(0.3, 0.6, 0.1))), albedo, tint.y) * tint.z * vec3f(1.0 + tint.x, 1.0, 1.0 - tint.x);

  let mound = normalize(i.up);
  let nl = dot(normalize(mix(n, mound, 0.4)), sun);
  let wrap = clamp((nl + 0.3) / 1.3, 0.0, 1.0);
  let lit = reach * mix(0.1, 1.0, depth) * mix(0.45, 1.0, open);

  // sun through the blade: leaves are one cell thick, so a lit one glows on its far side
  let through = clamp(-dot(n, sun), 0.0, 1.0) * (0.45 + 0.55 * pow(clamp(dot(-view, sun), 0.0, 1.0), 3.0));
  let glow = vec3f(0.75, 0.9, 0.16) * albedo * 2.0 * tint.w;

  let hemi = sky(normalize(n + mound), frame);
  var color = albedo * hemi * occl * 1.6;
  color += albedo * frame.sunColor.rgb * wrap * lit;
  color += glow * frame.sunColor.rgb * through * lit * 0.8;

  // a waxy shine, with a broad sheen off the sky at a glancing angle
  let hv = normalize(sun + view);
  let spec = pow(clamp(dot(n, hv), 0.0, 1.0), 60.0) * 0.55;
  color += frame.sunColor.rgb * spec * lit;
  let glance = pow(1.0 - clamp(dot(n, view), 0.0, 1.0), 4.0);
  color += sky(reflect(-view, n), frame) * glance * 0.35 * occl;

  return Picture(vec4f(color, depthOf(i.world, i.base)), i.layer);
}

// ---- sporophytes: a wire of a stalk, a nodding capsule ----

struct Fruit {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) part: vec3f, // along, is capsule, reach
  @location(3) base: f32,
  @location(4) @interpolate(flat) layer: f32,
};

@vertex
fn fruitVs(@location(0) a: vec4f, @builtin(instance_index) instance: u32) -> Fruit {
  let id = list[level.base + instance];
  let s = shoots[id];
  let rise = grown[id].y;
  let seed = s.look.x;
  let t = a.x;
  let phi = a.y;
  let radius = a.z;
  let capsule = a.w;

  let full = s.root.w * tipAt(grown[id].x);
  let tip = s.root.xyz + s.up.xyz * full * 0.75 + s.lean.xyz * full * 0.3;
  let dir = normalize(s.up.xyz * 0.9 + s.lean.xyz * 0.35 + vec3f(0.0, 0.3, 0.0));
  let tall = (0.04 + 0.045 * fract(seed * 7.1)) * LEAF * smoothstep(0.0, 0.8, rise);
  let sway = normalize(cross(dir, vec3f(0.31, 0.2, 0.93)) + vec3f(seed - 0.5, 0.0, 0.5 - fract(seed * 3.0))) * 0.2;
  let top = tip + (dir + sway * 0.5) * tall;

  let dist = length(frame.eye.xyz - top);
  // a stalk is thinner than a pixel from here, and a thread that breaks up looks worse than a thick one
  let wire = max(0.0007 * LEAF, 0.42 * dist / frame.sun.w);
  var pos: vec3f;
  var normal: vec3f;
  if (capsule < 0.5) {
    let c = tip + (dir + sway * t * t) * tall * t;
    let tangent = normalize(dir + sway * 2.0 * t);
    let b1 = normalize(cross(tangent, vec3f(0.3, 0.9, 0.2)));
    let b2 = cross(tangent, b1);
    normal = cos(phi) * b1 + sin(phi) * b2;
    pos = c + normal * wire;
  } else {
    // capsules swell last and nod over at the top of the stalk
    let swell = smoothstep(0.45, 1.0, rise);
    let axis = normalize(dir * 0.55 + sway * 3.0 - vec3f(0.0, 0.25, 0.0));
    let b1 = normalize(cross(axis, vec3f(0.3, 0.9, 0.2)));
    let b2 = cross(axis, b1);
    let ring = cos(phi) * b1 + sin(phi) * b2;
    let size = (0.009 + 0.006 * fract(seed * 11.0)) * swell * LEAF;
    pos = top + axis * t * size * 1.9 + ring * radius * size * 0.55;
    normal = normalize(ring + axis * (0.5 - t));
  }

  var o: Fruit;
  o.clip = frame.viewProj * vec4f(pos, 1.0);
  o.world = pos;
  o.normal = normal;
  o.part = vec3f(t, capsule, s.lean.w);
  o.base = s.up.w;
  o.layer = s.look.w;
  return o;
}

@fragment
fn fruitFs(i: Fruit, @builtin(front_facing) front: bool) -> Picture {
  let view = normalize(frame.eye.xyz - i.world);
  var n = normalize(i.normal);
  if (!front) { n = -n; }
  let sun = frame.sun.xyz;
  let t = i.part.x;
  var albedo = mix(vec3f(0.1, 0.03, 0.014), vec3f(0.16, 0.06, 0.02), t);
  if (i.part.y > 0.5) {
    albedo = mix(vec3f(0.12, 0.115, 0.04), vec3f(0.16, 0.066, 0.024), smoothstep(0.1, 0.9, t));
  }
  let wrap = clamp((dot(n, sun) + 0.4) / 1.4, 0.0, 1.0);
  let rim = pow(1.0 - clamp(dot(n, view), 0.0, 1.0), 3.0) * clamp(-dot(view, sun) + 0.4, 0.0, 1.0);
  var color = albedo * sky(n, frame) * 1.3 + albedo * frame.sunColor.rgb * wrap * i.part.z;
  color += frame.sunColor.rgb * albedo * rim * 1.2 * i.part.z;
  let hv = normalize(sun + view);
  color += frame.sunColor.rgb * pow(clamp(dot(n, hv), 0.0, 1.0), 50.0) * 0.5 * i.part.z;
  return Picture(vec4f(color, depthOf(i.world, i.base)), i.layer);
}

// ---- dew: a bead on the crown of a shoot, with the world upside down inside it ----

struct Drop {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
  @location(2) reach: f32,
  @location(3) base: f32,
  @location(4) @interpolate(flat) layer: f32,
};

@vertex
fn dropVs(@location(0) a: vec4f, @builtin(instance_index) instance: u32) -> Drop {
  let id = list[level.base + instance];
  let s = shoots[id];
  let seed = s.look.x;
  let g = grown[id].x;
  let full = s.root.w * tipAt(g);
  let tip = s.root.xyz + s.up.xyz * full * 0.55 + s.lean.xyz * full * 0.62;
  // a bead only shows on moss that is thriving: where that can end, it dries up rather than going out
  let dries = select(1.0, smoothstep(0.8, 0.95, g), SHRINK > 0.0);
  let size = (0.0022 + 0.0065 * pow(fract(seed * 91.7), 3.0)) * frame.light.w * LEAF * dries;
  // water sags a little under its own weight
  let squash = vec3f(1.0, 0.86, 1.0);
  let pos = tip + a.xyz * squash * size;
  var o: Drop;
  o.clip = frame.viewProj * vec4f(pos, 1.0);
  o.world = pos;
  o.normal = a.xyz;
  o.reach = s.lean.w;
  o.base = s.up.w;
  o.layer = s.look.w;
  return o;
}

@fragment
fn dropFs(i: Drop) -> Picture {
  let view = normalize(frame.eye.xyz - i.world);
  let n = normalize(i.normal);
  let sun = frame.sun.xyz;
  let inside = refract(-view, n, 0.75);
  // a drop is a lens: the sky lands in its lower half, and the moss in its upper
  let lensed = mix(vec3f(0.05, 0.08, 0.02), vec3f(0.42, 0.52, 0.26), smoothstep(-0.3, -0.85, inside.y));
  let fresnel = 0.02 + 0.98 * pow(1.0 - clamp(dot(n, view), 0.0, 1.0), 5.0);
  let mirror = reflect(-view, n);
  var color = mix(lensed, sky(mirror, frame) * 0.7, fresnel);
  // the sun, small and hot enough to open into a disc when the lens throws it out of focus
  color += frame.sunColor.rgb * (pow(clamp(dot(mirror, sun), 0.0, 1.0), 900.0) * 42.0 + pow(clamp(dot(mirror, sun), 0.0, 1.0), 60.0) * 0.5) * i.reach;
  // and the same sun gathered on the far side of the bead
  color += vec3f(0.9, 0.95, 0.5) * frame.sunColor.rgb * pow(clamp(dot(inside, sun), 0.0, 1.0), 30.0) * 1.1 * i.reach;
  return Picture(vec4f(color, depthOf(i.world, i.base)), i.layer);
}
`,je=`// A macro lens: everything is drawn sharp, then blurred by how far it lies from the focus.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var scene: texture_2d<f32>;
@group(0) @binding(2) var clampLinear: sampler;

struct Screen {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs(@builtin(vertex_index) i: u32) -> Screen {
  let c = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  var o: Screen;
  o.clip = vec4f(c * 2.0 - 1.0, 0.0, 1.0);
  o.uv = vec2f(c.x, 1.0 - c.y);
  return o;
}

/** the alpha channel holds distance from the plane of focus: half floats are finest near zero, where sharpness gets decided */
fn blurOf(offset: f32, widest: f32) -> f32 {
  let focus = frame.skyTop.w;
  let aperture = frame.skyLow.w;
  return clamp(abs(offset) / (offset + focus) * aperture * frame.size.y, 0.0, widest);
}

// Troy Sobotka's AgX, fitted by Benjamin Wrensch
fn agxContrast(x: vec3f) -> vec3f {
  let x2 = x * x;
  let x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

fn agx(c: vec3f) -> vec3f {
  let inMat = mat3x3f(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
                      0.0784335999999992, 0.878468636469772, 0.0784336,
                      0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  let outMat = mat3x3f(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
                       -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
                       -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  var v = inMat * max(c, vec3f(1e-10));
  v = clamp(log2(v), vec3f(-12.47393), vec3f(4.026069));
  v = (v + 12.47393) / 16.5;
  v = agxContrast(v);
  // punch: a little more contrast and colour than the base look
  let luma = dot(v, vec3f(0.2126, 0.7152, 0.0722));
  v = pow(v, vec3f(1.22));
  v = luma + 1.1 * (v - luma);
  v = outMat * v;
  return clamp(v, vec3f(0.0), vec3f(1.0));
}

@fragment
fn fs(i: Screen) -> @location(0) vec4f {
  let texel = frame.size.zw;
  let center = textureSampleLevel(scene, clampLinear, i.uv, 0.0);
  let widest = frame.size.y * 0.028;
  let radius0 = blurOf(center.a, widest);

  var sum = center.rgb;
  var seen = 1.0;
  var radius = 0.75;
  var angle = fract(sin(dot(i.clip.xy, vec2f(12.9898, 78.233))) * 43758.5453) * 6.28;
  // a spiral that widens as it goes, in the spirit of Dennis Gustafsson's one pass bokeh
  // a sharp pixel only looks a little way around: it misses a very blurred leaf drifting across it
  // from far off, which nobody will notice, and it is most of the screen and all of the backdrop
  let look = min(widest, max(radius0 * 1.6, frame.size.y * 0.004));
  for (var k = 0; k < 80; k++) {
    if (radius > look) { break; }
    angle += 2.39996;
    let at = i.uv + vec2f(cos(angle), sin(angle)) * radius * texel;
    let s = textureSampleLevel(scene, clampLinear, at, 0.0);
    var size = blurOf(s.a, widest);
    // what is behind the pixel can't bleed over it
    if (s.a > center.a) { size = min(size, radius0 * 2.0); }
    let m = smoothstep(radius - 0.5, radius + 0.5, size);
    sum += mix(sum / seen, s.rgb, m);
    seen += 1.0;
    radius += 1.1 * 1.0 / radius * max(1.0, widest / 18.0) + 0.1;
  }
  var color = sum / seen;

  let c = i.uv - 0.5;
  let vignette = 1.0 - dot(c, c) * 0.9;
  color *= vignette * vignette;

  var out = agx(color * 1.55);
  // a trace of grain, so the darks aren't plastic
  let grain = fract(sin(dot(i.clip.xy + frame.eye.w, vec2f(91.17, 47.31))) * 24634.63) - 0.5;
  out += grain * 0.012;
  return vec4f(out, 1.0);
}
`,He=`// Moss is mostly leaves shading other leaves, far too small for the distance field to know about.
// This looks at the finished picture instead: how buried each pixel is among its neighbours, and
// whether something stands between it and the sun.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var scene: texture_2d<f32>;

struct Screen {
  @builtin(position) clip: vec4f,
};

@vertex
fn vs(@builtin(vertex_index) i: u32) -> Screen {
  let c = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  var o: Screen;
  o.clip = vec4f(c * 2.0 - 1.0, 0.0, 1.0);
  return o;
}

fn pixel(at: vec2f) -> vec2i {
  return clamp(vec2i(at), vec2i(0), vec2i(frame.size.xy) - 1);
}

fn tap(at: vec2f) -> f32 {
  return textureLoad(scene, pixel(at), 0).a;
}

/** the thing a pixel shows. One on an edge holds an average of two, so it goes with the nearer neighbour */
fn layerHere(at: vec2f) -> f32 {
  let here = layerAt(pixel(at));
  var best = here;
  var gap = 1e9;
  var around = array(vec2f(-1.0, 0.0), vec2f(1.0, 0.0), vec2f(0.0, -1.0), vec2f(0.0, 1.0));
  for (var k = 0; k < 4; k++) {
    let other = layerAt(pixel(at + around[k]));
    if (other > 0.0 && abs(other - here) < gap) {
      gap = abs(other - here);
      best = other;
    }
  }
  return best;
}

/** depths only compare within one thing: across two, a difference between them means nothing */
fn sameThing(at: vec2f, layer: f32) -> bool {
  return abs(layerAt(pixel(at)) - layer) < 0.25;
}

@fragment
fn fs(i: Screen) -> @location(0) vec4f {
  let center = textureLoad(scene, vec2i(i.clip.xy), 0);
  // the backdrop reports exactly zero, and has nothing to shade
  if (center.a == 0.0) { return center; }

  let px = frame.sun.w / (center.a + frame.skyTop.w); // pixels per unit, this far from the camera
  let spin = fract(sin(dot(i.clip.xy, vec2f(12.9898, 78.233))) * 43758.5453);
  let layer = layerHere(i.clip.xy);

  // buried: taps in opposite pairs, so a slanted surface cancels out and only a real hollow is left
  let reach = 0.03 * SHADE;
  var buried = 0.0;
  for (var k = 0; k < 6; k++) {
    let a = (f32(k) + spin) * 2.39996;
    let r = (0.15 + 0.85 * sqrt((f32(k) + 0.5) / 6.0)) * reach;
    let step = vec2f(cos(a), sin(a)) * max(r * px, 1.0);
    // a pair only cancels a slope if both of it count, so it goes as a pair
    if (!sameThing(i.clip.xy + step, layer) || !sameThing(i.clip.xy - step, layer)) { continue; }
    let one = center.a - tap(i.clip.xy + step);
    let two = center.a - tap(i.clip.xy - step);
    // a neighbour far nearer than this is something else passing in front
    let near = (1.0 - smoothstep(reach * 1.5, reach * 3.0, max(one, two)));
    buried += clamp((one + two) / (reach * 0.5), 0.0, 1.0) * near;
  }
  buried /= 6.0;

  // shadowed: walk towards the sun, and see if the picture ever gets in front of the walk
  let light = frame.light.xyz;
  var shadow = 0.0;
  for (var k = 0; k < 9; k++) {
    let s = (f32(k) + spin + 0.4) / 9.0;
    let along = (s * s * 0.07 + 0.003) * SHADE;
    let at = i.clip.xy + light.xy * along * px;
    if (!sameThing(at, layer)) { continue; }
    let height = center.a + light.z * along;
    let gap = height - tap(at);
    shadow = max(shadow, smoothstep(0.002 * SHADE, 0.009 * SHADE, gap) * (1.0 - smoothstep(0.05 * SHADE, 0.11 * SHADE, gap)));
  }

  // ground running off to the horizon changes depth so fast from pixel to pixel that it looks like
  // occlusion, and there is no leaf-sized detail out there to shade anyway
  let close = 1.0 - smoothstep(2.0, 4.0, center.a);
  let ambient = 1.0 - 0.72 * smoothstep(0.02, 0.6, buried) * close;
  return vec4f(center.rgb * ambient * (1.0 - 0.55 * shadow * close), center.a);
}
`,Be=`// The population, shared by plan.wgsl (once per form, what each shoot will be when grown), cull.wgsl
// (every frame, which are alive and in view) and moss.wgsl (drawing them).

struct Shoot {
  root: vec4f, // xyz, w full height
  up: vec4f,   // xyz surface normal, w rank among its neighbours, 0 to 1
  lean: vec4f, // xyz where the tip points, w sun reaching it
  look: vec4f, // x seed, y species 0 to 2 plus 4 if it fruits, z openness, w moss level it waits for, or once live on a stone its layer
};

// three kinds grow side by side. The choice mostly belongs to the cushion, so that borders run round
// domes, and a little to the tuft, so that near a border the kinds pick their way into each other
fn kindAt(p: vec3f, cushion: f32, tuft: f32) -> f32 {
  let a = (fbm(p * 1.9 + 40.0, 3) - 0.5) * 3.4 + (cushion - 0.5) * 0.9 + (tuft - 0.5) * 0.8;
  let b = (fbm(p * 2.6 + 90.0, 3) - 0.5) * 3.6 + (fract(cushion * 7.3) - 0.5) * 0.7 + (fract(tuft * 5.1) - 0.5) * 0.7;
  if (b > 0.42) { return 2.0; }
  return select(0.0, 1.0, a > 0.12);
}
`;export{De as C,P as M,Te as P,at as Q,Fe as R,$e as S,Ee as T,b as V,$t as W,Ie as a,Ne as b,Oe as c,Re as d,Be as e,Ve as f,Jt as g,He as h,Se as i,Z as j,Ce as k,Le as l,Ue as m,je as p,Pe as s,We as t};
