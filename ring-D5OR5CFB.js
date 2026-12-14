import{C as rn,V as _,i as Z,T as X,Q as Lt,S as Bt,j as T,R as ln,P as hn,k as cn,b as Ie,f as dn,d as un,l as fn,W as pn,g as mn,c as O,m as gn,e as je,h as bn,p as yn,t as _n,a as wn,s as vn}from"./shoots-DsF0y3sK.js";const Gt={type:"change"},Ze={type:"start"},Wt={type:"end"},me=new ln,Nt=new hn,xn=Math.cos(70*cn.DEG2RAD),m=new _,b=2*Math.PI,c={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fe=1e-6;class Pn extends rn{constructor(e,s=null){super(e,s),this.state=c.NONE,this.target=new _,this.cursor=new _,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Z.ROTATE,MIDDLE:Z.DOLLY,RIGHT:Z.PAN},this.touches={ONE:X.ROTATE,TWO:X.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new _,this._lastQuaternion=new Lt,this._lastTargetPosition=new _,this._quat=new Lt().setFromUnitVectors(e.up,new _(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bt,this._sphericalDelta=new Bt,this._scale=1,this._panOffset=new _,this._rotateStart=new T,this._rotateEnd=new T,this._rotateDelta=new T,this._panStart=new T,this._panEnd=new T,this._panDelta=new T,this._dollyStart=new T,this._dollyEnd=new T,this._dollyDelta=new T,this._dollyDirection=new _,this._mouse=new T,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tn.bind(this),this._onPointerDown=En.bind(this),this._onPointerUp=Sn.bind(this),this._onContextMenu=An.bind(this),this._onMouseWheel=kn.bind(this),this._onKeyDown=Rn.bind(this),this._onTouchStart=Un.bind(this),this._onTouchMove=On.bind(this),this._onMouseDown=Dn.bind(this),this._onMouseMove=Mn.bind(this),this._interceptControlDown=Cn.bind(this),this._interceptControlUp=zn.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gt),this.update(),this.state=c.NONE}update(e=null){const s=this.object.position;m.copy(s).sub(this.target),m.applyQuaternion(this._quat),this._spherical.setFromVector3(m),this.autoRotate&&this.state===c.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let l=this.minAzimuthAngle,h=this.maxAzimuthAngle;isFinite(l)&&isFinite(h)&&(l<-Math.PI?l+=b:l>Math.PI&&(l-=b),h<-Math.PI?h+=b:h>Math.PI&&(h-=b),l<=h?this._spherical.theta=Math.max(l,Math.min(h,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(l+h)/2?Math.max(l,this._spherical.theta):Math.min(h,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let u=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),u=r!=this._spherical.radius}if(m.setFromSpherical(this._spherical),m.applyQuaternion(this._quatInverse),s.copy(this.target).add(m),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const w=m.length();r=this._clampDistance(w*this._scale);const A=w-r;this.object.position.addScaledVector(this._dollyDirection,A),this.object.updateMatrixWorld(),u=!!A}else if(this.object.isOrthographicCamera){const w=new _(this._mouse.x,this._mouse.y,0);w.unproject(this.object);const A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),u=A!==this.object.zoom;const v=new _(this._mouse.x,this._mouse.y,0);v.unproject(this.object),this.object.position.sub(v).add(w),this.object.updateMatrixWorld(),r=m.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(me.origin.copy(this.object.position),me.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(me.direction))<xn?this.object.lookAt(this.target):(Nt.setFromNormalAndCoplanarPoint(this.object.up,this.target),me.intersectPlane(Nt,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),u=!0)}return this._scale=1,this._performCursorZoom=!1,u||this._lastPosition.distanceToSquared(this.object.position)>Fe||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fe||this._lastTargetPosition.distanceToSquared(this.target)>Fe?(this.dispatchEvent(Gt),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?b/60*this.autoRotateSpeed*e:b/60/60*this.autoRotateSpeed}_getZoomScale(e){const s=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*s)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,s){m.setFromMatrixColumn(s,0),m.multiplyScalar(-e),this._panOffset.add(m)}_panUp(e,s){this.screenSpacePanning===!0?m.setFromMatrixColumn(s,1):(m.setFromMatrixColumn(s,0),m.crossVectors(this.object.up,m)),m.multiplyScalar(e),this._panOffset.add(m)}_pan(e,s){const l=this.domElement;if(this.object.isPerspectiveCamera){const h=this.object.position;m.copy(h).sub(this.target);let u=m.length();u*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*u/l.clientHeight,this.object.matrix),this._panUp(2*s*u/l.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/l.clientWidth,this.object.matrix),this._panUp(s*(this.object.top-this.object.bottom)/this.object.zoom/l.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,s){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const l=this.domElement.getBoundingClientRect(),h=e-l.left,u=s-l.top,r=l.width,w=l.height;this._mouse.x=h/r*2-1,this._mouse.y=-(u/w)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const s=this.domElement;this._rotateLeft(b*this._rotateDelta.x/s.clientHeight),this._rotateUp(b*this._rotateDelta.y/s.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let s=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(b*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),s=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-b*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),s=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(b*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),s=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-b*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),s=!0;break}s&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),h=.5*(e.pageY+s.y);this._rotateStart.set(l,h)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),h=.5*(e.pageY+s.y);this._panStart.set(l,h)}}_handleTouchStartDolly(e){const s=this._getSecondPointerPosition(e),l=e.pageX-s.x,h=e.pageY-s.y,u=Math.sqrt(l*l+h*h);this._dollyStart.set(0,u)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const l=this._getSecondPointerPosition(e),h=.5*(e.pageX+l.x),u=.5*(e.pageY+l.y);this._rotateEnd.set(h,u)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const s=this.domElement;this._rotateLeft(b*this._rotateDelta.x/s.clientHeight),this._rotateUp(b*this._rotateDelta.y/s.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),h=.5*(e.pageY+s.y);this._panEnd.set(l,h)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const s=this._getSecondPointerPosition(e),l=e.pageX-s.x,h=e.pageY-s.y,u=Math.sqrt(l*l+h*h);this._dollyEnd.set(0,u),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+s.x)*.5,w=(e.pageY+s.y)*.5;this._updateZoomParameters(r,w)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let s=0;s<this._pointers.length;s++)if(this._pointers[s]==e.pointerId){this._pointers.splice(s,1);return}}_isTrackingPointer(e){for(let s=0;s<this._pointers.length;s++)if(this._pointers[s]==e.pointerId)return!0;return!1}_trackPointer(e){let s=this._pointerPositions[e.pointerId];s===void 0&&(s=new T,this._pointerPositions[e.pointerId]=s),s.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const s=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[s]}_customWheelEvent(e){const s=e.deltaMode,l={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(s){case 1:l.deltaY*=16;break;case 2:l.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(l.deltaY*=10),l}}function En(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function Tn(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function Sn(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wt),this.state=c.NONE;break;case 1:const e=this._pointers[0],s=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:s.x,pageY:s.y});break}}function Dn(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Z.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=c.DOLLY;break;case Z.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=c.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=c.ROTATE}break;case Z.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=c.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=c.PAN}break;default:this.state=c.NONE}this.state!==c.NONE&&this.dispatchEvent(Ze)}function Mn(o){switch(this.state){case c.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case c.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case c.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function kn(o){this.enabled===!1||this.enableZoom===!1||this.state!==c.NONE||(o.preventDefault(),this.dispatchEvent(Ze),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Wt))}function Rn(o){this.enabled!==!1&&this._handleKeyDown(o)}function Un(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case X.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=c.TOUCH_ROTATE;break;case X.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=c.TOUCH_PAN;break;default:this.state=c.NONE}break;case 2:switch(this.touches.TWO){case X.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=c.TOUCH_DOLLY_PAN;break;case X.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=c.TOUCH_DOLLY_ROTATE;break;default:this.state=c.NONE}break;default:this.state=c.NONE}this.state!==c.NONE&&this.dispatchEvent(Ze)}function On(o){switch(this._trackPointer(o),this.state){case c.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case c.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case c.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case c.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=c.NONE}}function An(o){this.enabled!==!1&&o.preventDefault()}function Cn(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zn(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ln=`// Run once per form: a grid of signed distances, for the mesh to come from and for damp.wgsl to read.

struct Bake {
  n: u32,
  form: u32,
  sunX: f32,
  sunY: f32,
  sunZ: f32,
};

@group(0) @binding(0) var<uniform> bake: Bake;
@group(0) @binding(1) var<storage, read_write> sdf: array<f32>;

@compute @workgroup_size(4, 4, 4)
fn distance(@builtin(global_invocation_id) id: vec3u) {
  if (any(id >= vec3u(bake.n))) { return; }
  let p = (vec3f(id) + 0.5) / f32(bake.n) * 2.0 * DOM - DOM;
  // the ground is part of what moss can walk on, though only the form is drawn from this mesh
  sdf[(id.z * bake.n + id.y) * bake.n + id.x] = min(form(p, bake.form), p.y - GROUND);
}
`,Bn=`// Every frame: which shoots have sprouted, how far along they are, and how much detail each is
// worth. Shoots are appended to one list per level of detail, and the draws read those counts.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> shoots: array<Shoot>;
@group(0) @binding(2) var<storage, read_write> draws: array<atomic<u32>>; // 5 words per level
@group(0) @binding(3) var<storage, read_write> list: array<u32>;
@group(0) @binding(4) var<storage, read_write> grown: array<vec2f>; // the shoot, its fruit
@group(0) @binding(5) var field: texture_3d<f32>;
@group(0) @binding(6) var smooth3: sampler;

const LEVELS = 3u;
const FRUIT = 3u;
const DEW = 4u;

@compute @workgroup_size(128)
fn cull(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  let used = u32(frame.sunColor.w);
  if (i >= used) { return; }
  let s = shoots[i];

  let f = textureSampleLevel(field, smooth3, toVolume(s.root.xyz + s.up.xyz * 0.015), 0.0);
  let g = smoothstep(s.look.w, s.look.w + 0.3, f.g);
  grown[i] = vec2f(g, 0.0);
  if (g < 0.02) { return; }

  let tip = s.root.xyz + s.up.xyz * s.root.w;
  let toEye = frame.eye.xyz - tip;
  let dist = length(toEye);
  // past the horizon of the stone nothing shows but the tips, and those only just
  if (dot(s.up.xyz, toEye / dist) < -0.2) { return; }
  let c = frame.viewProj * vec4f(tip, 1.0);
  let edge = c.w * 1.06 + 0.1;
  if (c.w < 0.0 || abs(c.x) > edge || abs(c.y) > edge) { return; }

  // how many pixels a leaf spans, which is what detail buys
  let px = 0.017 * frame.sun.w / dist;
  var level = 2u;
  if (px > 11.0) { level = 0u; } else if (px > 4.5) { level = 1u; }

  // sporophytes rise out of old moss, long after the shoot beneath them
  if (s.look.y >= 4.0) {
    let rise = smoothstep(0.7, 2.2, f.b);
    if (rise > 0.01) {
      grown[i] = vec2f(g, rise);
      let fruit = atomicAdd(&draws[FRUIT * 5u + 1u], 1u);
      list[FRUIT * arrayLength(&shoots) + fruit] = i;
    }
  }

  // dew sits on the tips of tall shoots in grown moss
  if (frame.light.w > 0.0 && g > 0.85 && s.up.w > 0.5 && fract(s.look.x * 57.3) < 0.05) {
    let drop = atomicAdd(&draws[DEW * 5u + 1u], 1u);
    list[DEW * arrayLength(&shoots) + drop] = i;
  }

  // from afar the short shoots down between the tall ones can't be seen, so they don't get drawn
  if (s.up.w < clamp((7.5 - px) / 5.0, 0.0, 1.0) * 0.4) { return; }

  let slot = atomicAdd(&draws[level * 5u + 1u], 1u);
  list[level * arrayLength(&shoots) + slot] = i;
}
`,Gn=`// Reads the distance grid and writes the volume everything else samples: r distance to the form,
// g openness (0 in a crevice, 1 in the open), b damp, a distance to the form or the ground.

struct Bake {
  n: u32,
  form: u32,
  sunX: f32,
  sunY: f32,
  sunZ: f32,
};

@group(0) @binding(0) var<uniform> bake: Bake;
@group(0) @binding(1) var<storage, read> sdf: array<f32>;
@group(0) @binding(2) var volume: texture_storage_3d<rgba16float, write>;

fn at(i: vec3i) -> f32 {
  let n = i32(bake.n);
  let c = clamp(i, vec3i(0), vec3i(n - 1));
  return sdf[(c.z * n + c.y) * n + c.x];
}

@compute @workgroup_size(4, 4, 4)
fn damp(@builtin(global_invocation_id) id: vec3u) {
  if (any(id >= vec3u(bake.n))) { return; }
  let i = vec3i(id);
  let cell = 2.0 * DOM / f32(bake.n);
  let p = (vec3f(id) + 0.5) * cell - DOM;
  let d = at(i);

  let g = vec3f(at(i + vec3i(1, 0, 0)) - at(i - vec3i(1, 0, 0)),
                at(i + vec3i(0, 1, 0)) - at(i - vec3i(0, 1, 0)),
                at(i + vec3i(0, 0, 1)) - at(i - vec3i(0, 0, 1)));
  let n = g / max(length(g), 1e-5);

  // walk out along the normal: if the distance grows slower than the walk, something is closing in
  var open = 0.0;
  var weight = 0.0;
  for (var k = 1; k <= 6; k++) {
    let h = 0.035 * f32(k * k) * 0.5 + 0.02;
    let q = i + vec3i(round(n * h / cell));
    let w = 1.0 / f32(k);
    open += w * clamp(at(q) / h, 0.0, 1.0);
    weight += w;
  }
  open /= weight;

  let sun = normalize(vec3f(bake.sunX, bake.sunY, bake.sunZ));
  let ledge = smoothstep(0.35, 0.9, n.y);
  let sheltered = 1.0 - open;
  let scorched = max(dot(n, sun), 0.0);
  let patches = fbm(p * 2.3 + 11.0, 4);
  var wet = 0.15 + sheltered * 1.6 + ledge * 0.42 - scorched * 0.14 + (patches - 0.5) * 0.85;
  // low down the stone stays wet for longer
  wet += smoothstep(0.1, -1.0, p.y) * 0.15;
  // the ground is only damp near the foot of the form, so the moss runs out in a ragged skirt
  let body = form(p, bake.form);
  if (p.y < GROUND + 0.1) {
    let reach = 0.03 + fbm(p * 3.4 + 21.0, 4) * 0.5;
    wet = min(wet, 0.75 - smoothstep(reach * 0.5, reach, body) * 0.75);
  }

  textureStore(volume, id, vec4f(body, open, clamp(wet, 0.0, 1.0), d));
}
`,It=`// The stone objects, as signed distances. The mesh, the shadows and the moss's sense of where the
// damp collects all come from these, so a new form only has to be written here.

fn sdBox(p: vec3f, b: vec3f, r: f32) -> f32 {
  let q = abs(p) - b + r;
  return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

fn smin(a: f32, b: f32, k: f32) -> f32 {
  let h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

fn smax(a: f32, b: f32, k: f32) -> f32 {
  return -smin(-a, -b, k);
}

/** a sphere cut along three great circles: the cuts are where water, and so moss, settles first */
fn orb(p: vec3f) -> f32 {
  let c = p - vec3f(0.0, -0.02, 0.0);
  let ball = length(c) - 0.97;
  let t = 0.55;
  let r = vec3f(c.x * cos(t) + c.z * sin(t), c.y, -c.x * sin(t) + c.z * cos(t));
  // cuts only go so deep: past that they would be walls nobody sees, with shoots on them
  let cut = max(min(min(abs(r.x), abs(r.y - 0.18)), abs(r.z)) - 0.026, 0.86 - length(c));
  return smax(ball, -cut, 0.03);
}

/** a stepped pyramid: each ledge is somewhere for moss to sit */
fn steps(p: vec3f) -> f32 {
  var d = 1e3;
  let c = 0.7071;
  let q = vec3f(p.x * c + p.z * c, p.y, -p.x * c + p.z * c);
  for (var i = 0; i < 5; i++) {
    let f = f32(i);
    let half = 0.95 - f * 0.185;
    let y = -0.83 + f * 0.36;
    d = min(d, sdBox(q - vec3f(0.0, y, 0.0), vec3f(half, 0.175, half), 0.02));
  }
  return d;
}

fn ring(p: vec3f) -> f32 {
  let c = p;
  let q = vec2f(length(c.xy) - 0.7, c.z);
  return length(q) - 0.29;
}

/** a cube on its corner with a bowl taken out of the top */
fn cube(p: vec3f) -> f32 {
  // tilt, then turn: that order is what stands a cube's long diagonal straight up
  let a = 0.9553166;
  let s = 0.7071;
  let q0 = vec3f(p.x * cos(a) - p.y * sin(a), p.x * sin(a) + p.y * cos(a), p.z);
  let q = vec3f(q0.x * s + q0.z * s, q0.y, -q0.x * s + q0.z * s);
  let box = sdBox(q, vec3f(0.585), 0.02);
  let bowl = length(p - vec3f(0.0, 1.05, 0.0)) - 0.6;
  return smax(box, -bowl, 0.04);
}

fn shape(p: vec3f, id: u32) -> f32 {
  switch id {
    case 1u: { return steps(p); }
    case 2u: { return ring(p); }
    case 3u: { return cube(p); }
    default: { return orb(p); }
  }
}

/** the shape, worn: broad weathering and small pits, as much as the mesh can hold */
fn form(p: vec3f, id: u32) -> f32 {
  let wear = fbm(p * 3.1, 3) - 0.5;
  let pits = fbm(p * 13.0 + 4.0, 3) - 0.5;
  return shape(p, id) - wear * 0.03 - pits * 0.007;
}
`,Nn=`// The living part: a field that spreads over the skin of the stone.
// r protonema, the green film that goes first. g moss. b age of the moss. a how settled the film is,
// a slow blur of r: moss only rises as far as this lets it, so a stalled edge stays young and thin.

const STEP_SEEDS = 8u;

struct Grow {
  seeds: array<vec4f, 8>, // xyz, w radius (0 for none)
  n: u32,
  tick: u32,
  sporeChance: f32,
  pace: f32,
};

@group(0) @binding(0) var<uniform> grow: Grow;
@group(0) @binding(1) var was: texture_3d<f32>;
@group(0) @binding(2) var now: texture_storage_3d<rgba16float, write>;
@group(0) @binding(3) var volume: texture_3d<f32>;
@group(0) @binding(4) var smooth3: sampler;

fn stone(p: vec3f) -> vec4f {
  return textureSampleLevel(volume, smooth3, toVolume(p), 0.0);
}

@compute @workgroup_size(4, 4, 4)
fn spread(@builtin(global_invocation_id) id: vec3u) {
  if (any(id >= vec3u(grow.n))) { return; }
  let i = vec3i(id);
  let cell = 2.0 * DOM / f32(grow.n);
  let p = (vec3f(id) + 0.5) * cell - DOM;
  let v = stone(p);
  let band = cell * 2.6;
  if (abs(v.a) > band) {
    textureStore(now, id, vec4f(0.0));
    return;
  }

  let c = textureLoad(was, i, 0);
  // only the band exchanges anything, so the front has to go round the form and can't jump a gap
  var around = vec3f(0.0);
  var count = 0.0;
  let offs = array<vec3i, 6>(vec3i(1, 0, 0), vec3i(-1, 0, 0), vec3i(0, 1, 0), vec3i(0, -1, 0), vec3i(0, 0, 1), vec3i(0, 0, -1));
  for (var k = 0; k < 6; k++) {
    let q = i + offs[k];
    let s = stone((vec3f(q) + 0.5) * cell - DOM);
    if (abs(s.a) <= band) {
      around += textureLoad(was, q, 0).rga;
      count += 1.0;
    }
  }
  let lap = around - c.rga * count;

  let wet = v.b;
  // the front stalls on dry ground: slow noise pins it there and lets it finger round
  let drag = fbm(p * 9.0 + 3.0, 3);
  // past one half a front retreats, and at more than one even a full cell dies: dry stone stays bare
  let moss = c.g;
  let allee = mix(0.05, 1.15, clamp(drag * 1.15 - wet * 1.5 + 0.2, 0.0, 1.0));
  let film = c.r;
  var dFilm = 0.05 * lap.x + (0.12 + 0.22 * wet) * film * (1.04 - film) * (film - allee);
  let settled = c.a;
  let dSettled = 0.14 * lap.z + 0.006 * (film - settled);
  let room = smoothstep(0.4, 0.96, settled) * (0.55 + 0.45 * smoothstep(0.1, 0.5, wet));
  var dMoss = 0.02 * lap.y + (0.006 + 0.012 * wet) * (room - moss);

  var nextFilm = film + dFilm * grow.pace;
  var nextMoss = moss + dMoss * grow.pace;

  // spores drift in and start somewhere new, more readily where it is wet
  let roll = pcg3(vec3u(id.x + grow.tick * 131u, id.y + grow.tick * 7u, id.z));
  let chance = grow.sporeChance * wet * wet;
  if (f32(roll.x) * (1.0 / 4294967295.0) < chance) {
    nextFilm = max(nextFilm, 0.9);
  }

  var plantedSettle = 0.0;
  // a planted spot is a spring: it never dries up, whatever stone it was planted on, though the front
  // it feeds still can't cross stone too dry to hold it
  for (var s = 0u; s < STEP_SEEDS; s++) {
    let seed = grow.seeds[s];
    if (seed.w > 0.0) {
      let d = length(p - seed.xyz) / seed.w;
      let touch = exp(-d * d * 2.0);
      nextFilm = max(nextFilm, touch * 1.1);
      nextMoss = min(1.0, nextMoss + touch * 0.02);
      plantedSettle = max(plantedSettle, touch);
    }
  }

  let age = c.b + moss * 0.002 * grow.pace;
  let nextSettled = max(settled + dSettled * grow.pace, plantedSettle);
  textureStore(now, id, vec4f(clamp(nextFilm, 0.0, 1.0), clamp(nextMoss, 0.0, 1.0), min(age, 8.0), clamp(nextSettled, 0.0, 1.0)));
}
`,In=`// What each shoot will be. Its height comes from the cushion it belongs to, and it leans out from
// the middle of that cushion, which is what makes a mass of shoots read as soft domes.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> roots: array<vec4f>; // position, then normal
@group(0) @binding(2) var<storage, read_write> shoots: array<Shoot>;
@group(0) @binding(3) var volume: texture_3d<f32>;
@group(0) @binding(4) var smooth3: sampler;

fn stone(p: vec3f) -> vec4f {
  return textureSampleLevel(volume, smooth3, toVolume(p), 0.0);
}

/** how much sun gets from here, marching the distance field */
fn sunReach(p: vec3f, sun: vec3f) -> f32 {
  var t = 0.03;
  var lit = 1.0;
  for (var i = 0; i < 28; i++) {
    let q = p + sun * t;
    if (any(abs(q) > vec3f(DOM))) { break; }
    let d = stone(q).r;
    lit = min(lit, 3.2 * d / t + 0.5);
    t += clamp(d, 0.012, 0.2);
  }
  return smoothstep(0.0, 1.0, clamp(lit, 0.0, 1.0));
}

@compute @workgroup_size(128)
fn plan(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= arrayLength(&shoots)) { return; }
  let p = roots[i * 2u].xyz;
  let n = roots[i * 2u + 1u].xyz;
  let seed = hash1(i);
  let seed2 = hash1(i + 7919u);
  let rank = hash1(i + 104729u);

  let v = stone(p + n * 0.02);

  // two scales of dome: big cushions, and the tufts that make them up
  let wob = (vec3f(fbm(p * 4.0, 2), fbm(p * 4.0 + 9.0, 2), fbm(p * 4.0 + 19.0, 2)) - 0.5) * 0.7;
  let big = worley(p * 8.5 + wob);
  let small = worley(p * 24.0 + wob * 2.0);
  let kind = kindAt(p, big.id, small.id);
  let dome = 1.0 - smoothstep(0.05, 0.95, big.d);
  let tuft = 1.0 - smoothstep(0.1, 0.9, small.d);

  // a pelt, not a pile: it follows the stone, and only deepens where the damp collects
  var height = 0.02 + dome * dome * 0.034 + tuft * 0.012;
  height *= 0.5 + v.b * 1.1;
  // the kinds differ most in how tall they stand
  height *= select(select(1.0, 1.3, kind > 0.5), 0.55, kind > 1.5);
  // and neighbours are never level, which is where the dark between the tips comes from
  height *= 0.74 + 0.42 * rank;

  let outBig = -big.to / max(length(big.to), 1e-4);
  let outSmall = -small.to / max(length(small.to), 1e-4);
  var out = outBig * (0.3 + 0.7 * (1.0 - dome)) + outSmall * 0.35;
  out -= n * dot(out, n);

  let wander = (hash33(vec3f(f32(i), 3.0, 1.0)) - 0.5) * 0.6;
  let lift = vec3f(0.0, 1.0, 0.0) * 0.25;
  // the feathery kind lies over; the others stand
  let bend = select(1.0, 2.6, kind > 1.5);
  let lean = normalize(n + (out * 0.9 + wander) * bend + lift);

  let reach = sunReach(p + n * (0.05 + height), frame.sun.xyz) * mix(1.0, smoothstep(-0.05, 0.3, n.y), step(p.y, GROUND + 0.02));
  let valley = 0.3 + 0.7 * smoothstep(0.0, 0.7, dome + tuft * 0.35);
  let open = mix(v.g, 1.0, 0.1) * valley * (0.3 + 0.7 * rank * rank);

  // cushions come up from the middle, so the edge of the colony is scattered domes, not a line
  let wait = 0.03 + 0.34 * seed2 + 0.42 * (1.0 - dome);

  shoots[i].root = vec4f(p, height);
  shoots[i].up = vec4f(n, rank);
  shoots[i].lean = vec4f(lean, reach);
  // fruit comes in colonies on the upright kinds, from the tallest shoots
  let colony = smoothstep(0.5, 0.68, fbm(p * 3.3 + 70.0, 3));
  let fruits = kind < 1.5 && rank > 0.5 && hash1(i + 31337u) < 0.022 * colony;

  shoots[i].look = vec4f(seed, kind + seed2 * 0.999 + select(0.0, 4.0, fruits), open, wait);
}
`,jn=`// The form, the ground it stands on, and what lies behind them.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var volume: texture_3d<f32>;
@group(0) @binding(2) var field: texture_3d<f32>;
@group(0) @binding(3) var smooth3: sampler;

fn stone(p: vec3f) -> vec4f {
  return textureSampleLevel(volume, smooth3, toVolume(p), 0.0);
}

fn sunReach(p: vec3f, sun: vec3f) -> f32 {
  // ground far from the form starts its walk at the box, not at itself
  let start = max(enterBox(p, sun), 0.0);
  var t = start + 0.02;
  var lit = 1.0;
  for (var i = 0; i < 26; i++) {
    let q = p + sun * t;
    if (any(abs(q) > vec3f(DOM))) { break; }
    // the moss stands proud of the stone and shades as if it were solid
    let d = stone(q).r - 0.05;
    lit = min(lit, 5.0 * d / (t - start + 0.02) + 0.5);
    t += clamp(d, 0.015, 0.25);
  }
  return smoothstep(0.0, 1.0, clamp(lit, 0.0, 1.0));
}

struct Solid {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) normal: vec3f,
};

@vertex
fn solidVs(@location(0) p: vec3f, @location(1) n: vec3f) -> Solid {
  var o: Solid;
  o.clip = frame.viewProj * vec4f(p, 1.0);
  o.world = p;
  o.normal = n;
  return o;
}

fn bump(p: vec3f, n: vec3f, scale: f32, amount: f32) -> vec3f {
  let e = 0.5 / scale;
  let c = fbm(p * scale, 4);
  let g = vec3f(fbm((p + vec3f(e, 0, 0)) * scale, 4), fbm((p + vec3f(0, e, 0)) * scale, 4), fbm((p + vec3f(0, 0, e)) * scale, 4)) - c;
  let tangent = g - n * dot(g, n);
  return normalize(n - tangent * amount / e);
}

@fragment
fn solidFs(i: Solid) -> @location(0) vec4f {
  let p = i.world;
  let view = normalize(frame.eye.xyz - p);
  // the finest grain only exists once it is big enough to see: below a pixel it is just noise
  let tooth = 1.0 - smoothstep(0.0012, 0.0045, length(fwidth(p)));
  let n = bump(p, bump(p, normalize(i.normal), 46.0, 0.02), 170.0, 0.012 * tooth);
  let v = stone(p + normalize(i.normal) * 0.02);
  let f = textureSampleLevel(field, smooth3, toVolume(p + normalize(i.normal) * 0.015), 0.0);

  let grain = fbm(p * 90.0, 3);
  // flecks of a harder mineral, and the fine tooth of the surface
  let fleck = smoothstep(0.62, 0.72, noise(p * 210.0));
  let blotch = fbm(p * 3.7 + 5.0, 4);
  var albedo = mix(vec3f(0.37, 0.34, 0.3), vec3f(0.54, 0.5, 0.43), blotch);
  albedo *= 1.0 + (grain - 0.5) * 0.36 * mix(0.3, 1.0, tooth);
  albedo = mix(albedo, albedo * 1.5, fleck * 0.5 * tooth);
  // water tracks down the face
  let streak = fbm(p * vec3f(14.0, 1.6, 14.0), 3);
  albedo *= 1.0 - 0.32 * smoothstep(0.5, 0.75, streak);

  // the film stains the stone green, and under the moss it is black with wet
  // the settled field, not the film itself: the film has a hard front, and would print contour lines
  let film = smoothstep(0.08, 0.95, f.a) * (0.65 + 0.7 * fbm(p * 26.0, 3));
  albedo = mix(albedo, albedo * vec3f(0.5, 0.62, 0.32), film * 0.55);
  let moss = smoothstep(0.05, 0.6, f.g);
  albedo = mix(albedo, vec3f(0.018, 0.022, 0.01), moss);

  let open = mix(0.25, 1.0, v.g);
  let reach = sunReach(p + n * 0.01, frame.sun.xyz);
  let nl = max(dot(n, frame.sun.xyz), 0.0);
  var color = albedo * sky(n, frame) * open * 1.3 + albedo * frame.sunColor.rgb * nl * reach;
  let hv = normalize(frame.sun.xyz + view);
  color += frame.sunColor.rgb * pow(max(dot(n, hv), 0.0), 30.0) * 0.05 * reach * (1.0 - moss);
  return vec4f(color, length(frame.eye.xyz - p) - frame.skyTop.w);
}

/** the ground, a big square; it fades into the dark before its edges show */
@vertex
fn groundVs(@builtin(vertex_index) i: u32) -> Solid {
  let corner = vec2f(f32(i & 1u), f32((i >> 1u) & 1u)) * 2.0 - 1.0;
  let p = vec3f(corner.x * 40.0, GROUND, corner.y * 40.0);
  var o: Solid;
  o.clip = frame.viewProj * vec4f(p, 1.0);
  o.world = p;
  o.normal = vec3f(0, 1, 0);
  return o;
}

/** a wood far out of focus: darkness, and discs of light from gaps in the leaves */
fn discs(dir: vec3f, around: f32, seed: f32) -> vec3f {
  // whole cells round the horizon, wrapped, so that the sky has no seam to orbit past
  let at = vec2f(atan2(dir.x, dir.z) / (2.0 * PI) * around, asin(clamp(dir.y, -1.0, 1.0)) * around / (2.0 * PI));
  let cell = floor(at);
  var sum = vec3f(0.0);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let c = cell + vec2f(f32(x), f32(y));
      let h = hash33(vec3f(c.x - floor(c.x / around) * around, c.y, seed));
      let d = length(at - c - h.xy);
      let r = 0.13 + h.z * 0.17;
      // the rim of a defocused highlight is a little brighter than its middle
      let edge = (1.0 - smoothstep(r - 0.03, r, d)) * (0.75 + 0.5 * smoothstep(r * 0.5, r, d));
      let lit = step(0.7, h.x * 0.6 + h.y * 0.4 + 0.1);
      sum += edge * lit * mix(vec3f(0.05, 0.085, 0.022), vec3f(0.15, 0.15, 0.045), h.z * h.z) * (0.2 + h.y);
    }
  }
  return sum;
}

fn backdrop(dir: vec3f) -> vec3f {
  let up = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
  var c = mix(vec3f(0.006, 0.009, 0.005), vec3f(0.018, 0.03, 0.014), up);
  let clouds = fbm(vec3f(dir.x * 2.0, dir.y * 3.0, dir.z * 2.0) + 3.0, 3);
  c += vec3f(0.03, 0.05, 0.015) * smoothstep(0.45, 0.75, clouds) * smoothstep(0.42, 0.7, up);
  c += (discs(dir, 90.0, 1.0) + discs(dir, 160.0, 2.0) * 0.6) * smoothstep(0.5, 0.62, up) * (0.04 + 0.34 * smoothstep(0.42, 0.65, clouds));
  return c;
}

@fragment
fn groundFs(i: Solid) -> @location(0) vec4f {
  let p = i.world;
  let view = frame.eye.xyz - p;
  let dist = length(view);
  let n = bump(p, vec3f(0, 1, 0), 5.0, 0.03);

  let dirt = fbm(p * 1.3, 5);
  let fine = fbm(p * 30.0, 3);
  var albedo = mix(vec3f(0.014, 0.0135, 0.012), vec3f(0.036, 0.036, 0.03), dirt) * (0.8 + 0.4 * fine);
  if (all(abs(p + vec3f(0, 0.04, 0)) < vec3f(DOM))) {
    let f = textureSampleLevel(field, smooth3, toVolume(p + vec3f(0, 0.015, 0)), 0.0);
    albedo = mix(albedo, albedo * vec3f(0.5, 0.75, 0.3), smoothstep(0.08, 0.95, f.a));
    albedo = mix(albedo, vec3f(0.012, 0.014, 0.008), smoothstep(0.05, 0.5, f.g));
  }

  // how close the form stands: darkens to contact
  var near = 1.0;
  if (all(abs(p + vec3f(0, 0.04, 0)) < vec3f(DOM))) {
    near = clamp(stone(p + vec3f(0, 0.03, 0)).r * 2.2 + 0.08, 0.08, 1.0);
  }
  let reach = sunReach(p + vec3f(0, 0.015, 0), frame.sun.xyz);
  let nl = max(dot(n, frame.sun.xyz), 0.0);
  var color = albedo * sky(n, frame) * near * 1.3 + albedo * frame.sunColor.rgb * nl * reach;
  // it's wet: a low sheen where the light comes off it
  let hv = normalize(frame.sun.xyz + view / dist);
  color += frame.sunColor.rgb * pow(max(dot(n, hv), 0.0), 90.0) * 0.1 * reach;

  let fade = smoothstep(6.5, 11.0, dist);
  color = mix(color, backdrop(-view / dist), fade);
  return vec4f(color, dist - frame.skyTop.w);
}

struct Screen {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn skyVs(@builtin(vertex_index) i: u32) -> Screen {
  let c = vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2.0 - 1.0;
  var o: Screen;
  o.clip = vec4f(c, 1.0, 1.0);
  o.uv = c;
  return o;
}

@fragment
fn skyFs(i: Screen) -> @location(0) vec4f {
  let far = frame.invViewProj * vec4f(i.uv, 1.0, 1.0);
  let dir = normalize(far.xyz / far.w - frame.eye.xyz);
  // already soft, so it reports no blur at all: a silhouette's antialiased pixels average this alpha
  // with their own, and a large number here would hand them a huge blur and ring the form with a halo
  return vec4f(backdrop(dir), 0.0);
}
`,U=192,y=128,qe=4,jt=288,ge=3,Ft=ge,qt=ge+1,Yt=ge+2,Fn=-1,Vt=22,qn=1.25,Yn=52e5,Ke={orb:0,steps:1,ring:2,cube:3},Ye=new _(-.74,.6,-.34).normalize();async function Vn(o,e={},s){const h={form:"ring",density:navigator.maxTouchPoints>0&&innerWidth<900?15e3:4e4,pace:48,aperture:.012,dew:1,...e},u=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!u)throw new Error("this needs WebGPU");const r=await u.requestDevice({requiredLimits:{maxStorageBufferBindingSize:u.limits.maxStorageBufferBindingSize,maxBufferSize:u.limits.maxBufferSize}});r.addEventListener("uncapturederror",n=>console.error("gpu:",n.error.message));const w=o.getContext("webgpu"),A=navigator.gpu.getPreferredCanvasFormat();w.configure({device:r,format:A,alphaMode:"opaque"});const v=(...n)=>r.createShaderModule({code:n.join(`
`)}),K=(n,t)=>r.createComputePipeline({layout:"auto",compute:{module:n,entryPoint:t}}),g=(n,t,i)=>r.createBindGroup({layout:n.getBindGroupLayout(t),entries:i.flatMap((a,d)=>a?[{binding:d,resource:a}]:[])}),E=(n,t)=>r.createBuffer({size:n,usage:t}),C=(n,t)=>{const i=E(Math.ceil(n.byteLength/4)*4,t|GPUBufferUsage.COPY_DST);return r.queue.writeBuffer(i,0,n),i},te=r.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),S=E(jt,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),x=new Float32Array(jt/4),ne=r.createTexture({size:[U,U,U],dimension:"3d",format:"rgba16float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}).createView(),Qe=()=>r.createTexture({size:[y,y,y],dimension:"3d",format:"rgba16float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_DST}),Je=[Qe(),Qe()],z=Je.map(n=>n.createView()),be=U*U*U*4,ye=E(be,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC),oe=E(be,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST),_e=E(32,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),Xt=v(O,It,Ln),Zt=v(O,It,Gn),$e=K(Xt,"distance"),et=K(Zt,"damp");let we=new Float32Array(0);const Kt=async n=>{const t=new ArrayBuffer(32);new Uint32Array(t,0,2).set([U,Ke[n]]),new Float32Array(t,8,3).set(Ye.toArray()),r.queue.writeBuffer(_e,0,t);const i=r.createCommandEncoder(),a=i.beginComputePass(),d=U/4;return a.setPipeline($e),a.setBindGroup(0,g($e,0,[{buffer:_e},{buffer:ye}])),a.dispatchWorkgroups(d,d,d),a.setPipeline(et),a.setBindGroup(0,g(et,0,[{buffer:_e},{buffer:ye},ne])),a.dispatchWorkgroups(d,d,d),a.end(),i.copyBufferToBuffer(ye,0,oe,0,be),r.queue.submit([i.finish()]),await oe.mapAsync(GPUMapMode.READ),we=new Float32Array(oe.getMappedRange().slice(0)),oe.unmap(),vn(we,U)},j=v(O,jn),D="rgba16float",F={count:qe},Q={format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"},ve=r.createRenderPipeline({layout:"auto",vertex:{module:j,entryPoint:"solidVs",buffers:[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]},{arrayStride:12,attributes:[{shaderLocation:1,offset:0,format:"float32x3"}]}]},fragment:{module:j,entryPoint:"solidFs",targets:[{format:D}]},primitive:{topology:"triangle-list"},depthStencil:Q,multisample:F}),xe=r.createRenderPipeline({layout:"auto",vertex:{module:j,entryPoint:"groundVs"},fragment:{module:j,entryPoint:"groundFs",targets:[{format:D}]},primitive:{topology:"triangle-strip"},depthStencil:Q,multisample:F}),tt=r.createRenderPipeline({layout:"auto",vertex:{module:j,entryPoint:"skyVs"},fragment:{module:j,entryPoint:"skyFs",targets:[{format:D}]},primitive:{topology:"triangle-list"},depthStencil:{format:"depth32float",depthWriteEnabled:!1,depthCompare:"always"},multisample:F}),se=[Ie({leaves:22,rows:2,widen:1,stem:!0}),Ie({leaves:9,rows:1,widen:1.3,stem:!1}),Ie({leaves:5,rows:1,widen:2,stem:!1}),dn(),un()],Qt=se.reduce((n,t)=>n+t.vertices.length,0),Jt=se.reduce((n,t)=>n+t.indices.length,0),nt=new Float32Array(Qt),ot=new Uint32Array(Jt),J=new Uint32Array(Yt*5);{let n=0,t=0;se.forEach((i,a)=>{nt.set(i.vertices,n),ot.set(i.indices,t),J.set([i.indices.length,0,t,n/4,0],a*5),n+=i.vertices.length,t+=i.indices.length})}const $t=C(nt,GPUBufferUsage.VERTEX),en=C(ot,GPUBufferUsage.INDEX),q=E(J.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC),Y=v(O,je,`const LEAF = 1.0;
const CROWN = 2.6;
const LOCAL_DEPTH = false;
const VARY = 1.0;
const SHRINK = 0.0;`,gn),Pe=r.createRenderPipeline({layout:"auto",vertex:{module:Y,entryPoint:"vs",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x4"}]}]},fragment:{module:Y,entryPoint:"fs",targets:[{format:D}]},primitive:{topology:"triangle-list",cullMode:"none"},depthStencil:Q,multisample:F}),Ee=r.createRenderPipeline({layout:"auto",vertex:{module:Y,entryPoint:"fruitVs",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x4"}]}]},fragment:{module:Y,entryPoint:"fruitFs",targets:[{format:D}]},primitive:{topology:"triangle-list",cullMode:"none"},depthStencil:Q,multisample:F}),Te=r.createRenderPipeline({layout:"auto",vertex:{module:Y,entryPoint:"dropVs",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x4"}]}]},fragment:{module:Y,entryPoint:"dropFs",targets:[{format:D}]},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:Q,multisample:F}),st=K(v(O,je,In),"plan"),it=K(v(O,je,Bn),"cull"),at=K(v(O,Nn),"spread"),rt=E(160,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),ie=new ArrayBuffer(160),lt=new Float32Array(ie,0,32),ht=new Uint32Array(ie,128,2),ct=new Float32Array(ie,136,2),dt=v(O,`const SHADE = 1.0;
fn layerAt(at: vec2i) -> f32 { return 0.0; }`,bn),ut=r.createRenderPipeline({layout:"auto",vertex:{module:dt,entryPoint:"vs"},fragment:{module:dt,entryPoint:"fs",targets:[{format:D}]},primitive:{topology:"triangle-list"}}),ft=v(O,yn),pt=r.createRenderPipeline({layout:"auto",vertex:{module:ft,entryPoint:"vs"},fragment:{module:ft,entryPoint:"fs",targets:[{format:A}]},primitive:{topology:"triangle-list"}}),tn=r.createSampler({magFilter:"linear",minFilter:"linear"});let L,Se,De,Me,mt=0,ae=0,B,V,W,$=[],gt,bt,yt=[],ke,Re,_t,wt,vt,xt,G=0,Pt=0,Ue=0;const nn=()=>{const n=new Uint8Array(y*y*8);for(const t of Je)for(let i=0;i<y;i++)r.queue.writeTexture({texture:t,origin:[0,0,i]},n,{bytesPerRow:y*8,rowsPerImage:y},[y,y,1]);G=0,Pt=0,ee.length=0},ee=[],Oe=(n,t=.09)=>{ee.length>=8&&ee.shift(),ee.push({point:n,radius:t})},Et=async n=>{L=await Kt(n);for(const P of[Se,De,Me,B,V,W,...$])P?.destroy();Se=C(L.positions,GPUBufferUsage.VERTEX),De=C(L.normals,GPUBufferUsage.VERTEX);const t=L.positions,i=L.indices.filter((P,H,Ge)=>{const Ne=H-H%3;return Math.max(t[Ge[Ne]*3+1],t[Ge[Ne+1]*3+1],t[Ge[Ne+2]*3+1])>Fn+.012});mt=i.length,Me=C(i,GPUBufferUsage.INDEX);const{roots:a,count:d}=wn(L,h.density,1.42);ae=d;const I=C(a,GPUBufferUsage.STORAGE);B=E(d*64,GPUBufferUsage.STORAGE),V=E(d*Yt*4,GPUBufferUsage.STORAGE),W=E(d*8,GPUBufferUsage.STORAGE),Dt();const R=r.createCommandEncoder(),fe=R.beginComputePass();fe.setPipeline(st),fe.setBindGroup(0,g(st,0,[{buffer:S},{buffer:I},{buffer:B},ne,te])),fe.dispatchWorkgroups(Math.ceil(d/128)),fe.end(),r.queue.submit([R.finish()]),I.destroy();const pe=(P,H)=>g(P,0,[{buffer:S},ne,H,te]);gt=[0,1].map(P=>g(it,0,[{buffer:S},{buffer:B},{buffer:q},{buffer:V},{buffer:W},z[P],te])),bt=g(Pe,0,[{buffer:S},{buffer:B},{buffer:V},{buffer:W}]),$=se.map((P,H)=>C(new Uint32Array([H*d,0,0,0]),GPUBufferUsage.UNIFORM)),yt=$.map(P=>g(Pe,1,[{buffer:P}])),ke=[g(Ee,0,[{buffer:S},{buffer:B},{buffer:V},{buffer:W}]),g(Ee,1,[{buffer:$[Ft]}])],Re=[g(Te,0,[{buffer:S},{buffer:B},{buffer:V},{buffer:W}]),g(Te,1,[{buffer:$[qt]}])],_t=[pe(ve,z[0]),pe(ve,z[1])],wt=[pe(xe,z[0]),pe(xe,z[1])],vt=g(tt,0,[{buffer:S}]),xt=[0,1].map(P=>g(at,0,[{buffer:rt},z[P],z[1-P],ne,te])),nn()},f=new fn(Vt,1,.05,80);f.coordinateSystem=pn;const Tt=new _(0,-.05,0);f.position.set(1.6,.2,8);const p=new Pn(f,o);p.enableDamping=!0,p.dampingFactor=.06,p.enablePan=!1,p.zoomToCursor=!0,p.minDistance=.7,p.maxDistance=11,p.maxPolarAngle=Math.PI*.52,p.autoRotate=!0,p.autoRotateSpeed=-.35,p.target.copy(Tt);let St=0;p.addEventListener("start",()=>{p.autoRotate=!1,clearTimeout(St)}),p.addEventListener("end",()=>{St=window.setTimeout(()=>p.autoRotate=!0,12e3)});let re=6;const on=()=>performance.now()/1e3;function Dt(){f.updateMatrixWorld(),f.updateProjectionMatrix();const n=M.h/(2*Math.tan(f.fov*Math.PI/360)),t=f.projectionMatrix.clone().multiply(f.matrixWorldInverse);x.set(t.elements,0),x.set(t.clone().invert().elements,16),x.set([...f.position.toArray(),on()%1e3],32),x.set([...Ye.toArray(),n],36),x.set([3,2.5,1.75,ae],40),x.set([.32,.36,.32,re],44),x.set([.07,.08,.055,h.aperture],48),x.set([M.w,M.h,1/M.w,1/M.h],52);const i=f.matrixWorld.elements,a=Ye;x.set([a.x*i[0]+a.y*i[1]+a.z*i[2],-(a.x*i[4]+a.y*i[5]+a.z*i[6]),-(a.x*i[8]+a.y*i[9]+a.z*i[10]),h.dew],56),x.set([1,1,1,0],60),x.set([0,1,1,1],64),r.queue.writeBuffer(S,0,x)}const M={w:1,h:1};let Ae,le,he,Ce,Mt,kt;const ze=()=>{const n=Math.min(devicePixelRatio,k.ratio,Math.sqrt(Yn/(o.clientWidth*o.clientHeight))),t=Math.max(2,Math.floor(o.clientWidth*n)),i=Math.max(2,Math.floor(o.clientHeight*n));if(!(t===M.w&&i===M.h)){M.w=o.width=t,M.h=o.height=i,f.aspect=t/i,f.fov=2*Math.atan(Math.tan(Vt*Math.PI/360)*Math.max(1,qn/f.aspect))*180/Math.PI;for(const a of[Ae,le,he,Ce])a?.destroy();Ae=r.createTexture({size:[t,i],format:D,sampleCount:qe,usage:GPUTextureUsage.RENDER_ATTACHMENT}),le=r.createTexture({size:[t,i],format:D,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),he=r.createTexture({size:[t,i],format:D,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),Ce=r.createTexture({size:[t,i],format:"depth32float",sampleCount:qe,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Mt=g(ut,0,[{buffer:S},le.createView()]),kt=g(pt,0,[{buffer:S},he.createView(),tn])}},k={ratio:2,frames:0,ms:16};addEventListener("resize",ze);const Rt=()=>{lt.fill(0),ee.forEach((i,a)=>lt.set([...i.point,i.radius],a*4)),ht[0]=y,ht[1]=Pt++,ct[0]=3e-8,ct[1]=1,r.queue.writeBuffer(rt,0,ie);const n=r.createCommandEncoder(),t=n.beginComputePass();t.setPipeline(at),t.setBindGroup(0,xt[G]),t.dispatchWorkgroups(y/4,y/4,y/4),t.end(),r.queue.submit([n.finish()]),G=1-G},Le=n=>{for(let R=0;R<n;R++)Rt();Dt(),r.queue.writeBuffer(q,0,J);const t=r.createCommandEncoder(),i=t.beginComputePass();i.setPipeline(it),i.setBindGroup(0,gt[G]),i.dispatchWorkgroups(Math.ceil(ae/128)),i.end();const a=t.beginRenderPass({colorAttachments:[{view:Ae.createView(),resolveTarget:le.createView(),clearValue:[0,0,0,60],loadOp:"clear",storeOp:"discard"}],depthStencilAttachment:{view:Ce.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"discard"}});a.setPipeline(tt),a.setBindGroup(0,vt),a.draw(3),a.setPipeline(ve),a.setBindGroup(0,_t[G]),a.setVertexBuffer(0,Se),a.setVertexBuffer(1,De),a.setIndexBuffer(Me,"uint32"),a.drawIndexed(mt),a.setPipeline(xe),a.setBindGroup(0,wt[G]),a.draw(4),a.setPipeline(Pe),a.setBindGroup(0,bt),a.setVertexBuffer(0,$t),a.setIndexBuffer(en,"uint32");for(let R=0;R<ge;R++)a.setBindGroup(1,yt[R]),a.drawIndexedIndirect(q,R*20);a.setPipeline(Ee),a.setBindGroup(0,ke[0]),a.setBindGroup(1,ke[1]),a.drawIndexedIndirect(q,Ft*20),a.setPipeline(Te),a.setBindGroup(0,Re[0]),a.setBindGroup(1,Re[1]),a.drawIndexedIndirect(q,qt*20),a.end();const d=t.beginRenderPass({colorAttachments:[{view:he.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});d.setPipeline(ut),d.setBindGroup(0,Mt),d.draw(3),d.end();const I=t.beginRenderPass({colorAttachments:[{view:w.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});I.setPipeline(pt),I.setBindGroup(0,kt),I.draw(3),I.end(),r.queue.submit([t.finish()])},sn=(n,t)=>new _(n,t,.5).unproject(f).sub(f.position).normalize().toArray(),ce=(n,t)=>_n(we,U,f.position.toArray(),sn(n,t)),Ut=()=>{const n=f.position.distanceTo(p.target),t=ce(0,0);return t&&t.t<n+.2?t.t:n-.45};let de=null;o.addEventListener("pointerdown",n=>de={x:n.clientX,y:n.clientY}),o.addEventListener("pointerup",n=>{if(!de||Math.hypot(n.clientX-de.x,n.clientY-de.y)>5)return;const t=ce(n.clientX/o.clientWidth*2-1,1-n.clientY/o.clientHeight*2);t&&(Oe(t.point),s?.())});const Ot=()=>{f.updateMatrixWorld(),f.updateProjectionMatrix();let n=null;for(let t=-.2;t<=.8;t+=.05)for(const i of[-.12,0,.12]){const a=ce(i,t);a&&(!n||a.point[1]>n[1])&&(n=a.point)}n&&Oe(n)};let N=!0,At=performance.now();const Ct=n=>{const t=n-At,i=Math.min(.05,t/1e3);if(At=n,N){t<200&&(k.ms+=(t-k.ms)*.03),++k.frames>120&&k.ms>26&&k.ratio>1&&(k.frames=0,k.ratio=Math.max(1,Math.min(k.ratio,M.h/o.clientHeight)-.25),ze()),p.update();const a=f.position.distanceTo(p.target);a>5&&p.target.lerp(Tt,Math.min(1,i*(a-5))),re+=(Ut()-re)*Math.min(1,i*3),Ue+=i*h.pace;const d=Math.min(8,Math.floor(Ue));Ue-=d,Le(d)}requestAnimationFrame(Ct)};ze(),await Et(h.form),Ot(),requestAnimationFrame(Ct);let Be=!1;const an=async n=>{Be||(Be=!0,N=!1,h.form=n,await Et(n),Ot(),N=!0,Be=!1)},ue=new mn({title:"moss"});ue.close(),ue.add(h,"pace",0,240,1),ue.add(h,"aperture",0,.08,.001),ue.add(h,"dew",0,2.5,.01);const zt={settings:h,grow:an,pick:(n,t)=>ce(n/o.clientWidth*2-1,1-t/o.clientHeight*2),quality:k,camera:f,controls:p,pause:()=>N=!1,resume:()=>N=!0,plant:Oe,async advance(n){N=!1;for(let t=0;t<n;t++)Rt(),t%64===63&&await r.queue.onSubmittedWorkDone();await r.queue.onSubmittedWorkDone()},async still(n){N=!1,p.update(),re=n??Ut();for(let t=0;t<3;t++)Le(0),await r.queue.onSubmittedWorkDone()},async time(n=20){const t=performance.now();for(let i=0;i<n;i++)Le(0),await r.queue.onSubmittedWorkDone();return(performance.now()-t)/n},async counts(){const n=E(J.byteLength,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST),t=r.createCommandEncoder();t.copyBufferToBuffer(q,0,n,0,J.byteLength),r.queue.submit([t.finish()]),await n.mapAsync(GPUMapMode.READ);const i=new Uint32Array(n.getMappedRange().slice(0));return n.destroy(),{shoots:ae,solid:L.indices.length/3,levels:[i[1],i[6],i[11],i[16],i[21]],tris:[0,1,2,3,4].reduce((a,d)=>a+i[d*5+1]*i[d*5]/3,0)}}};return window.__moss=zt,zt}const Wn=document.querySelector("#stage"),Ht=document.querySelector("#loading"),Xe=document.querySelector("#hint"),Ve=document.querySelector("#forms"),We=new URLSearchParams(location.search).get("form"),He=await Vn(Wn,We&&We in Ke?{form:We}:{},()=>Xe.classList.add("gone")).catch(o=>{console.error(o),Ht.textContent=String(o.message??o)});if(He){Ht.remove(),navigator.maxTouchPoints>0&&(Xe.textContent="tap the stone to plant moss · pinch to look closer"),Xe.classList.remove("gone");const o=()=>Ve.querySelectorAll("button").forEach(s=>s.classList.toggle("on",s.textContent===He.settings.form));for(const s of Object.keys(Ke)){const l=document.createElement("button");l.textContent=s,l.addEventListener("click",async()=>{await He.grow(s),o()}),Ve.append(l)}o();const e=document.createElement("a");e.href="./",e.textContent="triangle",Ve.append(e)}
